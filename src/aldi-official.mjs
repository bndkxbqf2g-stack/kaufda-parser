import { fetchProspectPdf, readProspectPdfTextPages } from './prospect-pdf.mjs';

const ALDI_HOSTS = new Set(['aldi-sued.de', 'www.aldi-sued.de', 'prospekt.aldi-sued.de']);
const ALDI_FETCH_HEADERS = {
  accept: 'text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8',
  'accept-language': 'de-DE,de;q=0.9,en;q=0.7',
  'user-agent': 'Mozilla/5.0 (compatible; Vorratskompass-Angebotsfeed/1.0; +https://github.com/bndkxbqf2g-stack/kaufda-parser)'
};

export function isAldiOfficialUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && ALDI_HOSTS.has(url.hostname.toLowerCase());
  } catch {
    return false;
  }
}

function parseCalendarDate(value) {
  const match = String(value ?? '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value ? date : null;
}

function parseAldiDateToken(value, referenceDate, lowerBound = null) {
  const match = String(value ?? '').match(/^(\d{1,2})\.(\d{1,2})(?:\.(\d{2,4}))?\.?$/);
  if (!match) return null;
  const [day, month, rawYear] = match.slice(1).map((item) => item == null ? null : Number(item));
  let year = rawYear == null ? referenceDate.getUTCFullYear() : rawYear < 100 ? 2000 + rawYear : rawYear;
  let date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
  if (rawYear == null && lowerBound && date < lowerBound && lowerBound.getUTCMonth() === 11 && month === 0) {
    year += 1;
    date = new Date(Date.UTC(year, month - 1, day));
  }
  return date;
}

export function parseAldiPageValidity(lines = [], targetDate) {
  const referenceDate = parseCalendarDate(targetDate);
  if (!referenceDate) return { status: 'unknown', validFrom: null, validUntil: null, text: null };
  const text = (Array.isArray(lines) ? lines : [lines]).map((line) => String(line ?? '').trim()).filter(Boolean).join(' ');
  const weekday = '(?:(?:Mo|Di|Mi|Do|Fr|Sa|So)\\.?\\s*)?';
  const dateToken = '(\\d{1,2}\\.\\d{1,2}(?:\\.\\d{2,4})?\\.?)';
  const range = text.match(new RegExp(`${weekday}${dateToken}\\s*(?:-|–|bis)\\s*${weekday}${dateToken}`, 'i'));
  if (range) {
    const validFromDate = parseAldiDateToken(range[1], referenceDate);
    const validUntilDate = parseAldiDateToken(range[2], referenceDate, validFromDate);
    if (validFromDate && validUntilDate && validFromDate <= validUntilDate) {
      return { status: 'complete', validFrom: validFromDate.toISOString().slice(0, 10), validUntil: validUntilDate.toISOString().slice(0, 10), text };
    }
  }
  const start = text.match(/\b(?:ab|gültig\s+von)\s+(?:(?:Mo|Di|Mi|Do|Fr|Sa|So)\.?\s*)?(\d{1,2}\.\d{1,2}(?:\.\d{2,4})?\.?)/i);
  if (start) {
    const validFrom = parseAldiDateToken(start[1], referenceDate);
    if (validFrom) return { status: 'partial', validFrom: validFrom.toISOString().slice(0, 10), validUntil: null, text };
  }
  return { status: 'unknown', validFrom: null, validUntil: null, text: text || null };
}

export function aldiViewerPageRoute(pageNumber, pageCount) {
  if (!Number.isInteger(pageNumber) || !Number.isInteger(pageCount) || pageNumber < 1 || pageNumber > pageCount) return null;
  if (pageNumber === 1 || pageNumber === pageCount) return String(pageNumber);
  const spreadStart = 2 + Math.floor((pageNumber - 2) / 2) * 2;
  return `${spreadStart}-${Math.min(pageCount, spreadStart + 1)}`;
}

export function buildAldiViewerPageUrl(viewerUrl, pageNumber, pageCount) {
  if (!isAldiOfficialUrl(viewerUrl)) return null;
  const route = aldiViewerPageRoute(pageNumber, pageCount);
  if (!route) return null;
  const url = new URL(viewerUrl);
  url.pathname = `${url.pathname.replace(/\/page\/[^/]+\/?$/i, '').replace(/\/$/, '')}/page/${route}`;
  url.search = '';
  url.hash = '';
  return url.href;
}

/** Return the viewer's own public hotspot collection; unknown layouts fail closed. */
export function readAldiHotspotsPayload(payload) {
  if (Array.isArray(payload)
      && payload.every((item) => item && typeof item === 'object'
        && typeof item.type === 'string' && item.position)) return payload;
  const seen = new Set();
  const visit = (value, depth = 0) => {
    if (!value || typeof value !== 'object' || depth > 12 || seen.has(value)) return null;
    seen.add(value);
    if (!Array.isArray(value)) {
      if (Array.isArray(value.hotspots)
          && value.hotspots.every((item) => item && typeof item === 'object'
            && typeof item.type === 'string' && item.position && Array.isArray(item.products))) return value.hotspots;
      for (const child of Object.values(value)) {
        const found = visit(child, depth + 1);
        if (found) return found;
      }
    }
    return null;
  };
  return visit(payload);
}

/** Read visible PDF text with page coordinates and retain only printed page-header validity. */
export async function readAldiPdfPageValidity(pdfBytes, targetDate, { includeTextPages = false } = {}) {
  const pdfPages = await readProspectPdfTextPages(pdfBytes);
  const pages = [];
  for (const pdfPage of pdfPages) {
    const pageNumber = pdfPage.pageNumber;
    const items = pdfPage.items
      .filter((item) => item.y >= pdfPage.height - 65)
      .map((item) => ({ text: item.text, x: item.x, y: item.y }))
      .sort((a, b) => b.y - a.y || a.x - b.x);
    const grouped = [];
    for (const item of items) {
      let line = grouped.find((candidate) => Math.abs(candidate.y - item.y) < 2.5);
      if (!line) grouped.push(line = { y: item.y, items: [] });
      line.items.push(item);
    }
    const headerLines = grouped.sort((a, b) => b.y - a.y)
      .map((line) => line.items.sort((a, b) => a.x - b.x).map((item) => item.text).join(' '));
    const validityLines = headerLines.filter((line) => /\b(?:gültig|ab)\b|\d{1,2}\.\d{1,2}.*(?:-|–|bis).*\d{1,2}\.\d{1,2}/i.test(line));
    pages.push({ pageNumber, headerLines: validityLines, validity: parseAldiPageValidity(validityLines, targetDate) });
  }
  return { pageCount: pages.length, pages, ...(includeTextPages ? { textPages: pdfPages } : {}) };
}

function aldiTextPriceAnchors(page) {
  const anchors = [];
  const items = Array.isArray(page?.items) ? page.items : [];
  for (const item of items) {
    const text = String(item.text ?? '').trim();
    const combined = text.match(/^(\d{1,2})[.,](\d{2})\*?$/);
    if (!combined || Number(item.height ?? 0) < 6) continue;
    const value = Number(`${combined[1]}.${combined[2]}`);
    if (!Number.isFinite(value)) continue;
    anchors.push({
      value,
      x: Number(item.x ?? 0) + Number(item.width ?? 0) / 2,
      y: Number(item.y ?? 0) + Number(item.height ?? 0) / 2
    });
  }
  for (const integer of items) {
    if (!/^\d{1,2}$/.test(String(integer.text ?? '').trim()) || Number(integer.height ?? 0) < 40) continue;
    const integerCenterY = Number(integer.y ?? 0) + Number(integer.height ?? 0) / 2;
    const dot = items.find((item) => String(item.text ?? '').trim() === '.'
      && Math.abs((Number(item.y ?? 0) + Number(item.height ?? 0) / 2) - integerCenterY) <= 3
      && Number(item.x ?? 0) >= Number(integer.x ?? 0));
    if (!dot) continue;
    const decimalCandidates = items.filter((item) => /^\d{1,2}$/.test(String(item.text ?? '').trim())
      && Math.abs((Number(item.y ?? 0) + Number(item.height ?? 0) / 2) - integerCenterY) <= 8
      && Number(item.x ?? 0) > Number(dot.x ?? 0)
      && Number(item.x ?? 0) <= Number(dot.x ?? 0) + Number(page.width ?? 0) * 0.12
      && Number(item.height ?? 0) < Number(integer.height ?? 0));
    const decimal = decimalCandidates.sort((a, b) => Number(a.x ?? 0) - Number(b.x ?? 0));
    if (!decimal.length) continue;
    const decimalText = decimal.slice(0, 2).map((item) => String(item.text).trim()).join('');
    if (!/^\d{2}$/.test(decimalText)) continue;
    const value = Number(`${String(integer.text).trim()}.${decimalText}`);
    if (!Number.isFinite(value)) continue;
    anchors.push({ value, x: (Number(integer.x) + Number(decimal.at(-1).x) + Number(decimal.at(-1).width ?? 0)) / 2, y: integerCenterY });
  }
  return anchors;
}

function aldiTextProductLines(items) {
  const sorted = [...items].sort((a, b) => Number(b.y ?? 0) - Number(a.y ?? 0) || Number(a.x ?? 0) - Number(b.x ?? 0));
  const ignored = /^(?:aktion|angebot|bis zu|sparen|tiefkühlung|gültig|mo\.|di\.|mi\.|do\.|fr\.|sa\.|so\.)[.!]?$/iu;
  const candidates = sorted.filter((item) => {
    const text = String(item.text ?? '').trim();
    return /\p{L}/u.test(text) && !ignored.test(text) && !/[€%]/.test(text);
  });
  const brandIndex = candidates.findIndex((item) => {
    const text = String(item.text ?? '').trim();
    const letters = text.replace(/[^\p{L}]/gu, '');
    return letters.length >= 3 && text === text.toLocaleUpperCase('de-DE');
  });
  if (brandIndex < 0) return { name: null, description: null };
  const brand = String(candidates[brandIndex].text).trim();
  if (/^(?:bis(?:\s+z(?:\s+u)?)?|z|u|sparen|aktion|angebot)$/iu.test(brand)) return { name: null, description: null };
  const following = [];
  for (const item of candidates.slice(brandIndex + 1)) {
    const text = String(item.text ?? '').trim();
    const letters = text.replace(/[^\p{L}]/gu, '');
    if (letters.length >= 3 && text === text.toLocaleUpperCase('de-DE')) break;
    if (/^versch(?:\.|iedene)?\s+sorten/iu.test(text)) break;
    if (/^versch\.\s+gewichte/iu.test(text)) break;
    if (/^\d/.test(text) || /\b(?:kg|g|ml|l|cl)\b/i.test(text)) break;
    following.push(text);
    if (following.length >= 2) break;
  }
  return { name: [brand, ...following].join(' ').replace(/\s+/g, ' ').trim(), description: following.join(' ') || null };
}

/** Extract conservative review-only cards from PDF text geometry when official hotspots omit a card. */
export function extractAldiPdfTextRecords(page, { viewerUrl, targetDate, pageValidity = null } = {}) {
  if (!page || !isAldiOfficialUrl(viewerUrl) || !Number.isInteger(page.pageNumber)) return [];
  const anchors = aldiTextPriceAnchors(page);
  if (!anchors.length) return [];
  const columns = [];
  for (const anchor of [...anchors].sort((a, b) => a.x - b.x)) {
    const column = columns.find((candidate) => Math.abs(candidate.center - anchor.x) <= page.width * 0.18);
    if (column) { column.anchors.push(anchor); column.center = column.anchors.reduce((sum, item) => sum + item.x, 0) / column.anchors.length; }
    else columns.push({ center: anchor.x, anchors: [anchor] });
  }
  columns.sort((a, b) => a.center - b.center);
  const columnBounds = columns.map((column, index) => ({
    ...column,
    x0: index === 0 ? 0 : (columns[index - 1].center + column.center) / 2,
    x1: index === columns.length - 1 ? page.width : (column.center + columns[index + 1].center) / 2
  }));
  const records = [];
  for (const column of columnBounds) {
    const sortedAnchors = [...column.anchors].sort((a, b) => a.y - b.y);
    for (let index = 0; index < sortedAnchors.length; index += 1) {
      const anchor = sortedAnchors[index];
      const y0 = index === 0 ? 0 : (sortedAnchors[index - 1].y + anchor.y) / 2;
      const y1 = index === sortedAnchors.length - 1 ? page.height : sortedAnchors[index + 1].y;
      const regionItems = page.items.filter((item) => {
        const x = Number(item.x ?? 0) + Number(item.width ?? 0) / 2;
        const y = Number(item.y ?? 0) + Number(item.height ?? 0) / 2;
        return x >= column.x0 && x < column.x1 && y >= y0 && y <= y1;
      });
      const product = aldiTextProductLines(regionItems);
      const pack = regionItems.map((item) => String(item.text ?? '').trim()).find((text) => /\b\d+(?:[,.]\d+)?\s*[-–]?\s*(?:kg|g|ml|l|cl)\b/i.test(text)) ?? null;
      const validity = pageValidity ?? { status: 'unknown', validFrom: null, validUntil: null, text: null };
      const sourcePage = buildAldiViewerPageUrl(viewerUrl, page.pageNumber, page.pageCount ?? page.pageNumber);
      records.push({
        cardId: `pdf-text:${page.pageNumber}:${index + 1}`,
        name: product.name,
        productDescription: product.description,
        text: regionItems.map((item) => String(item.text ?? '').trim()).filter(Boolean).join('\n'),
        price: anchor.value,
        priceText: `${anchor.value.toFixed(2)} €`,
        cardPriceText: `${anchor.value.toFixed(2)} €`,
        packSizeText: pack,
        validFrom: validity.validFrom,
        validUntil: validity.validUntil,
        validityText: validity.text,
        validityStatus: validity.status,
        validity,
        sourceUrl: `${sourcePage}#pdf-page=${page.pageNumber}`,
        sourcePage,
        sourcePageNumber: page.pageNumber,
        source: 'aldi-official-prospect-pdf-text',
        sourceId: `pdf-page-${page.pageNumber}-card-${index + 1}`,
        bindingStatus: 'needs-review'
      });
    }
  }
  return records;
}

/** Convert one viewer-loaded ALDI product hotspot into a price/pack source record. */
export function extractAldiProductRecords(hotspots = [], { viewerUrl, spreadStartPage, pageCount, targetDate, pageValidity = new Map() } = {}) {
  if (!isAldiOfficialUrl(viewerUrl) || !Number.isInteger(spreadStartPage) || !Number.isInteger(pageCount)) return [];
  const records = [];
  for (const hotspot of Array.isArray(hotspots) ? hotspots : []) {
    if (hotspot?.type !== 'product' || !Array.isArray(hotspot.products)) continue;
    const x = Number(hotspot.position?.left);
    if (!Number.isFinite(x) || x < 0 || x > 1) continue;
    const pageNumber = spreadStartPage === 1 || spreadStartPage === pageCount
      ? spreadStartPage
      : Math.min(pageCount, spreadStartPage + (x >= 0.5 ? 1 : 0));
    const spreadRoute = aldiViewerPageRoute(spreadStartPage, pageCount);
    const pageUrl = buildAldiViewerPageUrl(viewerUrl, spreadStartPage, pageCount);
    const validity = pageValidity.get(pageNumber) ?? { status: 'unknown', validFrom: null, validUntil: null, text: null };
    for (const product of hotspot.products) {
      const productId = product?.id;
      if (productId == null) continue;
      const current = product.discountedPrice == null || product.discountedPrice === ''
        ? Number(product.price)
        : Number(product.discountedPrice);
      const previous = product.discountedPrice == null || product.discountedPrice === '' ? null : Number(product.price);
      if (!Number.isFinite(current)) continue;
      const name = [product.brand, product.title].filter(Boolean).join(' ').trim() || null;
      let productUrl = null;
      try {
        const base = new URL(viewerUrl);
        productUrl = new URL(`${base.pathname.replace(/\/page\/[^/]+\/?$/i, '').replace(/\/$/, '')}/product/${encodeURIComponent(String(productId))}`, base.origin).href;
      } catch { /* invalid source already checked above */ }
      const fallbackValidity = parseAldiPageValidity(product.customLabel1 ? [`ab ${product.customLabel1}`] : [], targetDate);
      const resolvedValidity = validity.status === 'unknown' && fallbackValidity.status !== 'unknown' ? fallbackValidity : validity;
      records.push({
        cardId: `${spreadRoute}:hotspot-${hotspot.id}:product-${productId}`,
        sourceId: String(productId),
        name,
        productDescription: product.description ?? null,
        sourceCategory: typeof product.productType === 'string' ? product.productType : null,
        text: [name, product.description, product.productType, product.customLabel9].filter(Boolean).join('\n'),
        price: Number.isFinite(current) ? current : null,
        priceDetails: {
          currentPrice: Number.isFinite(current) ? current : null,
          previousPrice: Number.isFinite(previous) ? previous : null,
          discountAmount: null,
          type: Number.isFinite(previous) ? 'offer-with-previous' : 'offer-price'
        },
        priceText: Number.isFinite(current) ? `${current.toFixed(2)} €${Number.isFinite(previous) ? ` ${previous.toFixed(2)} €` : ''}` : '',
        cardPriceText: Number.isFinite(current) ? `${current.toFixed(2)} €${Number.isFinite(previous) ? ` ${previous.toFixed(2)} €` : ''}` : '',
        packSizeText: [product.description, product.customLabel2].filter(Boolean).join('\n'),
        unitPriceText: product.customLabel9 ?? null,
        validFrom: resolvedValidity.validFrom,
        validUntil: resolvedValidity.validUntil,
        validityText: [resolvedValidity.text, product.customLabel1].filter(Boolean).join(' '),
        validityStatus: resolvedValidity.status,
        validity: resolvedValidity,
        sourceUrl: productUrl,
        sourcePage: pageUrl,
        sourcePageNumber: pageNumber,
        source: 'aldi-official-prospect-viewer',
        cardPosition: hotspot.position
      });
    }
  }
  return records;
}

function isoWeek(date) {
  const weekday = (date.getUTCDay() + 6) % 7;
  const thursday = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate() + 3 - weekday));
  const firstThursday = new Date(Date.UTC(thursday.getUTCFullYear(), 0, 4));
  const firstWeekday = (firstThursday.getUTCDay() + 6) % 7;
  const firstWeekThursday = new Date(Date.UTC(firstThursday.getUTCFullYear(), 0, 4 + 3 - firstWeekday));
  return { year: thursday.getUTCFullYear(), week: 1 + Math.round((thursday - firstWeekThursday) / 604800000) };
}

