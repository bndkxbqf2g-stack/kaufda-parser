import { fetchProspectPdf, readProspectPdfTextPages } from './prospect-pdf.mjs';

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

function safeKauflandDetailUrl(value) {
  const filialeUrl = safeHttpsUrl(value, CARD_HOST);
  if (filialeUrl) return filialeUrl;
  const viewerUrl = safeHttpsUrl(value, VIEWER_HOST);
  if (!viewerUrl || viewerUrl.search || viewerUrl.hash
    || !/^\/pdp\/detail\.storeName=DE4873\.articleId=\d{8}\.advertisingWeek=\d{1,2}\.html$/i.test(viewerUrl.pathname)) {
    return null;
  }
  return viewerUrl;
}

function isApprovedFlyerIdentifier(value) {
  return /^DE_de_KDZ1_5103_D\d+(?:-P)?$/.test(String(value ?? ''));
}

function flyerIdentifierFromViewerUrl(url) {
  return url?.pathname.match(/^\/de-DE\/(DE_de_KDZ1_5103_D\d+(?:-P)?)\/ar\/5103\/?$/)?.[1] ?? null;
}

function hasExpectedViewerPath(url, flyerIdentifier = null) {
  const resolvedIdentifier = flyerIdentifier ?? flyerIdentifierFromViewerUrl(url);
  return isApprovedFlyerIdentifier(resolvedIdentifier)
    && url?.pathname.replace(/\/$/, '') === `/de-DE/${resolvedIdentifier}/ar/5103`;
}

function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value ?? ''))) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

/**
 * Resolve a detail-link store code only in the context of the validated
 * official 5103 flyer/store proof. DE4873 links may occur in that same issue;
 * they are not a standalone branch proof.
 */
export function kauflandDetailLinkStatus(detailUrlOrStore, locationStatus = 'unknown') {
  const value = String(detailUrlOrStore ?? '');
  const store = value.match(/(?:storeName=|DE)(\d{4})/i)?.[1] ?? value.toUpperCase();
  if (locationStatus !== 'matched') return 'needs-review';
  if (store === '5103') return 'validated-target-store';
  if (store === '4873') return 'validated-same-official-issue';
  return 'needs-review';
}

function positive(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0;
}

function readCard(link, page, pdfPageNumber, viewerUrl) {
  if (link?.displayType !== 'product' || typeof link.id !== 'string' || !link.id.trim()) return null;
  const title = String(link.title ?? link.productDetails?.title ?? '').trim();
  const detailUrl = safeKauflandDetailUrl(link.url);
  const bounds = ['left', 'top', 'width', 'height'].map((key) => Number(link[key]));
  if (!title || !detailUrl || bounds.some((value) => !Number.isFinite(value))
    || bounds[0] < 0 || bounds[1] < 0 || bounds[2] <= 0 || bounds[3] <= 0
    || bounds[0] + bounds[2] > 100.1 || bounds[1] + bounds[3] > 100.1) return null;
  const viewerPageNumber = page.number;
  const viewerPageUrl = `${viewerUrl.replace(/\/$/, '')}/view/flyer/page/${viewerPageNumber}`;
  return {
    cardId: `kaufland-${viewerPageNumber}-${link.id}`,
    sourceId: String(link.productDetails?.productId ?? link.id),
    name: title,
    detailUrl: detailUrl.href,
    // sourcePageNumber is the physical PDF page used by the shared feed
    // contract. The viewer page is kept separately because PROMOTION pages
    // may be present in the viewer index without occupying a PDF page.
    sourcePageNumber: pdfPageNumber,
    viewerPageNumber,
    viewerPageUrl,
    pdfPageNumber,
    bounds: { left: bounds[0], top: bounds[1], width: bounds[2], height: bounds[3] },
    pageTitle: String(page.title ?? ''),
    pageAltText: String(page.altText ?? ''),
    sourceUrl: viewerPageUrl
  };
}

function cleanPdfText(value) {
  return String(value ?? '').replace(/\s+/g, ' ').trim();
}

function normalizedPercent(value, total) {
  return Number.isFinite(value) && Number.isFinite(total) && total > 0 ? value / total * 100 : null;
}

function pdfItemTop(item, page) {
  return normalizedPercent(page.height - Number(item.y ?? 0) - Number(item.height ?? 0), page.height);
}

