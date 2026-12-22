import { createHash } from 'node:crypto';

const EDEKA_HOSTS = new Set(['edeka.de', 'www.edeka.de']);
const MAX_HTML_BYTES = 8 * 1024 * 1024;
const EDEKA_FETCH_HEADERS = {
  accept: 'text/html',
  'accept-language': 'de-DE,de;q=0.9,en;q=0.7',
  'user-agent': 'Mozilla/5.0 (compatible; Vorratskompass-Angebotsfeed/1.0; +https://github.com/bndkxbqf2g-stack/kaufda-parser)'
};

export function isEdekaOfficialUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && EDEKA_HOSTS.has(url.hostname.toLowerCase());
  } catch {
    return false;
  }
}

function decodeHtml(value = '') {
  return String(value)
    .replace(/&quot;|&#34;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/&#(\d+);/g, (_match, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_match, code) => String.fromCodePoint(Number.parseInt(code, 16)));
}

function plainText(html = '') {
  return decodeHtml(String(html)
    .replace(/<(?:script|style|template)\b[^>]*>[\s\S]*?<\/(?:script|style|template)>/gi, ' ')
    .replace(/<br\s*\/?>|<\/(?:p|div|li|h[1-6]|span)>/gi, '\n')
    .replace(/<[^>]+>/g, ' '))
    .replace(/[\t\f\v ]+/g, ' ')
    .replace(/\s*\n\s*/g, '\n')
    .replace(/\n{2,}/g, '\n')
    .trim();
}

function parseDate(value) {
  const match = String(value ?? '').match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
  if (!match) return null;
  const date = new Date(Date.UTC(Number(match[3]), Number(match[2]) - 1, Number(match[1])));
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === `${match[3]}-${match[2].padStart(2, '0')}-${match[1].padStart(2, '0')}`
    ? date.toISOString().slice(0, 10)
    : null;
}

function parseTargetDate(value) {
  const match = String(value ?? '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return null;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value ? value : null;
}

function parsePromotionExpirationDate(value) {
  const match = String(value ?? '').match(/^(\d{4}-\d{2}-\d{2})(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2}))?$/);
  return match ? parseTargetDate(match[1]) : null;
}

function readOfferEvent(attribute) {
  try {
    const event = JSON.parse(decodeHtml(attribute));
    if (!Array.isArray(event) || event[0] !== 'show_promotion') return null;
    return event[1] && typeof event[1] === 'object' && !Array.isArray(event[1]) ? event[1] : {};
  } catch {
    return null;
  }
}

function sourceCardId(cardHtml, promotionId) {
  return cardHtml.match(/\bhref=["']#angebot-([^"']+)["']/i)?.[1]
    ?? cardHtml.match(/\baria-controls=["']dialog-angebot-([^"']+)["']/i)?.[1]
    ?? String(promotionId);
}

function readPriceBlocks(cardHtml) {
  const text = plainText(cardHtml);
  const blocks = [];
  const patterns = [
    { label: 'App Preis von', normalizedLabel: 'Angebotspreis', conditions: 'EDEKA App' },
    { label: 'Festpreis von', normalizedLabel: 'Angebotspreis', conditions: '' },
    { label: 'Rabattierter Preis von', normalizedLabel: 'Angebotspreis', conditions: '' },
    { label: 'Regulärer Preis von', normalizedLabel: 'Regulärer Preis', conditions: '' }
  ];
  for (const rule of patterns) {
    const match = text.match(new RegExp(`${rule.label}\\s*((?:\\d{1,3}(?:\\.\\d{3})+|\\d+)(?:[,.]\\d{1,2})?)\\s*€`, 'i'));
    if (match) blocks.push({ label: rule.normalizedLabel, amountText: match[1], conditions: rule.conditions });
  }
  return blocks;
}

function readEdekaDiscountPercent(value = '') {
  const match = String(value).match(/\b(?:mind\.\s*)?(\d{1,2})\s*(?:%|prozent)\s*rabatt\b/i);
  return match ? Number(match[1]) : null;
}

