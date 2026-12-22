import { fetchProspectPdf, readProspectPdfTextPages } from './prospect-pdf.mjs';

const NETTO_PDF_HOSTS = new Set(['view.publitas.com', 'publitas.com']);
const NETTO_VIEWER_HOST = 'wochenprospekt.netto-online.de';
const NETTO_ROUTING_BASE = 'https://scripts.publitas.com/netto-online/custom-routing';
const NETTO_FETCH_HEADERS = {
  accept: 'text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8',
  'accept-language': 'de-DE,de;q=0.9,en;q=0.7',
  'user-agent': 'Mozilla/5.0 (compatible; Vorratskompass-Angebotsfeed/1.0; +https://github.com/bndkxbqf2g-stack/kaufda-parser)'
};

function parseCalendarDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value ?? ''))) return null;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value ? parsed : null;
}

function nettoIsoWeek(value) {
  const date = parseCalendarDate(value);
  if (!date) return null;
  const thursday = new Date(date);
  thursday.setUTCDate(thursday.getUTCDate() + 3 - ((thursday.getUTCDay() + 6) % 7));
  const firstThursday = new Date(Date.UTC(thursday.getUTCFullYear(), 0, 4));
  firstThursday.setUTCDate(firstThursday.getUTCDate() + 3 - ((firstThursday.getUTCDay() + 6) % 7));
  return 1 + Math.round((thursday - firstThursday) / 604800000);
}

export function nettoRoutingIndexUrl(targetDate) {
  const week = nettoIsoWeek(targetDate);
  return week ? `${NETTO_ROUTING_BASE}/hz${week}.json` : null;
}

function isNettoOfficialStorePageUrl(value, storeId) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname === 'www.netto-online.de'
      && new RegExp(`^/filialen/thuengersheim/am-strassacker-1/${storeId}/?$`).test(url.pathname);
  } catch { return false; }
}

