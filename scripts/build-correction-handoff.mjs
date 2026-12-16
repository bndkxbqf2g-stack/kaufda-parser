#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';

const SECRET_KEY = /(?:access[_-]?token|api[_-]?key|token|secret|password|authorization|signature|cookie|session|credential|bearer|jwt)/i;
const SAFE_URL_PARAMS = new Set(['storeid', 'market', 'issue', 'prospect', 'flyer', 'id', 'page', '_crrouted']);

function safeText(value) {
  return String(value ?? '')
    .replace(/(https?:\/\/[^\s?]+)\?([^\s]*)/giu, (_match, base, query) => {
      const safe = new URLSearchParams(query);
      for (const key of [...safe.keys()]) if (!SAFE_URL_PARAMS.has(key.toLowerCase()) || SECRET_KEY.test(key)) safe.set(key, '[redacted]');
      return `${base}?${safe.toString()}`;
    })
    .replace(/\b(access[_-]?token|api[_-]?key|token|secret|password|authorization|signature|cookie|session)\b\s*[:=]\s*[^&,;\s]+/giu, '$1=[redacted]')
    .slice(0, 1000);
}

function safeSourceReference(reference) {
  if (!reference || typeof reference !== 'object') return null;
  let url = null;
  try {
    const parsed = new URL(reference.url);
    for (const key of [...parsed.searchParams.keys()]) {
      if (!SAFE_URL_PARAMS.has(key.toLowerCase()) || SECRET_KEY.test(key)) parsed.searchParams.set(key, '[redacted]');
    }
    parsed.username = '';
    parsed.password = '';
    url = parsed.href;
  } catch {}
  return {
    ...(url ? { url } : {}),
    ...(Number.isInteger(reference.pageNumber) && reference.pageNumber > 0 ? { pageNumber: reference.pageNumber } : {})
  };
}

function itemId(item) {
  return createHash('sha256').update(JSON.stringify([
    item.marketKey, item.kind, item.candidateFingerprint ?? null, item.sourceReference ?? null, item.detail
  ])).digest('hex');
}

export function buildCorrectionHandoff(report = {}) {
  if (report.reportSchemaVersion !== 'kaufda-parser-review/v1' || !Array.isArray(report.markets)) {
    throw new Error('Parser-Review-Bericht fehlt oder hat ein unbekanntes Schema.');
  }
  const items = [];
  const add = (input) => {
    const item = {
      marketKey: input.marketKey,
      kind: input.kind,
      detail: safeText(input.detail),
      ...(typeof input.candidateFingerprint === 'string' && /^[a-f0-9]{64}$/i.test(input.candidateFingerprint)
        ? { candidateFingerprint: input.candidateFingerprint }
        : {}),
      ...(input.sourceReference ? { sourceReference: safeSourceReference(input.sourceReference) } : {}),
      disposition: 'manual-source-review',
      automaticCorrection: null,
      reason: 'Es gibt keine registrierte, quellengebundene Korrekturregel mit fokussiertem Regressionstest für diesen Befund.'
    };
    item.id = itemId(item);
    if (!items.some((existing) => existing.id === item.id)) items.push(item);
  };

  for (const market of report.markets) {
    if (!market || typeof market.marketKey !== 'string') continue;
    for (const detail of Array.isArray(market.errors) ? market.errors : []) {
      add({ marketKey: market.marketKey, kind: 'parser-error', detail });
    }
    for (const detail of Array.isArray(market.blockers) ? market.blockers : []) {
      add({ marketKey: market.marketKey, kind: 'source-or-market-blocker', detail });
    }
    for (const blocker of Array.isArray(market.reviewBlockers) ? market.reviewBlockers : []) {
      add({
        marketKey: market.marketKey,
        kind: blocker.type ?? 'review-blocker',
        detail: blocker.detail,
        candidateFingerprint: blocker.candidateFingerprint,
        sourceReference: blocker.sourceReference
      });
    }
  }

  return {
    handoffSchemaVersion: 'kaufda-parser-correction-handoff/v1',
    generatedAt: new Date().toISOString(),
    sourceReport: {
      generatedAt: report.generatedAt ?? null,
      targetDate: report.targetDate ?? null,
      parserCommit: report.parserCommit ?? null,
      workflowRunId: report.workflowRunId ?? null,
      workflowRunUrl: safeText(report.workflowRunUrl)
    },
    policy: {
      deterministicCorrectionsOnly: true,
      sourceCodeMutation: false,
      focusedRegressionRequired: true,
      unresolvedFindingsRemainVisible: true
    },
    automaticCorrections: [],
    automaticCorrectionCount: 0,
    manualReviewCount: items.length,
    reviewReportContainsAllCandidates: true,
    items
  };
}

async function main() {
  const inputPath = path.resolve(process.env.INPUT_PATH ?? 'generated/diagnostics/parser-review.json');
  const outputPath = path.resolve(process.env.OUTPUT_PATH ?? 'generated/diagnostics/parser-correction-handoff.json');
  const report = JSON.parse(await fs.readFile(inputPath, 'utf8'));
  const handoff = buildCorrectionHandoff(report);
  await fs.mkdir(path.dirname(outputPath), { recursive: true });
  await fs.writeFile(outputPath, `${JSON.stringify(handoff, null, 2)}\n`, 'utf8');
  console.log(JSON.stringify({ outputPath, automaticCorrectionCount: handoff.automaticCorrectionCount, manualReviewCount: handoff.manualReviewCount }));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  });
}