function decodeHtml(value) {
  return value.replaceAll('&amp;', '&').replaceAll('&#x2F;', '/').replaceAll('&quot;', '"').replaceAll('&#39;', "'");
}

/** Extract only ALDI SÜD prospect links carrying an ISO week in their official slug. */
export function extractAldiProspectLinks(html, baseUrl = 'https://www.aldi-sued.de/prospekte') {
  if (typeof html !== 'string' || !isAldiOfficialUrl(baseUrl)) return [];
  const records = new Map();
  const anchorRe = /<a\b([^>]*?)href\s*=\s*(["'])(.*?)\2([^>]*)>([\s\S]*?)<\/a>/gi;
  for (const match of html.matchAll(anchorRe)) {
    const href = decodeHtml(match[3].trim());
    let url;
    try { url = new URL(href, baseUrl); } catch { continue; }
    const week = url.pathname.match(/\/kw(\d{1,2})-(\d{2})(?:-[a-z0-9-]+)?\/?$/i);
    if (!week || !isAldiOfficialUrl(url.href)) continue;
    const label = `${match[1]} ${match[4]} ${match[5]}`.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    records.set(url.href, {
      url: url.href,
      label,
      isoWeek: Number(week[1]),
      isoYear: 2000 + Number(week[2])
    });
  }
  return [...records.values()];
}

/** Select a single official issue by the target date's ISO week; ambiguity fails closed. */
export function selectAldiProspectForDate(html, targetDate, baseUrl) {
  const date = parseCalendarDate(targetDate);
  if (!date) return { status: 'invalid-date', targetDate, candidates: [] };
  const targetWeek = isoWeek(date);
  const candidates = extractAldiProspectLinks(html, baseUrl).filter((item) =>
    item.isoWeek === targetWeek.week && item.isoYear === targetWeek.year);
  if (!candidates.length) return { status: 'not-available', targetDate, targetWeek, candidates: [] };
  if (candidates.length > 1) return { status: 'ambiguous', targetDate, targetWeek, candidates };
  return { status: 'selected', targetDate, targetWeek, candidate: candidates[0], candidates };
}

function collectBalancedJson(text, start) {
  let depth = 0;
  let inString = false;
  let escaped = false;
  for (let index = start; index < text.length; index += 1) {
    const char = text[index];
    if (inString) {
      if (escaped) escaped = false;
      else if (char === '\\') escaped = true;
      else if (char === '"') inString = false;
      continue;
    }
    if (char === '"') inString = true;
    else if (char === '{') depth += 1;
    else if (char === '}' && --depth === 0) return text.slice(start, index + 1);
  }
  return null;
}

/** Read page count, PDF URL and explicit offer dates from the public official viewer HTML. */
export function readAldiViewerMetadata(html, viewerUrl, targetDate = null) {
  if (typeof html !== 'string' || !isAldiOfficialUrl(viewerUrl)) return { status: 'invalid-source' };
  const description = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i)?.[1]
    ?? html.match(/<meta\s+content=["']([^"']*)["']\s+name=["']description["']/i)?.[1]
    ?? '';
  const decodedDescription = decodeHtml(description);
  const dates = [...decodedDescription.matchAll(/\b(\d{1,2})\.(\d{1,2})\.(\d{4})\b/g)]
    .map((match) => `${match[3]}-${match[2].padStart(2, '0')}-${match[1].padStart(2, '0')}`)
    .filter((value) => parseCalendarDate(value));
  const dataStart = html.search(/(?:var|let|const)\s+data\s*=\s*\{/);
  let data = null;
  if (dataStart >= 0) {
    const objectStart = html.indexOf('{', dataStart);
    const json = collectBalancedJson(html, objectStart);
    if (json) {
      try { data = JSON.parse(json); } catch { /* viewer data can change format; report unknown below */ }
    }
  }
  const pdfRaw = data?.view?.config?.downloadPdfUrl ?? data?.config?.downloadPdfUrl ?? null;
  let pdfUrl = null;
  if (typeof pdfRaw === 'string') {
    try {
      const parsed = new URL(pdfRaw, viewerUrl);
      if (parsed.protocol === 'https:' && ['view.publitas.com', 'publitas.com'].includes(parsed.hostname)) pdfUrl = parsed.href;
    } catch { /* no verified PDF source */ }
  }
  const pageCount = Number(data?.view?.config?.numPages ?? data?.config?.numPages ?? data?.numPages);
  const target = targetDate == null ? null : parseCalendarDate(targetDate);
  // The viewer description lists offer start days (for example Monday and
  // Thursday), not the issue's full validity interval. Select the issue by
  // ISO week here; printed page/card validity is checked against targetDate
  // after reading the official PDF.
  const targetWeek = target ? isoWeek(target) : null;
  const datesInTargetWeek = targetWeek
    ? dates.filter((value) => {
      const date = parseCalendarDate(value);
      const week = date ? isoWeek(date) : null;
      return week?.year === targetWeek.year && week?.week === targetWeek.week;
    })
    : [];
  const validityStatus = targetDate == null ? 'unchecked' : !target ? 'invalid-date' : datesInTargetWeek.length ? 'issue-week-matches' : 'target-date-not-listed';
  const metadataAvailable = Number.isInteger(pageCount) && pageCount > 0 && Boolean(pdfUrl);
  return {
    status: !metadataAvailable ? 'incomplete-metadata' : validityStatus === 'target-date-not-listed' ? 'target-date-not-listed' : validityStatus === 'invalid-date' ? 'invalid-date' : 'available',
    viewerUrl: new URL(viewerUrl).href,
    title: html.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.replace(/\s+/g, ' ').trim() ?? null,
    validityDates: [...new Set(dates)],
    validityStatus,
    pageCount: Number.isInteger(pageCount) && pageCount > 0 ? pageCount : null,
    pdfUrl,
    cacheToken: typeof data?.cacheToken === 'string' && data.cacheToken ? data.cacheToken : null
  };
}

function buildAldiHotspotsDataUrl(viewerUrl, pageNumber, pageCount, cacheToken) {
  if (typeof cacheToken !== 'string' || !cacheToken) return null;
  const pageUrl = buildAldiViewerPageUrl(viewerUrl, pageNumber, pageCount);
  if (!pageUrl) return null;
  const url = new URL(pageUrl);
  url.pathname = `${url.pathname.replace(/\/$/, '')}/hotspots_data.json`;
  url.searchParams.set('version', cacheToken);
  url.searchParams.set('page', '1');
  return url.href;
}

export async function mapAldiHotspotsWithConcurrency(items, concurrency, mapper) {
  const results = new Array(items.length);
  let nextIndex = 0;
  const workerCount = Math.min(items.length, Math.max(1, Math.floor(concurrency) || 1));
  await Promise.all(Array.from({ length: workerCount }, async () => {
    while (true) {
      const index = nextIndex;
      nextIndex += 1;
      if (index >= items.length) return;
      results[index] = await mapper(items[index], index);
    }
  }));
  return results;
}

/**
 * Read the complete public ALDI viewer issue. The hotspot JSON is consumed only
 * after the official viewer requests it while opening each visible spread.
 */
export async function collectAldiOfficialProspect({ indexUrl, targetDate, fetchImpl = fetch } = {}) {
  const startedAt = Date.now();
  if (!isAldiOfficialUrl(indexUrl)) throw new Error('Ungültige ALDI-SÜD-Quelle.');
  const indexResponse = await fetchImpl(indexUrl, { signal: AbortSignal.timeout(60000), headers: ALDI_FETCH_HEADERS });
  if (!indexResponse.ok || !isAldiOfficialUrl(indexResponse.url || indexUrl)) throw new Error(`ALDI-Prospektindex antwortete mit HTTP ${indexResponse.status}.`);
  const indexHtml = await indexResponse.text();
  const selection = selectAldiProspectForDate(indexHtml, targetDate, indexUrl);
  if (selection.status === 'not-available') {
    return { status: 'not-available', selection, pagesExpected: null, pagesRead: 0, cards: [], retrievalMs: Date.now() - startedAt };
  }
  if (selection.status !== 'selected') throw new Error(`ALDI-Prospekt kann nicht eindeutig gewählt werden (${selection.status}).`);

  const viewerResponse = await fetchImpl(selection.candidate.url, { signal: AbortSignal.timeout(60000), headers: ALDI_FETCH_HEADERS });
  if (!viewerResponse.ok || !isAldiOfficialUrl(viewerResponse.url || selection.candidate.url)) throw new Error(`ALDI-Viewer antwortete mit HTTP ${viewerResponse.status}.`);
  const viewerHtml = await viewerResponse.text();
  const metadata = readAldiViewerMetadata(viewerHtml, selection.candidate.url, targetDate);
  if (metadata.status !== 'available') throw new Error(`ALDI-Viewer-Metadaten unvollständig oder Ausgabe nicht gültig (${metadata.status}).`);
  if (!metadata.cacheToken) throw new Error('ALDI-Viewer liefert keinen öffentlichen Cache-Token für die Kartenansicht.');
  const pdfDownload = await fetchProspectPdf(metadata.pdfUrl, {
    fetchImpl,
    maxBytes: 120 * 1024 * 1024,
    allowUrl: (value) => {
      try { return ['view.publitas.com', 'publitas.com'].includes(new URL(value).hostname.toLowerCase()); }
      catch { return false; }
    }
  });
  const pdfBuffer = pdfDownload.bytes;
  const retrievalMs = Date.now() - startedAt;
  const pdfExtractionStartedAt = Date.now();
  const pdfValidity = await readAldiPdfPageValidity(pdfBuffer, targetDate, { includeTextPages: true });
  const pdfExtractionMs = Date.now() - pdfExtractionStartedAt;
  if (pdfValidity.pageCount !== metadata.pageCount) throw new Error(`ALDI-Seitenzahl widerspricht sich: Viewer ${metadata.pageCount}, PDF ${pdfValidity.pageCount}.`);

  const spreadStarts = [1];
  for (let number = 2; number < metadata.pageCount; number += 2) spreadStarts.push(number);
  if (metadata.pageCount > 1) spreadStarts.push(metadata.pageCount);
  const cards = [];
  const pagesRead = new Set();
  let hotspotCount = 0;
  let productHotspotCount = 0;
  let unpricedProductCount = 0;
  const hotspotFetchStartedAt = Date.now();
  const spreadErrors = [];
  const spreadResults = await mapAldiHotspotsWithConcurrency(spreadStarts, 4, async (spreadStartPage) => {
    const spreadUrl = buildAldiViewerPageUrl(metadata.viewerUrl, spreadStartPage, metadata.pageCount);
    if (!spreadUrl) return { spreadStartPage, error: 'Ungültiger Viewer-Seitenpfad.' };
    try {
      const dataUrl = buildAldiHotspotsDataUrl(metadata.viewerUrl, spreadStartPage, metadata.pageCount, metadata.cacheToken);
      if (!dataUrl) throw new Error('ALDI-Hotspot-URL konnte nicht aus Viewer-Metadaten gebildet werden.');
      const response = await fetchImpl(dataUrl, { signal: AbortSignal.timeout(30000), headers: ALDI_FETCH_HEADERS });
      if (!response.ok || !isAldiOfficialUrl(response.url || dataUrl)) throw new Error(`Hotspot-Abruf antwortete mit HTTP ${response.status}.`);
      const hotspots = readAldiHotspotsPayload(await response.json());
      if (hotspots == null) throw new Error('Unbekanntes Hotspot-Datenformat.');
      return { spreadStartPage, hotspots };
    } catch (error) {
      return { spreadStartPage, error: error instanceof Error ? error.message : String(error) };
    }
  });
  for (const result of spreadResults) {
    const { spreadStartPage, hotspots, error } = result;
    if (error) {
      spreadErrors.push(`Seite ${spreadStartPage}: ${error}`);
      continue;
    }
    hotspotCount += hotspots.length;
    productHotspotCount += hotspots.filter((hotspot) => hotspot?.type === 'product').length;
    unpricedProductCount += hotspots.filter((hotspot) => hotspot?.type === 'product'
      && Array.isArray(hotspot.products)
      && hotspot.products.some((product) => !Number.isFinite(Number(product?.discountedPrice ?? product?.price)))).length;
    const coveredPages = spreadStartPage === 1 || spreadStartPage === metadata.pageCount
      ? [spreadStartPage]
      : [spreadStartPage, Math.min(metadata.pageCount, spreadStartPage + 1)];
    coveredPages.forEach((number) => pagesRead.add(number));
    cards.push(...extractAldiProductRecords(hotspots, {
      viewerUrl: metadata.viewerUrl,
      spreadStartPage,
      pageCount: metadata.pageCount,
      targetDate,
      pageValidity: new Map(pdfValidity.pages.map((item) => [item.pageNumber, item.validity]))
    }));
  }
  const textFallbackCards = (pdfValidity.textPages ?? [])
    .map((page) => ({ ...page, pageCount: metadata.pageCount }))
    .flatMap((page) => extractAldiPdfTextRecords(page, {
      viewerUrl: metadata.viewerUrl,
      targetDate,
      pageValidity: pdfValidity.pages.find((entry) => entry.pageNumber === page.pageNumber)?.validity
    }))
    .filter((card) => card.name && card.packSizeText);
  const normalizeName = (value) => String(value ?? '').toLocaleLowerCase('de-DE').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  for (const candidate of textFallbackCards) {
    const candidateTokens = normalizeName(candidate.name).split(/\s+/).filter((token) => token.length >= 3);
    const duplicate = cards.some((existing) => existing.sourcePageNumber === candidate.sourcePageNumber
      && candidateTokens.length > 0
      && candidateTokens.filter((token) => normalizeName(existing.name).includes(token)).length / candidateTokens.length >= 0.5);
    if (!duplicate) cards.push(candidate);
  }
  const pdfValiditySummary = { pageCount: pdfValidity.pageCount, pages: pdfValidity.pages };
  return {
    status: spreadErrors.length ? 'failed' : 'incomplete',
    selection,
    metadata,
    pdfValidity: pdfValiditySummary,
    pagesExpected: metadata.pageCount,
    pagesRead: pagesRead.size,
    hotspotCount,
    productHotspotCount,
    unpricedProductCount,
    cards,
    spreadErrors,
    retrievalMs,
    pdfExtractionMs,
    pdfCacheHit: pdfDownload.cacheHit,
    pdfSha256: pdfDownload.sha256,
    hotspotFetchMs: Date.now() - hotspotFetchStartedAt,
    totalMs: Date.now() - startedAt
  };
}
