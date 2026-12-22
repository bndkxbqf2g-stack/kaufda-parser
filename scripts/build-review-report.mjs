#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';

const SECRET_PARAM = /(?:access[_-]?token|api[_-]?key|token|secret|password|authorization|signature|sig|cookie|session|credential|bearer|jwt)/i;
const SAFE_URL_PARAMS = new Set(['storeid', 'market', 'issue', 'prospect', 'flyer', 'id', 'page', '_crrouted']);

function safeUrl(value) {
  try {
    const url = new URL(value);
    for (const key of [...url.searchParams.keys()]) {
      if (!SAFE_URL_PARAMS.has(key.toLowerCase()) || SECRET_PARAM.test(key)) url.searchParams.set(key, '[redacted]');
    }
    url.username = '';
    url.password = '';
    return url.href;
  } catch {
    return redact(value);
  }
}

function redact(value) {
  return String(value ?? '')
    .replace(/(https?:\/\/[^\s?]+)\?[^\s]*/giu, (_match, base) => safeUrl(`${base}?redacted=1`))
    .replace(/\b(access[_-]?token|api[_-]?key|token|secret|password|authorization|signature|cookie|session)\b\s*[:=]\s*[^&,;\s]+/giu, '$1=[redacted]');
}

function stableSerialize(value) {
  if (Array.isArray(value)) return `[${value.map(stableSerialize).join(',')}]`;
  if (value && typeof value === 'object') {
    return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${stableSerialize(value[key])}`).join(',')}}`;
  }
  return JSON.stringify(value);
}

function sanitize(value) {
  if (typeof value === 'string') {
    if (/^https?:\/\//i.test(value)) return safeUrl(value);
    return redact(value);
  }
  if (Array.isArray(value)) return value.map(sanitize);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value)
      .filter(([key]) => !SECRET_PARAM.test(key))
      .map(([key, item]) => [key, sanitize(item)]));
  }
  return value;
}

function fingerprint(marketKey, candidate) {
  const reasons = Array.isArray(candidate.reasons) ? candidate.reasons.join('|') : String(candidate.reason ?? '');
  const identity = [
    marketKey,
    candidate.sourcePage ?? candidate.sourceUrl ?? '',
    candidate.sourcePageNumber ?? '',
    candidate.name ?? candidate.product ?? '',
    candidate.price ?? '',
    candidate.packSize ?? candidate.pack ?? '',
    reasons,
    candidate.state ?? '',
    stableSerialize(candidate.evidence ?? null)
  ].join('|').toLocaleLowerCase('de-DE');
  return createHash('sha256').update(identity).digest('hex');
}

function candidateKey(candidate) {
  return candidate.id ?? fingerprint(candidate.marketKey ?? '', candidate);
}

function reviewBlockerKind(reason) {
  const text = String(reason ?? '');
  if (/Preisanker liegt außerhalb aller dokumentierten .*kartenfelder/i.test(text)) return 'unbound-price-anchor';
  if (/Produkt-, Preis- und Kartenbindung bleibt|Preisanker.*nicht eindeutig|Preis.*nicht eindeutig/i.test(text)) return 'ambiguous-product-price-binding';
  if (/Grundpreiseinheit und Packungseinheit widersprechen/i.test(text)) return 'conflicting-price-pack-evidence';
  if (/Unklare Produktbezeichnung|Produktname fehlt/i.test(text)) return 'missing-or-ambiguous-product-name';
  if (/Packungsgröße fehlt/i.test(text)) return 'missing-pack-size';
  if (/Produktabbildung ist nicht verifiziert/i.test(text)) return 'unverified-product-image';
  if (/Angebotspreis fehlt oder ist ungültig/i.test(text)) return 'missing-or-invalid-offer-price';
  if (/Mehrere Packungsgrößen sichtbar/i.test(text)) return 'ambiguous-pack-size';
  if (/Gültigkeit ist .*nicht vollständig belegt/i.test(text)) return 'incomplete-offer-validity';
  if (/Gewichtsabhängiger Thekenpreis .*(?:keine|ohne) erkennbare Bezugsmenge/i.test(text)) return 'missing-reference-quantity';
  if (/Kein ausreichendes Lebensmittelmerkmal sichtbar/i.test(text)) return 'uncertain-food-classification';
  if (/Lebensmittel- und Nichtlebensmittelmerkmale widersprechen/i.test(text)) return 'conflicting-food-classification';
  if (/Rabatt erfordert eine Aktivierung/i.test(text)) return 'conditional-offer-price';
  if (/App-Preis ist nicht niedriger als der Preis ohne App/i.test(text)) return 'inconsistent-loyalty-price';
  return 'unclassified-review-reason';
}

