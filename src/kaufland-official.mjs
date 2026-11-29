const VIEWER_HOST = 'leaflets.kaufland.com';
const API_HOST = 'endpoints.leaflets.schwarz';
const CARD_HOST = 'filiale.kaufland.de';
const PDF_HOST = 'assets.leaflets.schwarz';
const API_PATH = '/v4/flyer';
const MAX_RESPONSE_BYTES = 16 * 1024 * 1024;
const FETCH_TIMEOUT_MS = 30_000;
const MAX_STORE_BYTES = 4 * 1024 * 1024;

function safeHttpsUrl(value, host) {
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || url.hostname.toLowerCase() !== host
      || url.username || url.password || (url.port && url.port !== '443')) return null;
    return url;
  } catch {
    return null;
  }
}

function hasExpectedViewerPath(url, flyerIdentifier) {
  return url?.pathname.replace(/\/$/, '') === `/de-DE/${flyerIdentifier}/ar/5103`;
}

function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value ?? ''))) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function positive(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0;
}

function readCard(link, page, pdfPageNumber, viewerUrl) {
  if (link?.displayType !== 'product' || typeof link.id !== 'string' || !link.id.trim()) return null;
  const title = String(link.title ?? link.productDetails?.title ?? '').trim();
  const detailUrl = safeHttpsUrl(link.url, CARD_HOST);
  const bounds = ['left', 'top', 'width', 'height'].map((key) => Number(link[key]));
  if (!title || !detailUrl || bounds.some((value) => !Number.isFinite(value))
    || bounds[0] < 0 || bounds[1] < 0 || bounds[2] <= 0 || bounds[3] <= 0
    || bounds[0] + bounds[2] > 100.1 || bounds[1] + bounds[3] > 100.1) return null;
  return {
    cardId: `kaufland-${page.number}-${link.id}`,
    sourceId: String(link.productDetails?.productId ?? link.id),
    name: title,
    detailUrl: detailUrl.href,
    sourcePageNumber: page.number,
    pdfPageNumber,
    bounds: { left: bounds[0], top: bounds[1], width: bounds[2], height: bounds[3] },
    pageTitle: String(page.title ?? ''),
    pageAltText: String(page.altText ?? ''),
    sourceUrl: `${viewerUrl.replace(/\/$/, '')}/view/flyer/page/${page.number}`
  };
}

