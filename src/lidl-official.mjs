const LIDL_HOSTS = new Set(['lidl.de', 'www.lidl.de']);
const LEAFLET_HOSTS = new Set(['endpoints.leaflets.schwarz', 'assets.leaflets.schwarz']);
const MAX_OVERVIEW_BYTES = 8 * 1024 * 1024;
const MAX_JSON_BYTES = 32 * 1024 * 1024;
const MAX_PDF_BYTES = 120 * 1024 * 1024;

export const LIDL_PROSPECT_INDEX_URL = 'https://endpoints.leaflets.schwarz/v4/overview?client_locale=lidl%2Fde-DE';
export const LIDL_STORE_URL = 'https://www.lidl.de/s/de-DE/filialen/zellingen/am-guessgraben-2/';

export function isLidlOfficialUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && LIDL_HOSTS.has(url.hostname.toLowerCase());
  } catch {
    return false;
  }
}

function isLeafletApiUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && LEAFLET_HOSTS.has(url.hostname.toLowerCase());
  } catch {
    return false;
  }
}

export function isLidlProspectIndexUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && url.hostname === 'endpoints.leaflets.schwarz'
      && url.pathname === '/v4/overview' && url.searchParams.get('client_locale') === 'lidl/de-DE';
  } catch { return false; }
}