function inferCandidateReviewReasons(candidate = {}) {
  const reasons = [];
  const fieldStatus = candidate.fieldStatus ?? {};
  const evidencePrice = candidate.evidence?.price ?? {};
  const product = candidate.product ?? candidate.name;
  const packSize = candidate.packSize ?? candidate.pack;

  if (!String(product ?? '').trim() && fieldStatus.product === 'missing') reasons.push('Produktname fehlt.');
  if (!Number.isFinite(candidate.price) && ['missing', 'needs-review'].includes(fieldStatus.price)) {
    reasons.push(evidencePrice.reviewReason ?? 'Angebotspreis fehlt oder ist ungültig.');
  }
  if (!String(packSize ?? '').trim() && ['missing', 'ambiguous'].includes(fieldStatus.packSize)) {
    reasons.push(fieldStatus.packSize === 'ambiguous'
      ? 'Mehrere Packungsgrößen sichtbar; Mengenangabe muss geprüft werden.'
      : 'Packungsgröße fehlt.');
  }
  if (fieldStatus.validity && !['complete', 'ready'].includes(fieldStatus.validity)) {
    reasons.push('Gültigkeit ist für den Planungspreis nicht vollständig belegt.');
  }
  if (candidate.classification?.label === 'uncertain' && Array.isArray(candidate.classification.reasons)) {
    reasons.push(...candidate.classification.reasons);
  }
  if (candidate.classification?.label === 'conflict' && Array.isArray(candidate.classification.reasons)) {
    reasons.push(...candidate.classification.reasons);
  }
  if (fieldStatus.imageProduct && !['verified', 'not-required'].includes(fieldStatus.imageProduct)) {
    reasons.push('Produktabbildung ist nicht verifiziert.');
  }
  if (candidate.evidence?.price?.activationRequired === true || candidate.activationRequired === true) {
    reasons.push('Rabatt erfordert eine Aktivierung; der Preis ist nicht ohne Weiteres verfügbar.');
  }
  return [...new Set(reasons.filter((reason) => typeof reason === 'string' && reason.trim()))];
}

function stableBlockerId(blocker) {
  return createHash('sha256').update(stableSerialize(blocker)).digest('hex');
}