function pdfPrice(item) {
  const match = cleanPdfText(item.text).match(/^(\d{1,3}(?:[.,]\d{2}))$/);
  if (!match || Number(item.height ?? 0) < 5) return null;
  const value = Number(match[1].replace(',', '.'));
  return Number.isFinite(value) ? { ...item, value, text: match[1].replace('.', ',') } : null;
}

function cardPdfRegion(card, page, pageCards) {
  const x0 = Number(card.bounds.left);
  const x1 = x0 + Number(card.bounds.width);
  const top = Number(card.bounds.top);
  const bottom = top + Number(card.bounds.height);
  const leftNeighbors = pageCards
    .filter((candidate) => candidate !== card
      && candidate.bounds.left + candidate.bounds.width <= x0 + 0.1)
    .sort((a, b) => (b.bounds.left + b.bounds.width) - (a.bounds.left + a.bounds.width));
  const rightNeighbors = pageCards
    .filter((candidate) => candidate !== card
      && candidate.bounds.left >= x1 - 0.1
      // Product image links in the same visual row can have a tiny vertical
      // gap. Keep those links as neighbours so a neighbouring column does
      // not expand this card's PDF text corridor across both products.
      && candidate.bounds.top <= bottom + 1
      && candidate.bounds.top + candidate.bounds.height >= top - 1)
    .sort((a, b) => a.bounds.left - b.bounds.left);
  // Official links often cover only the product image. Use the midpoint to a
  // same-row neighbour (or the page edge) so its adjacent price label remains
  // in the card region without swallowing a neighbouring card.
  const previousRight = leftNeighbors[0]
    ? Number(leftNeighbors[0].bounds.left) + Number(leftNeighbors[0].bounds.width)
    : null;
  const nextLeft = rightNeighbors[0] ? Number(rightNeighbors[0].bounds.left) : null;
  // Midpoints are deliberately kept exact. A generous safety margin causes
  // neighbouring price labels to cross into the card corridor on dense pages;
  // the product-link bounds already cover the adjacent label side.
  const regionX0 = Math.max(0, x0 - 2, previousRight == null ? 0 : (previousRight + x0) / 2);
  const regionX1 = Math.min(100, nextLeft == null ? x1 + 20 : (x1 + nextLeft) / 2);
  const peersBelow = pageCards
    .filter((candidate) => candidate !== card
      && candidate.bounds.top >= bottom
      // Only a lower card that intersects this card's horizontal corridor can
      // cap its price area. Distant cards in another column must not hide a
      // price printed below a narrow product image.
      && candidate.bounds.left < regionX1
      && candidate.bounds.left + candidate.bounds.width > regionX0)
    .map((candidate) => candidate.bounds.top)
    .sort((a, b) => a - b);
  const nextTop = peersBelow[0] ?? 100;
  // Product links commonly cover only the image while the price sits below
  // it. Allow a compact price band, but cap it at the next linked row when
  // that row shares the horizontal corridor.
  const naturalBottom = pageCards.length === 1
    ? 100
    : Math.min(100, bottom + 18);
  const cappedBottom = peersBelow.length
    ? Math.max(bottom + 1, nextTop - 0.75)
    : 100;
  return {
    x0: regionX0,
    x1: regionX1,
    y0: Math.max(0, top - 1),
    y1: Math.min(naturalBottom, cappedBottom)
  };
}

function withinRegion(item, page, region) {
  const x = normalizedPercent(Number(item.x ?? 0) + Number(item.width ?? 0) / 2, page.width);
  const y = pdfItemTop(item, page);
  return Number.isFinite(x) && Number.isFinite(y)
    && x >= region.x0 && x <= region.x1 && y >= region.y0 && y <= region.y1;
}

/**
 * Attach only spatially bounded PDF text to official cards. This does not
 * trust detail-link storeName values and never decides publication status.
 */
