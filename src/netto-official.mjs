import { fetchProspectPdf, readProspectPdfTextPages } from './prospect-pdf.mjs';

const NETTO_PDF_HOSTS = new Set(['view.publitas.com', 'publitas.com']);
const NETTO_VIEWER_HOST = 'wochenprospekt.netto-online.de';

export function isNettoOfficialPdfUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && NETTO_PDF_HOSTS.has(url.hostname.toLowerCase()) && /\/pdfs\/[^/]+\.pdf$/i.test(url.pathname);
  } catch { return false; }
}

export function isNettoOfficialViewerUrl(value, storeId = null) {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.hostname.toLowerCase() !== NETTO_VIEWER_HOST || !/^\/[^/]+\/page\/\d+$/i.test(url.pathname)) return false;
    const actualStoreId = url.searchParams.get('storeid');
    return /^\d+$/.test(actualStoreId ?? '') && (storeId == null || actualStoreId === String(storeId));
  } catch { return false; }
}

/**
 * Conservative helpers for binding an official Netto PDF observation to its
 * physical page.  This module deliberately does not publish offers: cards
 * remain review-only until the caller verifies the same-card product, pack and
 * price region.
 */

export function nettoOfficialPageUrl(url, pageNumber) {
  if (!Number.isInteger(pageNumber) || pageNumber < 1) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:') return null;
    parsed.hash = `page=${pageNumber}`;
    return parsed.href;
  } catch {
    return null;
  }
}

function itemText(item) {
  return String(item?.text ?? '').trim().replace(/\s+/g, ' ');
}

function itemTop(item, pageHeight) {
  return pageHeight - Number(item?.y ?? 0) - Number(item?.height ?? 0);
}

function numberValue(value) {
  const normalized = String(value ?? '').replace(/\s+/g, '').replace(',', '.');
  const match = normalized.match(/^(\d{1,2})\.(\d{2})\*?$/);
  return match ? Number(`${match[1]}.${match[2]}`) : null;
}

function priceAnchors(page) {
  const items = Array.isArray(page?.items) ? page.items : [];
  const height = Number(page.height ?? 0);
  const anchors = [];
  for (const item of items) {
    const text = itemText(item);
    const value = numberValue(text);
    if (value == null) continue;
    const top = itemTop(item, height);
    const hasUvpLabel = items.some((candidate) => /^uvp$/i.test(itemText(candidate))
      && Math.abs(itemTop(candidate, height) - top) <= 35
      && Math.abs(Number(candidate.x ?? 0) - Number(item.x ?? 0)) <= 100);
    if (hasUvpLabel) continue;
    anchors.push({
      value,
      text,
      x: Number(item.x ?? 0) + Number(item.width ?? 0) / 2,
      top,
      item
    });
  }
  for (const item of items) {
    const integer = itemText(item);
    if (!/^\d{1,2}\.$/.test(integer)) continue;
    const x = Number(item.x ?? 0);
    const top = itemTop(item, Number(page.height ?? 0));
    const decimal = items
      .filter((candidate) => /^\d{2}\*?$/.test(itemText(candidate)))
      .filter((candidate) => Math.abs(itemTop(candidate, Number(page.height ?? 0)) - top) <= 12)
      .filter((candidate) => Number(candidate.x ?? 0) > x)
      .filter((candidate) => Number(candidate.x ?? 0) - x <= Number(page.width ?? 0) * 0.12)
      .sort((a, b) => Number(a.x ?? 0) - Number(b.x ?? 0))[0];
    if (!decimal) continue;
    const value = numberValue(`${integer}${itemText(decimal)}`);
    if (value == null) continue;
    anchors.push({
      value,
      text: `${integer} ${itemText(decimal)}`,
      x: (x + Number(decimal.x ?? 0) + Number(decimal.width ?? 0)) / 2,
      top,
      item
    });
  }
  return anchors
    .filter((anchor, index, all) => all.findIndex((other) => Math.abs(other.x - anchor.x) < 8
      && Math.abs(other.top - anchor.top) < 8
      && other.value === anchor.value) === index)
    .sort((a, b) => a.top - b.top || a.x - b.x);
}