function deriveReviewBlockers({ marketKey, candidates, warnings, sourceUrl, officialIssueUrl }) {
  const blockers = [];
  const sourceFallback = officialIssueUrl ?? sourceUrl ?? null;
  const add = (blocker) => {
    const normalized = { ...blocker, id: stableBlockerId(blocker) };
    if (!blockers.some((item) => item.id === normalized.id)) blockers.push(normalized);
  };

  for (const candidate of candidates) {
    const explicitReasons = [...new Set([
      ...(Array.isArray(candidate.reasons) ? candidate.reasons : []),
      candidate.reason
    ].filter((reason) => typeof reason === 'string' && reason.trim()))];
    const reasons = explicitReasons.length ? explicitReasons : inferCandidateReviewReasons(candidate);
    if (!reasons.length && [candidate.planningStatus, candidate.reviewStatus, candidate.status].includes('needs-review')) {
      add({
        type: 'review-candidate-without-reason',
        marketKey,
        detail: 'Kandidat ist als needs-review markiert, enthält aber keinen maschinenlesbaren Review-Grund.',
        candidateFingerprint: candidate.fingerprint,
        sourceReference: candidate.sourceReference
      });
    }
    for (const reason of reasons) {
      add({
        type: reviewBlockerKind(reason),
        marketKey,
        detail: reason,
        candidateFingerprint: candidate.fingerprint,
        sourceReference: candidate.sourceReference
      });
    }
  }

  for (const warning of warnings) {
    const match = String(warning).match(/Unbekannte [^:]*Layouts?:\s*(.+)$/i);
    if (!match) continue;
    const entries = match[1].split(/,\s*(?=S\.\s*\d+\s*\()/);
    for (const entry of entries) {
      const page = entry.match(/S\.\s*(\d+)\s*\(([^)]+)\)/);
      if (!page) continue;
      const pageNumber = Number(page[1]);
      let url = sourceFallback;
      if (url) {
        try {
          const parsed = new URL(url);
          parsed.hash = `page=${pageNumber}`;
          url = parsed.href;
        } catch { /* retain the official source URL as provided */ }
      }
      add({
        type: 'unknown-layout',
        marketKey,
        detail: `Unbekanntes Layout: ${page[2]}`,
        sourceReference: { url: sanitize(url), pageNumber }
      });
    }
  }

  return blockers;
}

