const DATE_TOKEN = '(\\d{1,2}\\.\\d{1,2}(?:\\.\\d{2,4})?\\.?)';
const DATE_RE = new RegExp(`(?:gültig|gültigkeit)(?:\\s+bis)?\\s*[:\\-]?\\s*${DATE_TOKEN}`, 'i');
const RANGE_RE = new RegExp(`${DATE_TOKEN}\\s*(?:-|–|bis)\\s*${DATE_TOKEN}`, 'i');
const berlinDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin', dateStyle: 'short' });

export function formatKaufdaDate(value = new Date()) {
  return berlinDate.format(new Date(value));
}

function normalizeText(value = '') {
  return String(value).replace(/\s+/g, ' ').trim();
}

export function parseDate(value, referenceDate = new Date()) {
  const match = normalizeText(value).match(DATE_RE);
  if (!match) return null;
  const [day, month, rawYear] = match[1].replace(/\.$/, '').split('.').map(Number);
  const reference = new Date(referenceDate);
  const year = rawYear == null ? reference.getUTCFullYear() : rawYear < 100 ? 2000 + rawYear : rawYear;
  const date = new Date(Date.UTC(year, month - 1, day));
  if (Number.isNaN(date.getTime()) || date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
  return date.toISOString().slice(0, 10);
}

export function parseValidity(value, referenceDate = new Date()) {
  const text = normalizeText(value);
  const range = text.match(RANGE_RE);
  if (range) {
    return {
      validFrom: parseDate(`gültig bis ${range[1]}`, referenceDate),
      validUntil: parseDate(`gültig bis ${range[2]}`, referenceDate),
      status: 'complete', text
    };
  }
  const validUntil = parseDate(text, referenceDate);
  if (validUntil) return { validFrom: null, validUntil, status: 'partial', text };
  const relative = text.match(/(?:endet|noch)\s+(heute|morgen|in\s+(\d+)\s+tagen?)/i);
  if (relative) {
    const reference = new Date(referenceDate);
    const word = relative[1].toLocaleLowerCase('de-DE');
    const days = word === 'heute' ? 0 : word === 'morgen' ? 1 : Number(relative[2]);
    if (Number.isFinite(reference.getTime()) && Number.isFinite(days)) {
      const day = new Date(`${formatKaufdaDate(reference)}T00:00:00.000Z`);
      day.setUTCDate(day.getUTCDate() + days);
      return { validFrom: null, validUntil: day.toISOString().slice(0, 10), status: 'relative', text };
    }
  }
  if (/(?:gültig|endet|noch\s+\d+\s+tage)/i.test(text)) {
    return { validFrom: null, validUntil: null, status: 'partial', text };
  }
  return { validFrom: null, validUntil: null, status: 'unknown', text: text || null };
}

export function nextKaufdaShoppingDate(referenceDate = new Date()) {
  const reference = new Date(referenceDate);
  if (!Number.isFinite(reference.getTime())) return null;
  const date = new Date(`${formatKaufdaDate(reference)}T00:00:00.000Z`);
  const weekday = date.getUTCDay();
  if (weekday === 6) date.setUTCDate(date.getUTCDate() + 2);
  else if (weekday === 0) date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().slice(0, 10);
}

export function kaufdaSearchResultValidity(value = '', referenceDate = new Date()) {
  const text = normalizeText(value);
  const reference = new Date(referenceDate);
  if (!Number.isFinite(reference.getTime())) return 'unknown';
  const today = formatKaufdaDate(reference);
  const shoppingDate = nextKaufdaShoppingDate(referenceDate);
  let validFrom = null;
  let validUntil = null;
  const relativeStart = text.match(/\b(?:in\s+(\d+)\s+tagen?\s+gültig|ab\s+morgen\s+gültig|ab\s+in\s+(\d+)\s+tagen?\s+gültig)\b/iu);
  if (relativeStart) {
    const days = relativeStart[1] ?? relativeStart[2] ?? '1';
    const start = new Date(`${today}T00:00:00.000Z`);
    start.setUTCDate(start.getUTCDate() + Number(days));
    validFrom = start.toISOString().slice(0, 10);
  }
  const startsOn = text.match(/\b(?:gültig\s+ab|ab)\s*(\d{1,2}\.\d{1,2}(?:\.\d{2,4})?\.?)/i);
  if (startsOn) validFrom = parseDate(`gültig bis ${startsOn[1]}`, reference) ?? validFrom;
  const validity = parseValidity(text, reference);
  validFrom ??= validity.validFrom;
  validUntil = validity.validUntil;
  if (!validUntil) {
    const relativeEnd = text.match(/\b(?:bis\s+(heute|morgen)\s+gültig|noch\s+bis\s+(heute|morgen)\s+gültig|endet\s+(heute|morgen|in\s+(\d+)\s+tagen?))\b/iu);
    if (relativeEnd) {
      const word = (relativeEnd[1] ?? relativeEnd[2] ?? relativeEnd[3]).toLocaleLowerCase('de-DE');
      const days = word === 'heute' ? 0 : word === 'morgen' ? 1 : Number(relativeEnd[4]);
      const end = new Date(`${today}T00:00:00.000Z`);
      end.setUTCDate(end.getUTCDate() + days);
      validUntil = end.toISOString().slice(0, 10);
    }
  }
  if (validFrom && validFrom > shoppingDate) return 'upcoming';
  if (validUntil) return validUntil >= shoppingDate ? 'active' : 'expired';
  if (validFrom && validFrom <= shoppingDate) return 'active';
  if (/\b(?:nur\s+noch\s+)?heute\s+gültig\b|\bendet\s+heute\b/iu.test(text)) return shoppingDate === today ? 'active' : 'expired';
  if (/\b(?:demnächst\s+gültig|ab\s+morgen\s+gültig|endet\s+morgen|bis\s+morgen\s+gültig)\b/iu.test(text)) return 'upcoming';
  if (/\b\d+\s+(?:tage?|wochen?)\s+gültig\b/iu.test(text)) return 'active';
  return 'unknown';
}

export function scoreKaufdaMarketResult(value = '', { referenceDate = new Date() } = {}) {
  const text = normalizeText(value).toLocaleLowerCase('de-DE');
  const validity = kaufdaSearchResultValidity(value, referenceDate);
  if (validity === 'expired') return Number.NEGATIVE_INFINITY;
  let score = 0;
  if (validity === 'active') score += 500;
  if (validity === 'upcoming') score -= 500;
  if (/\bneu\b/u.test(text)) score += 1000;
  if (/demnächst\s+gültig/u.test(text)) score -= 1000;
  if (/\b\d+\s+tage\s+gültig/u.test(text)) score += 100;
  if (/\b\d+\s+woche(?:n)?\s+gültig/u.test(text)) score -= 10;
  if (/online|exklusive\s+angebote/u.test(text)) score -= 200;
  return score;
}