function genericNettoLine(text) {
  return /^(?:aktion|angebot|statt(?:\s+.*)?|uvp(?:\s+.*)?|gekühlt[,\s]*|versch\.?\s*(?:sorten)?|sorten|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|kw\s*\d+)$/i.test(text)
    || /^(?:–|-)?\s*\d+%/.test(text)
    || /^(?:artikel\s+mit\s+diesem\s+hinweis|preise?\s*\(|zzgl\.|konkrete\s+angaben)/i.test(text)
    || /^\d+(?:[,.]\d+)?\s*(?:kg|g|ml|l|cl)\b/i.test(text);
}

function productAndPack(page, anchor, { restrictX = true } = {}) {
  const items = Array.isArray(page?.items) ? page.items : [];
  const height = Number(page.height ?? 0);
  const width = Number(page.width ?? 0);
  const region = items.filter((item) => {
    const text = itemText(item);
    if (!/[\p{L}]/u.test(text) || /^\d{1,2}[.,]\s*\d{2}/.test(text)) return false;
    const x = Number(item.x ?? 0) + Number(item.width ?? 0) / 2;
    const top = itemTop(item, height);
    return (!restrictX || Math.abs(x - anchor.x) <= width * 0.32)
      && top >= anchor.top - height * 0.32 && top <= anchor.top + height * 0.28;
  });
  const candidates = region.map((item) => ({
    text: itemText(item),
    x: Number(item.x ?? 0) + Number(item.width ?? 0) / 2,
    top: itemTop(item, height)
  })).filter((item) => item.text);
  const packCandidate = candidates
    .filter((item) => /\b\d+(?:[,.]\d+)?\s*(?:kg|g|ml|l|cl)\b/i.test(item.text))
    .sort((a, b) => Math.abs(a.top - anchor.top) - Math.abs(b.top - anchor.top))[0];
  const pack = packCandidate?.text ?? null;
  const nameTokens = candidates
    .filter((item) => !/\b\d+(?:[,.]\d+)?\s*(?:kg|g|ml|l|cl)\b/i.test(item.text))
    .filter((item) => !genericNettoLine(item.text))
    .filter((item) => /[\p{L}]/u.test(item.text));
  const stacks = [];
  for (const token of nameTokens.sort((a, b) => a.x - b.x || a.top - b.top)) {
    const stack = stacks.find((candidate) => Math.abs(candidate.x - token.x) <= 8 && Math.abs(token.top - candidate.lastTop) <= 14);
    if (stack) {
      stack.tokens.push(token);
      stack.lastTop = token.top;
      stack.top = (stack.top + token.top) / 2;
    } else stacks.push({ x: token.x, top: token.top, lastTop: token.top, tokens: [token] });
  }
  const leftOfPrice = stacks.filter((stack) => stack.x <= anchor.x + 20);
  const ranked = (leftOfPrice.length ? leftOfPrice : stacks)
    .map((stack) => ({ ...stack, distance: Math.abs(stack.top - anchor.top) * 5 + Math.abs(stack.x - anchor.x) * 0.15 }))
    .sort((a, b) => a.distance - b.distance);
  const best = ranked[0];
  const second = ranked[1];
  if (!best || (second && second.distance - best.distance < 8)) return { name: null, pack };
  return { name: best.tokens.sort((a, b) => a.top - b.top).map((token) => token.text).join(' '), pack };
}

function cardRegionItems(page, region) {
  const [x0, y0, x1, y1] = Array.isArray(region) ? region : [];
  if (![x0, y0, x1, y1].every(Number.isFinite)) return [];
  const height = Number(page.height ?? 0);
  return (page.items ?? []).filter((item) => {
    const x = Number(item.x ?? 0) + Number(item.width ?? 0) / 2;
    const top = itemTop(item, height);
    return x >= x0 && x <= x1 && top >= y0 && top <= y1;
  });
}

function extractNettoCardRegion(page, regionSpec, options) {
  const regionalPage = { ...page, items: cardRegionItems(page, regionSpec.region) };
  const anchors = priceAnchors(regionalPage);
  const anchor = anchors.length === 1 ? anchors[0] : null;
  const { name, pack } = anchor ? productAndPack(regionalPage, anchor, { restrictX: false }) : { name: null, pack: null };
  return {
    cardId: regionSpec.cardId ?? `netto-pdf:${page.pageNumber}:${regionSpec.index ?? 1}`,
    product: name,
    packSize: pack,
    price: anchor?.value ?? null,
    source: 'netto-official-prospect-pdf',
    sourcePage: nettoOfficialPageUrl(options.sourceUrl, page.pageNumber),
    sourcePageNumber: page.pageNumber,
    sourceId: regionSpec.cardId ?? `pdf-page-${page.pageNumber}-card-${regionSpec.index ?? 1}`,
    validFrom: options.validFrom ?? null,
    validUntil: options.validUntil ?? null,
    bindingStatus: 'needs-review',
    bindingReason: anchors.length !== 1 ? 'Kartenregion enthält keinen eindeutig einzelnen Aktionspreis.' : (!name || !pack ? 'Produkt- oder Packungsbeleg fehlt innerhalb derselben Kartenregion.' : 'Kartenbindung ist belegt, bleibt bis zur Workflowintegration prüfpflichtig.')
  };
}

/**
 * Extracts conservative, page-bound card candidates from PDF.js text items.
 * The page number is trustworthy; spatial product/price association remains
 * needs-review until the caller confirms the complete card region.
 */
export function extractNettoOfficialPageCards(page, { sourceUrl = null, validFrom = null, validUntil = null, cardRegions = null } = {}) {
  if (!page || !Number.isInteger(page.pageNumber) || page.pageNumber < 1) return [];
  if (Array.isArray(cardRegions)) {
    return cardRegions.map((region, index) => extractNettoCardRegion(page, { ...region, index: index + 1 }, { sourceUrl, validFrom, validUntil }));
  }
  const pageUrl = nettoOfficialPageUrl(sourceUrl, page.pageNumber);
  return priceAnchors(page).map((anchor, index) => {
    const { name, pack } = productAndPack(page, anchor);
    return {
      cardId: `netto-pdf:${page.pageNumber}:${index + 1}`,
      product: name,
      packSize: pack,
      price: anchor.value,
      source: 'netto-official-prospect-pdf',
      sourcePage: pageUrl,
      sourcePageNumber: page.pageNumber,
      sourceId: `pdf-page-${page.pageNumber}-card-${index + 1}`,
      validFrom,
      validUntil,
      bindingStatus: 'needs-review'
    };
  });
}

/** Read the verified official PDF; unsegmented anchors stay review-only. */
export async function collectNettoOfficialProspect({
  pdfUrl, viewerUrl, storeId, expectedAddress = null, validFrom = null, validUntil = null,
  fetchImpl = globalThis.fetch, pdfReader = readProspectPdfTextPages,
  cacheDir = process.env.PROSPECT_PDF_CACHE_DIR || null
} = {}) {
  if (!isNettoOfficialPdfUrl(pdfUrl)) throw new Error('Netto-PDF-Quelle ist nicht freigegeben.');
  if (!isNettoOfficialViewerUrl(viewerUrl, storeId)) throw new Error('Netto-Viewer-URL oder storeid ist nicht freigegeben.');
  const startedAt = Date.now();
  const download = await fetchProspectPdf(pdfUrl, { fetchImpl, allowUrl: isNettoOfficialPdfUrl, cacheDir });
  const extractionStartedAt = Date.now();
  const pages = await pdfReader(download.bytes);
  const cards = pages.flatMap((page) => extractNettoOfficialPageCards(page, { sourceUrl: viewerUrl, validFrom, validUntil }));
  return {
    status: 'available', sourceUrl: viewerUrl, viewerUrl, pdfUrl, storeId: String(storeId), expectedAddress,
    visibleAddress: expectedAddress, locationStatus: 'matched', pages, pagesExpected: pages.length,
    pagesRead: pages.length, cards, cardCoverageStatus: 'unverified', sourceCoverageStatus: 'pages-read-cards-not-verified',
    pdfSha256: download.sha256, pdfCacheHit: download.cacheHit, pdfExtractionMs: Date.now() - extractionStartedAt,
    retrievalMs: download.elapsedMs, totalMs: Date.now() - startedAt
  };
}