export function enrichKauflandCardsFromPdf(cards = [], pdfPages = []) {
  if (!Array.isArray(cards) || !Array.isArray(pdfPages)) return cards;
  const result = [];
  for (const card of cards) {
    const page = pdfPages.find((candidate) => candidate.pageNumber === card.pdfPageNumber);
    if (!page || !Array.isArray(page.items)) {
      result.push(card);
      continue;
    }
    const pageCards = cards.filter((candidate) => candidate.pdfPageNumber === card.pdfPageNumber);
    const region = cardPdfRegion(card, page, pageCards);
    const items = page.items.filter((item) => withinRegion(item, page, region));
    const prices = items.map(pdfPrice).filter(Boolean);
    const uniquePrices = [...new Map(prices.map((item) => [
      `${item.text}|${Math.round(item.x)}|${Math.round(pdfItemTop(item, page) * 10)}`,
      item
    ])).values()];
    if (!uniquePrices.length) {
      result.push(card);
      continue;
    }
    const xtraReference = items.find((item) => /^\s*xtra\s*:/i.test(cleanPdfText(item.text)));
    const directXtraLabels = items.filter((item) => /^\s*xtra\s*:/i.test(cleanPdfText(item.text))
      || /kaufland\s*card|\bxtra\b.*(?:preis|%)/i.test(cleanPdfText(item.text)));
    const allDiscountLabels = items.filter((item) => /^[-–—]?\d{1,2}%$/.test(cleanPdfText(item.text)));
    // A broad image link can include a neighboring card's discount badge
    // below the linked product. Only let badges near a visible price on the
    // same card participate in the card-level ambiguity check.
    const relevantDiscountLabels = allDiscountLabels.filter((label) => {
      const labelTop = pdfItemTop(label, page);
      return uniquePrices.some((price) => {
        const priceTop = pdfItemTop(price, page);
        return Number.isFinite(labelTop) && Number.isFinite(priceTop)
          && priceTop >= labelTop && priceTop - labelTop <= 12;
      });
    });
    const xtraReferenceTop = xtraReference ? pdfItemTop(xtraReference, page) : null;
    const discountLabels = xtraReference && Number.isFinite(xtraReferenceTop)
      ? items.filter((item) => /^[-–—]?\d{1,2}%$/.test(cleanPdfText(item.text))
        && pdfItemTop(item, page) > xtraReferenceTop)
      : [];
    // A bare percentage badge is not enough to prove a loyalty price. Only
    // use it after an explicit XTRA marker; otherwise multiple discount
    // badges remain an unresolved card-level ambiguity.
    const loyaltyLabels = xtraReference && discountLabels.length
      ? [discountLabels.sort((a, b) => pdfItemTop(b, page) - pdfItemTop(a, page))[0]]
      : directXtraLabels;
    const loyaltyCandidates = uniquePrices.filter((price) => loyaltyLabels.some((label) => {
      const labelTop = pdfItemTop(label, page);
      const priceTop = pdfItemTop(price, page);
      return Number.isFinite(labelTop) && Number.isFinite(priceTop)
        && priceTop >= labelTop && priceTop - labelTop <= 12;
    }));
    const loyalty = loyaltyCandidates.sort((a, b) => {
      const labelTop = pdfItemTop(loyaltyLabels[0], page);
      const aDistance = Math.abs(pdfItemTop(a, page) - labelTop);
      const bDistance = Math.abs(pdfItemTop(b, page) - labelTop);
      return aDistance - bDistance;
    })[0] ?? null;
    const discountPriceCount = relevantDiscountLabels.length;
    const ambiguousDiscountPrices = (discountPriceCount > 1
      && !loyalty
      && uniquePrices.length >= 2)
      || (xtraReference && !loyalty && uniquePrices.length >= 2);
    if (ambiguousDiscountPrices) {
      const text = items
        .sort((a, b) => pdfItemTop(a, page) - pdfItemTop(b, page) || Number(a.x ?? 0) - Number(b.x ?? 0))
        .map((item) => cleanPdfText(item.text))
        .filter(Boolean)
        .join('\n');
      result.push({
        ...card,
        pdfText: text,
        pdfPriceText: null,
        pdfPriceEvidence: {
          pageNumber: card.pdfPageNumber,
          pdfPageNumber: card.pdfPageNumber,
          viewerPageNumber: card.viewerPageNumber,
          viewerPageUrl: card.viewerPageUrl,
          cardId: card.cardId,
          currentPrice: null,
          previousPrice: null,
          loyaltyPrice: null,
          ambiguousPrices: uniquePrices.map((price) => price.value),
          ambiguity: 'Mehrere Rabattpreise ohne eindeutige XTRA-/Bedingungszuordnung',
          region
        }
      });
      continue;
    }
    const regular = uniquePrices.filter((price) => price !== loyalty)
      .sort((a, b) => Number(b.height ?? 0) - Number(a.height ?? 0));
    const current = regular[0] ?? null;
    const previous = regular[1] ?? null;
    if (!current) {
      result.push(card);
      continue;
    }
    const priceParts = [`${current.text} €`];
    if (previous) priceParts.push(`statt ${previous.text} €`);
    if (loyalty) priceParts.push(`Kaufland Card XTRA ${loyalty.text} €`);
    const text = items
      .sort((a, b) => pdfItemTop(a, page) - pdfItemTop(b, page) || Number(a.x ?? 0) - Number(b.x ?? 0))
      .map((item) => cleanPdfText(item.text))
      .filter(Boolean)
      .join('\n');
    result.push({
      ...card,
      pdfText: text,
      pdfPriceText: priceParts.join(' '),
      pdfPriceEvidence: {
        pageNumber: card.pdfPageNumber,
        pdfPageNumber: card.pdfPageNumber,
        viewerPageNumber: card.viewerPageNumber,
        viewerPageUrl: card.viewerPageUrl,
        cardId: card.cardId,
        product: card.name,
        currentPrice: current.value,
        previousPrice: previous?.value ?? null,
        loyaltyPrice: loyalty?.value ?? null,
        region
      }
    });
  }
  return result;
}