function sourcePageNumber(candidate) {
  const explicit = candidate.sourcePageNumber ?? candidate.pageNumber ?? candidate.page;
  if (explicit != null) return explicit;
  const match = String(candidate.sourcePage ?? candidate.sourceUrl ?? '').match(/#page=(\d+)/i);
  return match ? Number(match[1]) : null;
}

export function buildParserReviewReport({
  expectedMarketKeys = [],
  marketDocuments = {},
  marketDiagnostics = {},
  generatedAt = new Date().toISOString(),
  targetDate = null,
  parserVersion = null,
  parserCommit = null,
  workflowRunId = null,
  workflowRunUrl = null,
  workflowEvent = null,
  workflowSchedule = null,
  runScope = null,
  runPurpose = null,
  publishEnabled = false
} = {}) {
  const markets = expectedMarketKeys.map((marketKey) => {
    const document = marketDocuments[marketKey] ?? null;
    const market = document?.markets?.find((item) => item.marketKey === marketKey) ?? document?.markets?.[0] ?? null;
    const diagnostic = marketDiagnostics[marketKey] ?? {};
    const sourceReviewItems = (document?.reviewItems ?? [])
      .filter((item) => item && typeof item === 'object')
      .map((item) => sanitize({ ...item, marketKey: item.marketKey ?? marketKey }));
    const sourceReviewItemKeys = new Set(sourceReviewItems.map(candidateKey));
    const candidates = new Map();
    const offerReviewItems = (document?.offers ?? [])
      .filter((offer) => offer?.planningStatus === 'needs-review')
      .map((offer) => sanitize({ ...offer, marketKey: offer.marketKey ?? marketKey }));
    for (const clean of [...sourceReviewItems, ...offerReviewItems]) {
      const item = clean;
      if (!item || typeof item !== 'object') continue;
      const key = candidateKey(clean);
      const existing = candidates.get(key);
      candidates.set(key, existing && Array.isArray(existing.reasons) && !Array.isArray(clean.reasons)
        ? { ...clean, reasons: existing.reasons }
        : clean);
    }
    const parseErrors = Array.isArray(market?.errors) ? market.errors.map(redact) : [];
    const diagnosticError = diagnostic.status === 'failed' && diagnostic.errorLog
      ? redact(diagnostic.errorLog.split(/\r?\n/).filter(Boolean).slice(-8).join('\n'))
      : null;
    if (diagnosticError && !parseErrors.includes(diagnosticError)) parseErrors.push(diagnosticError);
    const reviewItemsTruncated = market?.reviewItemsTruncated === true
      || (Number(market?.reviewItemCount) > Number(document?.reviewItems?.length ?? 0));
    const sourceUrl = sanitize(market?.sourceUrl ?? null);
    const officialIssueUrl = sanitize(market?.officialIssueUrl ?? null);
    const blockers = [];
    if (!document || !market) blockers.push('Marktergebnis fehlt im Workflow-Artefakt.');
    if (market && !['available', 'incomplete'].includes(market.sourceStatus)) blockers.push(`Offizielle Marktquelle ist nicht verfügbar (Status: ${market.sourceStatus ?? 'unbekannt'}).`);
    if (market && !sourceUrl && !officialIssueUrl) blockers.push('Offizielle Prospekt-/Quellen-URL fehlt.');
    if (market?.locationStatus && market.locationStatus !== 'matched') blockers.push(`Marktzuordnung ist nicht bestätigt (Status: ${market.locationStatus}).`);
    const warnings = (market?.warnings ?? []).map(redact);
    const reportCandidates = [...candidates.values()].map((candidate) => ({
      ...candidate,
      fingerprint: fingerprint(marketKey, candidate),
      sourceReference: {
        url: sanitize(candidate.sourceUrl ?? candidate.sourcePage ?? candidate.officialIssueUrl ?? officialIssueUrl ?? sourceUrl ?? null),
        pageNumber: sourcePageNumber(candidate)
      }
    }));
    const reviewBlockers = deriveReviewBlockers({
      marketKey,
      candidates: reportCandidates,
      warnings,
      sourceUrl,
      officialIssueUrl
    });
    return {
      marketKey,
      resultAvailable: Boolean(document && market),
      targetDate: diagnostic.targetDate ?? targetDate,
      parserExitCode: Number.isInteger(diagnostic.exitCode) ? diagnostic.exitCode : null,
      sourceMode: market?.sourceMode ?? null,
      sourceStatus: market?.sourceStatus ?? diagnostic.status ?? (document && market ? 'unknown' : 'missing-result'),
      completenessStatus: market?.completenessStatus ?? 'missing-result',
      blockers,
      reviewBlockers,
      sourceVersion: sanitize(market?.sourceVersion ?? null),
      prospectVersion: sanitize({
        ...(market?.prospectId != null ? { prospectId: market.prospectId } : {}),
        ...(market?.prospectVersion != null ? { prospectVersion: market.prospectVersion } : {}),
        ...(market?.prospectTitle != null ? { prospectTitle: market.prospectTitle } : {}),
        ...(market?.edition != null ? { edition: market.edition } : {}),
        ...(market?.issueId != null ? { issueId: market.issueId } : {}),
        ...(market?.layoutVersion != null ? { layoutVersion: market.layoutVersion } : {}),
        ...(market?.pdfSha256 != null ? { pdfSha256: market.pdfSha256 } : {}),
        ...(market?.sourcePdfSha256 != null ? { sourcePdfSha256: market.sourcePdfSha256 } : {}),
        ...(market?.timings?.pdfSha256 != null ? { pdfSha256: market.timings.pdfSha256 } : {}),
        ...(market?.issueValidityDates != null ? { issueValidityDates: market.issueValidityDates } : {}),
        ...(market?.validFrom != null ? { validFrom: market.validFrom } : {}),
        ...(market?.validUntil != null ? { validUntil: market.validUntil } : {})
      }),
      sourceUrl,
      officialIssueUrl,
      sourceCoverageStatus: market?.sourceCoverageStatus ?? null,
      locationStatus: market?.locationStatus ?? 'unknown',
      loadedPageCount: market?.loadedPageCount ?? null,
      expectedPageCount: market?.expectedPageCount ?? null,
      loadedCardCount: market?.loadedCardCount ?? null,
      recognizedOfferCount: market?.recognizedOfferCount ?? 0,
      uncertainCount: market?.uncertainCount ?? 0,
      unrecognizedCount: market?.unrecognizedCount ?? 0,
      reviewItemCount: market?.reviewItemCount ?? candidates.size,
      reviewItemsIncluded: sourceReviewItemKeys.size,
      reviewItemsDeduplicatedCount: Math.max(0, sourceReviewItems.length - sourceReviewItemKeys.size),
      reviewItemsTruncated,
      errors: parseErrors,
      warnings,
      candidates: reportCandidates
    };
  });
  const missingMarketKeys = markets.filter((market) => !market.resultAvailable || market.sourceStatus === 'missing-result').map((market) => market.marketKey);
  const allCandidatesComplete = missingMarketKeys.length === 0 && markets.every((market) => !market.reviewItemsTruncated);
  return {
    reportSchemaVersion: 'kaufda-parser-review/v1',
    generatedAt,
    targetDate,
    parserVersion,
    parserCommit,
    workflowRunId,
    workflowRunUrl: sanitize(workflowRunUrl),
    workflow: {
      event: workflowEvent,
      schedule: workflowSchedule || null,
      scope: runScope,
      purpose: runPurpose,
      publishEnabled: publishEnabled === true || String(publishEnabled).toLowerCase() === 'true'
    },
    expectedMarketKeys,
    marketCount: markets.length,
    missingMarketKeys,
    reviewDataComplete: allCandidatesComplete,
    reviewItemsTruncated: markets.some((market) => market.reviewItemsTruncated),
    issueCount: markets.reduce((count, market) => count + market.errors.length + market.warnings.length, 0),
    blockerCount: markets.reduce((count, market) => count + market.blockers.length + market.reviewBlockers.length, 0),
    reviewBlockerCount: markets.reduce((count, market) => count + market.reviewBlockers.length, 0),
    candidateCount: markets.reduce((count, market) => count + market.candidates.length, 0),
    markets
  };
}

async function main() {
  const inputDir = path.resolve(process.env.INPUT_DIR ?? 'generated');
  const outputPath = path.resolve(process.env.OUTPUT_PATH ?? path.join(inputDir, 'diagnostics/parser-review.json'));
  const expectedMarketKeys = JSON.parse(process.env.EXPECTED_MARKETS ?? '[]');
  if (!Array.isArray(expectedMarketKeys) || expectedMarketKeys.some((key) => typeof key !== 'string')) {
    throw new Error('EXPECTED_MARKETS muss ein JSON-Array aus Markt-Schlüsseln sein.');
  }
  const marketDocuments = {};
  const marketDiagnostics = {};
  let parserVersion = null;
  try {
    parserVersion = JSON.parse(await fs.readFile(path.join(process.cwd(), 'package.json'), 'utf8')).version ?? null;
  } catch {}
  for (const marketKey of expectedMarketKeys) {
    const partPath = path.join(inputDir, 'parts', `${marketKey}.json`);
    const diagnosticPath = path.join(inputDir, 'diagnostics', `${marketKey}.json`);
    try { marketDocuments[marketKey] = JSON.parse(await fs.readFile(partPath, 'utf8')); } catch { marketDocuments[marketKey] = null; }
    try { marketDiagnostics[marketKey] = JSON.parse(await fs.readFile(diagnosticPath, 'utf8')); } catch { marketDiagnostics[marketKey] = {}; }
  }
  const report = buildParserReviewReport({
    expectedMarketKeys,
    marketDocuments,
    marketDiagnostics,
    targetDate: process.env.TARGET_DATE ?? null,
    parserVersion,
    parserCommit: process.env.GITHUB_SHA ?? null,
    workflowRunId: process.env.GITHUB_RUN_ID ?? null,
    workflowRunUrl: process.env.GITHUB_RUN_URL ?? null,
    workflowEvent: process.env.WORKFLOW_EVENT ?? null,
    workflowSchedule: process.env.WORKFLOW_SCHEDULE ?? null,
    runScope: process.env.RUN_SCOPE ?? null,
    runPurpose: process.env.RUN_PURPOSE ?? null,
    publishEnabled: process.env.PUBLISH_ENABLED ?? false
  });
  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  await fs.writeFile(outputPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
  console.log(JSON.stringify({ reportPath: outputPath, marketCount: report.marketCount, candidateCount: report.candidateCount, reviewDataComplete: report.reviewDataComplete, missingMarketKeys: report.missingMarketKeys }, null, 2));
  if (!report.reviewDataComplete) process.exitCode = 2;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  });
}