function decodeHtml(value = '') {
  return String(value)
    .replace(/&amp;/gi, '&').replace(/&quot;|&#34;/gi, '"').replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<').replace(/&gt;/gi, '>').replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/&#(\d+);/g, (_match, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_match, code) => String.fromCodePoint(Number.parseInt(code, 16)));
}

function plainText(html = '') {
  return decodeHtml(String(html).replace(/<(?:script|style|template)\b[^>]*>[\s\S]*?<\/(?:script|style|template)>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

function calendarDate(value) {
  const match = String(value ?? '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value ? value : null;
}

function dateFromGerman(value) {
  const match = String(value ?? '').match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
  if (!match) return null;
  const [, day, month, year] = match;
  const date = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day)));
  return date.toISOString().slice(0, 10) === `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`
    ? date.toISOString().slice(0, 10) : null;
}

function inside(value, start, end) {
  return start != null && end != null && value >= start && value <= end;
}

/** Read only the official Lidl weekly prospect links and their displayed dates. */
export function extractLidlProspectLinks(html, baseUrl = LIDL_PROSPECT_INDEX_URL) {
  if (typeof html !== 'string' || !isLidlOfficialUrl(baseUrl)) return [];
  const results = [];
  const anchor = /<a\b([^>]*?)href\s*=\s*(["'])(.*?)\2([^>]*)>([\s\S]*?)<\/a>/gi;
  for (const match of html.matchAll(anchor)) {
    const attrs = `${match[1]} ${match[4]}`;
    const urlText = decodeHtml(match[3]);
    let url;
    try { url = new URL(urlText, baseUrl); } catch { continue; }
    const route = url.pathname.match(/^\/l\/prospekte\/(aktionsprospekt-[a-z0-9-]+)\/ar\/\d+\/?$/i);
    const label = plainText(match[5]);
    const range = label.match(/(\d{1,2}\.\d{1,2}\.\d{4})\s*[–-]\s*(\d{1,2}\.\d{1,2}\.\d{4})/);
    const validFrom = range ? dateFromGerman(range[1]) : null;
    const validUntil = range ? dateFromGerman(range[2]) : null;
    if (!route || !isLidlOfficialUrl(url.href) || !/Aktionsprospekt/i.test(label)
        || !validFrom || !validUntil || validFrom > validUntil) continue;
    results.push({
      identifier: route[1],
      flyerId: attrs.match(/\bid=["']flyer-([\da-f-]{36})["']/i)?.[1] ?? null,
      title: label,
      url: url.href,
      validFrom,
      validUntil
    });
  }
  return [...new Map(results.map((item) => [item.identifier, item])).values()];
}

export function selectLidlProspectForDate(html, targetDate, baseUrl = LIDL_PROSPECT_INDEX_URL) {
  const target = calendarDate(targetDate);
  if (!target) throw new Error('Lidl-Planungstag ist ungültig.');
  const candidates = extractLidlProspectLinks(html, baseUrl);
  return candidates.find((candidate) => inside(target, candidate.validFrom, candidate.validUntil)) ?? null;
}

/** Select the national Lidl weekly flyer from the official Schwarz overview API. */
export function selectLidlOverviewProspect(overview, targetDate) {
  const target = calendarDate(targetDate);
  if (!target) throw new Error('Lidl-Planungstag ist ungültig.');
  if (overview?.success !== true || !Array.isArray(overview.categories)) return null;
  const category = overview.categories.find((entry) => entry.name === 'Filial-Angebote');
  const subcategory = category?.subcategories?.find((entry) => entry.name === 'Unsere Aktionsprospekte');
  const flyers = Array.isArray(subcategory?.flyers) ? subcategory.flyers : [];
  const national = flyers.filter((flyer) => flyer.name === 'Aktionsprospekt'
    && Array.isArray(flyer.regions) && flyer.regions.some((region) => region.type === 'national' && region.code === '0')
    && inside(target, calendarDate(flyer.offerStartDate), calendarDate(flyer.offerEndDate)));
  if (national.length !== 1) return null;
  const flyer = national[0];
  if (!flyer) return null;
  let apiUrl;
  let issueUrl;
  let pdfUrl;
  try {
    apiUrl = new URL(flyer.flyerJson);
    issueUrl = new URL(flyer.flyerUrlAbsolute);
    pdfUrl = new URL(flyer.hiResPdfUrl || flyer.pdfUrl);
  } catch { return null; }
  if (!isLeafletApiUrl(apiUrl.href) || apiUrl.hostname !== 'endpoints.leaflets.schwarz' || apiUrl.pathname !== '/v4/flyer'
      || apiUrl.searchParams.get('client') !== 'lidl' || !apiUrl.searchParams.has('flyer_identifier')
      || !isLidlOfficialUrl(issueUrl.href) || pdfUrl.hostname !== 'assets.leaflets.schwarz'
      || !pdfUrl.pathname.includes(`/${flyer.id}/`) || !pdfUrl.pathname.toLowerCase().endsWith('.pdf')) return null;
  return {
    flyerId: flyer.id,
    identifier: apiUrl.searchParams.get('flyer_identifier'),
    title: flyer.title,
    validFrom: calendarDate(flyer.offerStartDate),
    validUntil: calendarDate(flyer.offerEndDate),
    pageCountExpected: null,
    regions: flyer.regions,
    pdfUrl: pdfUrl.href,
    issueUrl: issueUrl.href,
    apiUrl: apiUrl.href
  };
}

/** Confirm the configured Lidl branch from its public JSON-LD store address. */
export function readLidlStoreAddress(html, expectedAddress) {
  if (typeof html !== 'string' || typeof expectedAddress !== 'string' || !expectedAddress.trim()) return null;
  const normalize = (value) => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('de-DE').replace(/[^a-z0-9]+/g, ' ').trim();
  for (const match of html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    let data;
    try { data = JSON.parse(match[1]); } catch { continue; }
    const records = Array.isArray(data) ? data : [data, ...(Array.isArray(data['@graph']) ? data['@graph'] : [])];
    for (const record of records) {
      if (!record || !/GroceryStore|LocalBusiness|Store/.test(String(record['@type']))) continue;
      const address = record.address;
      const visibleAddress = [address?.streetAddress, [address?.postalCode, address?.addressLocality].filter(Boolean).join(' ')].filter(Boolean).join(', ');
      if (visibleAddress && normalize(visibleAddress) === normalize(expectedAddress)) return visibleAddress;
    }
  }
  return null;
}

function verifyFlyer(flyer, candidate, targetDate) {
  if (!flyer || flyer.countryCode !== 'DE' || flyer.locale !== 'de-DE' || flyer.clientLocale !== 'lidl/de-DE'
      || String(flyer.id ?? '') !== String(candidate.flyerId ?? flyer.id ?? '')) return null;
  const validFrom = calendarDate(flyer.offerStartDate);
  const validUntil = calendarDate(flyer.offerEndDate);
  if (!validFrom || !validUntil || validFrom > validUntil || !inside(targetDate, validFrom, validUntil)) return null;
  if (!Array.isArray(candidate.regions) || !candidate.regions.some((region) => region.type === 'national' && region.code === '0')
      || !Array.isArray(flyer.regions) || !flyer.regions.some((region) => region.code === '0')) return null;
  if (!Array.isArray(flyer.pages) || flyer.pages.length === 0) return null;
  let pdfUrl;
  try { pdfUrl = new URL(flyer.hiResPdfUrl || flyer.pdfUrl); } catch { return null; }
  if (!isLeafletApiUrl(pdfUrl.href) || pdfUrl.hostname !== 'assets.leaflets.schwarz'
      || !pdfUrl.pathname.includes(`/${flyer.id}/`) || !pdfUrl.pathname.toLowerCase().endsWith('.pdf')) return null;
  const apiUrl = new URL(candidate.apiUrl);
  return { flyerId: flyer.id, title: flyer.title, validFrom, validUntil, pageCountExpected: flyer.pages.length,
    regions: flyer.regions ?? [], pdfUrl: pdfUrl.href, issueUrl: candidate.url, apiUrl: apiUrl.href };
}

export async function readLidlPdfPages(pdfBytes) {
  if (!(pdfBytes instanceof Uint8Array) || pdfBytes.length === 0 || pdfBytes.length > MAX_PDF_BYTES) {
    throw new Error('Lidl-PDF ist leer oder überschreitet die erlaubte Größe.');
  }
  const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const document = await getDocument({ data: pdfBytes, verbosity: 0 }).promise;
  const pages = [];
  try {
    for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber += 1) {
      const page = await document.getPage(pageNumber);
      const content = await page.getTextContent();
      const items = content.items.filter((item) => typeof item.str === 'string' && item.str.trim()).map((item) => ({
        text: item.str.trim().replace(/\s+/g, ' '),
        x: Number(item.transform?.[4] ?? 0),
        y: Number(item.transform?.[5] ?? 0),
        width: Number(item.width ?? 0),
        height: Number(item.height ?? 0)
      }));
      pages.push({ pageNumber, width: page.getViewport({ scale: 1 }).width, height: page.getViewport({ scale: 1 }).height, items });
      page.cleanup();
    }
    return pages;
  } finally {
    await document.destroy();
  }
}

async function fetchLimited(fetchImpl, url, limit, as = 'text') {
  const response = await fetchImpl(url, { headers: { 'user-agent': 'Vorratskompass/1.0 (public prospect reader)' } });
  if (!response.ok) throw new Error(`Lidl-Quelle antwortete mit HTTP ${response.status}.`);
  if (response.url && new URL(response.url).host !== new URL(url).host) throw new Error('Lidl-Quelle leitete auf einen nicht freigegebenen Host um.');
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes.length > limit) throw new Error('Lidl-Quelle überschreitet die erlaubte Antwortgröße.');
  return as === 'bytes' ? bytes : new TextDecoder().decode(bytes);
}

export async function collectLidlOfficialProspect({
  indexUrl = LIDL_PROSPECT_INDEX_URL,
  storeUrl = LIDL_STORE_URL,
  expectedAddress,
  targetDate,
  fetchImpl = globalThis.fetch,
  pdfReader = readLidlPdfPages
} = {}) {
  if (!isLidlProspectIndexUrl(indexUrl) || !isLidlOfficialUrl(storeUrl)) throw new Error('Lidl-Prospektindex muss die offizielle Schwarz-Übersicht sein.');
  const target = calendarDate(targetDate);
  if (!target) throw new Error('Lidl-Planungstag ist ungültig.');
  if (typeof fetchImpl !== 'function') throw new Error('Lidl-Quellenabruf ist nicht verfügbar.');
  const startedAt = Date.now();
  // The official leaflet API avoids the oversized response headers of Lidl's HTML pages.
  // The national flyer is not proof that it is assigned to the configured branch.
  const overviewText = await fetchLimited(fetchImpl, indexUrl, MAX_OVERVIEW_BYTES);
  let overview;
  try { overview = JSON.parse(overviewText); } catch { throw new Error('Lidl-Prospektübersicht ist kein gültiges JSON.'); }
  const candidate = selectLidlOverviewProspect(overview, target);
  if (!candidate) return { status: 'not-available', visibleAddress: null, locationStatus: 'unknown', pagesExpected: null, pagesRead: 0, totalMs: Date.now() - startedAt };
  const apiUrl = candidate.apiUrl;
  const apiStartedAt = Date.now();
  const apiText = await fetchLimited(fetchImpl, apiUrl, MAX_JSON_BYTES);
  let payload;
  try { payload = JSON.parse(apiText); } catch { throw new Error('Lidl-Prospektdaten sind kein gültiges JSON.'); }
  if (payload?.success !== true) throw new Error('Lidl-Prospektdaten bestätigen die Ausgabe nicht.');
  const metadata = verifyFlyer(payload.flyer, candidate, target);
  if (!metadata) throw new Error('Lidl-Prospektdaten stimmen nicht mit Ausgabe, Markt oder Planungstag überein.');
  const sourceAndMetadataMs = Date.now() - startedAt;
  const pdfDownloadStartedAt = Date.now();
  const pdfBytes = await fetchLimited(fetchImpl, metadata.pdfUrl, MAX_PDF_BYTES, 'bytes');
  const pdfDownloadMs = Date.now() - pdfDownloadStartedAt;
  const pdfExtractionStartedAt = Date.now();
  const pages = await pdfReader(pdfBytes);
  const pdfExtractionMs = Date.now() - pdfExtractionStartedAt;
  const textPageCount = pages.filter((page) => page.items.length > 0).length;
  return {
    status: pages.length === metadata.pageCountExpected && textPageCount === metadata.pageCountExpected ? 'available' : 'incomplete',
    visibleAddress: null,
    locationStatus: 'unknown',
    metadata,
    pagesExpected: metadata.pageCountExpected,
    pagesRead: pages.length,
    textPageCount,
    textItemCount: pages.reduce((count, page) => count + page.items.length, 0),
    pages,
    retrievalMs: sourceAndMetadataMs + pdfDownloadMs,
    sourceMetadataMs: sourceAndMetadataMs,
    pdfDownloadMs,
    pdfExtractionMs,
    totalMs: Date.now() - startedAt,
    apiMs: apiStartedAt - startedAt
  };
}