/** Validate and index the official Kaufland leaflet metadata without promoting unpriced cards. */
export function parseKauflandFlyerPayload(payload, {
  viewerUrl,
  targetDate,
  flyerIdentifier = 'DE_de_KDZ1_5103_D49'
} = {}) {
  const viewer = safeHttpsUrl(viewerUrl, VIEWER_HOST);
  if (!viewer || !hasExpectedViewerPath(viewer, flyerIdentifier)) {
    throw new Error('Kaufland-Viewer-URL bestätigt nicht die konfigurierte Prospektkennung.');
  }
  if (!validDate(targetDate)) throw new Error('Kaufland-Zieldatum muss ein gültiges YYYY-MM-DD-Datum sein.');
  if (payload && typeof payload === 'object' && payload.success === false && !payload.flyer) {
    return { status: 'not-available', locationStatus: 'unknown', flyer: null, pages: [], cards: [], errors: [] };
  }
  if (!payload || typeof payload !== 'object' || payload.success !== true || !payload.flyer) {
    throw new Error('Kaufland-Viewer-API lieferte eine unerwartete oder unvollständige JSON-Antwort.');
  }

  const flyer = payload.flyer;
  if (String(flyerIdentifier) !== 'DE_de_KDZ1_5103_D49') {
    throw new Error('Für Kaufland ist ausschließlich die Prospektkennung 5103 freigegeben.');
  }
  if (!/^[0-9a-f-]{36}$/i.test(String(flyer.id ?? ''))
    || !validDate(flyer.startDate) || !validDate(flyer.endDate)
    || flyer.startDate > flyer.endDate || !Array.isArray(flyer.regions)
    || !flyer.regions.some((region) => String(region?.code) === '5103')
    || !Array.isArray(flyer.pages) || !flyer.pages.length) {
    throw new Error('Kaufland-Viewer lieferte keine gültige, auf Filialkennung 5103 bezogene Prospektausgabe.');
  }

  const pdfUrl = safeHttpsUrl(flyer.pdfUrl, PDF_HOST);
  if (!pdfUrl || !pdfUrl.pathname.includes(`/${flyer.id}/`) || !pdfUrl.pathname.toLowerCase().endsWith('.pdf')) {
    throw new Error('Kaufland-PDF-Link ist nicht als offizielle Datei dieser Ausgabe bestätigt.');
  }
  const availableForTarget = flyer.startDate <= targetDate && targetDate <= flyer.endDate;
  if (!availableForTarget) return { status: 'not-available', locationStatus: 'unknown', flyer: null, pages: [], cards: [], errors: [] };

  const pageNumbers = new Set();
  let pdfPageNumber = 0;
  const pages = [];
  const cards = [];
  let invalidCardCount = 0;
  for (const page of flyer.pages) {
    const number = Number(page?.number);
    const type = String(page?.type ?? '').toUpperCase();
    if (!Number.isInteger(number) || number < 1 || pageNumbers.has(number)
      || !['STANDARD', 'PROMOTION'].includes(type) || !Array.isArray(page.links)) {
      throw new Error('Kaufland-Seitenindex ist ungültig oder hat doppelte Seitennummern.');
    }
    pageNumbers.add(number);
    const imageUrl = String(page.image ?? '');
    if (!safeHttpsUrl(imageUrl, 'imgproxy.leaflets.schwarz')) throw new Error(`Kaufland-Seite ${number} hat kein freigegebenes offizielles Bild.`);
    if (type === 'STANDARD') pdfPageNumber += 1;
    const pageRecord = {
      number,
      type,
      pdfPageNumber: type === 'STANDARD' ? pdfPageNumber : null,
      title: String(page.title ?? ''),
      altText: String(page.altText ?? ''),
      imageUrl,
      productLinkCount: 0
    };
    for (const link of page.links) {
      if (link?.displayType !== 'product') continue;
      if (type !== 'STANDARD') {
        invalidCardCount += 1;
        continue;
      }
      const card = readCard(link, pageRecord, pdfPageNumber, viewer.href);
      if (!card) {
        invalidCardCount += 1;
        continue;
      }
      cards.push(card);
      pageRecord.productLinkCount += 1;
    }
    pages.push(pageRecord);
  }
  if (pages.some((page, index) => page.number !== index + 1)) {
    throw new Error('Kaufland-Seitenindex enthält Lücken; Seitenabdeckung bleibt ungeklärt.');
  }

  return {
    status: 'available',
    // Flyer region identifiers do not establish a physical branch address.
    // Callers must keep this source review-only until the store is independently verified.
    locationStatus: 'unknown',
    flyer: {
      id: String(flyer.id),
      title: String(flyer.title ?? ''),
      metadataStartDate: flyer.startDate,
      metadataEndDate: flyer.endDate,
      pdfUrl: pdfUrl.href,
      viewerUrl: viewer.href,
      flyerIdentifier
    },
    pages,
    cards,
    standardPageCount: pages.filter((page) => page.type === 'STANDARD').length,
    promotionPageCount: pages.filter((page) => page.type === 'PROMOTION').length,
    indexedProductLinkCount: cards.length,
    invalidCardCount,
    errors: []
  };
}

