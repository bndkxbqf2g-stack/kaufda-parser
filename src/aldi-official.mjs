// Small, deliberately conservative adapter for ALDI SÜD's official leaflet viewer.
const ALDI_HOSTS = new Set(['aldi-sued.de', 'www.aldi-sued.de', 'prospekt.aldi-sued.de']);

export function isAldiOfficialUrl(value) {
  try {
    const u = new URL(value);
    return u.protocol === 'https:' && ALDI_HOSTS.has(u.hostname.toLowerCase());
  } catch { return false; }
}
export const isSafeAldiUrl = isAldiOfficialUrl;
export function validateAldiUrl(value) {
  if (!isAldiOfficialUrl(value)) throw new Error(`Unsafe ALDI-SÜD URL: ${value}`);
  return new URL(value).toString();
}

const textOf = (x) => String(x?.textContent ?? x?.innerText ?? x?.text ?? '').trim();
const attr = (x, name) => x?.getAttribute?.(name) ?? x?.[name] ?? '';

function linkRecord(x) {
  const href = attr(x, 'href');
  return { href, text: textOf(x), accessibleName: attr(x, 'aria-label') || attr(x, 'title') || textOf(x) };
}

/** Select only a visible, explicitly labelled next-week leaflet link. */
export function selectNextWeekLink(candidates = []) {
  const links = Array.isArray(candidates) ? candidates : [];
  const found = links.map(linkRecord).find((x) =>
    /prospekt der nächsten woche/i.test(`${x.text} ${x.accessibleName}`) && isAldiOfficialUrl(x.href));
  return found ? { ...found, url: validateAldiUrl(found.href) } : null;
}
export const chooseNextWeekLink = selectNextWeekLink;

export function readViewerMetadata(input) {
  const text = typeof input === 'string' ? input : textOf(input);
  const pageMatch = text.match(/(?:^|\s)(\d{1,3})\s*(?:seiten|pages)\b/i)
    ?? text.match(/seitenposition\s+(?:ist\s+)?\d+\s*[-–]\s*\d+\s+von\s+(\d{1,3})/i)
    ?? text.match(/\d{1,3}\s*(?:[-–]\s*\d{1,3})?\s+von\s+(\d{1,3})\b/i);
  const validity = text.match(/gültig\s+von\s+(.+?\s*(?:–|—|-|bis)\s*.+?)(?:\n|$)/i)?.[1]?.trim() ??
    text.match(/gültig\s+(?:von\s+)?([^\n]+?\s+bis\s+[^\n]+)/i)?.[1]?.trim() ??
    text.match(/gültigkeit\s*:?\s*([^\n]+)/i)?.[1]?.trim() ?? null;
  return { pageCount: pageMatch ? Number(pageMatch[1]) : null, validity };
}
export const extractViewerMetadata = readViewerMetadata;

export async function readViewerMetadataFromPage(page) {
  if (!page || typeof page.locator !== 'function') return readViewerMetadata('');
  const bits = [];
  for (const selector of ['body', '#publication_content img[alt]']) {
    try {
      const locator = page.locator(selector);
      if (typeof locator.allTextContents === 'function') bits.push(...await locator.allTextContents());
      else if (typeof locator.getAttribute === 'function') bits.push(await locator.getAttribute('alt'));
      else bits.push(await locator.textContent());
    } catch { /* optional viewer element */ }
  }
  return readViewerMetadata(bits.filter(Boolean).join('\n'));
}

export function extractProductHotspots(candidates = []) {
  return (Array.isArray(candidates) ? candidates : []).map((x) => ({ href: attr(x, 'href'), text: textOf(x) }))
    .filter((x) => /^\/product\/\d+(?:[/?#]|$)/.test(x.href) || /^https:\/\/prospekt\.aldi-sued\.de\/product\/\d+/i.test(x.href))
    .map((x) => ({ ...x, productId: x.href.match(/\/product\/(\d+)/)?.[1] ?? null }));
}
export const extractProductLinks = extractProductHotspots;

export async function extractProductHotspotsFromPage(page) {
  if (!page || typeof page.locator !== 'function') return [];
  try {
    const locator = page.locator('a[href*="/product/"]');
    if (typeof locator.evaluateAll !== 'function') return [];
    const nodes = await locator.evaluateAll((anchors) => anchors.map((anchor) => ({
      href: anchor.href,
      textContent: anchor.innerText || anchor.getAttribute('aria-label') || anchor.getAttribute('title') || ''
    })));
    return extractProductHotspots(nodes);
  } catch { return []; }
}

export function aldiViewerPageRoute(pageNumber, pageCount) {
  if (!Number.isInteger(pageNumber) || !Number.isInteger(pageCount) || pageNumber < 1 || pageNumber > pageCount) return null;
  if (pageNumber === 1 || pageNumber === pageCount) return String(pageNumber);
  return `${pageNumber}-${Math.min(pageCount, pageNumber + 1)}`;
}

export function buildAldiViewerPageUrl(viewerUrl, pageNumber, pageCount) {
  let safeUrl;
  try { safeUrl = new URL(validateAldiUrl(viewerUrl)); } catch { return null; }
  const route = aldiViewerPageRoute(pageNumber, pageCount);
  if (!route) return null;
  safeUrl.pathname = `${safeUrl.pathname.replace(/\/page\/[^/]+\/?$/i, '').replace(/\/$/, '')}/page/${route}`;
  safeUrl.search = '';
  safeUrl.hash = '';
  return safeUrl.href;
}

async function selectorText(page, selector) {
  try {
    const node = page.locator(selector).first ? page.locator(selector).first() : page.locator(selector);
    return String(await node.textContent()).trim();
  } catch { return ''; }
}

/** Read the open #popup. Missing DOM fields stay null; never infer a price. */
export async function extractProductPopup(page) {
  if (!page || typeof page.locator !== 'function') return { found: false, reason: 'invalid-page' };
  const title = await selectorText(page, '#popup_title');
  const oldPrice = await selectorText(page, '#product-details-panel .old-price');
  const currentPrice = await selectorText(page, '#product-details-panel .current-price');
  const description = await selectorText(page, '#product-details-panel .description .body');
  if (!title && !oldPrice && !currentPrice && !description) return { found: false, reason: 'detail-evidence-missing' };
  return { found: true, product: title || null, oldPrice: oldPrice || null, currentPrice: currentPrice || null, description: description || null };
}
export const readProductPopup = extractProductPopup;