function readEdekaCards(html, { offersUrl, pageUrl, validFrom, validUntil }) {
  const cards = [];
  const byPromotion = new Map();
  const unidentifiedPromotions = [];
  const opener = /<article\b[^>]*\bdata-tracking-event=["']([^"']+)["'][^>]*>/gi;
  let match;
  while ((match = opener.exec(html))) {
    const event = readOfferEvent(match[1]);
    if (!event) continue;
    if (event.promotion_id == null || !String(event.promotion_id).trim()) {
      unidentifiedPromotions.push({
        reason: 'missing-promotion-id',
        name: String(event.promotion_item_name ?? '').trim() || null
      });
      continue;
    }
    const close = html.indexOf('</article>', opener.lastIndex);
    if (close < 0) throw new Error('EDEKA-Angebotskarte hat keinen erkennbaren Abschluss.');
    const cardHtml = html.slice(match.index, close + '</article>'.length);
    const id = String(event.promotion_id);
    const text = plainText(cardHtml);
    const name = String(event.promotion_item_name ?? '').trim();
    const rawAmount = event.promotion_item_price;
    const amount = rawAmount == null || rawAmount === '' ? null : Number(rawAmount);
    const visibleZeroPrice = /\b0(?:[,.]0{1,2})?\s*€/i.test(text);
    // EDEKA can encode a points-only promotion with item_price=0. Keep zero
    // only when the rendered offer card itself visibly says it costs nothing.
    const evidencedAmount = amount === 0 && !visibleZeroPrice ? null : amount;
    const hasPromotionExpiration = Object.hasOwn(event, 'promotion_item_expiration_date');
    const eventValidUntil = hasPromotionExpiration
      ? parsePromotionExpirationDate(event.promotion_item_expiration_date)
      : validUntil;
    if (!eventValidUntil || eventValidUntil < validFrom) {
      byPromotion.set(id, { invalid: true, reason: 'invalid-expiration', name: name || null });
      continue;
    }
    const promotionValidUntil = eventValidUntil < validUntil ? eventValidUntil : validUntil;
    if (!name) {
      byPromotion.set(id, { invalid: true, reason: 'missing-product-name', name: null });
      continue;
    }
    const cardId = sourceCardId(cardHtml, id);
    const priceBlocks = readPriceBlocks(cardHtml);
    const card = {
      cardId: `edeka-promotion-${id}`,
      sourceId: id,
      source: 'edeka-official-weekly-offers',
      sourceUrl: `${offersUrl}#angebot-${cardId}`,
      sourcePage: `${offersUrl}#angebot-${cardId}`,
      sourcePageNumber: null,
      name,
      text,
      priceText: Number.isFinite(evidencedAmount) && evidencedAmount >= 0 ? `${evidencedAmount.toFixed(2)} €` : null,
      cardPriceText: Number.isFinite(evidencedAmount) && evidencedAmount >= 0 ? `${evidencedAmount.toFixed(2)} €` : null,
      priceBlocks,
      price: Number.isFinite(evidencedAmount) && evidencedAmount >= 0 ? evidencedAmount : null,
      discountPercent: readEdekaDiscountPercent(name),
      productDescription: text.split('\n').filter((line) => line && !line.includes(name)).slice(-1)[0] ?? null,
      validity: { status: 'complete', validFrom, validUntil: promotionValidUntil, text: `${validFrom}–${promotionValidUntil}` },
      promotionId: id,
      includedProductIds: Array.isArray(event.promotion_item_included_products) ? event.promotion_item_included_products : [],
      sourceCategory: event.promotion_item_category ?? null,
      ...((event.promotion_item_type || event.promotion_variant) ? { sourceLabel: [event.promotion_item_type, event.promotion_variant].filter(Boolean).join(' / ') } : {})
    };
    const previous = byPromotion.get(id);
    if (previous && JSON.stringify(previous) !== JSON.stringify(card)) throw new Error(`EDEKA-Angebot ${id} ist mehrfach widersprüchlich eingebettet.`);
    byPromotion.set(id, card);
  }
  for (const value of byPromotion.values()) {
    if (!value.invalid) cards.push(value);
  }
  const invalidCardDiagnostics = [
    ...unidentifiedPromotions,
    ...[...byPromotion.entries()]
      .filter(([, value]) => value.invalid)
      .map(([promotionId, value]) => ({ promotionId, reason: value.reason, name: value.name }))
  ];
  const invalidCardCount = invalidCardDiagnostics.length;
  return {
    cards,
    expectedCardCount: byPromotion.size + unidentifiedPromotions.length,
    invalidCardCount,
    invalidCardDiagnostics
  };
}