export async function collectKauflandOfficialProspect({
  viewerUrl,
  targetDate,
  flyerIdentifier = 'DE_de_KDZ1_5103_D49',
  storeUrl = null,
  expectedAddress = null,
  fetchImpl = globalThis.fetch
} = {}) {
  const startedAt = Date.now();
  const viewer = safeHttpsUrl(viewerUrl, VIEWER_HOST);
  if (!viewer || !hasExpectedViewerPath(viewer, flyerIdentifier)) {
    throw new Error('Kaufland-Viewer-URL muss die offizielle Kennung 5103 enthalten.');
  }
  if (!validDate(targetDate)) throw new Error('Kaufland-Zieldatum muss ein gültiges YYYY-MM-DD-Datum sein.');
  const apiUrl = new URL(API_PATH, `https://${API_HOST}`);
  apiUrl.searchParams.set('flyer_identifier', flyerIdentifier);
  const response = await fetchImpl(apiUrl, {
    redirect: 'error',
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    headers: { accept: 'application/json' }
  });
  if (!response.ok) throw new Error(`Kaufland-Viewer-API antwortete mit HTTP ${response.status}.`);
  if (response.url && response.url !== apiUrl.href) throw new Error('Kaufland-Viewer-API wurde unerwartet umgeleitet.');
  if (!response.headers.get('content-type')?.toLowerCase().includes('application/json')) {
    throw new Error('Kaufland-Viewer-API lieferte kein JSON.');
  }
  const length = Number(response.headers.get('content-length'));
  if (Number.isFinite(length) && length > MAX_RESPONSE_BYTES) throw new Error('Kaufland-Viewer-Metadaten überschreiten die erlaubte Größe.');
  const payload = await response.json();
  const collected = parseKauflandFlyerPayload(payload, { viewerUrl: viewer.href, targetDate, flyerIdentifier });
  let visibleAddress = null;
  let locationStatus = 'unknown';
  if (storeUrl && expectedAddress) {
    const store = safeHttpsUrl(storeUrl, CARD_HOST);
    if (store && /\/service\/filiale\/wuerzburg-grombuehl-5103\.html$/i.test(store.pathname)) {
      try {
        const storeResponse = await fetchImpl(store.href, {
          redirect: 'error',
          signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
          headers: { accept: 'text/html' }
        });
        if (storeResponse.ok && storeResponse.headers.get('content-type')?.toLowerCase().includes('text/html')) {
          const length = Number(storeResponse.headers.get('content-length'));
          if (!Number.isFinite(length) || length <= MAX_STORE_BYTES) {
            const html = await storeResponse.text();
            if (Buffer.byteLength(html, 'utf8') <= MAX_STORE_BYTES) {
              const street = html.match(/itemprop=["']streetAddress["'][^>]*content=["']([^"']+)["']/i)?.[1]?.trim() ?? '';
              const city = html.match(/class=["'][^"']*m-store-info__city[^"']*["'][^>]*>([^<]+)</i)?.[1]?.trim() ?? '';
              const visible = `${street}, ${city}`.replace(/^,\s*|,\s*$/g, '').trim();
              const expected = String(expectedAddress).toLocaleLowerCase('de-DE').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
              const normalizedVisible = visible.toLocaleLowerCase('de-DE').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
              const expectedStreet = expected.match(/^[^,]+/)?.[0]?.trim() ?? '';
              const expectedZip = expected.match(/\b\d{5}\b/)?.[0] ?? '';
              const expectedCity = expected.match(/\b\d{5}\s+([^,]+)/)?.[1]?.trim().split(/[-–—]/)[0]?.trim() ?? '';
              if (street && city && expectedStreet && expectedZip && expectedCity
                && normalizedVisible.includes(expectedStreet)
                && normalizedVisible.includes(expectedZip)
                && normalizedVisible.includes(expectedCity)) {
                visibleAddress = visible;
                locationStatus = 'matched';
              }
            }
          }
        }
      } catch {
        // A blocked/unreadable store page must remain unknown, never guessed.
      }
    }
  }
  return { ...collected, visibleAddress, locationStatus, apiUrl: apiUrl.href, retrievalMs: Date.now() - startedAt };
}

export function isKauflandOfficialViewerUrl(value, flyerIdentifier = 'DE_de_KDZ1_5103_D49') {
  const url = safeHttpsUrl(value, VIEWER_HOST);
  return Boolean(url && hasExpectedViewerPath(url, flyerIdentifier));
}

export function isKauflandOfficialStoreUrl(value) {
  const url = safeHttpsUrl(value, CARD_HOST);
  return Boolean(url && /\/service\/filiale\/wuerzburg-grombuehl-5103\.html$/i.test(url.pathname));
}