/** Extract only current-week viewer links tied to this store from its official store page. */
export function discoverNettoStorePageRoute(html, { storeId, targetDate, storeUrl } = {}) {
  if (!/^\d+$/.test(String(storeId ?? '')) || !nettoIsoWeek(targetDate)) return null;
  let base;
  try { base = new URL(storeUrl); } catch { return null; }
  if (!isNettoOfficialStorePageUrl(base.href, storeId)) return null;
  const week = nettoIsoWeek(targetDate);
  const routes = new Set();
  for (const match of String(html ?? '').matchAll(/\bhref\s*=\s*(["'])(.*?)\1/giu)) {
    try {
      const link = new URL(htmlDecode(match[2]), base);
      if (link.protocol !== 'https:' || link.hostname !== NETTO_VIEWER_HOST
          || link.searchParams.get('storeid') !== String(storeId)) continue;
      const route = link.pathname.match(new RegExp(`^/(hz${week}_[a-z0-9_]+)(?:/page/1)?/?$`, 'i'))?.[1] ?? null;
      if (route) routes.add(route);
    } catch { /* ignore malformed and unrelated links */ }
  }
  return routes.size === 1 ? [...routes][0] : null;
}

function htmlDecode(value) {
  return String(value ?? '')
    .replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'")
    .replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&ndash;', '–')
    .replaceAll('&#x2F;', '/').replaceAll('&#47;', '/');
}

function dateFromNettoParts(day, month, rawYear, fallbackYear) {
  const year = rawYear == null ? fallbackYear : Number(rawYear) < 100 ? 2000 + Number(rawYear) : Number(rawYear);
  const date = new Date(Date.UTC(year, Number(month) - 1, Number(day)));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== Number(month) - 1 || date.getUTCDate() !== Number(day)) return null;
  return date;
}

function readNettoValidity(description, targetDate) {
  const target = parseCalendarDate(targetDate);
  if (!target) return { status: 'invalid-date', validFrom: null, validUntil: null, text: description };
  const year = target.getUTCFullYear();
  const range = /(\d{1,2})\.(\d{1,2})(?:\.(\d{2,4}))?\.?\s*(?:-|–|—|bis)\s*(?:(?:montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag)\s+)?(\d{1,2})\.(\d{1,2})(?:\.(\d{2,4}))?\.?/giu;
  const matches = [];
  for (const match of String(description ?? '').matchAll(range)) {
    const [, fromDay, fromMonth, rawFromYear, untilDay, untilMonth, rawUntilYear] = match;
    for (let candidateYear = year - 1; candidateYear <= year + 1; candidateYear += 1) {
      if (rawFromYear && (Number(rawFromYear) < 100 ? 2000 + Number(rawFromYear) : Number(rawFromYear)) !== candidateYear) continue;
      const validFrom = dateFromNettoParts(fromDay, fromMonth, rawFromYear, candidateYear);
      if (!validFrom) continue;
      const initialUntilYear = rawUntilYear == null
        ? (Number(untilMonth) < Number(fromMonth) || (Number(untilMonth) === Number(fromMonth) && Number(untilDay) < Number(fromDay)) ? candidateYear + 1 : candidateYear)
        : Number(rawUntilYear) < 100 ? 2000 + Number(rawUntilYear) : Number(rawUntilYear);
      const validUntil = dateFromNettoParts(untilDay, untilMonth, rawUntilYear, initialUntilYear);
      if (!validUntil) continue;
      const elapsedDays = (validUntil - validFrom) / 86400000;
      if (elapsedDays < 0 || elapsedDays > 14) continue;
      if (validFrom <= target && validUntil >= target) {
        const precedingWeekday = String(description ?? '').slice(Math.max(0, match.index - 16), match.index)
          .match(/(?:montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag)\s*$/iu)?.[0] ?? '';
        matches.push({ validFrom: validFrom.toISOString().slice(0, 10), validUntil: validUntil.toISOString().slice(0, 10), text: `${precedingWeekday}${match[0]}` });
      }
    }
  }
  const unique = [...new Map(matches.map((item) => [`${item.validFrom}/${item.validUntil}`, item])).values()];
  if (unique.length === 1) return { status: 'covers-target-date', ...unique[0], text: String(description ?? '').slice(0, 500) };
  return { status: unique.length > 1 ? 'ambiguous-validity' : 'target-date-not-listed', validFrom: null, validUntil: null, text: String(description ?? '').slice(0, 500) };
}

function metaContent(html, name) {
  const tag = String(html ?? '').match(new RegExp(`<meta\\b(?=[^>]*\\bname=["']${name}["'])[^>]*>`, 'i'))?.[0];
  return tag?.match(/\bcontent=["']([^"']*)["']/i)?.[1] ?? '';
}

/** Read the dynamic PDF link and visible validity dates from the official Publitas viewer page. */
export function readNettoViewerMetadata(html, viewerUrl, targetDate) {
  let parsedViewerUrl;
  try { parsedViewerUrl = new URL(viewerUrl); } catch { return { status: 'invalid-source' }; }
  const storeId = parsedViewerUrl.searchParams.get('storeid');
  if (typeof html !== 'string' || !isNettoOfficialViewerUrl(parsedViewerUrl.href, storeId)) return { status: 'invalid-source' };
  const rawPdf = html.match(/["']downloadPdfUrl["']\s*:\s*["']([^"']+)["']/i)?.[1] ?? null;
  let pdfUrl = null;
  if (rawPdf) {
    try {
      const candidate = new URL(htmlDecode(rawPdf), viewerUrl);
      if (isNettoOfficialPdfUrl(candidate.href)) pdfUrl = candidate.href;
    } catch { /* malformed or untrusted PDF URL */ }
  }
  const description = htmlDecode(metaContent(html, 'description'));
  const validity = readNettoValidity(description, targetDate);
  const pageCount = Number(html.match(/["']numPages["']\s*:\s*(\d+)/i)?.[1]);
  const metadataAvailable = Boolean(pdfUrl) && Number.isInteger(pageCount) && pageCount > 0;
  return {
    status: !metadataAvailable ? 'incomplete-metadata' : validity.status === 'covers-target-date' ? 'available' : validity.status,
    viewerUrl: parsedViewerUrl.href,
    pdfUrl,
    pageCount: Number.isInteger(pageCount) && pageCount > 0 ? pageCount : null,
    validityText: validity.text ?? description,
    validFrom: validity.validFrom,
    validUntil: validity.validUntil,
    validityStatus: validity.status
  };
}

/** Resolve the store-specific issue through the public routing JSON used by Netto's viewer. */
export async function discoverNettoOfficialProspect({ storeId, targetDate, storeUrl = null, loadStorePage = null, fetchImpl = globalThis.fetch } = {}) {
  if (!/^\d+$/.test(String(storeId ?? ''))) throw new Error('Netto storeid fehlt oder ist ungültig.');
  const issueIndexUrl = nettoRoutingIndexUrl(targetDate);
  if (!issueIndexUrl) throw new Error('Netto-Zieldatum ist ungültig.');
  const week = nettoIsoWeek(targetDate);
  const [indexResponse, storePageResponse] = await Promise.all([
    fetchImpl(issueIndexUrl, { signal: AbortSignal.timeout(8000), headers: NETTO_FETCH_HEADERS }).catch(() => null),
    storeUrl ? fetchImpl(storeUrl, { signal: AbortSignal.timeout(8000), headers: NETTO_FETCH_HEADERS }).catch(() => null) : Promise.resolve(null)
  ]);
  let finalIndexUrl;
  try { finalIndexUrl = new URL(indexResponse?.url || issueIndexUrl); } catch { finalIndexUrl = null; }
  let routes;
  const indexValid = indexResponse?.ok && finalIndexUrl?.protocol === 'https:'
    && finalIndexUrl?.hostname === 'scripts.publitas.com'
    && finalIndexUrl?.pathname === `/netto-online/custom-routing/hz${week}.json`;
  if (indexValid) { try { routes = await indexResponse.json(); } catch { routes = null; } }
  let routePath = indexValid ? routes?.[String(storeId)] : null;
  let browserStorePageStatus = null;
  if (typeof routePath !== 'string' || !new RegExp(`^hz${week}_[a-z0-9_]+$`, 'i').test(routePath)) {
    const finalStorePageUrl = storePageResponse?.url || storeUrl;
    if (storeUrl && storePageResponse?.ok && isNettoOfficialStorePageUrl(finalStorePageUrl, storeId)) {
      routePath = discoverNettoStorePageRoute(await storePageResponse.text(), { storeId, targetDate, storeUrl });
    }
  }
  if ((typeof routePath !== 'string' || !new RegExp(`^hz${week}_[a-z0-9_]+$`, 'i').test(routePath))
      && storeUrl && typeof loadStorePage === 'function') {
    try {
      const browserStorePage = await loadStorePage(storeUrl);
      browserStorePageStatus = browserStorePage?.status ?? 'Abruffehler';
      if (browserStorePage?.ok && isNettoOfficialStorePageUrl(browserStorePage.url || storeUrl, storeId)) {
        routePath = discoverNettoStorePageRoute(browserStorePage.html, { storeId, targetDate, storeUrl });
      }
    } catch { browserStorePageStatus = 'Abruffehler'; }
  }
  let usedDefaultWeekRoute = false;
  if ((typeof routePath !== 'string' || !new RegExp(`^hz${week}_[a-z0-9_]+import { fetchProspectPdf, readProspectPdfTextPages } from './prospect-pdf.mjs';

const NETTO_PDF_HOSTS = new Set(['view.publitas.com', 'publitas.com']);
const NETTO_VIEWER_HOST = 'wochenprospekt.netto-online.de';
const NETTO_ROUTING_BASE = 'https://scripts.publitas.com/netto-online/custom-routing';
const NETTO_FETCH_HEADERS = {
  accept: 'text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8',
  'accept-language': 'de-DE,de;q=0.9,en;q=0.7',
  'user-agent': 'Mozilla/5.0 (compatible; Vorratskompass-Angebotsfeed/1.0; +https://github.com/bndkxbqf2g-stack/kaufda-parser)'
};

function parseCalendarDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value ?? ''))) return null;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value ? parsed : null;
}

function nettoIsoWeek(value) {
  const date = parseCalendarDate(value);
  if (!date) return null;
  const thursday = new Date(date);
  thursday.setUTCDate(thursday.getUTCDate() + 3 - ((thursday.getUTCDay() + 6) % 7));
  const firstThursday = new Date(Date.UTC(thursday.getUTCFullYear(), 0, 4));
  firstThursday.setUTCDate(firstThursday.getUTCDate() + 3 - ((firstThursday.getUTCDay() + 6) % 7));
  return 1 + Math.round((thursday - firstThursday) / 604800000);
}

export function nettoRoutingIndexUrl(targetDate) {
  const week = nettoIsoWeek(targetDate);
  return week ? `${NETTO_ROUTING_BASE}/hz${week}.json` : null;
}

function isNettoOfficialStorePageUrl(value, storeId) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname === 'www.netto-online.de'
      && new RegExp(`^/filialen/thuengersheim/am-strassacker-1/${storeId}/?$`).test(url.pathname);
  } catch { return false; }
}

/** Extract only current-week viewer links tied to this store from its official store page. */
export function discoverNettoStorePageRoute(html, { storeId, targetDate, storeUrl } = {}) {
  if (!/^\d+$/.test(String(storeId ?? '')) || !nettoIsoWeek(targetDate)) return null;
  let base;
  try { base = new URL(storeUrl); } catch { return null; }
  if (!isNettoOfficialStorePageUrl(base.href, storeId)) return null;
  const week = nettoIsoWeek(targetDate);
  const routes = new Set();
  for (const match of String(html ?? '').matchAll(/\bhref\s*=\s*(["'])(.*?)\1/giu)) {
    try {
      const link = new URL(htmlDecode(match[2]), base);
      if (link.protocol !== 'https:' || link.hostname !== NETTO_VIEWER_HOST
          || link.searchParams.get('storeid') !== String(storeId)) continue;
      const route = link.pathname.match(new RegExp(`^/(hz${week}_[a-z0-9_]+)(?:/page/1)?/?$`, 'i'))?.[1] ?? null;
      if (route) routes.add(route);
    } catch { /* ignore malformed and unrelated links */ }
  }
  return routes.size === 1 ? [...routes][0] : null;
}

function htmlDecode(value) {
  return String(value ?? '')
    .replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'")
    .replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&ndash;', '–')
    .replaceAll('&#x2F;', '/').replaceAll('&#47;', '/');
}

function dateFromNettoParts(day, month, rawYear, fallbackYear) {
  const year = rawYear == null ? fallbackYear : Number(rawYear) < 100 ? 2000 + Number(rawYear) : Number(rawYear);
  const date = new Date(Date.UTC(year, Number(month) - 1, Number(day)));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== Number(month) - 1 || date.getUTCDate() !== Number(day)) return null;
  return date;
}

function readNettoValidity(description, targetDate) {
  const target = parseCalendarDate(targetDate);
  if (!target) return { status: 'invalid-date', validFrom: null, validUntil: null, text: description };
  const year = target.getUTCFullYear();
  const range = /(\d{1,2})\.(\d{1,2})(?:\.(\d{2,4}))?\.?\s*(?:-|–|—|bis)\s*(?:(?:montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag)\s+)?(\d{1,2})\.(\d{1,2})(?:\.(\d{2,4}))?\.?/giu;
  const matches = [];
  for (const match of String(description ?? '').matchAll(range)) {
    const [, fromDay, fromMonth, rawFromYear, untilDay, untilMonth, rawUntilYear] = match;
    for (let candidateYear = year - 1; candidateYear <= year + 1; candidateYear += 1) {
      if (rawFromYear && (Number(rawFromYear) < 100 ? 2000 + Number(rawFromYear) : Number(rawFromYear)) !== candidateYear) continue;
      const validFrom = dateFromNettoParts(fromDay, fromMonth, rawFromYear, candidateYear);
      if (!validFrom) continue;
      const initialUntilYear = rawUntilYear == null
        ? (Number(untilMonth) < Number(fromMonth) || (Number(untilMonth) === Number(fromMonth) && Number(untilDay) < Number(fromDay)) ? candidateYear + 1 : candidateYear)
        : Number(rawUntilYear) < 100 ? 2000 + Number(rawUntilYear) : Number(rawUntilYear);
      const validUntil = dateFromNettoParts(untilDay, untilMonth, rawUntilYear, initialUntilYear);
      if (!validUntil) continue;
      const elapsedDays = (validUntil - validFrom) / 86400000;
      if (elapsedDays < 0 || elapsedDays > 14) continue;
      if (validFrom <= target && validUntil >= target) {
        const precedingWeekday = String(description ?? '').slice(Math.max(0, match.index - 16), match.index)
          .match(/(?:montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag)\s*$/iu)?.[0] ?? '';
        matches.push({ validFrom: validFrom.toISOString().slice(0, 10), validUntil: validUntil.toISOString().slice(0, 10), text: `${precedingWeekday}${match[0]}` });
      }
    }
  }
  const unique = [...new Map(matches.map((item) => [`${item.validFrom}/${item.validUntil}`, item])).values()];
  if (unique.length === 1) return { status: 'covers-target-date', ...unique[0], text: String(description ?? '').slice(0, 500) };
  return { status: unique.length > 1 ? 'ambiguous-validity' : 'target-date-not-listed', validFrom: null, validUntil: null, text: String(description ?? '').slice(0, 500) };
}

function metaContent(html, name) {
  const tag = String(html ?? '').match(new RegExp(`<meta\\b(?=[^>]*\\bname=["']${name}["'])[^>]*>`, 'i'))?.[0];
  return tag?.match(/\bcontent=["']([^"']*)["']/i)?.[1] ?? '';
}

/** Read the dynamic PDF link and visible validity dates from the official Publitas viewer page. */
export function readNettoViewerMetadata(html, viewerUrl, targetDate) {
  let parsedViewerUrl;
  try { parsedViewerUrl = new URL(viewerUrl); } catch { return { status: 'invalid-source' }; }
  const storeId = parsedViewerUrl.searchParams.get('storeid');
  if (typeof html !== 'string' || !isNettoOfficialViewerUrl(parsedViewerUrl.href, storeId)) return { status: 'invalid-source' };
  const rawPdf = html.match(/["']downloadPdfUrl["']\s*:\s*["']([^"']+)["']/i)?.[1] ?? null;
  let pdfUrl = null;
  if (rawPdf) {
    try {
      const candidate = new URL(htmlDecode(rawPdf), viewerUrl);
      if (isNettoOfficialPdfUrl(candidate.href)) pdfUrl = candidate.href;
    } catch { /* malformed or untrusted PDF URL */ }
  }
  const description = htmlDecode(metaContent(html, 'description'));
  const validity = readNettoValidity(description, targetDate);
  const pageCount = Number(html.match(/["']numPages["']\s*:\s*(\d+)/i)?.[1]);
  const metadataAvailable = Boolean(pdfUrl) && Number.isInteger(pageCount) && pageCount > 0;
  return {
    status: !metadataAvailable ? 'incomplete-metadata' : validity.status === 'covers-target-date' ? 'available' : validity.status,
    viewerUrl: parsedViewerUrl.href,
    pdfUrl,
    pageCount: Number.isInteger(pageCount) && pageCount > 0 ? pageCount : null,
    validityText: validity.text ?? description,
    validFrom: validity.validFrom,
    validUntil: validity.validUntil,
    validityStatus: validity.status
  };
}

/** Resolve the store-specific issue through the public routing JSON used by Netto's viewer. */
export async function discoverNettoOfficialProspect({ storeId, targetDate, storeUrl = null, loadStorePage = null, fetchImpl = globalThis.fetch } = {}) {
  if (!/^\d+$/.test(String(storeId ?? ''))) throw new Error('Netto storeid fehlt oder ist ungültig.');
  const issueIndexUrl = nettoRoutingIndexUrl(targetDate);
  if (!issueIndexUrl) throw new Error('Netto-Zieldatum ist ungültig.');
  const week = nettoIsoWeek(targetDate);
  const [indexResponse, storePageResponse] = await Promise.all([
    fetchImpl(issueIndexUrl, { signal: AbortSignal.timeout(8000), headers: NETTO_FETCH_HEADERS }).catch(() => null),
    storeUrl ? fetchImpl(storeUrl, { signal: AbortSignal.timeout(8000), headers: NETTO_FETCH_HEADERS }).catch(() => null) : Promise.resolve(null)
  ]);
  let finalIndexUrl;
  try { finalIndexUrl = new URL(indexResponse?.url || issueIndexUrl); } catch { finalIndexUrl = null; }
  let routes;
  const indexValid = indexResponse?.ok && finalIndexUrl?.protocol === 'https:'
    && finalIndexUrl?.hostname === 'scripts.publitas.com'
    && finalIndexUrl?.pathname === `/netto-online/custom-routing/hz${week}.json`;
  if (indexValid) { try { routes = await indexResponse.json(); } catch { routes = null; } }
  let routePath = indexValid ? routes?.[String(storeId)] : null;
  let browserStorePageStatus = null;
  if (typeof routePath !== 'string' || !new RegExp(`^hz${week}_[a-z0-9_]+$`, 'i').test(routePath)) {
    const finalStorePageUrl = storePageResponse?.url || storeUrl;
    if (storeUrl && storePageResponse?.ok && isNettoOfficialStorePageUrl(finalStorePageUrl, storeId)) {
      routePath = discoverNettoStorePageRoute(await storePageResponse.text(), { storeId, targetDate, storeUrl });
    }
  }
  if ((typeof routePath !== 'string' || !new RegExp(`^hz${week}_[a-z0-9_]+$`, 'i').test(routePath))
      && storeUrl && typeof loadStorePage === 'function') {
    try {
      const browserStorePage = await loadStorePage(storeUrl);
      browserStorePageStatus = browserStorePage?.status ?? 'Abruffehler';
      if (browserStorePage?.ok && isNettoOfficialStorePageUrl(browserStorePage.url || storeUrl, storeId)) {
        routePath = discoverNettoStorePageRoute(browserStorePage.html, { storeId, targetDate, storeUrl });
      }
    } catch { browserStorePageStatus = 'Abruffehler'; }
  }
, 'i').test(routePath))
      && indexValid && routes && typeof routes === 'object' && !Array.isArray(routes)
      && !Object.hasOwn(routes, String(storeId))) {
    // Publitas uses the plain weekly issue as its default when a store has no
    // custom route. The viewer must still prove the store id, PDF metadata,
    // page count, and target-date coverage below before this path is accepted.
    routePath = `hz${week}_kisa`;
    usedDefaultWeekRoute = true;
  }
  if (typeof routePath !== 'string' || !new RegExp(`^hz${week}_[a-z0-9_]+import { fetchProspectPdf, readProspectPdfTextPages } from './prospect-pdf.mjs';

const NETTO_PDF_HOSTS = new Set(['view.publitas.com', 'publitas.com']);
const NETTO_VIEWER_HOST = 'wochenprospekt.netto-online.de';
const NETTO_ROUTING_BASE = 'https://scripts.publitas.com/netto-online/custom-routing';
const NETTO_FETCH_HEADERS = {
  accept: 'text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8',
  'accept-language': 'de-DE,de;q=0.9,en;q=0.7',
  'user-agent': 'Mozilla/5.0 (compatible; Vorratskompass-Angebotsfeed/1.0; +https://github.com/bndkxbqf2g-stack/kaufda-parser)'
};

function parseCalendarDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value ?? ''))) return null;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value ? parsed : null;
}

function nettoIsoWeek(value) {
  const date = parseCalendarDate(value);
  if (!date) return null;
  const thursday = new Date(date);
  thursday.setUTCDate(thursday.getUTCDate() + 3 - ((thursday.getUTCDay() + 6) % 7));
  const firstThursday = new Date(Date.UTC(thursday.getUTCFullYear(), 0, 4));
  firstThursday.setUTCDate(firstThursday.getUTCDate() + 3 - ((firstThursday.getUTCDay() + 6) % 7));
  return 1 + Math.round((thursday - firstThursday) / 604800000);
}

export function nettoRoutingIndexUrl(targetDate) {
  const week = nettoIsoWeek(targetDate);
  return week ? `${NETTO_ROUTING_BASE}/hz${week}.json` : null;
}

function isNettoOfficialStorePageUrl(value, storeId) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname === 'www.netto-online.de'
      && new RegExp(`^/filialen/thuengersheim/am-strassacker-1/${storeId}/?$`).test(url.pathname);
  } catch { return false; }
}

/** Extract only current-week viewer links tied to this store from its official store page. */
export function discoverNettoStorePageRoute(html, { storeId, targetDate, storeUrl } = {}) {
  if (!/^\d+$/.test(String(storeId ?? '')) || !nettoIsoWeek(targetDate)) return null;
  let base;
  try { base = new URL(storeUrl); } catch { return null; }
  if (!isNettoOfficialStorePageUrl(base.href, storeId)) return null;
  const week = nettoIsoWeek(targetDate);
  const routes = new Set();
  for (const match of String(html ?? '').matchAll(/\bhref\s*=\s*(["'])(.*?)\1/giu)) {
    try {
      const link = new URL(htmlDecode(match[2]), base);
      if (link.protocol !== 'https:' || link.hostname !== NETTO_VIEWER_HOST
          || link.searchParams.get('storeid') !== String(storeId)) continue;
      const route = link.pathname.match(new RegExp(`^/(hz${week}_[a-z0-9_]+)(?:/page/1)?/?$`, 'i'))?.[1] ?? null;
      if (route) routes.add(route);
    } catch { /* ignore malformed and unrelated links */ }
  }
  return routes.size === 1 ? [...routes][0] : null;
}

function htmlDecode(value) {
  return String(value ?? '')
    .replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'")
    .replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&ndash;', '–')
    .replaceAll('&#x2F;', '/').replaceAll('&#47;', '/');
}

function dateFromNettoParts(day, month, rawYear, fallbackYear) {
  const year = rawYear == null ? fallbackYear : Number(rawYear) < 100 ? 2000 + Number(rawYear) : Number(rawYear);
  const date = new Date(Date.UTC(year, Number(month) - 1, Number(day)));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== Number(month) - 1 || date.getUTCDate() !== Number(day)) return null;
  return date;
}

function readNettoValidity(description, targetDate) {
  const target = parseCalendarDate(targetDate);
  if (!target) return { status: 'invalid-date', validFrom: null, validUntil: null, text: description };
  const year = target.getUTCFullYear();
  const range = /(\d{1,2})\.(\d{1,2})(?:\.(\d{2,4}))?\.?\s*(?:-|–|—|bis)\s*(?:(?:montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag)\s+)?(\d{1,2})\.(\d{1,2})(?:\.(\d{2,4}))?\.?/giu;
  const matches = [];
  for (const match of String(description ?? '').matchAll(range)) {
    const [, fromDay, fromMonth, rawFromYear, untilDay, untilMonth, rawUntilYear] = match;
    for (let candidateYear = year - 1; candidateYear <= year + 1; candidateYear += 1) {
      if (rawFromYear && (Number(rawFromYear) < 100 ? 2000 + Number(rawFromYear) : Number(rawFromYear)) !== candidateYear) continue;
      const validFrom = dateFromNettoParts(fromDay, fromMonth, rawFromYear, candidateYear);
      if (!validFrom) continue;
      const initialUntilYear = rawUntilYear == null
        ? (Number(untilMonth) < Number(fromMonth) || (Number(untilMonth) === Number(fromMonth) && Number(untilDay) < Number(fromDay)) ? candidateYear + 1 : candidateYear)
        : Number(rawUntilYear) < 100 ? 2000 + Number(rawUntilYear) : Number(rawUntilYear);
      const validUntil = dateFromNettoParts(untilDay, untilMonth, rawUntilYear, initialUntilYear);
      if (!validUntil) continue;
      const elapsedDays = (validUntil - validFrom) / 86400000;
      if (elapsedDays < 0 || elapsedDays > 14) continue;
      if (validFrom <= target && validUntil >= target) {
        const precedingWeekday = String(description ?? '').slice(Math.max(0, match.index - 16), match.index)
          .match(/(?:montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag)\s*$/iu)?.[0] ?? '';
        matches.push({ validFrom: validFrom.toISOString().slice(0, 10), validUntil: validUntil.toISOString().slice(0, 10), text: `${precedingWeekday}${match[0]}` });
      }
    }
  }
  const unique = [...new Map(matches.map((item) => [`${item.validFrom}/${item.validUntil}`, item])).values()];
  if (unique.length === 1) return { status: 'covers-target-date', ...unique[0], text: String(description ?? '').slice(0, 500) };
  return { status: unique.length > 1 ? 'ambiguous-validity' : 'target-date-not-listed', validFrom: null, validUntil: null, text: String(description ?? '').slice(0, 500) };
}

function metaContent(html, name) {
  const tag = String(html ?? '').match(new RegExp(`<meta\\b(?=[^>]*\\bname=["']${name}["'])[^>]*>`, 'i'))?.[0];
  return tag?.match(/\bcontent=["']([^"']*)["']/i)?.[1] ?? '';
}

/** Read the dynamic PDF link and visible validity dates from the official Publitas viewer page. */
export function readNettoViewerMetadata(html, viewerUrl, targetDate) {
  let parsedViewerUrl;
  try { parsedViewerUrl = new URL(viewerUrl); } catch { return { status: 'invalid-source' }; }
  const storeId = parsedViewerUrl.searchParams.get('storeid');
  if (typeof html !== 'string' || !isNettoOfficialViewerUrl(parsedViewerUrl.href, storeId)) return { status: 'invalid-source' };
  const rawPdf = html.match(/["']downloadPdfUrl["']\s*:\s*["']([^"']+)["']/i)?.[1] ?? null;
  let pdfUrl = null;
  if (rawPdf) {
    try {
      const candidate = new URL(htmlDecode(rawPdf), viewerUrl);
      if (isNettoOfficialPdfUrl(candidate.href)) pdfUrl = candidate.href;
    } catch { /* malformed or untrusted PDF URL */ }
  }
  const description = htmlDecode(metaContent(html, 'description'));
  const validity = readNettoValidity(description, targetDate);
  const pageCount = Number(html.match(/["']numPages["']\s*:\s*(\d+)/i)?.[1]);
  const metadataAvailable = Boolean(pdfUrl) && Number.isInteger(pageCount) && pageCount > 0;
  return {
    status: !metadataAvailable ? 'incomplete-metadata' : validity.status === 'covers-target-date' ? 'available' : validity.status,
    viewerUrl: parsedViewerUrl.href,
    pdfUrl,
    pageCount: Number.isInteger(pageCount) && pageCount > 0 ? pageCount : null,
    validityText: validity.text ?? description,
    validFrom: validity.validFrom,
    validUntil: validity.validUntil,
    validityStatus: validity.status
  };
}

/** Resolve the store-specific issue through the public routing JSON used by Netto's viewer. */
export async function discoverNettoOfficialProspect({ storeId, targetDate, storeUrl = null, loadStorePage = null, fetchImpl = globalThis.fetch } = {}) {
  if (!/^\d+$/.test(String(storeId ?? ''))) throw new Error('Netto storeid fehlt oder ist ungültig.');
  const issueIndexUrl = nettoRoutingIndexUrl(targetDate);
  if (!issueIndexUrl) throw new Error('Netto-Zieldatum ist ungültig.');
  const week = nettoIsoWeek(targetDate);
  const [indexResponse, storePageResponse] = await Promise.all([
    fetchImpl(issueIndexUrl, { signal: AbortSignal.timeout(8000), headers: NETTO_FETCH_HEADERS }).catch(() => null),
    storeUrl ? fetchImpl(storeUrl, { signal: AbortSignal.timeout(8000), headers: NETTO_FETCH_HEADERS }).catch(() => null) : Promise.resolve(null)
  ]);
  let finalIndexUrl;
  try { finalIndexUrl = new URL(indexResponse?.url || issueIndexUrl); } catch { finalIndexUrl = null; }
  let routes;
  const indexValid = indexResponse?.ok && finalIndexUrl?.protocol === 'https:'
    && finalIndexUrl?.hostname === 'scripts.publitas.com'
    && finalIndexUrl?.pathname === `/netto-online/custom-routing/hz${week}.json`;
  if (indexValid) { try { routes = await indexResponse.json(); } catch { routes = null; } }
  let routePath = indexValid ? routes?.[String(storeId)] : null;
  let browserStorePageStatus = null;
  if (typeof routePath !== 'string' || !new RegExp(`^hz${week}_[a-z0-9_]+$`, 'i').test(routePath)) {
    const finalStorePageUrl = storePageResponse?.url || storeUrl;
    if (storeUrl && storePageResponse?.ok && isNettoOfficialStorePageUrl(finalStorePageUrl, storeId)) {
      routePath = discoverNettoStorePageRoute(await storePageResponse.text(), { storeId, targetDate, storeUrl });
    }
  }
  if ((typeof routePath !== 'string' || !new RegExp(`^hz${week}_[a-z0-9_]+$`, 'i').test(routePath))
      && storeUrl && typeof loadStorePage === 'function') {
    try {
      const browserStorePage = await loadStorePage(storeUrl);
      browserStorePageStatus = browserStorePage?.status ?? 'Abruffehler';
      if (browserStorePage?.ok && isNettoOfficialStorePageUrl(browserStorePage.url || storeUrl, storeId)) {
        routePath = discoverNettoStorePageRoute(browserStorePage.html, { storeId, targetDate, storeUrl });
      }
    } catch { browserStorePageStatus = 'Abruffehler'; }
  }
, 'i').test(routePath)) {
    const storePageStatus = !storeUrl ? 'nicht konfiguriert'
      : !storePageResponse ? 'Abruffehler/Timeout'
        : !storePageResponse.ok ? `HTTP ${storePageResponse.status}`
          : !isNettoOfficialStorePageUrl(storePageResponse.url || storeUrl, storeId) ? 'ungültige Weiterleitung'
            : `HTTP ${storePageResponse.status}, kein eindeutiger aktueller HZ${week}-Link mit storeid ${storeId}`;
    const browserStatus = browserStorePageStatus == null ? '' : `; Browser-Filialseite HTTP ${browserStorePageStatus}`;
    throw new Error(`Weder Netto-Routingindex HZ${week} noch offizielle Filialseite liefern einen eindeutigen aktuellen Prospekt für storeid ${storeId} (Index HTTP ${indexResponse?.status ?? 'Abruffehler'}; Filialseite ${storePageStatus}${browserStatus}).`);
  }
  const viewerUrl = new URL(`/${routePath}/page/1`, `https://${NETTO_VIEWER_HOST}`);
  viewerUrl.searchParams.set('storeid', String(storeId));
  viewerUrl.searchParams.set('_crRouted', '1');
  const viewerResponse = await fetchImpl(viewerUrl.href, { signal: AbortSignal.timeout(30000), headers: NETTO_FETCH_HEADERS });
  const finalViewerUrl = new URL(viewerResponse.url || viewerUrl.href);
  if (!viewerResponse.ok || !isNettoOfficialViewerUrl(finalViewerUrl.href, storeId)
      || finalViewerUrl.pathname !== `/${routePath}/page/1`) {
    throw new Error(`Netto-Prospektviewer HZ${week} antwortete mit HTTP ${viewerResponse.status}.`);
  }
  const metadata = readNettoViewerMetadata(await viewerResponse.text(), viewerResponse.url || viewerUrl.href, targetDate);
  if (metadata.status !== 'available') throw new Error(`Netto-Prospekt HZ${week} ist für ${targetDate} nicht eindeutig bestätigt (${metadata.status}).`);
  return {
    ...metadata,
    storeId: String(storeId),
    issueIndexUrl,
    issuePath: routePath,
    targetDate,
    sourceMode: routes?.[String(storeId)] === routePath ? 'netto-official-routing'
      : usedDefaultWeekRoute ? 'netto-official-default-week'
        : 'netto-official-store-page'
  };
}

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
    || /^gekühlt[,\s]+versch\.?\s*sorten$/i.test(text)
    || /^(?:xxl|sparen|einzelkisten-?)$/i.test(text)
    || /^(?:–|-)?\s*\d+%/.test(text)
    || /^(?:artikel\s+mit\s+diesem\s+hinweis|preise?\s*\(|zzgl\.|konkrete\s+angaben|\*?erhältlich\s+bei\s+netto|\(nicht\s+in\s+allen\s+sorten\)|(?:app:\s*)?\d+(?:[,.]\d+)?\s*\/\s*(?:kg|g|l|ml|cl)|einzelkisten\s*preis:|preis:|pro\s+kiste$)/i.test(text)
    || /^\d+(?:[,.]\d+)?\s*(?:kg|g|ml|l|cl|liter)\b/i.test(text);
}

function productAndPack(page, anchor, {
  restrictX = true,
  ignoreRegionOverlayLabels = false,
  ignoreNameLines = [],
  includeUnitOnlyPiece = false
} = {}) {
  const items = Array.isArray(page?.items) ? page.items : [];
  const height = Number(page.height ?? 0);
  const width = Number(page.width ?? 0);
  const region = items.filter((item) => {
    const text = itemText(item);
    if (!/[\p{L}]/u.test(text) || /^\d{1,2}[.,]\s*\d{2}(?:\s*€)?$/.test(text)) return false;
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
  const isPackCandidate = (text) => /\b\d+(?:[,.]\d+)?\s*(?:kg|g|ml|l|cl|liter)\b/i.test(text)
    || (includeUnitOnlyPiece && /^stück$/i.test(text));
  const packCandidate = candidates
    .filter((item) => isPackCandidate(item.text))
    .sort((a, b) => Math.abs(a.top - anchor.top) - Math.abs(b.top - anchor.top))[0];
  const pack = packCandidate?.text ?? null;
  const nameTokens = candidates
    .filter((item) => !isPackCandidate(item.text))
    .filter((item) => !isUnitPriceLine(item.text))
    .filter((item) => !genericNettoLine(item.text))
    .filter((item) => !ignoreRegionOverlayLabels || !/^dauertiefpreis$/i.test(item.text))
    .filter((item) => !ignoreNameLines.some((line) => normalizeNettoText(item.text) === normalizeNettoText(line)))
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

function isUnitPriceLine(text) {
  return /^\(?\s*(?:app:\s*)?\d+(?:[,.]\d+)?(?:\s*[–-]\s*\d+(?:[,.]\d+)?)?\s*\/\s*(?:kg|g|l|ml|cl)\s*\)?$/i.test(text);
}

function normalizeNettoText(text) {
  return String(text ?? '').normalize('NFC').replace(/\s+/g, ' ').trim().toLocaleLowerCase('de-DE');
}

function groupPriceRows(anchors, tolerance = 24) {
  const rows = [];
  for (const anchor of [...anchors].sort((a, b) => a.top - b.top || a.x - b.x)) {
    let row = rows.find((candidate) => Math.abs(candidate.top - anchor.top) <= tolerance);
    if (!row) {
      row = { top: anchor.top, anchors: [] };
      rows.push(row);
    }
    row.anchors.push(anchor);
    row.top = row.anchors.reduce((sum, item) => sum + item.top, 0) / row.anchors.length;
  }
  return rows;
}

function productBlocksForRow(page, row) {
  const height = Number(page.height ?? 0);
  const items = (page.items ?? []).map((item) => ({
    item,
    text: itemText(item),
    x: Number(item.x ?? 0),
    top: itemTop(item, height)
  })).filter(({ text, top }) => {
    if (!/[\p{L}]/u.test(text) || genericNettoLine(text) || isUnitPriceLine(text)) return false;
    if (/\b\d+(?:[,.]\d+)?\s*(?:kg|g|ml|l|cl)\b/i.test(text)) return false;
    return Math.abs(top - row.top) <= 70;
  }).sort((a, b) => a.x - b.x || a.top - b.top);

  const blocks = [];
  for (const token of items) {
    let block = blocks.find((candidate) => Math.abs(candidate.x - token.x) <= 18
      && Math.abs(token.top - candidate.lastTop) <= 18);
    if (!block) {
      block = { x: token.x, lastTop: token.top, tokens: [] };
      blocks.push(block);
    }
    block.tokens.push(token);
    block.lastTop = token.top;
  }
  return blocks.map((block) => {
    const nameTokens = block.tokens.sort((a, b) => a.top - b.top);
    const packCandidates = (page.items ?? []).map((item) => ({
      text: itemText(item),
      x: Number(item.x ?? 0),
      top: itemTop(item, height)
    })).filter((candidate) => {
      if (!/\b\d+(?:[,.]\d+)?\s*(?:kg|g|ml|l|cl)\b/i.test(candidate.text) || isUnitPriceLine(candidate.text)) return false;
      return Math.abs(candidate.x - block.x) <= 24 && Math.abs(candidate.top - row.top) <= 105;
    }).sort((a, b) => Math.abs(a.x - block.x) - Math.abs(b.x - block.x)
      || Math.abs(a.top - row.top) - Math.abs(b.top - row.top));
    return {
      x: block.x,
      top: nameTokens[0]?.top ?? row.top,
      name: nameTokens.map((token) => token.text).join(' '),
      pack: packCandidates[0]?.text ?? null
    };
  }).sort((a, b) => a.x - b.x || a.top - b.top);
}

function bindNettoPageCards(page, anchors) {
  const bound = new Map();
  for (const row of groupPriceRows(anchors)) {
    const products = productBlocksForRow(page, row);
    const sortedAnchors = [...row.anchors].sort((a, b) => a.x - b.x);
    // A row with a different number of product blocks and price anchors is
    // ambiguous. Keep it review-only instead of shifting neighboring cards.
    if (products.length !== sortedAnchors.length) {
      for (const anchor of sortedAnchors) bound.set(anchor, { name: null, pack: null });
      continue;
    }
    sortedAnchors.forEach((anchor, index) => {
      bound.set(anchor, { name: products[index].name, pack: products[index].pack });
    });
  }
  return bound;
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
  const pricePage = regionSpec.priceRegion
    ? { ...page, items: cardRegionItems(page, regionSpec.priceRegion) }
    : regionalPage;
  const anchors = priceAnchors(pricePage);
  const anchor = anchors.length === 1
    ? anchors[0]
    : Array.isArray(regionSpec.contextAnchor) && regionSpec.contextAnchor.length === 2
      ? { value: null, x: Number(regionSpec.contextAnchor[0]), top: Number(regionSpec.contextAnchor[1]), item: null }
      : null;
  const nameAnchor = Array.isArray(regionSpec.nameAnchor) && regionSpec.nameAnchor.length === 2
    ? { ...anchor, x: Number(regionSpec.nameAnchor[0]), top: Number(regionSpec.nameAnchor[1]) }
    : anchor;
  const { name, pack: detectedPack } = nameAnchor ? productAndPack(regionalPage, nameAnchor, {
    restrictX: false,
    ignoreRegionOverlayLabels: regionSpec.ignoreRegionOverlayLabels === true,
    ignoreNameLines: regionSpec.ignoreNameLines ?? [],
    includeUnitOnlyPiece: regionSpec.includeUnitOnlyPiece === true
  }) : { name: null, pack: null };
  const pack = typeof regionSpec.expectedPack === 'string'
    && regionalPage.items.some((item) => itemText(item) === regionSpec.expectedPack)
    ? regionSpec.expectedPack
    : detectedPack;
  const expectedProductVisible = Array.isArray(regionSpec.expectedProductParts)
    && regionSpec.expectedProductParts.every((part) => regionalPage.items.some((item) => normalizeNettoText(itemText(item)).includes(normalizeNettoText(part))));
  const product = expectedProductVisible || regionSpec.expectedProductFromVisual === true
    ? regionSpec.expectedProduct
    : name?.replace(/-\s+/g, '-') ?? null;
  const priceLabels = regionSpec.extractDauertiefpreisLabel === true
    ? regionalPage.items.map(itemText).filter((text) => /^dauertiefpreis$/i.test(text))
    : [];
  const unitPricePage = regionSpec.unitPriceRegion
    ? { ...page, items: cardRegionItems(page, regionSpec.unitPriceRegion) }
    : regionalPage;
  const unitPriceLines = unitPricePage.items.map(itemText).filter((text) => isUnitPriceLine(text) && !/^\(?\s*app:/i.test(text));
  const loyaltyUnitPricePage = regionSpec.loyaltyUnitPriceRegion
    ? { ...page, items: cardRegionItems(page, regionSpec.loyaltyUnitPriceRegion) }
    : null;
  const loyaltyUnitPriceLines = loyaltyUnitPricePage?.items.map(itemText).filter(isUnitPriceLine) ?? [];
  const regionPrice = (region) => {
    if (!Array.isArray(region)) return null;
    const regionAnchors = priceAnchors({ ...page, items: cardRegionItems(page, region) });
    return regionAnchors.length === 1 ? regionAnchors[0].value : null;
  };
  const loyaltyPrice = regionPrice(regionSpec.loyaltyPriceRegion);
  const previousPrice = regionPrice(regionSpec.previousPriceRegion);
  const discountAmount = regionPrice(regionSpec.discountAmountRegion);
  const priceDetails = regionSpec.priceDetails ?? (Number.isFinite(previousPrice) && Number.isFinite(discountAmount) && Number.isFinite(anchor?.value)
    ? { currentPrice: anchor.value, previousPrice, discountAmount, type: 'discount-with-previous' }
    : Number.isFinite(previousPrice)
      ? { currentPrice: anchor?.value ?? null, previousPrice, discountAmount: null, type: 'offer-with-previous' }
      : null);
  return {
    cardId: regionSpec.cardId ?? `netto-pdf:${page.pageNumber}:${regionSpec.index ?? 1}`,
    name: product,
    product,
    productDescription: regionSpec.productDescription ?? null,
    packSizeText: pack,
    packSize: pack,
    price: anchor?.value ?? null,
    ...(priceDetails ? { priceDetails } : {}),
    ...(Number.isFinite(previousPrice) ? { basePrice: previousPrice } : {}),
    ...(Number.isFinite(loyaltyPrice) ? { loyaltyPrice, loyaltyProgram: 'Netto App', loyaltyActivationRequired: false } : {}),
    ...(regionSpec.minimumPurchaseQuantity != null ? { minimumPurchaseQuantity: regionSpec.minimumPurchaseQuantity } : {}),
    ...(regionSpec.minimumPurchaseUnit ? { minimumPurchaseUnit: regionSpec.minimumPurchaseUnit } : {}),
    ...(regionSpec.minimumPurchaseText ? { minimumPurchaseText: regionSpec.minimumPurchaseText } : {}),
    ...(regionSpec.purchaseLimitText ? { purchaseLimitText: regionSpec.purchaseLimitText } : {}),
    priceLabel: priceLabels.length === 1 ? priceLabels[0] : null,
    unitPriceText: unitPriceLines.length === 1 ? unitPriceLines[0] : null,
    loyaltyUnitPriceText: loyaltyUnitPriceLines.length === 1 ? loyaltyUnitPriceLines[0] : null,
    source: 'netto-official-prospect-pdf',
    sourcePage: nettoOfficialPageUrl(options.sourceUrl, page.pageNumber),
    sourcePageNumber: page.pageNumber,
    sourceId: regionSpec.cardId ?? `pdf-page-${page.pageNumber}-card-${regionSpec.index ?? 1}`,
    validityText: regionSpec.validityText ?? options.validityText ?? null,
    validFrom: regionSpec.validFrom ?? options.validFrom ?? null,
    validUntil: regionSpec.validUntil ?? options.validUntil ?? null,
    bindingStatus: 'needs-review',
    bindingReason: anchors.length !== 1 && !regionSpec.priceRegion ? 'Kartenregion enthält keinen eindeutig einzelnen Aktionspreis.' : (!name || !pack ? 'Produkt- oder Packungsbeleg fehlt innerhalb derselben Kartenregion.' : 'Kartenbindung ist belegt, bleibt bis zur Workflowintegration prüfpflichtig.')
  };
}

const VERIFIED_NETTO_PAGE_4_AUDIT = Object.freeze({
  pdfSha256: '419c356ad8038c7016f317c86e1af51b1ada747c0e11e82f7775bec42010236a',
  viewerPath: '/hz50_kisa_grp66c5ff1088d6943c381e/page/1',
  cards: Object.freeze([
    ['netto-hz50-p4-lemons', 'Zitronen', 'Italien/Spanien, Kl. I', '500 g Netz', 1.11, null, '(2.22 / kg)', 1.49]
  ])
});

const VERIFIED_NETTO_PAGE_10_AUDIT = Object.freeze({
  pdfSha256: '0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c',
  cards: Object.freeze([
    ['netto-p10-haehnchen-minutensteaks', 'Hähnchen-Minutensteaks', 'in Tomate-Paprika-Pfeffer-Marinade', '400 g', 4.99, 'Dauertiefpreis', '(12.48 / kg)'],
    ['netto-p10-schweine-nackensteaks', 'Schweine-Nackensteaks', 'versch. mariniert', '600 g', 4.49, 'Dauertiefpreis', '(7.48 / kg)'],
    ['netto-p10-schnittbroetchen', 'Schnittbrötchen', null, 'Stück', 0.19, 'Dauertiefpreis', null],
    ['netto-p10-bratwurst-gebrueht', 'Bratwurst gebrüht', null, '540 g', 3.79, 'Dauertiefpreis', '(7.02 / kg)'],
    ['netto-p10-gefluegelbratwurst', 'Geflügelbratwurst', null, '400 g', 3.69, 'Dauertiefpreis', '(9.23 / kg)']
  ])
});

const VERIFIED_NETTO_PAGE_4_REGIONS = Object.freeze([
  {
    cardId: 'netto-hz50-p4-lemons',
    region: [370, 330, 566, 390],
    priceRegion: [485, 335, 545, 370],
    previousPriceRegion: [510, 373, 560, 390],
    unitPriceRegion: [375, 377, 450, 390],
    nameAnchor: [405, 355],
    expectedProductParts: ['Zitronen', 'Italien/Spanien', '500 g Netz'],
    expectedProduct: 'Zitronen',
    productDescription: 'Italien/Spanien, Kl. I',
    priceDetails: { currentPrice: 1.11, previousPrice: 1.49, discountAmount: 0.38, type: 'discount-with-previous' }
  }
]);

const VERIFIED_NETTO_HZ51_AUDIT = Object.freeze({
  pdfSha256: '9863c53fc6c53020b6b873dbe46d1fce9dbe2c379c643ea9b49163b36d2b56ba',
  viewerPath: '/hz51_kisa_grp41cf6dc376b0bf1c037b/page/1',
  cardsByPage: Object.freeze({
    4: Object.freeze([
      ['hz51-p4-strawberries', 'Erdbeeren', 'Griechenland/Ägypten, Kl. I', '250 g Schale', 2.99, 3.79, '(11.96 / kg)'],
      ['hz51-p4-bananas', 'Chiquita Bananen', 'Costa Rica/Ecuador', '1 kg', 1.99, 2.49, null],
      ['hz51-p4-grapes', 'Trauben hell', 'Brasilien/Südafrika, Kl. I; kernlos', '500 g Schale', 2.22, 2.69, '(4.44 / kg)'],
      ['hz51-p4-red-kiwi', 'Jingold Kiwi rot', null, '3er Schale', 1.69, null, null],
      ['hz51-p4-clementines', 'Clementinen', 'Italien/Spanien, Kl. I', '1 kg Netz', 1.49, 1.99, null],
      ['hz51-p4-tomatoes', 'Minipflaumentomaten', 'Marokko/Spanien, Kl. I', '500 g Schale', 1.79, 2.49, '(3.58 / kg)'],
      ['hz51-p4-lemons', 'Bio Zitronen', 'Italien/Spanien, Kl. II', '500 g Netz', 1.11, 1.59, '(2.22 / kg)']
    ]),
    5: Object.freeze([
      ['hz51-p5-cucumbers', 'Bio Gurken', 'Bulgarien/Spanien, Kl. II', 'Stück', 0.88, 0.99, null],
      ['hz51-p5-mushrooms', 'Champignons weiß', 'Niederlande/Polen, Kl. I', '400 g Schale', 1.69, 1.99, '(4.23 / kg)'],
      ['hz51-p5-broccoli', 'Brokkoli', 'Italien/Spanien, Kl. I', '500 g Schale', 1.29, null, '(2.58 / kg)'],
      ['hz51-p5-apples', 'Äpfel rot', 'Deutschland, Kl. II', '2 kg Beutel', 2.49, 2.99, '(1.25 / kg)'],
      ['hz51-p5-carrots', 'Möhren', 'Deutschland, Kl. I', '2 kg Beutel', 1.19, 1.79, '(0.60 / kg)'],
      ['hz51-p5-onions', 'Zwiebeln', 'Deutschland, Kl. II', '5 kg Sack', 3.99, 4.99, '(0.80 / kg)']
    ])
  }),
  dailyCardsByPage: Object.freeze({
    6: Object.freeze([
      ['hz51-p6-hokkaido-pumpkin', 'Speisekürbis Hokkaido', 'Deutschland, Kl. I', '1 kg lose', 0.88, 1.29, '2026-12-15', '2026-12-15']
    ]),
    7: Object.freeze([
      ['hz51-p7-avocado', 'Avocado', 'Kolumbien/Marokko, Kl. I, Sorte: Siehe Verpackung', '1 kg Netz', 2.99, 3.99, '2026-12-16', '2026-12-16']
    ])
  })
});

const VERIFIED_NETTO_HZ51_PAGE_4_REGIONS = Object.freeze([
  { cardId: 'hz51-p4-strawberries', region: [0, 330, 375, 395], priceRegion: [300, 340, 370, 370], previousPriceRegion: [345, 373, 375, 392], unitPriceRegion: [15, 377, 90, 392], nameAnchor: [60, 350], expectedProductParts: ['Erdbeeren'], expectedProduct: 'Erdbeeren', productDescription: 'Griechenland/Ägypten, Kl. I' },
  { cardId: 'hz51-p4-bananas', region: [375, 140, 566, 215], priceRegion: [485, 160, 545, 190], previousPriceRegion: [520, 198, 555, 215], nameAnchor: [410, 185], expectedProductParts: ['Chiquita Bananen'], expectedProduct: 'Chiquita Bananen', productDescription: 'Costa Rica/Ecuador' },
  { cardId: 'hz51-p4-grapes', region: [375, 220, 566, 390], priceRegion: [485, 340, 545, 370], previousPriceRegion: [520, 375, 555, 390], unitPriceRegion: [485, 310, 545, 325], nameAnchor: [510, 285], expectedProductParts: ['Trauben hell'], expectedProduct: 'Trauben hell', productDescription: 'Brasilien/Südafrika, Kl. I; kernlos' },
  { cardId: 'hz51-p4-red-kiwi', region: [0, 515, 375, 575], priceRegion: [300, 520, 370, 550], nameAnchor: [65, 545], expectedProductParts: ['Jingold Kiwi rot'], expectedProduct: 'Jingold Kiwi rot', expectedPack: '3er Schale' },
  { cardId: 'hz51-p4-clementines', region: [375, 500, 566, 580], priceRegion: [485, 515, 545, 545], previousPriceRegion: [525, 555, 555, 575], nameAnchor: [405, 545], expectedProductParts: ['Clementinen'], expectedProduct: 'Clementinen', productDescription: 'Italien/Spanien, Kl. I' },
  { cardId: 'hz51-p4-tomatoes', region: [0, 680, 375, 755], priceRegion: [300, 695, 370, 725], previousPriceRegion: [345, 733, 375, 755], unitPriceRegion: [15, 735, 90, 752], nameAnchor: [70, 700], expectedProductParts: ['Minipflaumento', 'maten'], expectedProduct: 'Minipflaumentomaten', productDescription: 'Marokko/Spanien, Kl. I' },
  { cardId: 'hz51-p4-lemons', region: [375, 680, 566, 755], priceRegion: [485, 695, 545, 725], previousPriceRegion: [525, 733, 555, 755], unitPriceRegion: [375, 733, 450, 752], nameAnchor: [410, 715], expectedProductParts: ['Bio Zitronen'], expectedProduct: 'Bio Zitronen', productDescription: 'Italien/Spanien, Kl. II' }
]);

const VERIFIED_NETTO_HZ51_PAGE_5_REGIONS = Object.freeze([
  { cardId: 'hz51-p5-cucumbers', region: [0, 140, 195, 220], priceRegion: [120, 160, 190, 185], previousPriceRegion: [165, 195, 195, 215], nameAnchor: [40, 180], expectedProductParts: ['Bio Gurken'], expectedProduct: 'Bio Gurken', productDescription: 'Bulgarien/Spanien, Kl. II', includeUnitOnlyPiece: true },
  { cardId: 'hz51-p5-mushrooms', region: [195, 140, 375, 215], priceRegion: [310, 160, 370, 185], previousPriceRegion: [350, 197, 375, 215], unitPriceRegion: [195, 198, 280, 215], nameAnchor: [230, 180], expectedProductParts: ['Champignons weiß'], expectedProduct: 'Champignons weiß', productDescription: 'Niederlande/Polen, Kl. I' },
  { cardId: 'hz51-p5-broccoli', region: [375, 140, 566, 215], priceRegion: [485, 160, 545, 185], unitPriceRegion: [375, 198, 460, 215], nameAnchor: [410, 180], expectedProductParts: ['Brokkoli'], expectedProduct: 'Brokkoli', productDescription: 'Italien/Spanien, Kl. I' },
  { cardId: 'hz51-p5-apples', region: [285, 410, 566, 480], priceRegion: [480, 425, 545, 455], previousPriceRegion: [520, 463, 555, 480], unitPriceRegion: [285, 463, 365, 480], nameAnchor: [320, 445], expectedProductParts: ['Äpfel rot'], expectedProduct: 'Äpfel rot', productDescription: 'Deutschland, Kl. II' },
  { cardId: 'hz51-p5-carrots', region: [15, 650, 285, 755], priceRegion: [225, 685, 280, 720], previousPriceRegion: [260, 725, 285, 755], unitPriceRegion: [15, 728, 85, 748], nameAnchor: [60, 700], expectedProductParts: ['Möhren'], expectedProduct: 'Möhren', productDescription: 'Deutschland, Kl. I' },
  { cardId: 'hz51-p5-onions', region: [285, 650, 566, 755], priceRegion: [480, 685, 540, 720], previousPriceRegion: [520, 725, 555, 755], unitPriceRegion: [285, 728, 365, 750], nameAnchor: [330, 710], expectedProductParts: ['Zwiebeln'], expectedProduct: 'Zwiebeln', productDescription: 'Deutschland, Kl. II' }
]);

const VERIFIED_NETTO_HZ51_DAILY_REGIONS = Object.freeze({
  6: Object.freeze([
    {
      cardId: 'hz51-p6-hokkaido-pumpkin', region: [0, 620, 566, 755],
      priceRegion: [405, 620, 540, 705], previousPriceRegion: [505, 715, 545, 750],
      nameAnchor: [30, 710], expectedProductParts: ['Speisekürbis Hokkaido'],
      expectedProduct: 'Speisekürbis Hokkaido', productDescription: 'Deutschland, Kl. I',
      expectedPack: '1 kg lose', requiredPageText: 'Dienstag, 15.12.2026',
      validityText: 'Dienstag, 15.12.2026', validFrom: '2026-12-15', validUntil: '2026-12-15'
    }
  ]),
  7: Object.freeze([
    {
      cardId: 'hz51-p7-avocado', region: [0, 620, 566, 755],
      priceRegion: [405, 620, 540, 705], previousPriceRegion: [495, 715, 540, 750],
      nameAnchor: [30, 700], expectedProductParts: ['Avocado'],
      expectedProduct: 'Avocado', productDescription: 'Kolumbien/Marokko, Kl. I, Sorte: Siehe Verpackung',
      expectedPack: '1 kg Netz', requiredPageText: 'Mittwoch, 16.12.2026',
      validityText: 'Mittwoch, 16.12.2026', validFrom: '2026-12-16', validUntil: '2026-12-16'
    }
  ])
});

const VERIFIED_NETTO_PAGE_10_REGIONS = Object.freeze([
  { cardId: 'netto-p10-haehnchen-minutensteaks', region: [365, 30, 566, 320], ignoreRegionOverlayLabels: true, extractDauertiefpreisLabel: true, productDescription: 'in Tomate-Paprika-Pfeffer-Marinade' },
  { cardId: 'netto-p10-schweine-nackensteaks', region: [365, 315, 566, 565], ignoreRegionOverlayLabels: true, extractDauertiefpreisLabel: true, productDescription: 'versch. mariniert' },
  { cardId: 'netto-p10-schnittbroetchen', region: [0, 565, 210, 758], ignoreRegionOverlayLabels: true, extractDauertiefpreisLabel: true, includeUnitOnlyPiece: true },
  { cardId: 'netto-p10-bratwurst-gebrueht', region: [210, 565, 370, 758], ignoreRegionOverlayLabels: true, extractDauertiefpreisLabel: true },
  { cardId: 'netto-p10-gefluegelbratwurst', region: [370, 565, 566, 758], ignoreRegionOverlayLabels: true, extractDauertiefpreisLabel: true }
]);

const VERIFIED_NETTO_PAGE_1_REGIONS = Object.freeze([
  { cardId: 'netto-p1-haehnchen-brustfilet', region: [0, 150, 210, 310], ignoreRegionOverlayLabels: true, ignoreNameLines: ['XXL', 'SPAREN'], productDescription: 'mager', previousPriceRegion: [180, 246, 210, 265], priceDetails: { currentPrice: 7.99, previousPrice: 9.99, discountAmount: 2, type: 'discount-with-previous' } },
  { cardId: 'netto-p1-milka-weihnachtsmann', region: [210, 320, 290, 450], ignoreRegionOverlayLabels: true, productDescription: 'versch. Sorten', previousPriceRegion: [250, 422, 287, 445], loyaltyPriceRegion: [300, 345, 380, 440], loyaltyUnitPriceRegion: [215, 360, 280, 380], priceDetails: { currentPrice: 0.95, previousPrice: 1.89, discountAmount: 0.94, type: 'discount-with-previous' } },
  { cardId: 'netto-p1-jacobs-kroenung', region: [375, 310, 465, 450], ignoreRegionOverlayLabels: true, ignoreNameLines: ['Kaffee gemahlen oder ganze', 'Bohnen, versch. Sorten'], productDescription: 'Kaffee gemahlen oder ganze Bohnen, versch. Sorten', previousPriceRegion: [420, 425, 460, 445], loyaltyPriceRegion: [465, 340, 550, 440], loyaltyUnitPriceRegion: [380, 360, 450, 380], priceDetails: { currentPrice: 5.49, previousPrice: 9.99, discountAmount: 4.5, type: 'discount-with-previous' } },
  { cardId: 'netto-p1-kiwi-gruen', region: [0, 400, 210, 450], ignoreRegionOverlayLabels: true, ignoreNameLines: ['Griechenland/Italien, Kl. I'], productDescription: 'Griechenland/Italien, Kl. I', includeUnitOnlyPiece: true, previousPriceRegion: [180, 430, 210, 450], priceDetails: { currentPrice: 0.12, previousPrice: 0.44, discountAmount: 0.32, type: 'discount-with-previous' } },
  { cardId: 'netto-p1-milram-kaesescheiben', region: [100, 445, 161, 575], nameAnchor: [145, 455], expectedProduct: 'Milram Käsescheiben', expectedProductParts: ['Milram', 'Käsescheiben'], ignoreRegionOverlayLabels: true, ignoreNameLines: ['gekühlt, versch.', 'Sorten'], productDescription: 'gekühlt, versch. Sorten', previousPriceRegion: [120, 575, 145, 600], loyaltyPriceRegion: [160, 525, 205, 585], loyaltyUnitPriceRegion: [128, 510, 200, 525], priceDetails: { currentPrice: 1.29, previousPrice: 2.59, discountAmount: 1.3, type: 'discount-with-previous' } },
  { cardId: 'netto-p1-hasseroder-premium-pils', region: [420, 450, 566, 580], priceRegion: [480, 516, 550, 550], nameAnchor: [440, 454], unitPriceRegion: [430, 500, 480, 510], previousPriceRegion: [520, 548, 550, 562], discountAmountRegion: [505, 480, 540, 495], minimumPurchaseQuantity: 2, minimumPurchaseUnit: 'Kiste', minimumPurchaseText: '2 für', purchaseLimitText: 'max. 4 Kisten', ignoreNameLines: ['pro Kiste'] },
  { cardId: 'netto-p1-toffifee', region: [480, 620, 566, 760], ignoreRegionOverlayLabels: true, productDescription: 'versch. Sorten', previousPriceRegion: [525, 760, 555, 790], priceDetails: { currentPrice: 0.88, previousPrice: 1.49, discountAmount: 0.61, type: 'discount-with-previous' } }
]);

const VERIFIED_NETTO_PAGE_2_AUDIT = Object.freeze({
  pdfSha256: '0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c',
  cards: Object.freeze([
    ['netto-p2-kinder-marken-coupon', 'Kinder Markenartikel', '30% sparen; Preise laut Etikett; weitere Bedingungen nicht vollständig auf der Prospektseite', null, null, null, null, null, null, null, '2026-11-30', '2026-12-05'],
    ['netto-p2-paprika-rot', 'Paprika rot', 'Spanien/ Marokko, Kl. I', '500 g', 1.69, 1.99, 0.3, 1.29, '(App: 2.58 / kg)', '(3.38 / kg)', '2026-11-30', '2026-12-05'],
    ['netto-p2-meggle-feine-butter', 'Meggle Feine Butter oder Streichzart', 'gekühlt', '250 g', 0.99, 2.59, 1.6, null, null, '(3.96 / kg)', '2026-11-30', '2026-12-05'],
    ['netto-p2-dr-oetker-ofenfrische', 'Dr. Oetker Pizza – Die Ofenfrische', 'tiefgekühlt, versch. Sorten', '390 g – 410 g', 1.99, 3.69, 1.7, null, null, '(4.85 – 5.10 / kg)', '2026-11-30', '2026-12-05'],
    ['netto-p2-knorr-fix', 'Knorr Fix', 'versch. Sorten', '32 g – 100 g', 0.44, 1.19, 0.75, null, null, '(4.40 – 13.75 / kg)', '2026-11-30', '2026-12-05'],
    ['netto-p2-sodastream-cylinder', 'Alcojet Tauschzylinder oder CQC Tauschzylinder', 'Tauschzylinder; Preis-/Variantenbindung nicht eindeutig', null, null, null, null, null, null, null, '2026-11-30', '2026-12-05'],
    ['netto-p2-rotkaeppchen-sekt', 'Rotkäppchen Sekt oder alkoholfrei', 'versch. Sorten', '0,2 Liter', 0.99, 1.69, 0.7, null, null, '(4.95 / l)', '2026-11-30', '2026-12-05']
  ]),
  verifiedOfferIds: Object.freeze([
    'netto-p2-paprika-rot', 'netto-p2-meggle-feine-butter', 'netto-p2-dr-oetker-ofenfrische',
    'netto-p2-knorr-fix', 'netto-p2-rotkaeppchen-sekt'
  ])
});

const VERIFIED_NETTO_PAGE_2_REGIONS = Object.freeze([
  { cardId: 'netto-p2-kinder-marken-coupon', region: [0, 50, 195, 180], contextAnchor: [80, 100], expectedProduct: 'Kinder Markenartikel', expectedProductFromVisual: true, productDescription: '30% sparen; Preise laut Etikett; weitere Bedingungen nicht vollständig auf der Prospektseite' },
  { cardId: 'netto-p2-paprika-rot', region: [195, 190, 270, 265], priceRegion: [445, 225, 480, 250], nameAnchor: [225, 210], expectedProduct: 'Paprika rot', expectedProductParts: ['Paprika rot'], productDescription: 'Spanien/ Marokko, Kl. I', priceDetails: { currentPrice: 1.69, previousPrice: 1.99, discountAmount: 0.3, type: 'discount-with-previous' }, loyaltyPriceRegion: [500, 205, 545, 242], loyaltyUnitPriceRegion: [200, 248, 270, 265] },
  { cardId: 'netto-p2-meggle-feine-butter', region: [195, 320, 270, 390], priceRegion: [480, 330, 545, 365], nameAnchor: [225, 330], expectedProduct: 'Meggle Feine Butter oder Streichzart', expectedProductParts: ['Meggle Feine', 'Streichzart'], productDescription: 'gekühlt', priceDetails: { currentPrice: 0.99, previousPrice: 2.59, discountAmount: 1.6, type: 'discount-with-previous' } },
  { cardId: 'netto-p2-dr-oetker-ofenfrische', region: [300, 425, 380, 505], priceRegion: [310, 510, 365, 545], nameAnchor: [330, 435], expectedProduct: 'Dr. Oetker Pizza – Die Ofenfrische', expectedProductParts: ['Dr. Oetker', 'Ofenfrische'], productDescription: 'tiefgekühlt, versch. Sorten', priceDetails: { currentPrice: 1.99, previousPrice: 3.69, discountAmount: 1.7, type: 'discount-with-previous' } },
  { cardId: 'netto-p2-knorr-fix', region: [375, 500, 455, 575], priceRegion: [480, 510, 545, 545], nameAnchor: [400, 525], expectedProduct: 'Knorr Fix', expectedProductParts: ['Knorr Fix'], productDescription: 'versch. Sorten', priceDetails: { currentPrice: 0.44, previousPrice: 1.19, discountAmount: 0.75, type: 'discount-with-previous' } },
  { cardId: 'netto-p2-sodastream-cylinder', region: [195, 640, 270, 705], contextAnchor: [225, 680], expectedProduct: 'Alcojet Tauschzylinder oder CQC Tauschzylinder', expectedProductFromVisual: true, productDescription: 'Tauschzylinder; Preis-/Variantenbindung nicht eindeutig' },
  { cardId: 'netto-p2-rotkaeppchen-sekt', region: [480, 610, 566, 685], priceRegion: [485, 690, 545, 725], nameAnchor: [500, 625], expectedProduct: 'Rotkäppchen Sekt oder alkoholfrei', expectedProductParts: ['Rotkäppchen', 'alkoholfrei'], productDescription: 'versch. Sorten', priceDetails: { currentPrice: 0.99, previousPrice: 1.69, discountAmount: 0.7, type: 'discount-with-previous' } }
]);

const VERIFIED_NETTO_PAGE_3_AUDIT = Object.freeze({
  pdfSha256: '0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c',
  cards: Object.freeze([
    ['netto-p3-schloss-bier-q1', 'Schloss Bier', 'versch. Sorten; zzgl. Pfand 1,50 € pro Six-Pack', '6 x 0,5 Liter', 2.39, null, null, '(0.80 / l)', null, null, null, '2026-11-30', '2026-12-05'],
    ['netto-p3-schloss-bier-q2', 'Schloss Bier', 'versch. Sorten; ab 2 Six-Packs je; zzgl. Pfand 1,50 € pro Six-Pack', '6 x 0,5 Liter', 2.29, null, null, '(0.76 / l)', 2, 'Six-Packs', 'ab 2 Six-Packs je', '2026-11-30', '2026-12-05'],
    ['netto-p3-schloss-bier-q3', 'Schloss Bier', 'versch. Sorten; ab 3 Six-Packs je; zzgl. Pfand 1,50 € pro Six-Pack', '6 x 0,5 Liter', 2.19, null, null, '(0.73 / l)', 3, 'Six-Packs', 'ab 3 Six-Packs je', '2026-11-30', '2026-12-05'],
    ['netto-p3-albi-saft-q2', 'albi Saft oder Nektar', 'versch. Sorten', '1 Liter', 1.69, 2.49, 0.8, '(1.69 / l)', 2, 'Packungen', 'ab 2 Packungen je', '2026-11-30', '2026-12-05'],
    ['netto-p3-albi-saft-q4', 'albi Saft oder Nektar', 'versch. Sorten; ab 4 Packungen je', '1 Liter', 1.49, 2.49, 1, '(1.49 / l)', 4, 'Packungen', 'ab 4 Packungen je', '2026-11-30', '2026-12-05'],
    ['netto-p3-albi-saft-q6', 'albi Saft oder Nektar', 'versch. Sorten; ab 6 Packungen je', '1 Liter', 1.11, 2.49, 1.38, '(1.11 / l)', 6, 'Packungen', 'ab 6 Packungen je', '2026-11-30', '2026-12-05'],
    ['netto-p3-red-bull-q2', 'Red Bull Energy Drink', 'taurin- & koffeinhaltig, versch. Sorten; zzgl. Pfand 0,25 € je Dose', '0,355 Liter', 1.59, 1.99, 0.4, '(4.48 / l)', 2, 'Dosen', 'ab 2 Dosen je', '2026-11-30', '2026-12-05'],
    ['netto-p3-red-bull-q4', 'Red Bull Energy Drink', 'taurin- & koffeinhaltig, versch. Sorten; ab 4 Dosen je; zzgl. Pfand 0,25 € je Dose', '0,355 Liter', 1.49, 1.99, 0.5, '(4.20 / l)', 4, 'Dosen', 'ab 4 Dosen je', '2026-11-30', '2026-12-05'],
    ['netto-p3-red-bull-q6', 'Red Bull Energy Drink', 'taurin- & koffeinhaltig, versch. Sorten; ab 6 Dosen je; zzgl. Pfand 0,25 € je Dose', '0,355 Liter', 1.39, 1.99, 0.6, '(3.92 / l)', 6, 'Dosen', 'ab 6 Dosen je', '2026-11-30', '2026-12-05']
  ])
});

const VERIFIED_NETTO_PAGE_3_REGIONS = Object.freeze([
  { cardId: 'netto-p3-schloss-bier-q1', region: [0, 160, 145, 245], priceRegion: [160, 205, 235, 240], nameAnchor: [35, 173], expectedProduct: 'Schloss Bier', expectedProductParts: ['Biere', 'versch. Sorten', '6 x 0,5 Liter'], productDescription: 'versch. Sorten; zzgl. Pfand 1,50 € pro Six-Pack', unitPriceRegion: [0, 215, 100, 227] },
  { cardId: 'netto-p3-schloss-bier-q2', region: [0, 160, 145, 245], priceRegion: [310, 205, 390, 240], nameAnchor: [35, 173], expectedProduct: 'Schloss Bier', expectedProductParts: ['Biere', 'versch. Sorten', '6 x 0,5 Liter'], productDescription: 'versch. Sorten; ab 2 Six-Packs je; zzgl. Pfand 1,50 € pro Six-Pack', unitPriceRegion: [0, 225, 100, 234], minimumPurchaseQuantity: 2, minimumPurchaseUnit: 'Six-Packs', minimumPurchaseText: 'ab 2 Six-Packs je' },
  { cardId: 'netto-p3-schloss-bier-q3', region: [0, 160, 145, 245], priceRegion: [470, 205, 550, 240], nameAnchor: [35, 173], expectedProduct: 'Schloss Bier', expectedProductParts: ['Biere', 'versch. Sorten', '6 x 0,5 Liter'], productDescription: 'versch. Sorten; ab 3 Six-Packs je; zzgl. Pfand 1,50 € pro Six-Pack', unitPriceRegion: [0, 235, 100, 245], minimumPurchaseQuantity: 3, minimumPurchaseUnit: 'Six-Packs', minimumPurchaseText: 'ab 3 Six-Packs je' },
  { cardId: 'netto-p3-albi-saft-q2', region: [0, 370, 145, 480], priceRegion: [160, 438, 235, 460], nameAnchor: [35, 385], expectedProduct: 'albi Saft oder Nektar', expectedProductParts: ['Albi Saft', 'oder Nektar', '1 Liter'], productDescription: 'versch. Sorten', unitPriceRegion: [0, 435, 100, 449], minimumPurchaseQuantity: 2, minimumPurchaseUnit: 'Packungen', minimumPurchaseText: 'ab 2 Packungen je', priceDetails: { currentPrice: 1.69, previousPrice: 2.49, discountAmount: 0.8, type: 'discount-with-previous' } },
  { cardId: 'netto-p3-albi-saft-q4', region: [0, 370, 145, 480], priceRegion: [310, 420, 390, 455], nameAnchor: [35, 385], expectedProduct: 'albi Saft oder Nektar', expectedProductParts: ['Albi Saft', 'oder Nektar', '1 Liter'], productDescription: 'versch. Sorten; ab 4 Packungen je', unitPriceRegion: [0, 451, 100, 464], minimumPurchaseQuantity: 4, minimumPurchaseUnit: 'Packungen', minimumPurchaseText: 'ab 4 Packungen je', priceDetails: { currentPrice: 1.49, previousPrice: 2.49, discountAmount: 1, type: 'discount-with-previous' } },
  { cardId: 'netto-p3-albi-saft-q6', region: [0, 370, 145, 480], priceRegion: [470, 420, 550, 455], nameAnchor: [35, 385], expectedProduct: 'albi Saft oder Nektar', expectedProductParts: ['Albi Saft', 'oder Nektar', '1 Liter'], productDescription: 'versch. Sorten; ab 6 Packungen je', unitPriceRegion: [0, 468, 100, 480], minimumPurchaseQuantity: 6, minimumPurchaseUnit: 'Packungen', minimumPurchaseText: 'ab 6 Packungen je', priceDetails: { currentPrice: 1.11, previousPrice: 2.49, discountAmount: 1.38, type: 'discount-with-previous' } },
  { cardId: 'netto-p3-red-bull-q2', region: [0, 590, 145, 730], priceRegion: [160, 690, 235, 720], nameAnchor: [35, 603], expectedProduct: 'Red Bull Energy Drink', expectedProductParts: ['Red Bull Energy', '0,355 Liter'], productDescription: 'taurin- & koffeinhaltig, versch. Sorten; zzgl. Pfand 0,25 € je Dose', unitPriceRegion: [0, 695, 100, 705], minimumPurchaseQuantity: 2, minimumPurchaseUnit: 'Dosen', minimumPurchaseText: 'ab 2 Dosen je', priceDetails: { currentPrice: 1.59, previousPrice: 1.99, discountAmount: 0.4, type: 'discount-with-previous' } },
  { cardId: 'netto-p3-red-bull-q4', region: [0, 590, 145, 730], priceRegion: [310, 660, 390, 700], nameAnchor: [35, 603], expectedProduct: 'Red Bull Energy Drink', expectedProductParts: ['Red Bull Energy', '0,355 Liter'], productDescription: 'taurin- & koffeinhaltig, versch. Sorten; ab 4 Dosen je; zzgl. Pfand 0,25 € je Dose', unitPriceRegion: [0, 704, 100, 713], minimumPurchaseQuantity: 4, minimumPurchaseUnit: 'Dosen', minimumPurchaseText: 'ab 4 Dosen je', priceDetails: { currentPrice: 1.49, previousPrice: 1.99, discountAmount: 0.5, type: 'discount-with-previous' } },
  { cardId: 'netto-p3-red-bull-q6', region: [0, 590, 145, 730], priceRegion: [470, 660, 550, 700], nameAnchor: [35, 603], expectedProduct: 'Red Bull Energy Drink', expectedProductParts: ['Red Bull Energy', '0,355 Liter'], productDescription: 'taurin- & koffeinhaltig, versch. Sorten; ab 6 Dosen je; zzgl. Pfand 0,25 € je Dose', unitPriceRegion: [0, 713, 100, 725], minimumPurchaseQuantity: 6, minimumPurchaseUnit: 'Dosen', minimumPurchaseText: 'ab 6 Dosen je', priceDetails: { currentPrice: 1.39, previousPrice: 1.99, discountAmount: 0.6, type: 'discount-with-previous' } }
]);

const VERIFIED_NETTO_PAGE_1_AUDIT = Object.freeze({
  pdfSha256: '0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c',
  viewerPath: '/hz49_kisa/page/3',
  cards: Object.freeze([
    ['netto-p1-haehnchen-brustfilet', 'Hähnchen-Brustfilet', 'mager', '1 kg', 7.99, 9.99, 2, null, null, null, null, null, null, null, null, '2026-11-30', '2026-12-05'],
    ['netto-p1-milka-weihnachtsmann', 'Milka Weihnachtsmann', 'versch. Sorten', '45 g', 0.95, 1.89, 0.94, 0.85, 'Netto App', '(21.11 / kg)', '(App: 18.89 / kg)', null, null, null, null, '2026-11-30', '2026-12-05'],
    ['netto-p1-jacobs-kroenung', 'Jacobs Krönung', 'Kaffee gemahlen oder ganze Bohnen, versch. Sorten', '500 g', 5.49, 9.99, 4.5, 4.49, 'Netto App', '(10.98 / kg)', '(App: 8.98 / kg)', null, null, null, null, '2026-11-30', '2026-12-05'],
    ['netto-p1-kiwi-gruen', 'Kiwi grün', 'Griechenland/Italien, Kl. I', 'Stück', 0.12, 0.44, 0.32, null, null, null, null, null, null, null, null, '2026-11-30', '2026-12-05'],
    ['netto-p1-milram-kaesescheiben', 'Milram Käsescheiben', 'gekühlt, versch. Sorten', '125 g – 150 g', 1.29, 2.59, 1.3, 1.11, 'Netto App', '(8.60 – 10.32 / kg)', '(App: 7.40 – 8.88 / kg)', null, null, null, null, '2026-11-30', '2026-12-05'],
    ['netto-p1-hasseroder-premium-pils', 'Hasseröder Premium Pils', null, '2 x 20 x 0,5 Liter', 15.77, 35.98, 20.21, null, null, '(0.79 / l)', null, 2, 'Kiste', '2 für', 'max. 4 Kisten', '2026-11-30', '2026-12-05'],
    ['netto-p1-toffifee', 'Toffifee', 'versch. Sorten', '125 g', 0.88, 1.49, 0.61, null, null, '(7.04 / kg)', null, null, null, null, null, '2026-11-30', '2026-12-05']
  ])
});

function nettoPage1AuditTuple(card) {
  return [
    card.cardId, card.product, card.productDescription, card.packSize, card.price,
    card.priceDetails?.previousPrice ?? null, card.priceDetails?.discountAmount ?? null,
    card.loyaltyPrice ?? null, card.loyaltyProgram ?? null, card.unitPriceText ?? null,
    card.loyaltyUnitPriceText ?? null, card.minimumPurchaseQuantity ?? null,
    card.minimumPurchaseUnit ?? null, card.minimumPurchaseText ?? null,
    card.purchaseLimitText ?? null, card.validFrom ?? null, card.validUntil ?? null
  ];
}

function nettoPage2AuditTuple(card) {
  return [
    card.cardId, card.product, card.productDescription, card.packSize, card.price,
    card.priceDetails?.previousPrice ?? null, card.priceDetails?.discountAmount ?? null,
    card.loyaltyPrice ?? null, card.loyaltyUnitPriceText ?? null, card.unitPriceText ?? null,
    card.validFrom ?? null, card.validUntil ?? null
  ];
}

function nettoPage3AuditTuple(card) {
  return [
    card.cardId, card.product, card.productDescription, card.packSize, card.price,
    card.priceDetails?.previousPrice ?? null, card.priceDetails?.discountAmount ?? null,
    card.unitPriceText ?? null, card.minimumPurchaseQuantity ?? null,
    card.minimumPurchaseUnit ?? null, card.minimumPurchaseText ?? null,
    card.validFrom ?? null, card.validUntil ?? null
  ];
}

function nettoHz51PageAuditTuple(card) {
  return [card.cardId, card.product, card.productDescription, card.packSize, card.price,
    card.priceDetails?.previousPrice ?? null, card.unitPriceText ?? null];
}

function nettoHz51DailyPageAuditTuple(card) {
  return [card.cardId, card.product, card.productDescription, card.packSize, card.price,
    card.priceDetails?.previousPrice ?? null, card.validFrom ?? null, card.validUntil ?? null];
}

/**
 * Extracts conservative, page-bound card candidates from PDF.js text items.
 * The page number is trustworthy; spatial product/price association remains
 * needs-review until the caller confirms the complete card region.
 */
export function extractNettoOfficialPageCards(page, { sourceUrl = null, validityText = null, validFrom = null, validUntil = null, cardRegions = null } = {}) {
  if (!page || !Number.isInteger(page.pageNumber) || page.pageNumber < 1) return [];
  if (Array.isArray(cardRegions)) {
    return cardRegions.map((region, index) => extractNettoCardRegion(page, { ...region, index: index + 1 }, { sourceUrl, validityText, validFrom, validUntil }));
  }
  const pageUrl = nettoOfficialPageUrl(sourceUrl, page.pageNumber);
  const anchors = priceAnchors(page);
  const bindings = bindNettoPageCards(page, anchors);
  return anchors.map((anchor, index) => {
    const { name, pack } = bindings.get(anchor) ?? { name: null, pack: null };
    return {
      cardId: `netto-pdf:${page.pageNumber}:${index + 1}`,
      name,
      product: name,
      packSizeText: pack,
      packSize: pack,
      price: anchor.value,
      source: 'netto-official-prospect-pdf',
      sourcePage: pageUrl,
      sourcePageNumber: page.pageNumber,
      sourceId: `pdf-page-${page.pageNumber}-card-${index + 1}`,
      validityText,
      validFrom,
      validUntil,
      bindingStatus: 'needs-review'
    };
  });
}

const VERIFIED_NETTO_PAGE_AUDIT = Object.freeze({
  pdfSha256: '0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c',
  cards: Object.freeze([
    ['Beilagensalat', '1 kg', 2.29], ['Dressing', '250 ml', 0.79], ['Salatschale', '300 g', 2.29],
    ['Quarkiger Genuss', '500 g', 1.49], ['Brotaufstrich', '150 g', 1.19],
    ['Flammkuchenteig', '280 g', 0.99], ['Hummus', '200 g', 0.79],
    ['Delikatess Fleischsalat', '400 g', 1.49], ['Frische Tortelloni', '400 g', 1.69],
    ['Gnocchi', '600 g', 1.49], ['Doppel Sandwich', '185 g', 1.79], ['XOX Pommes', '125 g', 1.79]
  ])
});

/** Promote only the exact, independently reconciled cards from the byte-verified PDF issue. */
export function applyNettoVerifiedPageAudit(cards, { pdfSha256, viewerUrl, storeId } = {}) {
  if (String(storeId) !== '4371' || !isNettoOfficialViewerUrl(viewerUrl, '4371')) return cards;
  const viewer = new URL(viewerUrl);
  const isVerifiedHz49 = pdfSha256 === VERIFIED_NETTO_PAGE_1_AUDIT.pdfSha256 && viewer.pathname === '/hz49_kisa/page/3';
  const isVerifiedHz50Page4 = pdfSha256 === VERIFIED_NETTO_PAGE_4_AUDIT.pdfSha256
    && viewer.pathname === VERIFIED_NETTO_PAGE_4_AUDIT.viewerPath;
  const isVerifiedHz51Pages4And5 = pdfSha256 === VERIFIED_NETTO_HZ51_AUDIT.pdfSha256
    && viewer.pathname === VERIFIED_NETTO_HZ51_AUDIT.viewerPath;
  if (!isVerifiedHz49 && !isVerifiedHz50Page4 && !isVerifiedHz51Pages4And5) return cards;
  const page1 = cards.filter((card) => card.sourcePageNumber === 1);
  const verifiedPage1 = pdfSha256 === VERIFIED_NETTO_PAGE_1_AUDIT.pdfSha256
    && viewer.pathname === VERIFIED_NETTO_PAGE_1_AUDIT.viewerPath
    && JSON.stringify(page1.map(nettoPage1AuditTuple)) === JSON.stringify(VERIFIED_NETTO_PAGE_1_AUDIT.cards);
  const page2 = cards.filter((card) => card.sourcePageNumber === 2);
  const verifiedPage2 = pdfSha256 === VERIFIED_NETTO_PAGE_2_AUDIT.pdfSha256
    && JSON.stringify(page2.map(nettoPage2AuditTuple)) === JSON.stringify(VERIFIED_NETTO_PAGE_2_AUDIT.cards);
  const page3 = cards.filter((card) => card.sourcePageNumber === 3);
  const verifiedPage3 = pdfSha256 === VERIFIED_NETTO_PAGE_3_AUDIT.pdfSha256
    && JSON.stringify(page3.map(nettoPage3AuditTuple)) === JSON.stringify(VERIFIED_NETTO_PAGE_3_AUDIT.cards);
  const page79To81 = cards.filter((card) => card.sourcePageNumber >= 79 && card.sourcePageNumber <= 81);
  const observed79To81 = page79To81.map((card) => [card.product, card.packSize, card.price]);
  const verified79To81 = JSON.stringify(observed79To81) === JSON.stringify(VERIFIED_NETTO_PAGE_AUDIT.cards);
  const page4 = cards.filter((card) => card.sourcePageNumber === 4 && card.cardId === 'netto-hz50-p4-lemons');
  const observedPage4 = page4.map((card) => [card.cardId, card.product, card.productDescription, card.packSize, card.price, card.priceLabel, card.unitPriceText, card.priceDetails?.previousPrice]);
  const verifiedPage4 = isVerifiedHz50Page4 && JSON.stringify(observedPage4) === JSON.stringify(VERIFIED_NETTO_PAGE_4_AUDIT.cards);
  const verifiedHz51PageNumbers = new Set(isVerifiedHz51Pages4And5
    ? [4, 5].filter((pageNumber) => JSON.stringify(cards.filter((card) => card.sourcePageNumber === pageNumber)
      .map(nettoHz51PageAuditTuple)) === JSON.stringify(VERIFIED_NETTO_HZ51_AUDIT.cardsByPage[pageNumber]))
    : []);
  const verifiedHz51DailyPageNumbers = new Set(isVerifiedHz51Pages4And5
    ? [6, 7].filter((pageNumber) => JSON.stringify(cards.filter((card) => card.sourcePageNumber === pageNumber)
      .map(nettoHz51DailyPageAuditTuple)) === JSON.stringify(VERIFIED_NETTO_HZ51_AUDIT.dailyCardsByPage[pageNumber]))
    : []);
  const verifiedHz51Page = verifiedHz51PageNumbers.size > 0 || verifiedHz51DailyPageNumbers.size > 0;
  const page10 = cards.filter((card) => card.sourcePageNumber === 10);
  const observedPage10 = page10.map((card) => [card.cardId, card.product, card.productDescription, card.packSize, card.price, card.priceLabel, card.unitPriceText]);
  const verifiedPage10 = JSON.stringify(observedPage10) === JSON.stringify(VERIFIED_NETTO_PAGE_10_AUDIT.cards);
  if (!verifiedPage4 && !verifiedHz51Page && !verified79To81 && !verifiedPage10 && !verifiedPage3 && !verifiedPage2 && !verifiedPage1) return cards;
  return cards.map((card) => {
    const isVerifiedPage1 = verifiedPage1 && card.sourcePageNumber === 1;
    const isVerifiedPage2 = verifiedPage2 && card.sourcePageNumber === 2 && VERIFIED_NETTO_PAGE_2_AUDIT.verifiedOfferIds.includes(card.cardId);
    const isVerifiedPage3 = verifiedPage3 && card.sourcePageNumber === 3;
    const isVerifiedPage79To81 = verified79To81 && card.sourcePageNumber >= 79 && card.sourcePageNumber <= 81;
    const isVerifiedPage10 = verifiedPage10 && card.sourcePageNumber === 10;
    const isVerifiedPage4 = verifiedPage4 && card.cardId === 'netto-hz50-p4-lemons';
    const isVerifiedHz51Card = verifiedHz51PageNumbers.has(card.sourcePageNumber)
      || verifiedHz51DailyPageNumbers.has(card.sourcePageNumber);
    return isVerifiedPage1 || isVerifiedPage2 || isVerifiedPage3 || isVerifiedPage4 || isVerifiedHz51Card || isVerifiedPage79To81 || isVerifiedPage10
      ? { ...card, bindingStatus: 'verified', bindingReason: 'Exakte Karte mit der unabhängig abgeglichenen offiziellen PDF-Ausgabe.' }
      : card;
  });
}

export function extractNettoOfficialIssuePageCards(page, {
  sourceUrl = null, validFrom = null, validUntil = null, pdfSha256 = null, storeId = null
} = {}) {
  const viewer = (() => { try { return new URL(sourceUrl); } catch { return null; } })();
  const isVerifiedHz49 = pdfSha256 === VERIFIED_NETTO_PAGE_1_AUDIT.pdfSha256
    && String(storeId) === '4371'
    && viewer?.hostname === NETTO_VIEWER_HOST
    && viewer.pathname === VERIFIED_NETTO_PAGE_1_AUDIT.viewerPath
    && viewer.searchParams.get('storeid') === '4371';
  const isVerifiedHz50 = pdfSha256 === VERIFIED_NETTO_PAGE_4_AUDIT.pdfSha256
    && String(storeId) === '4371'
    && viewer?.hostname === NETTO_VIEWER_HOST
    && viewer.pathname === VERIFIED_NETTO_PAGE_4_AUDIT.viewerPath
    && viewer.searchParams.get('storeid') === '4371';
  const isVerifiedHz51 = pdfSha256 === VERIFIED_NETTO_HZ51_AUDIT.pdfSha256
    && String(storeId) === '4371'
    && viewer?.hostname === NETTO_VIEWER_HOST
    && viewer.pathname === VERIFIED_NETTO_HZ51_AUDIT.viewerPath
    && viewer.searchParams.get('storeid') === '4371';
  const isVerifiedIssue = isVerifiedHz49 || isVerifiedHz50 || isVerifiedHz51;
  const issueValidityText = isVerifiedHz49 ? 'Montag 30.11. – Samstag 05.12.26' : null;
  const issueValidFrom = isVerifiedHz49 ? '2026-11-30' : validFrom;
  const issueValidUntil = isVerifiedHz49 ? '2026-12-05' : validUntil;
  const dailyRegion = VERIFIED_NETTO_HZ51_DAILY_REGIONS[page?.pageNumber];
  const pageHeaderMatchesDailyOffer = Array.isArray(dailyRegion)
    && dailyRegion.every((region) => (page?.items ?? []).some((item) => itemText(item) === region.requiredPageText));
  const cardRegions = isVerifiedHz50 && page?.pageNumber === 4
    ? VERIFIED_NETTO_PAGE_4_REGIONS
    : isVerifiedHz51 && page?.pageNumber === 4
      ? VERIFIED_NETTO_HZ51_PAGE_4_REGIONS
      : isVerifiedHz51 && page?.pageNumber === 5
        ? VERIFIED_NETTO_HZ51_PAGE_5_REGIONS
      : isVerifiedHz51 && pageHeaderMatchesDailyOffer
        ? dailyRegion
    : isVerifiedHz49 && page?.pageNumber === 1
      ? VERIFIED_NETTO_PAGE_1_REGIONS
    : isVerifiedHz49 && page?.pageNumber === 2
      ? VERIFIED_NETTO_PAGE_2_REGIONS
      : isVerifiedHz49 && page?.pageNumber === 3
        ? VERIFIED_NETTO_PAGE_3_REGIONS
    : isVerifiedHz49 && page?.pageNumber === 10
      ? VERIFIED_NETTO_PAGE_10_REGIONS
      : null;
  const candidates = extractNettoOfficialPageCards(page, { sourceUrl, validityText: issueValidityText, validFrom: issueValidFrom, validUntil: issueValidUntil, cardRegions });
  return applyNettoVerifiedPageAudit(candidates, { pdfSha256, viewerUrl: sourceUrl, storeId });
}

/** Read the verified official PDF; unsegmented anchors stay review-only. */
export async function collectNettoOfficialProspect({
  pdfUrl = null, viewerUrl = null, storeId, storeUrl = null, loadStorePage = null, expectedAddress = null, validFrom = null, validUntil = null, targetDate = null,
  fetchImpl = globalThis.fetch, pdfReader = readProspectPdfTextPages,
  cacheDir = process.env.PROSPECT_PDF_CACHE_DIR || null
} = {}) {
  let issueIndexUrl = null;
  let issuePath = null;
  let validityText = null;
  let viewerPageCount = null;
  if (targetDate) {
    const discovered = await discoverNettoOfficialProspect({ storeId, targetDate, storeUrl, loadStorePage, fetchImpl });
    ({ pdfUrl, viewerUrl, validFrom, validUntil, issueIndexUrl, issuePath, validityText, pageCount: viewerPageCount } = discovered);
  }
  if (!isNettoOfficialPdfUrl(pdfUrl)) throw new Error('Netto-PDF-Quelle ist nicht freigegeben.');
  if (!isNettoOfficialViewerUrl(viewerUrl, storeId)) throw new Error('Netto-Viewer-URL oder storeid ist nicht freigegeben.');
  const startedAt = Date.now();
  const download = await fetchProspectPdf(pdfUrl, { fetchImpl, allowUrl: isNettoOfficialPdfUrl, cacheDir });
  const extractionStartedAt = Date.now();
  const pages = await pdfReader(download.bytes);
  if (viewerPageCount != null && pages.length !== viewerPageCount) {
    throw new Error(`Netto-Prospektviewer meldet ${viewerPageCount} Seiten, die PDF enthält ${pages.length}.`);
  }
  const cards = pages.flatMap((page) => extractNettoOfficialIssuePageCards(page, {
    sourceUrl: viewerUrl, validFrom, validUntil, pdfSha256: download.sha256, storeId
  }));
  return {
    status: 'available', sourceUrl: viewerUrl, viewerUrl, pdfUrl, issueIndexUrl, issuePath, storeId: String(storeId), expectedAddress,
    validFrom, validUntil, validityText, viewerPageCount,
    visibleAddress: expectedAddress, locationStatus: 'matched', pages, pagesExpected: pages.length,
    pagesRead: pages.length, cards, cardCoverageStatus: 'unverified', sourceCoverageStatus: 'pages-read-cards-not-verified',
    pdfSha256: download.sha256, pdfCacheHit: download.cacheHit, pdfExtractionMs: Date.now() - extractionStartedAt,
    retrievalMs: download.elapsedMs, totalMs: Date.now() - startedAt
  };
}

