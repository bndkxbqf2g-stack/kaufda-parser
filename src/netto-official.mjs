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
  const anchors = [];
  for (const item of items) {
    const text = itemText(item);
    const value = numberValue(text);
    if (value == null) continue;
    anchors.push({
      value,
      text,
      x: Number(item.x ?? 0) + Number(item.width ?? 0) / 2,
      top: itemTop(item, Number(page.height ?? 0)),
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
      .filter((candidate) => Math.abs(itemTop(candidate, Number(page.height ?? 0)) - top) <= 8)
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
  return anchors.sort((a, b) => a.top - b.top || a.x - b.x);
}

function productAndPack(page, anchor) {
  const items = Array.isArray(page?.items) ? page.items : [];
  const height = Number(page.height ?? 0);
  const width = Number(page.width ?? 0);
  const region = items.filter((item) => {
    const text = itemText(item);
    if (!/[\p{L}]/u.test(text) || /^\d{1,2}[.,]\s*\d{2}/.test(text)) return false;
    const x = Number(item.x ?? 0) + Number(item.width ?? 0) / 2;
    const top = itemTop(item, height);
    return Math.abs(x - anchor.x) <= width * 0.32 && top >= anchor.top - height * 0.32 && top <= anchor.top + height * 0.28;
  });
  const candidates = region.map((item) => ({
    text: itemText(item),
    distance: Math.abs(itemTop(item, height) - anchor.top)
  })).filter((item) => item.text);
  const packCandidate = candidates
    .filter((item) => /\b\d+(?:[,.]\d+)?\s*(?:kg|g|ml|l|cl)\b/i.test(item.text))
    .sort((a, b) => a.distance - b.distance)[0];
  const pack = packCandidate?.text ?? null;
  const name = candidates
    .filter((item) => !/\b\d+(?:[,.]\d+)?\s*(?:kg|g|ml|l|cl)\b/i.test(item.text))
    .filter((item) => !/^(?:aktion|angebot|statt|uvp|gekühlt|versch\.?\s*sorten|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag)$/i.test(item.text))
    .sort((a, b) => a.distance - b.distance)[0]?.text ?? null;
  return { name, pack };
}

/**
 * Extracts conservative, page-bound card candidates from PDF.js text items.
 * The page number is trustworthy; spatial product/price association remains
 * needs-review until the caller confirms the complete card region.
 */
export function extractNettoOfficialPageCards(page, { sourceUrl = null, validFrom = null, validUntil = null } = {}) {
  if (!page || !Number.isInteger(page.pageNumber) || page.pageNumber < 1) return [];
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