/** Validate and index the official Kaufland leaflet metadata without promoting unpriced cards. */
export function parseKauflandFlyerPayload(payload, {
  viewerUrl,
  targetDate,
  flyerIdentifier = null
} = {}) {
  const viewer = safeHttpsUrl(viewerUrl, VIEWER_HOST);
  const resolvedIdentifier = flyerIdentifier ?? flyerIdentifierFromViewerUrl(viewer);
  if (!viewer || !hasExpectedViewerPath(viewer, resolvedIdentifier)) {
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
  if (!isApprovedFlyerIdentifier(resolvedIdentifier)) {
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
      viewerPageNumber: number,
      viewerPageUrl: `${viewer.href.replace(/\/$/, '')}/view/flyer/page/${number}`,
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
      flyerIdentifier: resolvedIdentifier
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
  viewerUrl = null,
  targetDate,
  flyerIdentifier = null,
  storeUrl = null,
  expectedAddress = null,
  fetchImpl = globalThis.fetch
} = {}) {
  const startedAt = Date.now();
  if (!validDate(targetDate)) throw new Error('Kaufland-Zieldatum muss ein gültiges YYYY-MM-DD-Datum sein.');
  let visibleAddress = null;
  let locationStatus = 'unknown';
  let storePageHtml = null;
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
            if (Buffer.byteLength(html, 'utf8') <= MAX_STORE_BYTES) storePageHtml = html;
          }
        }
      } catch {
        // A blocked/unreadable store page must remain unknown, never guessed.
      }
    }
  }
  if (storePageHtml) {
    const street = storePageHtml.match(/itemprop=["']streetAddress["'][^>]*content=["']([^"']+)["']/i)?.[1]?.trim() ?? '';
    const city = storePageHtml.match(/class=["'][^"']*m-store-info__city[^"']*["'][^>]*>([^<]+)</i)?.[1]?.trim() ?? '';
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

  let resolvedViewerUrl = viewerUrl;
  let resolvedIdentifier = flyerIdentifier ?? flyerIdentifierFromViewerUrl(safeHttpsUrl(viewerUrl, VIEWER_HOST));
  let collectedFromDiscovery = null;
  if (!resolvedViewerUrl || !resolvedIdentifier) {
    if (locationStatus !== 'matched' || !storePageHtml) {
      throw new Error('Kaufland-Ausgabe kann ohne bestätigte offizielle Filialseite nicht dynamisch ausgewählt werden.');
    }
    const officialLinks = [...new Set([...storePageHtml.matchAll(/https:\/\/leaflets\.kaufland\.com\/de-DE\/(DE_de_KDZ1_5103_D\d+(?:-P)?)\/ar\/5103/gi)]
      .map((match) => match[0]))];
    if (!officialLinks.length) throw new Error('Auf der bestätigten Kaufland-Filialseite wurde kein offizieller Prospektlink für DE5103 gefunden.');
    const matches = [];
    for (const link of officialLinks) {
      const linkUrl = safeHttpsUrl(link, VIEWER_HOST);
      const identifier = flyerIdentifierFromViewerUrl(linkUrl);
      if (!linkUrl || !isApprovedFlyerIdentifier(identifier)) continue;
      const apiUrl = new URL(API_PATH, `https://${API_HOST}`);
      apiUrl.searchParams.set('flyer_identifier', identifier);
      const response = await fetchImpl(apiUrl, {
        redirect: 'error',
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
        headers: { accept: 'application/json' }
      });
      if (!response.ok) throw new Error(`Kaufland-Viewer-API antwortete für den offiziellen Prospektlink mit HTTP ${response.status}.`);
      if (response.url && response.url !== apiUrl.href) throw new Error('Kaufland-Viewer-API wurde unerwartet umgeleitet.');
      if (!response.headers.get('content-type')?.toLowerCase().includes('application/json')) {
        throw new Error('Kaufland-Viewer-API lieferte kein JSON.');
      }
      const length = Number(response.headers.get('content-length'));
      if (Number.isFinite(length) && length > MAX_RESPONSE_BYTES) throw new Error('Kaufland-Viewer-Metadaten überschreiten die erlaubte Größe.');
      const parsed = parseKauflandFlyerPayload(await response.json(), { viewerUrl: linkUrl.href, targetDate, flyerIdentifier: identifier });
      if (parsed.status === 'available') matches.push({ viewerUrl: linkUrl.href, flyerIdentifier: identifier, apiUrl, collected: parsed });
    }
    if (matches.length !== 1) {
      throw new Error(matches.length
        ? 'Mehrere offizielle Kaufland-Ausgaben passen zum Zieldatum; Auswahl bleibt ungeklärt.'
        : `Kein offizieller Kaufland-Prospekt für ${targetDate} ist auf der bestätigten Filialseite gelistet.`);
    }
    resolvedViewerUrl = matches[0].viewerUrl;
    resolvedIdentifier = matches[0].flyerIdentifier;
    collectedFromDiscovery = matches[0].collected;
  }

  const viewer = safeHttpsUrl(resolvedViewerUrl, VIEWER_HOST);
  if (!viewer || !hasExpectedViewerPath(viewer, resolvedIdentifier)) {
    throw new Error('Kaufland-Viewer-URL muss die offizielle Kennung 5103 enthalten.');
  }
  const apiUrl = new URL(API_PATH, `https://${API_HOST}`);
  apiUrl.searchParams.set('flyer_identifier', resolvedIdentifier);
  let collected = collectedFromDiscovery;
  if (!collected) {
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
    collected = parseKauflandFlyerPayload(await response.json(), { viewerUrl: viewer.href, targetDate, flyerIdentifier: resolvedIdentifier });
  } else {
    collected = collectedFromDiscovery;
  }
  if (collected.status === 'available' && collected.flyer?.pdfUrl) {
    try {
      const pdfDownload = await fetchProspectPdf(collected.flyer.pdfUrl, {
        fetchImpl,
        maxBytes: 120 * 1024 * 1024,
        allowUrl: (value) => {
          const url = safeHttpsUrl(value, PDF_HOST);
          return Boolean(url && url.pathname.includes(`/${collected.flyer.id}/`) && url.pathname.toLowerCase().endsWith('.pdf'));
        }
      });
      const pdfExtractionStartedAt = Date.now();
      const pdfPages = await readProspectPdfTextPages(pdfDownload.bytes);
      collected = {
        ...collected,
        cards: enrichKauflandCardsFromPdf(collected.cards, pdfPages),
        pdfTextStatus: pdfPages.length === collected.standardPageCount ? 'available' : 'incomplete',
        pdfTextPages: pdfPages.length,
        pdfTextItemCount: pdfPages.reduce((sum, page) => sum + page.items.length, 0),
        pdfSha256: pdfDownload.sha256,
        pdfCacheHit: pdfDownload.cacheHit,
        pdfDownloadMs: pdfDownload.elapsedMs,
        pdfExtractionMs: Date.now() - pdfExtractionStartedAt
      };
    } catch {
      collected = { ...collected, pdfTextStatus: 'failed', pdfTextPages: 0, pdfTextItemCount: 0 };
    }
  }
  return { ...collected, visibleAddress, locationStatus, apiUrl: apiUrl.href, retrievalMs: Date.now() - startedAt };
}

export function isKauflandOfficialViewerUrl(value, flyerIdentifier = null) {
  const url = safeHttpsUrl(value, VIEWER_HOST);
  return Boolean(url && hasExpectedViewerPath(url, flyerIdentifier));
}

export function isKauflandOfficialStoreUrl(value) {
  const url = safeHttpsUrl(value, CARD_HOST);
  return Boolean(url && /\/service\/filiale\/wuerzburg-grombuehl-5103\.html$/i.test(url.pathname));
}