export function parseEdekaOfficialOfferPage(html, {
  storeId,
  expectedAddress,
  targetDate,
  marketUrl,
  offersUrl
} = {}) {
  if (typeof html !== 'string' || !html.trim()) throw new Error('EDEKA-Angebotsseite ist leer.');
  if (!/^\d{6,8}$/.test(String(storeId ?? '')) || !isEdekaOfficialUrl(marketUrl) || !isEdekaOfficialUrl(offersUrl)) {
    throw new Error('EDEKA-Quellkonfiguration ist ungültig.');
  }
  const marketPath = new URL(marketUrl).pathname.replace(/\/$/, '');
  const offersPath = new URL(offersUrl).pathname.replace(/\/$/, '');
  if (marketPath !== `/maerkte/${storeId}` || offersPath !== `${marketPath}/angebote`) {
    throw new Error('EDEKA-URL passt nicht zur konfigurierten Markt-ID.');
  }
  const dateMatch = html.match(/Gültig\s+vom\s*<strong[^>]*>\s*(\d{1,2}\.\d{1,2}\.\d{4})\s*<\/strong>\s*bis\s+zum\s*<strong[^>]*>\s*(\d{1,2}\.\d{1,2}\.\d{4})/i);
  const validFrom = dateMatch ? parseDate(dateMatch[1]) : null;
  const validUntil = dateMatch ? parseDate(dateMatch[2]) : null;
  if (!validFrom || !validUntil || validFrom > validUntil) throw new Error('EDEKA-Ausgabe hat keine eindeutige Gültigkeit.');
  const addressMatch = html.match(/Marktadresse\s*:[\s\S]{0,700}?<a\b[^>]*href=["']\/maerkte\/(\d{6,8})\/?["'][^>]*>([\s\S]*?)<\/a>/i);
  const visibleAddress = addressMatch ? plainText(addressMatch[2]) : null;
  const locationMatched = addressMatch?.[1] === String(storeId)
    && normalizeAddress(visibleAddress) === normalizeAddress(expectedAddress);
  if (!addressMatch || !locationMatched) {
    return { status: 'mismatch', cards: [], visibleAddress, validFrom, validUntil, issueUrl: offersUrl, invalidCardCount: 0 };
  }
  const target = parseTargetDate(targetDate);
  if (!target) throw new Error('EDEKA-Planungstag ist ungültig.');
  if (target < validFrom || target > validUntil) {
    return { status: 'not-available', cards: [], visibleAddress, validFrom, validUntil, issueUrl: offersUrl, invalidCardCount: 0 };
  }
  const extracted = readEdekaCards(html, { offersUrl, pageUrl: marketUrl, validFrom, validUntil });
  return {
    status: extracted.cards.length ? 'incomplete' : 'failed',
    cards: extracted.cards,
    visibleAddress,
    validFrom,
    validUntil,
    issueUrl: offersUrl,
    invalidCardCount: extracted.invalidCardCount,
    expectedCardCount: extracted.expectedCardCount,
    targetReached: extracted.cards.length === extracted.expectedCardCount && extracted.invalidCardCount === 0,
    loadedCardCount: extracted.cards.length,
    invalidCardDiagnostics: extracted.invalidCardDiagnostics,
    completenessNote: 'Angebotskarten wurden aus der offiziellen Marktseite gelesen; vollständige Prospektabdeckung ist noch nicht manuell bestätigt.'
  };
}

function normalizeAddress(value) {
  return String(value ?? '').normalize('NFKC').toLocaleLowerCase('de-DE')
    .replace(/straße/g, 'str').replace(/str\./g, 'str')
    .replace(/[.,]/g, ' ').replace(/\s+/g, ' ').trim();
}

export async function collectEdekaOfficialOffers({ marketUrl, targetDate, storeId, expectedAddress, fetchImpl = globalThis.fetch } = {}) {
  if (!isEdekaOfficialUrl(marketUrl)) throw new Error('EDEKA-Markt-URL muss auf edeka.de zeigen.');
  const base = new URL(marketUrl);
  if (base.pathname.replace(/\/$/, '') !== `/maerkte/${storeId}`) throw new Error('EDEKA-Markt-ID passt nicht zur offiziellen URL.');
  base.pathname = `/maerkte/${storeId}/angebote/`;
  base.search = '';
  base.hash = '';
  const offersUrl = base.href;
  const response = await fetchImpl(offersUrl, { signal: AbortSignal.timeout(30000), headers: EDEKA_FETCH_HEADERS });
  if (!response.ok || !isEdekaOfficialUrl(response.url)) throw new Error(`EDEKA-Angebotsseite nicht erreichbar (${response.status}).`);
  const declaredLength = Number(response.headers.get('content-length'));
  if (Number.isFinite(declaredLength) && declaredLength > MAX_HTML_BYTES) throw new Error('EDEKA-Antwort überschreitet die erlaubte Größe.');
  const html = await response.text();
  if (new TextEncoder().encode(html).byteLength > MAX_HTML_BYTES) throw new Error('EDEKA-Antwort überschreitet die erlaubte Größe.');
  return {
    ...parseEdekaOfficialOfferPage(html, { marketUrl, offersUrl, storeId, expectedAddress, targetDate }),
    sourceSnapshotSha256: createHash('sha256').update(html, 'utf8').digest('hex')
  };
}
