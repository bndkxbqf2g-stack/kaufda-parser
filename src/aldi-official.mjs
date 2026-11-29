const ALDI_HOSTS = new Set(['aldi-sued.de', 'www.aldi-sued.de', 'prospekt.aldi-sued.de']);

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
export async function readAldiPdfPageValidity(pdfBytes, targetDate) {
  if (!(pdfBytes instanceof Uint8Array) || !pdfBytes.length) throw new Error('ALDI-PDF ist leer oder ungültig.');
  const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const document = await getDocument({ data: pdfBytes, verbosity: 0 }).promise;
  const pages = [];
  for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber += 1) {
    const page = await document.getPage(pageNumber);
    const height = page.getViewport({ scale: 1 }).height;
    const content = await page.getTextContent();
    const items = content.items.filter((item) => typeof item.str === 'string' && item.str.trim())
      .map((item) => ({ text: item.str.trim().replace(/\s+/g, ' '), x: item.transform?.[4] ?? 0, y: item.transform?.[5] ?? 0 }))
      .filter((item) => item.y >= height - 65)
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
    page.cleanup();
  }
  await document.destroy();
  return { pageCount: pages.length, pages };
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
  const validityStatus = targetDate == null ? 'unchecked' : !target ? 'invalid-date' : dates.includes(targetDate) ? 'covers-target-date' : 'target-date-not-listed';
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

/**
 * Read the complete public ALDI viewer issue. The hotspot JSON is consumed only
 * after the official viewer requests it while opening each visible spread.
 */
export async function collectAldiOfficialProspect({ indexUrl, targetDate, fetchImpl = fetch } = {}) {
  const startedAt = Date.now();
  if (!isAldiOfficialUrl(indexUrl)) throw new Error('Ungültige ALDI-SÜD-Quelle.');
  const indexResponse = await fetchImpl(indexUrl, { signal: AbortSignal.timeout(60000) });
  if (!indexResponse.ok || !isAldiOfficialUrl(indexResponse.url || indexUrl)) throw new Error(`ALDI-Prospektindex antwortete mit HTTP ${indexResponse.status}.`);
  const indexHtml = await indexResponse.text();
  const selection = selectAldiProspectForDate(indexHtml, targetDate, indexUrl);
  if (selection.status === 'not-available') {
    return { status: 'not-available', selection, pagesExpected: null, pagesRead: 0, cards: [], retrievalMs: Date.now() - startedAt };
  }
  if (selection.status !== 'selected') throw new Error(`ALDI-Prospekt kann nicht eindeutig gewählt werden (${selection.status}).`);

  const viewerResponse = await fetchImpl(selection.candidate.url, { signal: AbortSignal.timeout(60000) });
  if (!viewerResponse.ok || !isAldiOfficialUrl(viewerResponse.url || selection.candidate.url)) throw new Error(`ALDI-Viewer antwortete mit HTTP ${viewerResponse.status}.`);
  const viewerHtml = await viewerResponse.text();
  const metadata = readAldiViewerMetadata(viewerHtml, selection.candidate.url, targetDate);
  if (metadata.status !== 'available') throw new Error(`ALDI-Viewer-Metadaten unvollständig oder Ausgabe nicht gültig (${metadata.status}).`);
  if (!metadata.cacheToken) throw new Error('ALDI-Viewer liefert keinen öffentlichen Cache-Token für die Kartenansicht.');
  const pdfResponse = await fetchImpl(metadata.pdfUrl, { signal: AbortSignal.timeout(90000) });
  const pdfHost = (() => { try { return new URL(pdfResponse.url || metadata.pdfUrl).hostname; } catch { return ''; } })();
  if (!pdfResponse.ok || !['view.publitas.com', 'publitas.com'].includes(pdfHost)) throw new Error(`ALDI-Original-PDF antwortete mit HTTP ${pdfResponse.status}.`);
  const pdfBuffer = new Uint8Array(await pdfResponse.arrayBuffer());
  if (pdfBuffer.length < 10000 || new TextDecoder().decode(pdfBuffer.subarray(0, 5)) !== '%PDF-') throw new Error('ALDI-Original-PDF fehlt oder ist kein gültiges PDF.');
  const retrievalMs = Date.now() - startedAt;
  const pdfExtractionStartedAt = Date.now();
  const pdfValidity = await readAldiPdfPageValidity(pdfBuffer, targetDate);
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
  for (const spreadStartPage of spreadStarts) {
    const spreadUrl = buildAldiViewerPageUrl(metadata.viewerUrl, spreadStartPage, metadata.pageCount);
    if (!spreadUrl) { spreadErrors.push(`Ungültiger Viewer-Seitenpfad ab Seite ${spreadStartPage}.`); continue; }
    try {
      const dataUrl = buildAldiHotspotsDataUrl(metadata.viewerUrl, spreadStartPage, metadata.pageCount, metadata.cacheToken);
      if (!dataUrl) throw new Error('ALDI-Hotspot-URL konnte nicht aus Viewer-Metadaten gebildet werden.');
      const response = await fetchImpl(dataUrl, { signal: AbortSignal.timeout(30000) });
      if (!response.ok || !isAldiOfficialUrl(response.url || dataUrl)) throw new Error(`Hotspot-Abruf antwortete mit HTTP ${response.status}.`);
      const hotspots = readAldiHotspotsPayload(await response.json());
      if (hotspots == null) throw new Error('Unbekanntes Hotspot-Datenformat.');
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
    } catch (error) {
      spreadErrors.push(`Seite ${spreadStartPage}: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  return {
    status: spreadErrors.length ? 'failed' : 'incomplete',
    selection,
    metadata,
    pdfValidity,
    pagesExpected: metadata.pageCount,
    pagesRead: pagesRead.size,
    hotspotCount,
    productHotspotCount,
    unpricedProductCount,
    cards,
    spreadErrors,
    retrievalMs,
    pdfExtractionMs,
    hotspotFetchMs: Date.now() - hotspotFetchStartedAt,
    totalMs: Date.now() - startedAt
  };
}
