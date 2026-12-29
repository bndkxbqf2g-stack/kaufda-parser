import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import {
  aldiViewerPageRoute,
  buildAldiViewerPageUrl,
  collectAldiOfficialProspect,
  extractAldiProductRecords,
  isAldiOfficialUrl,
  readAldiPdfPageValidity,
  readAldiViewerMetadata,
  selectAldiProspectForDate
} from './aldi-official.mjs';
import { collectEdekaOfficialOffers, isEdekaOfficialUrl } from './edeka-official.mjs';
import { collectKauflandOfficialProspect, isKauflandOfficialViewerUrl, kauflandDetailLinkStatus } from './kaufland-official.mjs';
import {
  collectLidlOfficialProspect,
  extractLidlProspectPageCards,
  isLidlOfficialUrl,
  isLidlProspectIndexUrl,
  getLidlManualReferenceFoodCardCount,
  resolveLidlOfferLocationStatus
} from './lidl-official.mjs';
import { collectNettoOfficialProspect, isNettoOfficialViewerUrl, nettoRoutingIndexUrl } from './netto-official.mjs';

export const VERSION = '0.2.0';
export const SCHEMA_VERSION = 'kaufda-offers/v2';
export const PWA_CONTRACT_VERSION = 'vorratskompass-offers/v1';

// Diese Liste ist die Veröffentlichungsgrenze. Rohtext, Bilder, Kategorien und
// andere DOM-Daten dürfen intern zur Erkennung dienen, werden aber nicht als
// Angebotsfelder veröffentlicht.
export const PUBLISHED_OFFER_FIELDS = Object.freeze([
  'id', 'product', 'productDescription',
  'market', 'marketKey', 'store', 'marketLocationStatus',
  'price', 'priceLabel', 'currency', 'discountAmount', 'discountPercent', 'basePrice', 'previousPrice', 'priceType',
  'priceBasis', 'activationRequired', 'pack', 'packSize', 'packSizeValue', 'packSizeUnit', 'packCount',
  'loyaltyPrice', 'loyaltyProgram', 'loyaltyActivationRequired', 'loyaltyPointsRequired',
  'minimumPurchaseAmount', 'minimumPurchaseQuantity', 'minimumPurchaseUnit', 'minimumPurchaseText', 'purchaseLimitText',
  'unitPrice', 'unitPriceUnit', 'unitPriceText',
  'validFrom', 'validUntil', 'validTo',
  'sourceUrl', 'sourcePage', 'sourcePageNumber', 'source', 'sourceId', 'capturedAt', 'fetchedAt', 'evidence',
  'classification', 'fieldStatus',
  'status', 'reviewStatus', 'planningStatus'
]);

export const DEFAULT_EXCLUDE_TERMS = [
  'apotheke', 'arznei', 'schmerzmittel', 'vitamin', 'shampoo', 'dusche',
  'kosmetik', 'zahnbürste', 'zahnpasta', 'waschmittel', 'weichspüler',
  'spülmittel', 'reiniger', 'toilettenpapier', 'küchenrolle', 'taschentücher',
  'serviette', 'tierfutter', 'katzen', 'hundefutter', 'pflanze', 'blume',
  'werkzeug', 'klemmbaustein', 'spielzeug', 'textil', 'bekleidung', 'schuh',
  'batterie', 'batterien', 'parfum', 'eau de parfum', 'eau de toilette', 'wc frisch', 'led-', 'papierlicht', 'deko', 'möbel', 'wein', 'sekt', 'bier',
  'spirituose', 'tabak', 'duftkerze', 'kerze', 'geschirr', 'porzellan',
  'tischleuchte', 'pullover', 'streichhölzer', 'akku', 'kerzen', 'kasserolle',
  'gusseisen', 'brotbacktopf', 'topf', 'besteck', 'badematte', 'pyjama',
  'pantoffeln', 'decke', 'kissen', 'keksdose', 'bausatz', 'soundbox',
  'toaster', 'wasserkocher', 'kaffeemaschine', 'kaffeevollautomat',
  'kaffeepadmaschine', 'kapselmaschine', 'espressoautomat', 'standmixer', 'kochtopf'
];

export const DEFAULT_FOOD_TERMS = [
  'salami', 'wurst', 'schinken', 'fleisch', 'hackfleisch', 'hähnchen', 'pute', 'puten', 'schnitzel', 'steak', 'steaks', 'roastbeef', 'minifilets', 'minutensteaks', 'spare ribs', 'rippchen', 'hirschbraten', 'cevapcici', 'cordon-bleu', 'geschnetzeltes',
  'fisch', 'lachs', 'thunfisch', 'tofu', 'käse', 'milch', 'joghurt', 'quark',
  'butter', 'margarine', 'ei', 'eier', 'brot', 'brötchen', 'toast', 'mehl',
  'zucker', 'reis', 'nudel', 'pasta', 'müsli', 'hafer', 'haferdrink', 'cornflakes',
  'kartoffel', 'tomate', 'gurke', 'gurken', 'paprika', 'möhre', 'karotte', 'brokkoli',
  'salat', 'gemüse', 'obst', 'apfel', 'banane', 'orange', 'beere', 'pizza',
  'traube', 'erdbeer', 'rotkohl', 'rote bete', 'spitzkohl', 'himbeere', 'sellerie', 'laugenzopf',
  'cashew', 'gulasch', 'mayonnaise', 'walnuss', 'studentenfutter', 'dinkel', 'spaghetti', 'sauerkraut',
  'sonnenblumenöl', 'rapsöl', 'olivenöl', 'speiseöl', 'pflanzenöl',
  'suppe', 'soße', 'sauce', 'saucen', 'sauces', 'konfitüre', 'marmelade', 'honig', 'schokolade',
  'schoko', 'keks', 'kuchen', 'eis', 'chips', 'snack', 'kaffee', 'tee', 'saft', 'wasser',
  'limonade', 'cola', 'energy', 'smoothie', 'nuss', 'mandel', 'gewürz', 'hefe', 'zitronat',
  'bio-kokos', 'drink', 'lebensmittel', 'riegel', 'knoppers', 'chunks',
  'clementine', 'zitrone', 'kiwi', 'avocado', 'erdnüsse', 'äpfel', 'kürbis',
  'babybel', 'gnocchi', 'spezi',
  'grünkohl', 'rosenkohl', 'eintopf', 'forelle', 'matjes', 'leberpastete', 'pfannengericht', 'pfannengerichte',
  'würstchen', 'leberknödel', 'bierbeißer', 'chicken', 'ketchup', 'baguette',
  'noodles', 'dessert', 'champignon', 'sahne', 'toffifee', 'caffè', 'bohne', 'gyros'
];

const FOOD_TERM_INFLECTIONS = {
  orange: ['n'],
  banane: ['n'],
  tomate: ['n'],
  karotte: ['n'],
  möhre: ['n'],
  traube: ['n'],
  himbeere: ['n'],
  clementine: ['n'],
  zitrone: ['n'],
  kartoffel: ['n'],
  kiwi: ['s'],
  champignon: ['s'],
  leberpastete: ['n'],
  bohne: ['n']
};

const EDEKA_FOOD_CATEGORIES = new Set([
  'molkerei & käse', 'grundnahrung', 'tiefkühl', 'fisch & meeresfrüchte',
  'fleisch & wurst', 'knabbern & naschen'
]);
// Retail groups with mixed products (e.g. flowers in produce, alcohol in drinks,
// baby food in drugstore) stay on text evidence and are intentionally not mapped.

export const DEFAULT_NON_FOOD_TERMS = [
  'duftkerze', 'kerze', 'geschirr', 'porzellan', 'serviergeschirr',
  'kindergeschirr', 'tischleuchte', 'akku-push', 'pullover', 'streichhölzer',
  'pflanz', 'spielzeug', 'werkzeug', 'kosmetik', 'waschmittel', 'tierfutter'
];

export const DEFAULT_UNCERTAIN_TERMS = [
  'herzerwärmer', 'geschenk', 'sortiment', 'verschiedene sorten', 'versch. sorten'
];

const DEFAULT_CLASSIFICATION = {
  foodTerms: DEFAULT_FOOD_TERMS,
  nonFoodTerms: DEFAULT_NON_FOOD_TERMS,
  uncertainTerms: DEFAULT_UNCERTAIN_TERMS
};

export const DEFAULT_CONFIG = {
  version: 2,
  locale: 'de-DE',
  location: { city: '', zip: '', lat: null, lng: null },
  markets: [],
  // KaufDA liefert auf der reproduzierbaren Browserbreite ein einheitliches
  // Kartenraster mit gut lesbaren Angebotskacheln. Mobile Breiten bleiben pro
  // Markt überschreibbar, sind aber nicht die Produktionsvoreinstellung.
  browser: {
    viewport: { width: 870, height: 675 },
    isMobile: false,
    hasTouch: false,
    deviceScaleFactor: 1
  },
  offerCategory: 'Lebensmittel und Getränke',
  // Nach erfolgreicher Auswahl des KaufDA-Kategoriechips ist die Kategorie
  // der Umfangsfilter. Der Wortlisten-Klassifikator bleibt Qualitätsmetadatum
  // und darf die sichtbaren Karten nicht nochmals aus dem Feed entfernen.
  offerCategoryMode: 'include-all',
  imageOcr: {
    enabled: false,
    required: false,
    blockPlanning: true,
    language: 'deu+eng',
    concurrency: 2,
    minConfidence: 20
  },
  foodOnly: true,
  excludeTerms: DEFAULT_EXCLUDE_TERMS,
  classification: DEFAULT_CLASSIFICATION,
  maxPrice: null,
  maxReviewItems: 25,
  scroll: {
    delayMs: 1100,
    stepPx: 520,
    maxPasses: 420,
    stablePassesAtEnd: 5
  },
  detail: {
    enabled: true,
    concurrency: 4,
    waitMs: 250,
    fieldTimeoutMs: 4000,
    navigationTimeoutMs: 15000
  },
  output: { directory: 'generated', file: 'offers.json' }
};

const PRICE_RE = /(?:ab\s*)?((?:\d{1,3}(?:\.\d{3})+|\d+)(?:[,.]\d{1,2})?)\s*€/i;
const DATE_TOKEN = '(\\d{1,2}\\.\\d{1,2}(?:\\.\\d{2,4})?\\.?)';
const DATE_RE = new RegExp(`(?:gültig|gültigkeit)(?:\\s+bis)?\\s*[:\\-]?\\s*${DATE_TOKEN}`, 'i');
const RANGE_RE = new RegExp(`${DATE_TOKEN}\\s*(?:-|–|bis)\\s*${DATE_TOKEN}`, 'i');
const PACK_RE = /\b(?:\d+\s*[x×]\s*)?\d+(?:[,.]\d+)?\s*[- ]?(?:kg|g|liter|l|ml|cl|stück|stk\.?|pack(?:ung(?:en)?)?|portion(?:en)?)(?:\s*[- ]?(?:packg?\.?|packung))?\b/i;
const PACK_RANGE_RE = /((?:\d+(?:[,.]\d+)?\s*[-–]\s*,?\s*(?:bzw\.?\s*)?)+\d+(?:[,.]\d+)?\s*[- ]?(?:kg|g|liter|l|ml|cl|stück|stk\.?|packung|packg\.?|portion(?:en)?)(?:\s*[- ]?(?:packung|packg\.?))?)/i;
const REPEATED_UNIT_PACK_RANGE_RE = /(\d+(?:[,.]\d+)?\s*(kg|g|l|ml|cl)\s*[–-]\s*\d+(?:[,.]\d+)?\s*\2\b)/i;
const UNIT_PRICE_RE = /(?:1\s*)?(kg|g|l|ml|cl|stück|stk\.?)\s*=\s*((?:\d{1,3}(?:\.\d{3})+|\d+)(?:[,.]\d{1,2})?)\s*€?|((?:\d{1,3}(?:\.\d{3})+|\d+)(?:[,.]\d{1,2})?)\s*€\s*\/\s*(100\s*(?:g|ml)|kg|g|l|ml|cl|stück|stk\.?|liter)/i;
const UNIT_PRICE_LINE_RE = /(?:pro\s+einheit|(?:kg|g|l|ml|cl|stück|stk\.?)\s*(?:=|[- ]?preis)|\/\s*(?:100\s*(?:g|ml)|kg|g|l|ml|cl|stück|stk\.?|liter)|€\s*\/\s*(?:100\s*(?:g|ml)|kg|g|l|ml|cl|stück|stk\.?|liter)|je\s+(?:100\s*(?:g|ml)|kg|g|l|ml|cl|liter|stück))/i;

function uniqueStrings(values = []) {
  return [...new Set(values.map((value) => String(value ?? '').trim()).filter(Boolean))];
}

function parseGermanNumber(value) {
  const text = String(value ?? '').replace(/\s/g, '');
  if (!text) return null;
  const normalized = text.includes(',')
    ? text.replace(/\./g, '').replace(',', '.')
    : text.replace(/\.(?=\d{3}(?:$|\D))/g, '');
  const number = Number(normalized);
  return Number.isFinite(number) ? Math.round(number * 100) / 100 : null;
}

function parseGermanMeasure(value) {
  const text = String(value ?? '').replace(/\s/g, '');
  if (!text) return null;
  const normalized = text.includes(',')
    ? text.replace(/\./g, '').replace(',', '.')
    : text.replace(/\.(?=\d{3}(?:$|\D))/g, '');
  const number = Number(normalized);
  return Number.isFinite(number) ? number : null;
}

function validUrl(value) {
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol);
  } catch (_) {
    return false;
  }
}

function isKaufdaSourceUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && ['kaufda.de', 'www.kaufda.de'].includes(url.hostname.toLocaleLowerCase('de-DE'));
  } catch (_) {
    return false;
  }
}

function isAllowedPublishedSourceUrl(value, marketKey) {
  if (isKaufdaSourceUrl(value)) return true;
  if (marketKey === 'Edeka-Zellingen') return isEdekaOfficialUrl(value);
  if (marketKey === 'Lidl-Zellingen') return isLidlOfficialUrl(value);
  if (marketKey === 'Kaufland-Wuerzburg') {
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && ['leaflets.kaufland.com', 'filiale.kaufland.de'].includes(url.hostname.toLowerCase());
    } catch {
      return false;
    }
  }
  if (marketKey === 'Netto-Thuengersheim') {
    if (!isNettoOfficialViewerUrl(value, '4371')) return false;
    try {
      return /^#page=[1-9]\d*$/.test(new URL(value).hash);
    } catch {
      return false;
    }
  }
  if (marketKey !== 'Aldi-Sued-Zellingen') return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && ['aldi-sued.de', 'www.aldi-sued.de', 'prospekt.aldi-sued.de'].includes(url.hostname.toLowerCase());
  } catch {
    return false;
  }
}

function isValidTimestamp(value) {
  return typeof value === 'string' && value.includes('T') && Number.isFinite(new Date(value).getTime());
}

function isValidDateOnly(value) {
  if (value == null) return true;
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

/** Validate and preserve an explicit Europe/Berlin calendar date. */
export function parseTargetDate(value) {
  return isValidDateOnly(value) ? value : null;
}

export function resolvePlanningDate(referenceTime = new Date()) {
  return parseTargetDate(referenceTime) ?? kaufdaCalendarDate.format(new Date(referenceTime));
}

const kaufdaCalendarDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin', dateStyle: 'short' });

export function berlinDateOnly(value) {
  if (!isValidTimestamp(value)) return null;
  return kaufdaCalendarDate.format(new Date(value));
}

function isOutsideOfferPeriod(offer, date) {
  const end = offer.validUntil ?? offer.validTo;
  return (end != null && end < date) || (offer.validFrom != null && offer.validFrom > date);
}

function hasConflictingAppPrice(price, loyaltyPrice, activationRequired) {
  // Bei einem reinen Couponpreis fehlt ein separater Preis ohne App.
  return activationRequired !== true && Number.isFinite(price) && Number.isFinite(loyaltyPrice)
    && Math.round(loyaltyPrice * 100) >= Math.round(price * 100);
}

function stableHash(value) {
  return createHash('sha256').update(String(value)).digest('hex').slice(0, 20);
}

function inferKaufdaSourcePageNumber(sourceUrl) {
  if (!sourceUrl) return null;
  try {
    const url = new URL(sourceUrl);
    if (!url.hostname.toLocaleLowerCase('de-DE').endsWith('kaufda.de') || !url.searchParams.has('productId')) return null;
    const page = Number(url.searchParams.get('page'));
    return Number.isInteger(page) && page > 0 ? page : null;
  } catch {
    return null;
  }
}

function termsFound(text, terms = [], inflections = {}) {
  const lowered = normalizeText(text).toLocaleLowerCase('de-DE');
  const tokens = lowered.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  return uniqueStrings(terms).filter((term) => {
    const candidate = term.toLocaleLowerCase('de-DE');
    // „Topf“ bezeichnet eigenständig Kochgeschirr; als Wortende kommt es aber
    // auch in „Eintopf“ vor. Den kurzen Begriff daher nicht als Suffix werten.
    if (candidate === 'topf') return tokens.some((token) => token === candidate || token.startsWith(candidate));
    // „Bier“ ist ein Nonfood-Merkmal, außer im Lebensmittelkompositum „Bierbeißer“.
    if (candidate === 'bier') return tokens.some((token) => token === candidate || (token.startsWith(candidate) && token !== 'bierbeißer'));
    if (candidate.includes(' ') || candidate.includes('-')) return lowered.includes(candidate);
    const suffixes = inflections[candidate] ?? [];
    if (suffixes.some((suffix) => tokens.some((token) => token.endsWith(`${candidate}${suffix}`)))) return true;
    return tokens.some((token) => {
      if (token === candidate) return true;
      if (!((candidate.length > 3 || candidate === 'tee') && token.length - candidate.length >= 3)) return false;
      // Preislabels such as "Festpreis" must not classify an offer as rice.
      if (candidate === 'reis' && /(?:tief|fest|grund|normal|angebots?|aktions?|basis)preis$/u.test(token)) return false;
      // Eigenschaften wie „wasserdicht“ beschreiben Nonfood, nicht Trinkwasser.
      if (candidate === 'wasser' && /^wasser(?:dicht|abweisend|fest|stand|kocher|waage|filter|hahn)/u.test(token)) return false;
      // Haushaltskomposita wie „Butterdose“ dürfen nicht als Butterangebot gelten.
      if (candidate === 'butter' && /^(?:butterdose|butterform|butterschale|butterglocke|butterbehälter)$/u.test(token)) return false;
      return token.startsWith(candidate) || (token.endsWith(candidate) && !(candidate === 'wein' && token === 'schwein'));
    });
  });
}

function exactTermsFound(text, terms = []) {
  const normalized = normalizeText(text).toLocaleLowerCase('de-DE');
  const tokens = normalized.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  return uniqueStrings(terms).filter((term) => {
    const candidate = term.toLocaleLowerCase('de-DE');
    if (/[^\p{L}\p{N}]/u.test(candidate)) return normalized.includes(candidate);
    return tokens.includes(candidate);
  });
}

export function mergeConfig(input = {}) {
  const classification = input.classification ?? {};
  const browser = input.browser ?? {};
  const imageOcr = input.imageOcr ?? {};
  return {
    ...DEFAULT_CONFIG,
    ...input,
    location: { ...DEFAULT_CONFIG.location, ...(input.location ?? {}) },
    browser: {
      ...DEFAULT_CONFIG.browser,
      ...browser,
      viewport: { ...DEFAULT_CONFIG.browser.viewport, ...(browser.viewport ?? {}) }
    },
    imageOcr: { ...DEFAULT_CONFIG.imageOcr, ...imageOcr },
    scroll: { ...DEFAULT_CONFIG.scroll, ...(input.scroll ?? {}) },
    detail: { ...DEFAULT_CONFIG.detail, ...(input.detail ?? {}) },
    output: { ...DEFAULT_CONFIG.output, ...(input.output ?? {}) },
    classification: {
      foodTerms: uniqueStrings([...DEFAULT_CLASSIFICATION.foodTerms, ...(classification.foodTerms ?? [])]),
      nonFoodTerms: uniqueStrings([...DEFAULT_CLASSIFICATION.nonFoodTerms, ...(classification.nonFoodTerms ?? [])]),
      uncertainTerms: uniqueStrings([...DEFAULT_CLASSIFICATION.uncertainTerms, ...(classification.uncertainTerms ?? [])])
    },
    excludeTerms: uniqueStrings([...DEFAULT_EXCLUDE_TERMS, ...(Array.isArray(input.excludeTerms) ? input.excludeTerms : [])]),
    markets: Array.isArray(input.markets) ? input.markets : []
  };
}

export function buildBrowserContextOptions(configInput = {}, market = {}) {
  const config = mergeConfig(configInput);
  const marketBrowser = market.browser ?? {};
  const browser = {
    ...config.browser,
    ...marketBrowser,
    viewport: { ...config.browser.viewport, ...(marketBrowser.viewport ?? {}) }
  };
  const options = {
    locale: config.locale,
    viewport: browser.viewport
  };
  for (const key of ['userAgent', 'isMobile', 'hasTouch', 'deviceScaleFactor', 'colorScheme', 'timezoneId']) {
    if (browser[key] != null) options[key] = browser[key];
  }
  return options;
}

export async function loadConfig(filePath = 'kaufda-parser.config.json') {
  const raw = await fs.readFile(filePath, 'utf8');
  return mergeConfig(JSON.parse(raw));
}

export function normalizeText(value = '') {
  return String(value).replace(/\s+/g, ' ').trim();
}

// KaufDA kann für einen Händler mehrere Treffer liefern: zum Beispiel den
// aktuellen Prospekt und eine separate Online-/Nebenbroschüre. Die aktuelle
// Kachelansicht ist in der Regel als „NEU“ und mit einer kurzen Gültigkeit
// markiert. Der Parser darf deshalb nicht blind den ersten Treffer öffnen.
export function scoreKaufdaMarketResult(value = '', { referenceDate = new Date(), targetDate = null } = {}) {
  const text = normalizeText(value).toLocaleLowerCase('de-DE');
  const validity = nettoSearchResultValidity(value, referenceDate, targetDate);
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

function nettoSearchResultValidity(value = '', referenceDate = new Date(), targetDate = null) {
  const text = normalizeText(value);
  const reference = new Date(referenceDate);
  if (!Number.isFinite(reference.getTime())) return 'unknown';
  const today = kaufdaCalendarDate.format(reference);
  const planningDate = parseTargetDate(targetDate) ?? today;
  let validFrom = null;
  let validUntil = null;
  const relativeStart = text.match(/\b(?:in\s+(\d+)\s+tagen?\s+gültig|ab\s+morgen\s+gültig|ab\s+in\s+(\d+)\s+tagen?\s+gültig)\b/iu);
  if (relativeStart) {
    const days = Number(relativeStart[1] ?? relativeStart[2] ?? '1');
    const startDate = new Date(`${today}T00:00:00.000Z`);
    startDate.setUTCDate(startDate.getUTCDate() + days);
    validFrom = startDate.toISOString().slice(0, 10);
  }
  const startsOn = text.match(/\b(?:gültig\s+ab|ab)\s*(\d{1,2}\.\d{1,2}(?:\.\d{2,4})?\.?)/i);
  if (startsOn) validFrom = parseDate(`gültig bis ${startsOn[1]}`, reference) ?? validFrom;
  const dateRange = text.match(RANGE_RE);
  const validity = parseValidity(text, reference);
  validFrom ??= validity.validFrom;
  const explicitEnd = text.match(new RegExp(`(?:gültig\\s+bis|bis|endet(?:\\s+am)?)\\s*${DATE_TOKEN}`, 'i'));
  validUntil = dateRange
    ? validity.validUntil
    : explicitEnd
      ? parseDate(`gültig bis ${explicitEnd[1]}`, reference)
      : startsOn
        ? null
        : validity.validUntil;
  if (!validUntil) {
    const relativeEnd = text.match(/\b(?:bis\s+(heute|morgen)\s+gültig|noch\s+bis\s+(heute|morgen)\s+gültig|endet\s+(heute|morgen|in\s+(\d+)\s+tagen?))\b/iu);
    if (relativeEnd) {
      const word = (relativeEnd[1] ?? relativeEnd[2] ?? relativeEnd[3]).toLocaleLowerCase('de-DE');
      const days = word === 'heute' ? 0 : word === 'morgen' ? 1 : Number(relativeEnd[4]);
      const endDate = new Date(`${today}T00:00:00.000Z`);
      endDate.setUTCDate(endDate.getUTCDate() + days);
      validUntil = endDate.toISOString().slice(0, 10);
    }
  }
  if (validFrom && validFrom > planningDate) return 'upcoming';
  if (validUntil) return validUntil >= planningDate ? 'active' : 'expired';
  if (validFrom && validFrom <= planningDate) return 'active';
  if (/\b(?:nur\s+noch\s+)?heute\s+gültig\b/iu.test(text)) return planningDate === today ? 'active' : 'expired';
  if (/\b\d+\s+(?:tage?|wochen?)\s+gültig\b/iu.test(text)) return 'active';
  return 'unknown';
}

export function selectNettoMarketResult(values = [], { referenceDate = new Date(), targetDate = null, foodTerms = DEFAULT_FOOD_TERMS, excludeTerms = DEFAULT_EXCLUDE_TERMS, nonFoodTerms = DEFAULT_NON_FOOD_TERMS } = {}) {
  const evaluated = values.map((value, index) => {
    const candidate = typeof value === 'string' ? { text: value } : (value ?? {});
    const text = normalizeText(candidate.text ?? candidate.innerText ?? '');
    const labels = uniqueStrings([...(Array.isArray(candidate.imageLabels) ? candidate.imageLabels.flatMap((image) => [image?.alt, image?.title]) : []), candidate.alt, candidate.title].map((label) => normalizeText(label ?? '')).filter(Boolean));
    const validity = nettoSearchResultValidity(text, referenceDate, targetDate);
    const combinedText = normalizeText([text, ...labels].join(' '));
    const onlineExclusive = /\b(?:online|exklusive\s+angebote)\b/iu.test(combinedText);
    const currentOffersLabel = labels.some((label) => /\baktuelle\s+angebote\b/iu.test(label));
    if (validity !== 'active' || onlineExclusive) return { index, validity, labels, onlineExclusive, currentOffersLabel, foodMatches: [], score: null };
    const foodMatches = termsFound(combinedText, foodTerms);
    const nonFoodMatches = termsFound(combinedText, [...excludeTerms, ...nonFoodTerms]);
    const score = foodMatches.length - nonFoodMatches.length;
    if (!(currentOffersLabel || (foodMatches.length > 0 && score > 0))) return { index, validity, labels, onlineExclusive, currentOffersLabel, foodMatches, nonFoodMatches, score: null };
    return { index, validity, labels, onlineExclusive, currentOffersLabel, foodMatches, nonFoodMatches, score: (currentOffersLabel ? 1 : 0) + score };
  });
  const eligible = evaluated.filter((candidate) => candidate.score != null);
  if (!eligible.length) return { index: null, reason: 'no-current-offer-evidence', candidates: evaluated };
  const bestScore = Math.max(...eligible.map((candidate) => candidate.score));
  const best = eligible.filter((candidate) => candidate.score === bestScore);
  if (best.length !== 1) return { index: null, reason: 'ambiguous-current-offer-evidence', candidates: evaluated };
  return { index: best[0].index, reason: null, score: bestScore, foodMatches: best[0].foodMatches, candidates: evaluated };
}

function isNettoMarket(market = {}) {
  return /netto\s*marken\s*[-–]?\s*discount/i.test(`${market.key ?? ''} ${market.store ?? ''} ${market.label ?? ''}`);
}

export function kaufdaPageFailure(url = '') {
  try {
    const pathname = new URL(url).pathname.toLocaleLowerCase('de-DE');
    if (/\/einkaufshelfer\/?$/.test(pathname)) return 'KaufDA hat die Suchanfrage auf den Einkaufshelfer umgeleitet; Angebotsdaten sind dort nicht verfügbar.';
    if (/\/login|\/anmelden/.test(pathname)) return 'KaufDA hat auf eine Anmeldeseite umgeleitet; der öffentliche Angebotslauf wurde abgebrochen.';
    return null;
  } catch (_) {
    return 'KaufDA hat eine ungültige Zieladresse geliefert.';
  }
}

function normalizeLocationText(value = '') {
  if (value == null) return '';
  return normalizeText(value)
    .toLocaleLowerCase('de-DE')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function normalizeStreetMatch(value = '') {
  return normalizeLocationText(value)
    .replace(/\b(?:strasse|straße|str\.)(?=\s|$)/gu, 'str')
    .replace(/\s+/gu, ' ')
    .trim();
}

export function matchVisibleLocation(visibleLocation, expectedLocation = {}) {
  const visible = normalizeLocationText(visibleLocation);
  const city = normalizeLocationText(expectedLocation.city);
  const zip = normalizeText(expectedLocation.zip);
  const street = normalizeStreetMatch(expectedLocation.street);
  const streetNumber = normalizeText(expectedLocation.streetNumber);
  if (!visible || (!city && !zip && !street && !streetNumber)) return 'unknown';
  if (city && !visible.includes(city)) return 'mismatch';
  if (zip && !visible.includes(zip)) return 'mismatch';
  if (street && !normalizeStreetMatch(visible).includes(street)) return 'mismatch';
  if (streetNumber && !new RegExp('(^|\\s)' + streetNumber + '(?=$|[\\s,;])', 'u').test(visible)) return 'mismatch';
  return 'matched';
}

export function slug(value = '') {
  return normalizeText(value)
    .toLocaleLowerCase('de-DE')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function parsePrice(value) {
  return parsePriceDetails(value).currentPrice;
}

export function parsePriceCandidates(value) {
  return [...normalizeText(value).matchAll(/((?:\d{1,3}(?:\.\d{3})+|\d+)(?:[,.]\d{1,2})?)\s*€/gi)]
    .map((match) => parseGermanNumber(match[1]))
    .filter((price) => price != null);
}

export function extractPriceText(lines = []) {
  return lines
    .map(normalizeText)
    .filter((line) => /€/.test(line) && !UNIT_PRICE_LINE_RE.test(line))
    .join(' ');
}

export function parsePriceDetails(value) {
  const text = normalizeText(String(value)
    .replace(/(?:für\s+mind(?:estens)?\.?|mindesteinkaufs?(?:wert)?\s*:?)\s*(?:ab\s*)?\d{1,3}(?:[,.]\d{1,2})?\s*(?:€|euro)(?:\s*(?:einkauf|einkaufswert))?/gi, ' ')
    .split(/\r?\n+/).map((line) => {
    if (UNIT_PRICE_LINE_RE.test(line) && /(?:€\s*\/|\/\s*100\s*(?:g|ml)|\b(?:kg|l)\s*=)/i.test(line)) {
      return line
        .replace(/(?:1\s*)?(?:kg|g|l|ml|cl|stück|stk\.?)\s*=\s*(?:\d{1,3}(?:\.\d{3})+|\d+)(?:[,.]\d{1,2})?\s*€?/gi, '')
        .replace(/(?:\d{1,3}(?:\.\d{3})+|\d+)(?:[,.]\d{1,2})?\s*€\s*\/\s*(?:100\s*(?:g|ml)|kg|g|l|ml|cl|stück|stk\.?|liter)\b/gi, '');
    }
    return UNIT_PRICE_LINE_RE.test(line) ? '' : line;
  }).filter(Boolean).join(' '));
  const candidates = [...text.matchAll(/((?:\d{1,3}(?:\.\d{3})+|\d+)(?:[,.]\d{1,2})?)\s*€/gi)]
    .map((match) => ({ value: parseGermanNumber(match[1]), index: match.index ?? 0 }))
    .filter((entry) => entry.value != null);
  if (!candidates.length) return { currentPrice: null, previousPrice: null, discountAmount: null, type: 'missing', text: text || null };
  const saving = text.match(/((?:\d{1,3}(?:\.\d{3})+|\d+)(?:[,.]\d{1,2})?)\s*€?\s*sparen\s*!?/i);
  if (saving) {
    const discountAmount = parseGermanNumber(saving[1]);
    const savingIndex = saving.index ?? 0;
    const following = candidates.filter((candidate) => candidate.index >= savingIndex + saving[0].length);
    if (!following.length) {
      return {
        currentPrice: null,
        previousPrice: null,
        discountAmount,
        type: 'discount-only',
        text: text || null
      };
    }
    return {
      currentPrice: following[0]?.value ?? candidates[0].value,
      previousPrice: following[1]?.value ?? null,
      discountAmount,
      type: following[1] ? 'discount-with-previous' : 'discount-with-current',
      text: text || null
    };
  }
  const currentPrice = candidates[0].value;
  const previousPrice = candidates[1]?.value ?? null;
  return {
    currentPrice,
    previousPrice,
    discountAmount: null,
    type: /\bab\s*[\d,.]+\s*€/i.test(text) ? 'from-price' : previousPrice != null ? 'offer-with-previous' : 'offer-price',
    text: text || null
  };
}

function isKauflandMarket(market = {}) {
  return market.interpretationProfile === 'kaufland-v1'
    || /kaufland/i.test(`${market.key ?? ''} ${market.store ?? ''} ${market.label ?? ''}`);
}

function chooseLidlCardPriceDetails(detailPrice, cardPriceText) {
  if (!cardPriceText || !Number.isFinite(detailPrice.currentPrice) || !Number.isFinite(detailPrice.previousPrice)
      || detailPrice.currentPrice <= detailPrice.previousPrice || !Number.isFinite(detailPrice.discountAmount)) return null;
  const cardPrice = parsePriceDetails(cardPriceText);
  if (cardPrice.currentPrice !== detailPrice.previousPrice || cardPrice.previousPrice !== detailPrice.currentPrice
      || cardPrice.discountAmount !== detailPrice.discountAmount) return null;
  const difference = Math.round(cardPrice.previousPrice * 100) - Math.round(cardPrice.currentPrice * 100);
  return difference === Math.round(cardPrice.discountAmount * 100) ? cardPrice : null;
}

function chooseLidlCardPriceLabel(priceBlocks, cardPriceDetails) {
  if (!Array.isArray(priceBlocks) || !Number.isFinite(cardPriceDetails?.currentPrice)) return null;
  const rows = priceBlocks.map((block) => ({
    label: normalizeText(block.label ?? ''),
    amount: parsePrice(block.amountText)
  })).filter((row) => Number.isFinite(row.amount)
    && /^(?:angebotspreis|aktionspreis)$/i.test(row.label)
    && row.amount === cardPriceDetails.currentPrice);
  return rows.length === 1 ? rows[0].label : null;
}

function hasNamedAldiPriceVariants(raw, market) {
  if (market.interpretationProfile !== 'aldi-sued-v1') return false;
  const description = normalizeText(raw.productDescription ?? '');
  const priceText = normalizeText(raw.priceText ?? '');
  const variants = [...description.matchAll(/(?:^|\|\s*)([^:|]+):\s*[^|]+/g)]
    .map((match) => normalizeText(match[1]).toLocaleLowerCase('de-DE'))
    .filter(Boolean);
  const pricedVariants = [...priceText.matchAll(/(?:^|\|\s*)([^:|]+):\s*((?:\d{1,3}(?:\.\d{3})+|\d+)(?:[,.]\d{1,2})?)/g)]
    .map((match) => ({ name: normalizeText(match[1]).toLocaleLowerCase('de-DE'), amount: parseGermanNumber(match[2]) }))
    .filter((row) => Number.isFinite(row.amount));
  return variants.length > 1 && pricedVariants.length > 1
    && new Set(pricedVariants.map((row) => row.amount)).size > 1
    && pricedVariants.every((row) => variants.some((name) => name === row.name));
}

function hasPackUnitDimensionConflict(packUnit, priceUnit) {
  const packDimension = unitDimension(packUnit);
  const priceDimension = unitDimension(priceUnit);
  return Boolean(packDimension && priceDimension && packDimension !== priceDimension);
}

function unitDimension(unit) {
  return /^(?:kg|g)$/i.test(String(unit ?? ''))
    ? 'mass'
    : /^(?:l|ml|cl|liter)$/i.test(String(unit ?? ''))
      ? 'volume'
      : null;
}

function parseKauflandConditions(value = '') {
  const text = normalizeText(value);
  const xtraPricePatterns = [
    /\bxtra\b[^\d€]{0,24}((?:\d{1,3}(?:\.\d{3})+|\d+)(?:[,.]\d{1,2})?)\s*€/i,
    /((?:\d{1,3}(?:\.\d{3})+|\d+)(?:[,.]\d{1,2})?)\s*€[^\d€]{0,24}\bxtra\b/i
  ];
  let loyaltyPrice = null;
  let loyaltyPriceText = null;
  for (const pattern of xtraPricePatterns) {
    const match = text.match(pattern);
    if (match) {
      loyaltyPrice = parseGermanNumber(match[1]);
      loyaltyPriceText = match[0];
      break;
    }
  }
  const points = text.match(/\b(\d+)\s*(?:xtra[- ]?)?(?:punkte|münzen)\b/i);
  const percent = text.match(/(?:−|–|-)?\s*(\d{1,2})\s*(?:%|prozent)/i);
  const minimum = text.match(/(?:für\s+mind(?:estens)?\.?|mindesteinkaufs?(?:wert)?\s*:?)\s*(\d{1,3}(?:[,.]\d{1,2})?)\s*(?:€|euro)(?:\s*(?:einkauf|einkaufswert))?/i);
  const limit = text.match(/\b(?:max(?:imal)?\.?\s*)(\d+)\s*(kartons?|packungen?|flaschen?|stück|stk\.?|gläser?|dosen?)\b(?:\s*(?:pro|je)\s*(?:kunde|endverbraucher))?/i);
  const loyaltyActivationRequired = Boolean(
    /\b(?:xtra|kaufland\s*card)\b/i.test(text)
      && /(?:coupon|gutschein).{0,50}aktivier|aktivier.{0,50}(?:coupon|gutschein)|aktivier.{0,50}\b(?:xtra|punkte|münzen)\b/i.test(text)
  );
  return {
    loyaltyPrice,
    loyaltyPriceText,
    loyaltyProgram: loyaltyPrice != null && /\bxtra\b/i.test(text) ? 'Kaufland Card XTRA' : null,
    loyaltyActivationRequired,
    loyaltyPointsRequired: points ? Number(points[1]) : null,
    minimumPurchaseAmount: minimum ? parseGermanNumber(minimum[1]) : null,
    purchaseLimitText: limit ? normalizeText(limit[0]) : null,
    discountPercent: percent ? Number(percent[1]) : null
  };
}

function readKauflandAppPrices(blocks) {
  if (!Array.isArray(blocks) || blocks.length !== 3) return null;
  const rows = blocks.map((block) => ({
    ...block,
    amount: parsePrice(block.amountText),
    xtra: /\bxtra\b/i.test(block.conditions) && !/\bohne\s+(?:kaufland\s+card\s+)?xtra\b/i.test(block.conditions)
  }));
  if (!rows.every((row) => Number.isFinite(row.amount))) return null;
  const standard = rows.find((row) => !row.xtra && /^(?:angebotspreis|aktionspreis)$/i.test(row.label)
    && !/\b(?:ab|mindestens|maximal)\s+\d/i.test(row.conditions));
  const app = rows.find((row) => row.xtra && /^(?:sonderpreis|angebotspreis|aktionspreis)$/i.test(row.label));
  const regular = rows.find((row) => !row.xtra && /^regulärer preis$/i.test(row.label));
  return standard && app && regular ? { standard, app, regular } : null;
}

function readEdekaLabeledPriceBlocks(blocks, priceText = '') {
  if (!Array.isArray(blocks) || blocks.length < 2) return null;
  const rows = blocks.map((block) => ({
    ...block,
    amount: parseGermanNumber(String(block.amountText ?? '').replace(/[^\d.,-]/g, '')),
    normalizedLabel: normalizeText(block.label).toLocaleLowerCase('de-DE'),
    conditions: normalizeText(block.conditions ?? '')
  }));
  if (!rows.every((row) => Number.isFinite(row.amount))) return null;
  const regularRows = rows.filter((row) => row.normalizedLabel === 'regulärer preis');
  const offerRows = rows.filter((row) => ['angebotspreis', 'aktionspreis', 'sonderpreis'].includes(row.normalizedLabel));
  const cardPrice = parsePriceDetails(priceText);
  if (!Number.isFinite(cardPrice.currentPrice)) return null;
  const appRows = offerRows.filter((row) => /\bapp(?:-preis)?\b/i.test(`${row.normalizedLabel} ${row.conditions}`));
  const standardRows = offerRows.filter((row) => !appRows.includes(row))
    .filter((row, index, rows) => rows.findIndex((candidate) => candidate.amount === row.amount
      && candidate.conditions === row.conditions
      && candidate.unitPriceText === row.unitPriceText) === index);
  if (appRows.length === 1 && standardRows.length === 1
      && cardPrice.currentPrice === appRows[0].amount
      && (regularRows.length <= 1)) {
    const standard = standardRows[0];
    const app = appRows[0];
    const regular = regularRows[0] ?? null;
    const saving = regular ? Math.round((regular.amount - standard.amount) * 100) / 100 : null;
    const appLimit = app.conditions.match(/(?:höchstabgabemenge|max(?:imal)?\.?)[^\d]{0,40}(\d+)\s*([a-zäöüß]+)/i);
    return {
      currentPrice: standard.amount,
      previousPrice: regular?.amount ?? null,
      discountAmount: saving != null && saving > 0 ? saving : null,
      type: regular ? 'offer-with-previous' : 'offer-price',
      priceLabel: standard.label,
      unitPriceText: standard.unitPriceText ?? '',
      loyaltyPrice: app.amount,
      loyaltyProgram: 'EDEKA App',
      purchaseLimitText: appLimit ? `${appLimit[1]} ${appLimit[2]} zum App-Preis` : null
    };
  }
  if (regularRows.length !== 1 || offerRows.length < 1) return null;
  const selectedRows = offerRows.filter((row) => row.amount === cardPrice.currentPrice);
  if (selectedRows.length !== 1) return null;
  const selected = selectedRows[0];
  const regular = regularRows[0];
  const minimum = selected.conditions.match(/\b(?:ab|mindestens|min\.?)\s*(\d+)\s*(kästen?|kisten?|flaschen?|packungen?|kartons?|dosen?|gläser?|stück|stk\.?)\b/i);
  return {
    currentPrice: selected.amount,
    previousPrice: regular.amount,
    discountAmount: cardPrice.discountAmount,
    type: cardPrice.discountAmount == null ? 'offer-with-previous' : 'discount-with-previous',
    priceLabel: selected.label,
    unitPriceText: selected.unitPriceText ?? '',
    loyaltyPrice: null,
    loyaltyProgram: null,
    purchaseLimitText: null,
    minimumPurchaseQuantity: minimum ? Number(minimum[1]) : null,
    minimumPurchaseUnit: minimum ? minimum[2] : null,
    minimumPurchaseText: minimum ? minimum[0] : null
  };
}

function parseOfferCountDetails(value) {
  const normalized = normalizeText(value);
  const carouselMatch = normalized.match(/(?:angebote|offer(?:s)?)\s*(?:\(\s*)?[\d.]+\s*\/\s*([\d.]+)/i);
  if (carouselMatch) {
    const carouselCount = Number(carouselMatch[1].replace(/\./g, ''));
    return { count: Number.isFinite(carouselCount) ? carouselCount : null, kind: 'prospect-pages' };
  }
  const match = normalized.match(/(?:angebote|offer(?:s)?)\s*(?:\(\s*)?([\d.]+)\s*\)?/i);
  if (!match) return { count: null, kind: null };
  const count = Number(match[1].replace(/\./g, ''));
  return { count: Number.isFinite(count) ? count : null, kind: 'cards' };
}

export function parseOfferCount(value) {
  return parseOfferCountDetails(value).count;
}

export function marketCollectionStatus({
  loadedCardCount = 0,
  locationStatus = 'unknown',
  targetReached = false,
  scrollExhausted = false,
  expectedCountKind = null,
  expectedPageCount = null,
  loadedPageCount = null,
  pageTraversalStatus = null
} = {}) {
  if (locationStatus === 'mismatch') return 'failed';
  // A prospect-page counter is not a card counter. Reaching the end of a
  // KaufDA scroll therefore cannot prove coverage when no page traversal
  // evidence was recorded (the Netto 0/83 case in run #99).
  if (expectedCountKind === 'prospect-pages') {
    if (loadedPageCount == null || expectedPageCount == null) return 'incomplete';
    const pagesComplete = Number.isInteger(loadedPageCount)
      && Number.isInteger(expectedPageCount)
      && loadedPageCount >= expectedPageCount
      && pageTraversalStatus !== 'failed';
    return pagesComplete && locationStatus === 'matched' ? 'complete' : 'incomplete';
  }
  if (!loadedCardCount) return 'failed';
  if (locationStatus !== 'matched') return 'incomplete';
  const scrollCanConfirmCoverage = expectedCountKind !== 'cards';
  return targetReached || (scrollCanConfirmCoverage && scrollExhausted) ? 'complete' : 'incomplete';
}

export function scaleOcrLinesToViewport(lines = [], screenshot = null, viewport = null) {
  // Normalize raster coordinates before comparing them with CSS-pixel DOM bounds.
  if (!Buffer.isBuffer(screenshot) || screenshot.length < 24 || !viewport?.width || !viewport?.height) return lines;
  const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  if (!screenshot.subarray(0, 8).equals(pngSignature)) return lines;
  const screenshotWidth = screenshot.readUInt32BE(16);
  const screenshotHeight = screenshot.readUInt32BE(20);
  if (!screenshotWidth || !screenshotHeight
    || (screenshotWidth === viewport.width && screenshotHeight === viewport.height)) return lines;
  const scaleX = viewport.width / screenshotWidth;
  const scaleY = viewport.height / screenshotHeight;
  return lines.map((line) => line.box ? {
    ...line,
    box: {
      ...line.box,
      x: line.box.x * scaleX,
      y: line.box.y * scaleY,
      width: line.box.width * scaleX,
      height: line.box.height * scaleY
    }
  } : line);
}

export function assignOcrLinesToRegions(lines = [], regions = [], tolerance = 8) {
  const grouped = regions.map((region) => ({ ...region, ocrLines: [] }));
  for (const line of lines) {
    if (!line.box) continue;
    const x = line.box.x + line.box.width / 2;
    const y = line.box.y + line.box.height / 2;
    // OCR line boxes can cross an overlay edge even when their text belongs to it.
    const candidates = grouped.map((region, index) => {
      const left = Math.max(line.box.x, region.x);
      const top = Math.max(line.box.y, region.y);
      const right = Math.min(line.box.x + line.box.width, region.x + region.width);
      const bottom = Math.min(line.box.y + line.box.height, region.y + region.height);
      const intersection = Math.max(0, right - left) * Math.max(0, bottom - top);
      const lineArea = Math.max(1, line.box.width * line.box.height);
      const overlap = intersection / lineArea;
      const lineFitsRegion = line.box.width <= Math.max(region.width * 1.75, tolerance * 2);
      const centerInside = x >= region.x - tolerance && x <= region.x + region.width + tolerance
        && y >= region.y - tolerance && y <= region.y + region.height + tolerance;
      return { region, index, overlap, centerInside, lineFitsRegion, area: region.width * region.height };
    }).filter((candidate) => candidate.lineFitsRegion && (candidate.centerInside || candidate.overlap >= 0.2))
      .sort((left, right) => right.overlap - left.overlap || left.area - right.area || left.index - right.index);
    const confidence = line.confidence == null || line.confidence === '' ? null : Number(line.confidence);
    candidates[0]?.region.ocrLines.push({
      text: line.text,
      confidence: Number.isFinite(confidence) ? confidence : null,
      box: { ...line.box }
    });
  }
  return grouped.map((region) => ({
    ...region,
    text: region.ocrLines.map((line) => normalizeText(line.text)).filter(Boolean).join('\n')
  }));
}

export function normalizeProspectProductName(linkLabel = '', imageMatch = {}) {
  const visibleLabel = normalizeText(linkLabel).replace(/\s*(?:[-–—:]\s*)?link\s*$/i, '').trim();
  const matchedText = normalizeText(imageMatch.matchedText ?? '');
  const tokenCount = (value) => value.split(/\s+/).filter(Boolean).length;
  if (imageMatch.status === 'verified' && matchedText && tokenCount(matchedText) > tokenCount(visibleLabel)) {
    return matchedText;
  }
  return visibleLabel || (imageMatch.status === 'verified' ? matchedText : null);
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
      status: 'complete',
      text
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
      const day = new Date(`${kaufdaCalendarDate.format(reference)}T00:00:00.000Z`);
      day.setUTCDate(day.getUTCDate() + days);
      return { validFrom: null, validUntil: day.toISOString().slice(0, 10), status: 'relative', text };
    }
  }
  if (/(?:gültig|endet|noch\s+\d+\s+tage)/i.test(text)) {
    return { validFrom: null, validUntil: null, status: 'partial', text };
  }
  return { validFrom: null, validUntil: null, status: 'unknown', text: text || null };
}

export function parsePackSize(value, { fallbackUnit = null } = {}) {
  const normalized = normalizeText(value);
  if (!normalized) return { text: null, value: null, unit: null, count: null, itemValue: null, itemUnit: null, ambiguous: false, variants: [] };

  const approximateQuantity = normalized.match(/\b(?:ca\.?|circa|etwa|ungefähr)\s*(\d+(?:[,.]\d+)?)\s*(kg|g|liter|l|ml|cl)\b/i);
  if (approximateQuantity) {
    const rawUnit = approximateQuantity[2].toLocaleLowerCase('de-DE');
    const unit = rawUnit === 'liter' ? 'l' : rawUnit;
    return {
      text: approximateQuantity[0],
      value: null,
      unit,
      count: null,
      itemValue: null,
      itemUnit: unit,
      ambiguous: true,
      variants: []
    };
  }

  const variableWeight = normalized.match(/\b(?:versch\.?\s+gewichte|verschiedene\s+gewichte|variabel\s+gewichtet)\b/i);
  if (variableWeight) {
    const example = normalized.slice(variableWeight.index).match(/z\.?\s*b\.?\s*(\d+(?:[,.]\d+)?)\s*(kg|g|liter|l|ml|cl)\b/i);
    const exampleUnit = example?.[2]?.toLocaleLowerCase('de-DE') ?? null;
    const unit = exampleUnit === 'liter' ? 'l' : exampleUnit;
    return {
      text: example ? `${variableWeight[0]}; z. B. ${example[1]} ${unit}` : variableWeight[0],
      value: null,
      unit,
      count: null,
      itemValue: null,
      itemUnit: unit,
      ambiguous: true,
      variants: []
    };
  }

  const repeatedUnitRange = normalized.match(REPEATED_UNIT_PACK_RANGE_RE);
  if (repeatedUnitRange) {
    const unit = repeatedUnitRange[2].toLocaleLowerCase('de-DE');
    const variants = [...repeatedUnitRange[1].matchAll(/\d+(?:[,.]\d+)?/g)]
      .map((match) => parseGermanMeasure(match[0]))
      .filter((number) => number != null);
    return {
      text: repeatedUnitRange[1],
      value: null,
      unit,
      count: null,
      itemValue: null,
      itemUnit: unit,
      ambiguous: true,
      variants
    };
  }

  const range = normalized.match(PACK_RANGE_RE);
  if (range) {
    const rawUnit = range[1].match(/(kg|g|liter|l|ml|cl|stück|stk\.?|pack(?:ung)?|portion(?:en)?)(?:\s*[- ]?(?:packg?\.?|packung))?$/i)?.[1]?.replace('.', '').toLocaleLowerCase('de-DE') ?? null;
    const unit = rawUnit === 'liter' ? 'l' : rawUnit;
    const variants = [...range[1].matchAll(/(\d+(?:[,.]\d+)?)/g)]
      .map((match) => parseGermanMeasure(match[1]))
      .filter((number) => number != null);
    return {
      text: range[1],
      value: null,
      unit,
      count: null,
      itemValue: null,
      itemUnit: unit,
      ambiguous: true,
      variants
    };
  }

  const explicitVariants = [...normalized.matchAll(/\b(\d+(?:[,.]\d+)?)\s*[- ]?(kg|g|l|ml|cl)\s*[- ]*(?:pack(?:g|ung)?\.?)/gi)];
  if (explicitVariants.length > 1) {
    const units = uniqueStrings(explicitVariants.map((match) => match[2].toLocaleLowerCase('de-DE')));
    const uniqueVariants = explicitVariants.filter((match, index, matches) => {
      const value = parseGermanMeasure(match[1]);
      const unit = match[2].toLocaleLowerCase('de-DE');
      return matches.findIndex((candidate) =>
        parseGermanMeasure(candidate[1]) === value && candidate[2].toLocaleLowerCase('de-DE') === unit
      ) === index;
    });
    const variants = uniqueVariants.map((match) => parseGermanMeasure(match[1]));
    if (units.length === 1 && variants.every(Number.isFinite) && new Set(variants).size > 1) {
      return {
        text: uniqueVariants.map((match) => `${match[1]} ${units[0]}`).join(' / '),
        value: null,
        unit: units[0],
        count: null,
        itemValue: null,
        itemUnit: units[0],
        ambiguous: true,
        variants
      };
    }
  }

  const multiplier = normalized.match(/\b(\d+)\s*[x×]\s*(\d+(?:[,.]\d+)?)\s*[- ]?(kg|g|liter|l|ml|cl|stück|stk\.?|pack(?:ung)?|portion(?:en)?)/i);
  const nestedMultiplier = normalized.match(/\b(\d+)\s*[x×]\s*(\d+)\s*[x×]\s*(\d+(?:[,.]\d+)?)\s*[- ]?(kg|g|liter|l|ml|cl)\b/i);
  if (nestedMultiplier) {
    const outerCount = Number(nestedMultiplier[1]);
    const unitsPerPack = Number(nestedMultiplier[2]);
    const itemValue = parseGermanMeasure(nestedMultiplier[3]);
    const itemUnit = nestedMultiplier[4].toLocaleLowerCase('de-DE') === 'liter' ? 'l' : nestedMultiplier[4].toLocaleLowerCase('de-DE');
    const count = outerCount * unitsPerPack;
    return {
      text: nestedMultiplier[0],
      value: itemValue == null ? null : Math.round(itemValue * count * 100) / 100,
      unit: itemUnit,
      count,
      itemValue,
      itemUnit,
      ambiguous: false,
      variants: []
    };
  }

  if (multiplier) {
    const count = Number(multiplier[1]);
    const itemValue = parseGermanMeasure(multiplier[2]);
    const rawItemUnit = multiplier[3].replace('.', '').toLocaleLowerCase('de-DE');
    const itemUnit = rawItemUnit === 'liter' ? 'l' : rawItemUnit;
    return {
      text: multiplier[0],
      value: itemValue == null ? null : Math.round(itemValue * count * 100) / 100,
      unit: itemUnit,
      count,
      itemValue,
      itemUnit,
      ambiguous: false,
      variants: []
    };
  }

  // Einige KaufDA-Karten nennen die Multipack-Menge in der Preiszeile
  // (z. B. „12 Packungen für insgesamt 9,99 €“) und die Einzelpackung separat
  // (z. B. „1-l-Packung“). Die Zahl der Einheiten ist dann keine Größe.
  const packCountInput = normalized.replace(/\bab\s+\d+\s+(?:packungen?|flaschen?|becher|dosen|gläser)\s+je\b/gi, ' ');
  const packCountMatch = packCountInput.match(/\b(\d+)\s*(?:packungen?|flaschen?|becher|dosen|gläser)\b/i);
  if (packCountMatch) {
    const item = normalized.match(/(\d+(?:[,.]\d+)?)\s*[- ]?\s*(kg|g|l|ml|cl|stück|stk\.?)\s*(?:-?\s*(?:packung|flasche|becher|dose|glas))?/i);
    if (item) {
      const count = Number(packCountMatch[1]);
      const itemValue = parseGermanMeasure(item[1]);
      const itemUnit = item[2].replace('.', '').toLocaleLowerCase('de-DE');
      if (Number.isInteger(count) && count > 0 && itemValue != null) {
        return {
          text: `${count} × ${item[1]} ${itemUnit}`,
          value: Math.round(itemValue * count * 100) / 100,
          unit: itemUnit,
          count,
          itemValue,
          itemUnit,
          ambiguous: false,
          variants: []
        };
      }
    }
    return {
      text: packCountMatch[0], value: null, unit: null, count: Number(packCountMatch[1]),
      itemValue: null, itemUnit: null, ambiguous: true, variants: []
    };
  }

  const text = normalized.match(PACK_RE)?.[0] ?? null;
  if (!text) {
    const normalizedFallbackUnit = String(fallbackUnit ?? '').toLocaleLowerCase('de-DE');
    const allowedFallbackUnits = new Set(['kg', 'g', 'l', 'ml', 'cl']);
    const bareQuantity = normalized.match(/\b(?:je|pro)\s*(\d+(?:[,.]\d+)?)\b/i);
    const itemValue = bareQuantity ? parseGermanMeasure(bareQuantity[1]) : null;
    if (allowedFallbackUnits.has(normalizedFallbackUnit) && Number.isFinite(itemValue) && itemValue > 0 && itemValue <= 1000) {
      return {
        text: `${bareQuantity[1]} ${normalizedFallbackUnit}`,
        value: itemValue,
        unit: normalizedFallbackUnit,
        count: null,
        itemValue,
        itemUnit: normalizedFallbackUnit,
        ambiguous: false,
        variants: []
      };
    }
    return { text: null, value: null, unit: null, count: null, itemValue: null, itemUnit: null, ambiguous: false, variants: [] };
  }
  const match = text.match(/(\d+(?:[,.]\d+)?)\s*[- ]?(kg|g|liter|l|ml|cl|stück|stk\.?|pack(?:ung)?|portion(?:en)?)/i);
  const itemValue = match ? parseGermanMeasure(match[1]) : null;
  const rawItemUnit = match ? match[2].replace('.', '').toLocaleLowerCase('de-DE') : null;
  const itemUnit = rawItemUnit === 'liter' ? 'l' : rawItemUnit;
  return {
    text,
    value: itemValue,
    unit: itemUnit,
    count: null,
    itemValue,
    itemUnit,
    ambiguous: false,
    variants: []
  };
}

function resolveKauflandPackForUnit(packEvidenceText, priceUnit) {
  const expectedDimension = unitDimension(priceUnit);
  if (!expectedDimension) return null;

  // Unit-price labels such as "1 kg = 2.39" are not package-size evidence.
  const candidateText = String(packEvidenceText ?? '')
    .replace(/\b(?:1\s*)?(?:kg|g|l|ml|cl)\s*=(?=\s*\d)/gi, ' =');

  const ranges = [...candidateText.matchAll(new RegExp(PACK_RANGE_RE.source, 'gi'))]
    .map((match) => parsePackSize(match[0]))
    .filter((pack) => unitDimension(pack.unit) === expectedDimension);
  // A range in the matching unit can describe real product variants. Keep it
  // ambiguous rather than selecting one endpoint from a mixed text region.
  if (ranges.length) return null;

  const candidates = [...candidateText.matchAll(new RegExp(PACK_RE.source, 'gi'))]
    .map((match) => parsePackSize(match[0]))
    .filter((pack) => pack.text && !pack.ambiguous && unitDimension(pack.unit) === expectedDimension);
  const unique = [...new Map(candidates.map((pack) => [
    `${pack.value ?? ''}|${pack.unit}|${pack.count ?? ''}|${pack.itemValue ?? ''}`,
    pack
  ])).values()];
  return unique.length === 1 ? unique[0] : null;
}

function parseLidlAlternativePackSize(value) {
  const normalized = normalizeText(value);
  if (!normalized) return null;

  const quantityUnit = '(?:kg|g|l|ml|cl|stück|stk\\.?)';
  const slashAlternative = normalized.match(new RegExp(
    `\\b((?:\\d+(?:[,.]\\d+)?(?:\\s*${quantityUnit})?\\s*\\/\\s*)+\\d+(?:[,.]\\d+)?(?:\\s*${quantityUnit})?)\\s*(${quantityUnit})\\b`,
    'i'
  ));
  if (slashAlternative) {
    const unit = slashAlternative[2].replace('.', '').toLocaleLowerCase('de-DE');
    const explicitUnits = [...slashAlternative[1].matchAll(new RegExp(`\\b${quantityUnit}\\b`, 'gi'))]
      .map((match) => match[0].replace('.', '').toLocaleLowerCase('de-DE'));
    const rawVariants = [...slashAlternative[1].matchAll(/\d+(?:[,.]\d+)?/g)]
      .map((match) => match[0]);
    const variants = rawVariants.map(parseGermanNumber);
    if (explicitUnits.every((candidate) => candidate === unit)
      && variants.length > 1
      && variants.every(Number.isFinite)
      && new Set(variants).size > 1) {
      return {
        text: `${rawVariants.join('/')} ${unit}`,
        value: null,
        unit,
        count: null,
        itemValue: null,
        itemUnit: unit,
        ambiguous: true,
        variants
      };
    }
  }

  const standardPack = normalized.match(/\bstandardpackung\s*:?\s*((?:\d+(?:[,.]\d+)?\s*(?:kg|g|l|ml|cl|stück|stk\.?)\s+)+\d+(?:[,.]\d+)?\s*(?:kg|g|l|ml|cl|stück|stk\.?)\b)/i)?.[1];
  if (standardPack) {
    const quantities = [...standardPack.matchAll(/(\d+(?:[,.]\d+)?)\s*(kg|g|l|ml|cl|stück|stk\.?)\b/gi)];
    const units = [...new Set(quantities.map((match) => match[2].replace('.', '').toLocaleLowerCase('de-DE')))];
    const values = [...new Set(quantities.map((match) => parseGermanNumber(match[1])))];
    if (quantities.length > 1 && units.length === 1 && values.length > 1) {
      const unit = units[0];
      const variants = values;
      if (variants.every(Number.isFinite)) {
        return {
          text: `${quantities.map((match) => match[1]).join('/')} ${unit}`,
          value: null,
          unit,
          count: null,
          itemValue: null,
          itemUnit: unit,
          ambiguous: true,
          variants
        };
      }
    }
  }

  return null;
}

export function parseUnitPrice(value) {
  const text = normalizeText(value);
  const perHundred = text.match(/(?:je|pro)\s+100\s*(g|ml)\s*(?:=|:)??\s*((?:\d{1,3}(?:\.\d{3})+|\d+)(?:[,.]\d{1,2})?)\s*€/i);
  if (perHundred) return { amount: parseGermanNumber(perHundred[2]), unit: `100 ${perHundred[1].toLocaleLowerCase('de-DE')}`, text };
  const slashValues = [...text.matchAll(/((?:\d{1,3}(?:\.\d{3})+|\d+)(?:[,.]\d{1,2})?)\s*(?:€\s*)?\/\s*(100\s*(?:g|ml)|kg|g|l|ml|cl|stück|stk\.?|liter)/gi)];
  if (slashValues.length) {
    const units = uniqueStrings(slashValues.map((match) => match[2].replace(/\s+/g, ' ').toLocaleLowerCase('de-DE')));
    if (slashValues.length > 1 && units.length === 1) {
      return { amount: null, unit: units[0] === 'liter' ? 'l' : units[0], text, ambiguous: true };
    }
    if (slashValues.length === 1) {
      const unit = units[0] === 'liter' ? 'l' : units[0];
      return { amount: parseGermanNumber(slashValues[0][1]), unit, text };
    }
  }
  const variantLine = text.match(/(?:1\s*)?(kg|g|l|ml|cl|stück|stk\.?)\s*=\s*(.+)/i);
  if (variantLine) {
    const values = variantLine[2].match(/(?:\d{1,3}(?:\.\d{3})+|\d+)(?:[,.]\d{1,2})?/g) ?? [];
    if (values.length > 1) {
      return { amount: null, unit: variantLine[1].replace('.', '').toLocaleLowerCase('de-DE'), text, ambiguous: true };
    }
  }
  const match = text.match(UNIT_PRICE_RE);
  if (match) {
    const unit = (match[1] ?? match[4]).replace('.', '').replace(/\s+/g, ' ').toLocaleLowerCase('de-DE');
    const amount = parseGermanNumber(match[2] ?? match[3]);
    return { amount, unit: unit === 'liter' ? 'l' : unit, text };
  }
  const labelled = text.match(/\b(kg|g|l|ml|cl|stück|stk\.?)\s*[- ]?preis\s*(?:[:=]\s*)?((?:\d{1,3}(?:\.\d{3})+|\d+)(?:[,.]\d{1,2})?)/i);
  if (!labelled) return { amount: null, unit: null, text: text || null };
  return { amount: parseGermanNumber(labelled[2]), unit: labelled[1].replace('.', '').toLocaleLowerCase('de-DE'), text };
}

export function classifyFood(name, context = '', configInput = {}) {
  const config = configInput.classification ? configInput : mergeConfig(configInput);
  const text = `${normalizeText(name)} ${normalizeText(context)}`.trim();
  if (!config.foodOnly) return { label: 'food', confidence: 'unverified', reasons: ['foodOnly deaktiviert'], matches: [] };

  const foodMatches = termsFound(text, config.classification.foodTerms, FOOD_TERM_INFLECTIONS);
  const nonFoodMatches = termsFound(text, [...config.excludeTerms, ...config.classification.nonFoodTerms]);
  const uncertainMatches = termsFound(text, config.classification.uncertainTerms);
  const includeTerms = config.includeTerms ?? [];
  const includeMatches = termsFound(text, includeTerms);

  if (includeTerms.length && !includeMatches.length) {
    return { label: 'uncertain', confidence: 'low', reasons: ['includeTerms nicht sichtbar'], matches: [] };
  }
  if (nonFoodMatches.length && foodMatches.length) {
    return { label: 'uncertain', confidence: 'low', reasons: ['Lebensmittel- und Nichtlebensmittelmerkmale widersprechen sich'], matches: [...new Set([...foodMatches, ...nonFoodMatches])] };
  }
  if (nonFoodMatches.length) {
    return { label: 'nonfood', confidence: 'high', reasons: [`Nichtlebensmittelmerkmal: ${nonFoodMatches[0]}`], matches: nonFoodMatches };
  }
  if (uncertainMatches.length && !foodMatches.length) {
    return { label: 'uncertain', confidence: 'low', reasons: [`Unklare Produktbezeichnung: ${uncertainMatches[0]}`], matches: uncertainMatches };
  }
  if (foodMatches.length) {
    return { label: 'food', confidence: 'high', reasons: [`Lebensmittelmerkmal: ${foodMatches[0]}`], matches: foodMatches };
  }
  return { label: 'uncertain', confidence: 'low', reasons: ['Kein ausreichendes Lebensmittelmerkmal sichtbar'], matches: [] };
}

export function isLikelyFood(name, options = {}, context = '') {
  return classifyFood(name, context, options).label === 'food';
}

function chooseName(lines, explicitName = '') {
  const ignored = /€|kg-preis|l-preis|uvp|gültig|angebot|produktbeschreibung|preisdetails|preis\s+pro\s+einheit|kaufda|mehr zu den|sortieren|^\d+(?:[,.]\d+)?\s*(?:kg|g|l|ml)\s*=|^je\s+\d+(?:[,.\/]\d+)?(?:\s*x)?\s*(?:kg|g|l|ml)\b|^(verschiedene sorten|versch\.\s+sorten\.?|spezialitäten|im aufsteller)$|^(aldi|edeka|lidl|penny|netto|kaufland|marktkauf)\b|^(aktuelle angebote|gutes für alle|wir lieben lebensmittel|lidl lohnt sich)$/i;
  if (explicitName && explicitName.length >= 2 && !ignored.test(explicitName)) return normalizeText(explicitName);
  const normalizedLines = lines.map(normalizeText);
  const joinedLines = normalizedLines.flatMap((line, index) => {
    const next = normalizedLines[index + 1] ?? '';
    return /[-–—]$/.test(line) && next ? [`${line}${next}`] : [line];
  });
  const hyphenatedCandidates = normalizedLines.flatMap((line) => [...line.matchAll(/\b([A-ZÄÖÜ][A-ZÄÖÜ0-9]+-)\s+(?:(?:UVP|AKTION|ANGEBOT)\s+|-\s*\d+\s*%\s+|\d+(?:[,.]\d+)?\s+)*([A-ZÄÖÜ][A-ZÄÖÜ0-9]+)\b/g)].map((match) => `${match[1]}${match[2]}`));
  const candidates = [...joinedLines, ...hyphenatedCandidates]
    .filter((line) => line.length >= 2 && line.length <= 120 && !ignored.test(line));
  return candidates.sort((a, b) => b.length - a.length)[0] ?? null;
}

function findLine(lines, pattern) {
  return lines.find((line) => pattern.test(line)) ?? '';
}

function findPackSizeText(value = '') {
  return String(value)
    .split(/\r?\n+/)
    .map(normalizeText)
    .find((line) => PACK_RE.test(line) && !UNIT_PRICE_LINE_RE.test(line)) ?? '';
}

function findProductDescriptionText(value = '') {
  const lines = String(value)
    .split(/\r?\n+/)
    .map(normalizeText)
    .filter(Boolean);
  const start = lines.findIndex((line) => PACK_RE.test(line) && !UNIT_PRICE_LINE_RE.test(line));
  if (start < 0) return '';
  const description = [lines[start]];
  for (const line of lines.slice(start + 1)) {
    if (/[€]/.test(line) || UNIT_PRICE_LINE_RE.test(line) || /(?:gültig|endet|noch\s+\d+\s+tage)/i.test(line)) break;
    if (/^(?:produktbeschreibung|preisdetails|angebotspreis|preis\s+pro\s+einheit)$/i.test(line)) break;
    description.push(line);
  }
  return normalizeText(description.join(' '));
}

function findPriceLabel(lines = []) {
  return lines.find((line) => /^(?:angebotspreis|aktionspreis|sonderpreis|ab\s+\d)/i.test(normalizeText(line))) ?? null;
}

function assessmentId(raw, market, name, price, packSize, validUntil) {
  const sourceIdentity = raw.cardId ?? raw.productId ?? raw.sourceId ?? raw.sourceUrl ?? '';
  return `${slug(market.key ?? market.label ?? market.store ?? 'markt')}:${stableHash(`${sourceIdentity}|${name}|${price}|${packSize ?? ''}|${validUntil ?? ''}`)}`;
}

function marketLabel(market) {
  return market.label ?? market.name ?? market.store ?? market.key ?? 'Unbekannter Markt';
}


function isPlanningReadyClassification(classification) {
  return classification?.label === 'food' && classification?.confidence === 'high';
}

function hasApprovedVariablePackTolerance(offer = {}) {
  const product = normalizeText(offer.product ?? '').toLocaleLowerCase('de-DE');
  const packageEvidence = [
    offer.packSize,
    offer.productDescription,
    offer.evidence?.packaging?.visibleText
  ].filter(Boolean).join(' ');
  const explicitWeightRange = /\b\d+(?:[,.]\d+)?\s*(g|kg)\s*[-–]\s*\d+(?:[,.]\d+)?\s*\1\b/i.test(packageEvidence);
  const officialSourcePage = String(offer.source ?? '').includes('-official-')
    && /^https:\/\//i.test(String(offer.sourcePage ?? ''));
  return /\bpfannengerichte?\b/u.test(product)
    && offer.fieldStatus?.packSize === 'ambiguous'
    && explicitWeightRange
    && officialSourcePage;
}

function hasPlanningPackEvidence(offer) {
  if (offer.fieldStatus?.packSize === 'visible' || hasApprovedVariablePackTolerance(offer)) return true;
  const packaging = offer.evidence?.packaging;
  const inference = packaging?.inferenceSource;
  return offer.fieldStatus?.packSize === 'inferred'
    && inference?.type === 'visible-unit'
    && inference.unit === 'stück'
    && /\bstück\b/i.test(inference.visibleText ?? '')
    && Number(offer.packSizeValue) === 1
    && String(offer.packSizeUnit ?? '').toLocaleLowerCase('de-DE') === 'stück';
}

const TOLERABLE_OFFICIAL_CARD_BINDING_REASON = 'Kartenbindung ist belegt, bleibt bis zur Workflowintegration prüfpflichtig.';

function hasTolerableOfficialCardBinding(raw = {}, market = {}) {
  const validDate = (value) => isValidDateOnly(value);
  return raw.bindingStatus === 'needs-review'
    && raw.bindingReason === TOLERABLE_OFFICIAL_CARD_BINDING_REASON
    && Boolean(raw.cardId)
    && Boolean(raw.name ?? raw.product)
    && Boolean(raw.packSizeText ?? raw.packSize)
    && raw.price != null
    && Number.isFinite(Number(raw.price))
    && Number.isInteger(Number(raw.sourcePageNumber))
    && Number(raw.sourcePageNumber) > 0
    && isAllowedPublishedSourceUrl(raw.sourcePage, market.key)
    && validDate(raw.validFrom)
    && validDate(raw.validUntil);
}

export function assessOffer(raw = {}, market = {}, configInput = {}, fetchedAt = new Date().toISOString()) {
  const config = configInput.classification ? configInput : mergeConfig(configInput);
  const categoryScopeActive = config.categoryScopeActive === true && config.offerCategoryMode === 'include-all';
  const tolerableOfficialCardBinding = hasTolerableOfficialCardBinding(raw, market);
  const acceptedOfficialCardBinding = raw.bindingStatus === 'verified' || tolerableOfficialCardBinding;
  const text = normalizeText(raw.text ?? [raw.name, raw.productDescription, raw.priceText, raw.packSizeText, raw.unitPriceText, raw.validityText].filter(Boolean).join('\n'));
  const lines = String(raw.text ?? text).split(/\r?\n/).map(normalizeText).filter(Boolean);
  const imageOcrRequired = config.imageOcr?.enabled === true && config.imageOcr?.required === true;
  const imageOcrBlocksPlanning = !acceptedOfficialCardBinding && ((imageOcrRequired && config.imageOcr?.blockPlanning === true)
    || (market.collectionMode === 'prospect' && imageOcrRequired));
  const imageProductStatus = raw.imageProductStatus ?? (imageOcrRequired && !acceptedOfficialCardBinding ? 'missing' : 'not-required');
  const kaufland = isKauflandMarket(market);
  const appPriceBlocks = kaufland ? readKauflandAppPrices(raw.priceBlocks) : null;
  const edekaPriceBlocks = market.key === 'Edeka-Zellingen'
    ? readEdekaLabeledPriceBlocks(raw.priceBlocks, raw.cardPriceText || raw.priceText || '')
    : null;
  // The official EDEKA promotion event carries a structured product name.
  // Keep it even when the retailer brand is a prefix (for example "EDEKA Bio").
  const visibleName = raw.source === 'edeka-official-weekly-offers' && normalizeText(raw.name ?? '').length >= 2
    ? normalizeText(raw.name)
    : chooseName(lines, raw.name);
  const name = visibleName ?? (raw.imageProductStatus === 'verified' ? chooseName([], raw.imageProductName ?? '') : null);
  const reportedPrice = raw.price == null ? null : Number(raw.price);
  const productDescription = normalizeText(raw.productDescription || findProductDescriptionText(raw.text ?? text)) || null;
  const packEvidenceText = [
    raw.packSizeText,
    productDescription,
    ...lines.filter((line) => (PACK_RE.test(line)
      || (market.normalizeLiterPackUnit === true && /\b\d+(?:[,.]\d+)?\s*liter\b/i.test(line)))
      && !UNIT_PRICE_LINE_RE.test(line))
  ].filter(Boolean).join('\n');
  let unit = appPriceBlocks ? parseUnitPrice(appPriceBlocks.standard.unitPriceText)
    : edekaPriceBlocks?.unitPriceText ? parseUnitPrice(edekaPriceBlocks.unitPriceText)
    : raw.unitPrice == null ? parseUnitPrice(raw.unitPriceText || findLine(lines, UNIT_PRICE_LINE_RE))
      : (() => {
        const parsedText = parseUnitPrice(raw.unitPriceText ?? '');
        return parsedText.ambiguous
          ? parsedText
          : { amount: Number(raw.unitPrice), unit: raw.unitPriceUnit ?? null, text: raw.unitPriceText ?? null };
      })();
  const packInput = packEvidenceText || findPackSizeText(raw.text ?? text);
  const normalizedPackInput = market.normalizeLiterPackUnit === true
    ? packInput.replace(/\bliter\b/gi, 'l')
    : packInput;
  const lidlPackAlternatives = market.key === 'Lidl-Zellingen'
    ? parseLidlAlternativePackSize(normalizedPackInput)
    : null;
  const visiblePack = lidlPackAlternatives ?? parsePackSize(normalizedPackInput);
  const canInferPackUnit = market.inferPackUnitFromUnitPrice === true
    && !visiblePack.text
    && ['kg', 'g', 'l', 'ml', 'cl'].includes(unit.unit)
    && /\b(?:je|pro)\s*\d+(?:[,.]\d+)?\b/i.test(packEvidenceText);
  const canInferSinglePiece = market.inferPackFromJeStueck === true
    && !visiblePack.text
    && /\bje\s+stück\b/i.test(packEvidenceText);
  const canInferBarePiece = market.inferPackFromBareStueck === true
    && !visiblePack.text
    && /\bstück\b/i.test(packEvidenceText);
  let pack = canInferPackUnit
    ? parsePackSize(normalizedPackInput, { fallbackUnit: unit.unit })
    : canInferSinglePiece
      ? parsePackSize('1 Stück')
      : canInferBarePiece
        ? parsePackSize('1 Stück')
      : visiblePack;
  if (kaufland && hasPackUnitDimensionConflict(pack.unit, unit.unit)) {
    pack = resolveKauflandPackForUnit(packEvidenceText, unit.unit) ?? pack;
  }
  const kauflandConditions = kaufland ? parseKauflandConditions(text) : {
    loyaltyPrice: null,
    loyaltyPriceText: null,
    loyaltyProgram: null,
    loyaltyActivationRequired: false,
    loyaltyPointsRequired: null,
    minimumPurchaseAmount: null,
    purchaseLimitText: null,
    discountPercent: null
  };
  if (appPriceBlocks) {
    const appConditions = parseKauflandConditions(appPriceBlocks.app.conditions);
    const standardConditions = parseKauflandConditions(appPriceBlocks.standard.conditions);
    Object.assign(kauflandConditions, {
      ...standardConditions,
      loyaltyPrice: appPriceBlocks.app.amount,
      loyaltyProgram: 'Kaufland Card XTRA',
      loyaltyActivationRequired: appConditions.loyaltyActivationRequired,
      loyaltyPointsRequired: appConditions.loyaltyPointsRequired,
      purchaseLimitText: standardConditions.purchaseLimitText
        ?? (appConditions.purchaseLimitText ? `XTRA: ${appConditions.purchaseLimitText}` : null)
    });
  }
  const priceTextForParsing = raw.couponPromotion === true
    ? ''
    : kaufland && kauflandConditions.loyaltyPriceText
    ? text.replace(kauflandConditions.loyaltyPriceText, ' ')
    : market.collectionMode === 'prospect'
      ? raw.priceText ?? ''
      : raw.priceText || lines.join('\n');
  let detailPrice = edekaPriceBlocks ?? raw.priceDetails ?? parsePriceDetails(priceTextForParsing);
  if (appPriceBlocks) {
    const currentPrice = appPriceBlocks.standard.amount;
    const previousPrice = appPriceBlocks.regular.amount;
    const saving = detailPrice.discountAmount;
    const difference = Math.round(previousPrice * 100) - Math.round(currentPrice * 100);
    const discountAmount = Number.isFinite(saving) && difference === Math.round(saving * 100) ? saving : null;
    detailPrice = {
      currentPrice, previousPrice, discountAmount,
      type: discountAmount == null ? 'offer-with-previous' : 'discount-with-previous'
    };
  }
  const cardPrice = market.key === 'Lidl-Zellingen' ? chooseLidlCardPriceDetails(detailPrice, raw.cardPriceText) : null;
  const lidlCardPriceLabel = market.key === 'Lidl-Zellingen'
    ? chooseLidlCardPriceLabel(raw.priceBlocks, cardPrice)
    : null;
  const parsedPriceDetails = cardPrice ?? detailPrice;
  const { currentPrice, previousPrice, discountAmount } = parsedPriceDetails;
  const aldiVariantPriceConflict = hasNamedAldiPriceVariants(raw, market);
  const bareAldiUnitPrice = market.interpretationProfile === 'aldi-sued-v1'
    ? normalizeText(raw.unitPriceText ?? '').match(/^Preis pro Einheit:\s*((?:\d{1,3}(?:\.\d{3})+|\d+)(?:[,.]\d{1,2})?)$/i)
    : null;
  if (!Number.isFinite(unit.amount) && bareAldiUnitPrice
      && ['kg', 'l'].includes(pack.unit) && Number.isFinite(pack.value) && pack.value > 0
      && Number.isFinite(currentPrice)) {
    const amount = parseGermanNumber(bareAldiUnitPrice[1]);
    const computed = currentPrice / pack.value;
    if (Number.isFinite(amount) && Math.round(amount * 100) === Math.round(computed * 100)) {
      unit = { amount, unit: pack.unit, text: raw.unitPriceText, inferred: true };
    }
  }
  const minimumPurchaseQuantity = edekaPriceBlocks?.minimumPurchaseQuantity ?? raw.minimumPurchaseQuantity ?? null;
  const minimumPurchaseBlocksPlanning = Number.isFinite(minimumPurchaseQuantity)
    && minimumPurchaseQuantity > 1;
  const packUnitDimensionConflict = hasPackUnitDimensionConflict(pack.unit, unit.unit);
  const checkDiscountReconciliation = ['Edeka-Zellingen', 'Lidl-Zellingen'].includes(market.key)
    || (kaufland && market.collectionMode === 'tiles');
  const priceArithmeticConflict = checkDiscountReconciliation
    && [currentPrice, previousPrice, discountAmount].every(Number.isFinite)
    && Math.round(previousPrice * 100) - Math.round(currentPrice * 100) !== Math.round(discountAmount * 100);
  const priceDetails = priceArithmeticConflict
    ? { ...parsedPriceDetails, previousPrice: null, type: 'discount-with-current' }
    : aldiVariantPriceConflict
      ? { ...parsedPriceDetails, previousPrice: null, discountAmount: null, type: 'multi-variant-review' }
      : packUnitDimensionConflict
        ? { ...parsedPriceDetails, currentPrice: null, previousPrice: null, discountAmount: null, type: 'unit-pack-dimension-conflict' }
      : parsedPriceDetails;
  const basePrice = priceArithmeticConflict || aldiVariantPriceConflict || packUnitDimensionConflict
    ? null
    : raw.basePrice == null ? priceDetails.previousPrice : Number(raw.basePrice);
  const explicitActivation = raw.activationRequired ?? (/(?:gutschein|coupon|rabatt)/i.test(text) && /(?:aktivieren|aktivierung erforderlich)/i.test(text));
  // Ein sichtbarer Standardpreis bleibt verwendbar, wenn nur der zusätzliche
  // XTRA-Preis erst nach Coupon-/Punkteeinlösung gilt.
  const activationRequired = Boolean(explicitActivation && !(kauflandConditions.loyaltyPrice != null && Number.isFinite(priceDetails.currentPrice)));
  const counterPrice = /(?:bedienungs[- ]?theke|frischetheke|an der theke|thekenware)/i.test(text);
  const aldiLooseUnitPrice = market.interpretationProfile === 'aldi-sued-v1'
    && !pack.text
    && /(?:kg|l)\s*[- ]?preis\b/i.test(text);
  const explicitWeightBasis = /(?:je|pro|\/|€\s*\/\s*)\s*100\s*g\b/i.test(`${text} ${unit.text ?? ''}`)
    || unit.unit === '100 g';
  const variableWeightCard = /\b(?:versch\.?\s+gewichte|verschiedene\s+gewichte|variabel\s+gewichtet)\b/i.test(text);
  const weightUnitUnknown = (counterPrice || aldiLooseUnitPrice || variableWeightCard) && !explicitWeightBasis && !Number.isFinite(unit.amount);
  const price = packUnitDimensionConflict ? null : Number.isFinite(priceDetails.currentPrice)
    ? priceDetails.currentPrice
    : Number.isFinite(reportedPrice)
      ? reportedPrice
      : explicitWeightBasis && unit.unit === '100 g'
        ? unit.amount
        : null;
  const reportedLoyaltyPrice = edekaPriceBlocks?.loyaltyPrice
    ?? kauflandConditions.loyaltyPrice
    ?? (Number.isFinite(raw.loyaltyPrice) ? raw.loyaltyPrice : null);
  const loyaltyPriceConflict = hasConflictingAppPrice(price, reportedLoyaltyPrice, activationRequired);
  const loyaltyPrice = loyaltyPriceConflict ? null : reportedLoyaltyPrice;
  const loyaltyProgram = edekaPriceBlocks?.loyaltyProgram ?? kauflandConditions.loyaltyProgram ?? raw.loyaltyProgram ?? null;
  const purchaseLimitText = edekaPriceBlocks?.purchaseLimitText ?? kauflandConditions.purchaseLimitText;
  const priceReviewReason = loyaltyPriceConflict
    ? 'Der zugeordnete App-Preis ist nicht niedriger als der Preis ohne App.'
    : priceArithmeticConflict ? 'Der sichtbare Sparbetrag passt nicht zum zugeordneten Vorpreis.'
      : aldiVariantPriceConflict ? 'Die Karte enthält mehrere benannte Varianten mit unterschiedlichen Preisen; die Preise werden nicht als Angebot/Vorpreis gepaart.'
        : packUnitDimensionConflict ? 'Grundpreiseinheit und Packungseinheit widersprechen sich; der Preis wird nicht dieser Produktkarte zugeordnet.'
          : null;
  const priceBasis = activationRequired
    ? 'conditional-coupon'
    : pack.count > 1
      ? 'multipack-total'
      : explicitWeightBasis
        ? 'price-per-100g'
        : weightUnitUnknown
          ? 'weight-based-unit-unknown'
          : 'offer-pack';
  const validity = raw.validity ?? parseValidity(raw.validityText || text, fetchedAt);
  const validFrom = raw.validFrom ?? validity.validFrom ?? null;
  const validUntil = raw.validUntil ?? raw.validTo ?? validity.validUntil ?? null;
  const validityStatus = validFrom && validUntil ? 'complete' : validity.status;
  const validityBlocksPlanning = market.requireCompleteValidityForPlanning === true && validityStatus !== 'complete';
  const bindingBlocksPlanning = raw.bindingStatus === 'needs-review' && !tolerableOfficialCardBinding;
  const sourceUrl = raw.sourceUrl ?? market.url ?? null;
  const productNonFoodMatches = uniqueStrings([
    ...exactTermsFound(name ?? '', market.nonFoodProductTerms ?? []),
    ...exactTermsFound(productDescription, market.nonFoodDescriptionTerms ?? [])
  ]);
  const alcoholStrengthEvidence = market.rejectExplicitAlcoholEvidence === true
    && /\b\d{1,2}(?:[,.]\d)?\s*%\s*vol\b\.?/i.test(text)
    && /\b\d+(?:[,.]\d+)?\s*(?:liter|l)\s*(?:flasche|dose|kasten)\b/i.test(text);
  const marketNonFoodOverrideMatches = [
    ...productNonFoodMatches,
    ...(alcoholStrengthEvidence ? ['Alkoholangabe mit Volumenmaß und Verkaufsgebinde'] : [])
  ];
  // Kaufland prospect page text may include the legal footer "Alle Artikel ohne Deko".
  // It describes the leaflet photography, not the current product card.
  const classificationContext = raw.source === 'kaufland-official-prospect-index'
    ? text.replace(/\bAlle Artikel ohne Deko\b/gi, ' ')
    : text;
  const textClassification = classifyFood(name ?? '', classificationContext, {
    ...config,
    excludeTerms: uniqueStrings([
      ...(config.excludeTerms ?? []).filter((term) => !(market.excludeTermsToIgnore ?? [])
        .some((ignored) => String(ignored).toLocaleLowerCase('de-DE') === String(term).toLocaleLowerCase('de-DE'))),
      ...(Array.isArray(market.excludeTerms) ? market.excludeTerms : [])
    ]),
    includeTerms: market.includeTerms ?? config.includeTerms ?? [],
    classification: {
      ...config.classification,
      foodTerms: uniqueStrings([
        ...(Array.isArray(config.classification?.foodTerms) ? config.classification.foodTerms : []),
        ...(Array.isArray(market.foodTerms) ? market.foodTerms : [])
      ]),
      nonFoodTerms: [
        ...(Array.isArray(config.classification?.nonFoodTerms) ? config.classification.nonFoodTerms : []),
        ...(Array.isArray(market.nonFoodTerms) ? market.nonFoodTerms : [])
      ]
    }
  });
  const edekaCategory = raw.source === 'edeka-official-weekly-offers'
    ? normalizeText(raw.sourceCategory).toLocaleLowerCase('de-DE')
    : '';
  const categoryConflict = textClassification.reasons?.some((reason) => /widersprechen sich|nichtlebensmittelmerkmal/i.test(reason));
  const edekaCategoryClassification = edekaCategory === 'tiernahrung'
    ? {
      label: 'nonfood',
      confidence: 'high',
      reasons: ['Offizielle EDEKA-Warengruppe Tiernahrung; kein Lebensmittel für den menschlichen Verzehr.'],
      matches: ['Tiernahrung']
    }
    : EDEKA_FOOD_CATEGORIES.has(edekaCategory) && textClassification.label === 'uncertain' && !categoryConflict
      ? {
        label: 'food',
        confidence: 'high',
        reasons: [`Offizielle EDEKA-Warengruppe: ${raw.sourceCategory}`],
        matches: [raw.sourceCategory]
      }
      : null;
  const independentlyVerifiedNettoFoodCard = market.key === 'Netto-Thuengersheim'
    && raw.source === 'netto-official-prospect-pdf'
    && (raw.bindingStatus === 'verified' || tolerableOfficialCardBinding);
  const classification = marketNonFoodOverrideMatches.length
    ? {
      label: 'nonfood',
      confidence: 'high',
      reasons: [`Eindeutiges Nichtlebensmittelmerkmal: ${marketNonFoodOverrideMatches[0]}`],
      matches: marketNonFoodOverrideMatches
    }
    : independentlyVerifiedNettoFoodCard
      ? {
        label: 'food',
        confidence: 'high',
        reasons: ['Produkt, Packung und Preis sind für diese offizielle Netto-Karte unabhängig abgeglichen.'],
        matches: ['independently-verified-netto-card']
      }
    : edekaCategoryClassification ?? textClassification;
  const recognized = Boolean(name && Number.isFinite(price));
  const fieldStatus = {
    product: name ? (imageOcrRequired && imageProductStatus !== 'verified' && !acceptedOfficialCardBinding ? 'image-unverified' : 'visible') : 'missing',
    imageProduct: imageProductStatus,
    productDescription: productDescription ? 'visible' : 'missing',
    price: priceReviewReason || activationRequired || weightUnitUnknown ? 'needs-review' : Number.isFinite(price) ? 'visible' : 'missing',
    packSize: canInferPackUnit || canInferSinglePiece || canInferBarePiece ? 'inferred' : pack.ambiguous ? 'ambiguous' : pack.text && pack.value != null ? 'visible' : 'missing',
    unitPrice: unit.ambiguous ? 'ambiguous' : unit.inferred ? 'inferred' : Number.isFinite(unit.amount) ? 'visible' : 'missing',
    validity: validityStatus,
    source: validUrl(sourceUrl) ? 'visible' : 'missing'
  };
  const evidence = {
    visibleText: normalizeText(raw.text ?? text).slice(0, 1200) || null,
    price: {
      visibleText: normalizeText((cardPrice ? raw.cardPriceText : raw.priceText) ?? '').slice(0, 400) || null,
      currentPrice: Number.isFinite(price) ? price : null,
      previousPrice: priceDetails.previousPrice,
      ...(priceReviewReason ? {
        reconciliationStatus: 'needs-review',
        reviewReason: priceReviewReason
      } : {}),
      discountPercent: kauflandConditions.discountPercent,
      loyaltyPrice,
      loyaltyProgram,
      loyaltyActivationRequired: kauflandConditions.loyaltyActivationRequired,
      loyaltyPointsRequired: kauflandConditions.loyaltyPointsRequired,
      minimumPurchaseAmount: kauflandConditions.minimumPurchaseAmount,
      minimumPurchaseQuantity,
      minimumPurchaseUnit: edekaPriceBlocks?.minimumPurchaseUnit ?? raw.minimumPurchaseUnit ?? null,
      minimumPurchaseText: edekaPriceBlocks?.minimumPurchaseText ?? raw.minimumPurchaseText ?? null,
      purchaseLimitText: purchaseLimitText ?? raw.purchaseLimitText ?? null,
      unitPrice: Number.isFinite(unit.amount) ? unit.amount : null,
      unitPriceUnit: unit.unit ?? null,
      ...(unit.inferred ? { inferenceSource: 'visible-offer-price-divided-by-visible-pack-size' } : {}),
      basis: priceBasis,
      activationRequired: Boolean(activationRequired),
      weightUnitUnknown
    },
    packaging: {
      visibleText: normalizeText([raw.packSizeText, productDescription].filter(Boolean).join(' ')).slice(0, 400) || null,
      pack: pack.text,
      count: pack.count,
      itemValue: pack.itemValue,
      itemUnit: pack.itemUnit,
      inferenceSource: canInferPackUnit ? {
        type: 'unit-price',
        visibleText: unit.text,
        unit: unit.unit
      } : canInferSinglePiece ? {
        type: 'visible-unit',
        visibleText: packEvidenceText.match(/\bje\s+stück\b/i)?.[0] ?? null,
        unit: 'stück'
      } : canInferBarePiece ? {
        type: 'visible-unit',
        visibleText: packEvidenceText.match(/\bstück\b/i)?.[0] ?? null,
        unit: 'stück'
      } : null,
      status: fieldStatus.packSize
    },
    imageProduct: {
      status: imageProductStatus,
      recognizedName: imageProductStatus === 'verified' ? raw.imageProductName ?? name : null,
      confidence: Number.isFinite(Number(raw.imageOcrConfidence)) ? Number(raw.imageOcrConfidence) : null
    },
    market: {
      key: market.key ?? null,
      label: marketLabel(market),
      visibleLocation: raw.visibleLocation ?? null,
      locationStatus: raw.locationStatus ?? 'unknown'
    },
    validity: {
      visibleText: normalizeText(raw.validityText ?? validity.text ?? '').slice(0, 300) || null,
      status: validityStatus,
      validFrom,
      validUntil
    },
    sourcePage: raw.sourcePage ?? null
  };
  const reasons = [];
  let state = 'unrecognized';
  if (!name) reasons.push('Produktname fehlt.');
  if (!Number.isFinite(price)) reasons.push('Angebotspreis fehlt oder ist ungültig.');
  if (pack.ambiguous) reasons.push('Mehrere Packungsgrößen sichtbar; Mengenangabe muss geprüft werden.');
  if (priceReviewReason) reasons.push(priceReviewReason);
  if (validityBlocksPlanning) reasons.push('Gültigkeit ist für den Planungspreis nicht vollständig belegt.');
  if (bindingBlocksPlanning) reasons.push('Produkt-, Preis- und Kartenbindung bleibt wegen räumlich nicht vollständig bestätigter PDF-Karte prüfpflichtig.');
  if (activationRequired) reasons.push('Rabatt erfordert eine Aktivierung; der Preis ist nicht ohne Weiteres verfügbar.');
  if (weightUnitUnknown) reasons.push('Gewichtsabhängiger Thekenpreis ohne erkennbare Bezugsmenge.');
  if (recognized && classification.label === 'nonfood') {
    state = 'rejected';
    reasons.push(...classification.reasons);
  } else if (recognized && !categoryScopeActive && classification.label === 'uncertain') {
    state = 'uncertain';
    reasons.push(...classification.reasons);
  } else if (recognized && !categoryScopeActive && Number.isFinite(config.maxPrice) && price > config.maxPrice) {
    state = 'rejected';
    reasons.push(`Preis über konfiguriertem Maximum (${config.maxPrice}).`);
  } else if (recognized) {
    state = 'accepted';
  }

  if (state !== 'accepted') {
    return {
      state,
      recognized,
      name,
      price: Number.isFinite(price) ? price : null,
      basePrice,
      previousPrice: priceDetails.previousPrice,
      discountAmount: priceDetails.discountAmount,
      discountPercent: kauflandConditions.discountPercent,
      priceType: priceDetails.type,
      priceEvidence: priceDetails,
      packSize: pack.text,
      unitPrice: Number.isFinite(unit.amount) ? unit.amount : null,
      validUntil,
      classification,
      fieldStatus,
      reasons,
      reviewItem: {
        id: assessmentId(raw, market, name ?? 'unbekannt', Number.isFinite(price) ? price : 'none', pack.text, validUntil),
        market: marketLabel(market),
        store: market.store ?? marketLabel(market),
        name,
        productDescription,
        price: Number.isFinite(price) ? price : null,
        packSize: pack.text,
        unitPrice: Number.isFinite(unit.amount) ? unit.amount : null,
        validUntil,
        sourceUrl,
        sourcePage: raw.sourcePage ?? null,
        sourcePageNumber: Number.isInteger(raw.sourcePageNumber) ? raw.sourcePageNumber : inferKaufdaSourcePageNumber(raw.sourceUrl),
        source: raw.source ?? 'kaufda-visible-public-page',
        sourceId: raw.cardId ?? raw.productId ?? raw.sourceId ?? null,
        classification,
        fieldStatus,
        evidence,
        state,
        reasons,
      }
    };
  }

  // Für die Rezept- und Einkaufsplanung sind Produkt, aktueller Angebotspreis
  // und Packungs-/Mengenangabe die Pflichtangaben. Eine bekannte Gültigkeit
  // begrenzt den Zeitraum für die Planung; ein fehlendes Datum bleibt offen.
  // Auch eine Kategoriezuordnung belegt keine Packungsgröße.
  const packToleranceApplies = hasApprovedVariablePackTolerance({
    product: name,
    packSize: pack.text,
    productDescription,
    source: raw.source ?? 'kaufda-visible-public-page',
    sourcePage: raw.sourcePage,
    fieldStatus
  });
  const packBlocksPlanning = ((!pack.text || pack.value == null || pack.ambiguous) && !packToleranceApplies)
    || !hasPlanningPackEvidence({
      ...raw, product: name, packSize: pack.text, packSizeValue: pack.value,
      packSizeUnit: pack.unit, fieldStatus, evidence
    });
  const foodConfidenceBlocksPlanning = market.requireFoodConfidenceForPlanning === true
    && (classification.label !== 'food' || classification.confidence !== 'high');
  const planningReady = Boolean(
    name && Number.isFinite(price) && !packBlocksPlanning && !foodConfidenceBlocksPlanning && !priceReviewReason && !minimumPurchaseBlocksPlanning && validUrl(sourceUrl) && !activationRequired && !weightUnitUnknown && !explicitWeightBasis
    && isPlanningReadyClassification(classification) && !validityBlocksPlanning && !bindingBlocksPlanning
    && (!imageOcrBlocksPlanning || imageProductStatus === 'verified')
    && isValidTimestamp(fetchedAt) && !isOutsideOfferPeriod({ validFrom, validUntil }, parseTargetDate(config.targetDate) ?? kaufdaCalendarDate.format(new Date(fetchedAt)))
  );
  const complete = planningReady;
  const offer = {
    id: assessmentId(raw, market, name, price, pack.text, validUntil),
    market: marketLabel(market),
    marketKey: market.key ?? null,
    store: market.store ?? marketLabel(market),
    product: name,
    productDescription,
    price,
    priceLabel: edekaPriceBlocks?.priceLabel ?? appPriceBlocks?.standard.label ?? lidlCardPriceLabel ?? (raw.priceLabel || findPriceLabel(lines)),
    basePrice,
    previousPrice: priceDetails.previousPrice,
    discountAmount: priceDetails.discountAmount,
    discountPercent: kauflandConditions.discountPercent,
    priceType: priceDetails.type,
    priceBasis,
    activationRequired: Boolean(activationRequired),
    loyaltyPrice,
    loyaltyProgram,
    loyaltyActivationRequired: kauflandConditions.loyaltyActivationRequired,
    loyaltyPointsRequired: kauflandConditions.loyaltyPointsRequired,
    minimumPurchaseAmount: kauflandConditions.minimumPurchaseAmount,
    minimumPurchaseQuantity,
    minimumPurchaseUnit: edekaPriceBlocks?.minimumPurchaseUnit ?? raw.minimumPurchaseUnit ?? null,
    minimumPurchaseText: edekaPriceBlocks?.minimumPurchaseText ?? raw.minimumPurchaseText ?? null,
    purchaseLimitText: purchaseLimitText ?? raw.purchaseLimitText ?? null,
    planningStatus: planningReady ? 'ready' : 'needs-review',
    currency: raw.currency ?? 'EUR',
    packSize: pack.text,
    pack: pack.text,
    packSizeValue: pack.value,
    packSizeUnit: pack.unit,
    packCount: pack.count,
    unitPrice: Number.isFinite(unit.amount) ? unit.amount : null,
    unitPriceUnit: unit.unit,
    unitPriceText: unit.text,
    sourceUrl,
    sourcePage: raw.sourcePage ?? null,
    sourcePageNumber: Number.isInteger(raw.sourcePageNumber) ? raw.sourcePageNumber : inferKaufdaSourcePageNumber(raw.sourceUrl),
    source: raw.source ?? 'kaufda-visible-public-page',
    sourceId: raw.cardId ?? raw.productId ?? raw.sourceId ?? null,
    capturedAt: fetchedAt,
    fetchedAt,
    validFrom,
    validUntil,
    validTo: validUntil,
    classification,
    fieldStatus,
    evidence,
    reviewStatus: complete ? 'ready' : 'needs-review',
    status: complete ? 'verified' : 'needs-review',
  };
  return { state, recognized, offer, classification, fieldStatus, reasons, reviewItem: null };
}

export function selectPublishedOffer(offer = {}) {
  return Object.fromEntries(PUBLISHED_OFFER_FIELDS.map((field) => [field, offer[field] ?? null]));
}

export function normalizeOffer(raw, market, config = {}) {
  return assessOffer(raw, market, config).offer ?? null;
}

export function dedupeOffers(offers = []) {
  const seen = new Set();
  return offers.filter((offer) => {
    const key = [
      offer.marketKey ?? offer.market,
      offer.sourceId ?? offer.sourceUrl ?? '',
      slug(offer.product ?? offer.name),
      offer.price ?? '',
      offer.pack ?? offer.packSize ?? '',
      offer.validUntil ?? offer.validTo ?? ''
    ].join('|');
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

async function readKaufdaSnapshot(page, market = {}) {
  const isKaufland = isKauflandMarket(market);
  const snapshot = await page.evaluate((kaufland) => {
    const bodyText = document.body?.innerText ?? '';
    const bodyLines = bodyText.split(/\n+/).map((line) => line.trim()).filter(Boolean);
    const locationText = bodyLines.find((line) => /\bkm\b/i.test(line) && /,/.test(line)) || null;
    const visiblePackRe = /\b(?:\d+\s*[x×]\s*)?\d+(?:[,.]\d+)?\s*[- ]?(?:kg|g|l|ml|cl|stück|stk\.?|pack(?:ung)?|portion(?:en)?)(?:\s*[- ]?(?:packg?\.?|packung))?\b/i;
    const visibleUnitPriceLineRe = /(?:pro\s+einheit|(?:kg|g|l|ml|cl|stück|stk\.?)\s*(?:=|[- ]?preis)|\/\s*(?:100\s*(?:g|ml)|kg|g|l|ml|cl|stück|stk\.?|liter)|€\s*\/\s*(?:100\s*(?:g|ml)|kg|g|l|ml|cl|stück|stk\.?|liter)|je\s+(?:100\s*(?:g|ml)|kg|g|l|ml|cl|liter|stück))/i;
    const findProductDescription = (lines) => {
      const start = lines.findIndex((line) => visiblePackRe.test(line) && !visibleUnitPriceLineRe.test(line));
      if (start < 0) return '';
      const description = [lines[start]];
      for (const line of lines.slice(start + 1)) {
        if (/€/.test(line) || visibleUnitPriceLineRe.test(line) || /(?:gültig|endet|noch\s+\d+\s+tage)/i.test(line)) break;
        if (/^(?:produktbeschreibung|preisdetails|angebotspreis|preis\s+pro\s+einheit)$/i.test(line)) break;
        description.push(line);
      }
      return description.join(' ').replace(/\s+/g, ' ').trim();
    };
    const findPriceLabel = (lines) => lines.find((line) => /^(?:angebotspreis|aktionspreis|sonderpreis|ab\s+\d)/i.test(line.trim())) || null;

    if (kaufland) {
      // KaufDA renders Kaufland offers as productId anchors directly inside the offers CSS grid.
      // Keep each anchor's own text; ancestors include prices and names from neighboring cards.
      const grids = [...document.querySelectorAll('div.grid')];
      const gridIndexes = new Map(grids.map((grid, index) => [grid, index]));
      const gridRecords = [...document.querySelectorAll('a[href*="productId"]')].map((anchor) => {
        const parent = anchor.parentElement;
        const parentGridId = parent && gridIndexes.has(parent) && getComputedStyle(parent).display === 'grid'
          ? gridIndexes.get(parent)
          : null;
        const rect = anchor.getBoundingClientRect();
        const image = anchor.querySelector('img');
        const imageSource = image?.currentSrc || image?.src || '';
        const imageUrl = imageSource && /^https?:\/\//i.test(imageSource)
          && !/(logo|einkaufsliste|hinzufügen|placeholder|fallback)/i.test(`${image?.alt || ''} ${image?.title || ''} ${imageSource}`)
          ? imageSource
          : null;
        let productId = null;
        try { productId = new URL(anchor.href).searchParams.get('productId'); } catch (_) { /* malformed link target */ }
        return {
          gridId: parentGridId,
          isDirectGridChild: parentGridId != null,
          isRendered: rect.width > 0 && rect.height > 0,
          anchorClass: String(anchor.className ?? ''),
          productId,
          sourceUrl: anchor.href,
          text: (anchor.innerText ?? '').trim(),
          name: anchor.querySelector('[data-testid*="name"], [data-testid*="title"], [class*="offer-name"], [class*="product-name"], h2, h3, h4')?.textContent?.trim()
            || image?.alt?.trim()
            || image?.title?.trim()
            || null,
          imageUrl
        };
      });
      return { bodyText, pageUrl: location.href, locationText, kauflandGridRecords: gridRecords };
    }

    const selectors = [
      '[data-testid*="offer"]', '[data-testid*="Offer"]',
      '[data-testid*="product"]', '[data-testid*="Product"]',
      '[class*="offer-card"]', '[class*="OfferCard"]',
      '[class*="product-card"]', '[class*="ProductCard"]',
      'a[href*="productId"]',
      'article', 'li'
    ];
    const candidates = [];
    const seenElements = new Set();
    const add = (element) => {
      if (seenElements.has(element)) return;
      seenElements.add(element);
      const text = (element.innerText ?? '').trim();
      const productImages = [...element.querySelectorAll('img')].filter((item) => {
        const alt = (item.alt || item.title || '').trim();
        const source = item.currentSrc || item.src || '';
        return Boolean(source) && !/(logo|einkaufsliste|hinzufügen|placeholder|fallback)/i.test(`${alt} ${source}`);
      });
      const image = productImages[0];
      if (!image || !/€/.test(text) || text.length < 8 || text.length > 1600) return;
      if (productImages.length > 3 || (text.match(/€/g) ?? []).length > 6 || text.length > 700) return;
      const rect = element.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      candidates.push({ element, text, image });
    };
    for (const selector of selectors) for (const element of document.querySelectorAll(selector)) add(element);
    // Kaufland/KaufDA können innerhalb eines gemischten Rasters sowohl
    // semantische Karten als auch generische div-Karten ausliefern. Ein
    // erfolgreicher Treffer mit nur wenigen Kacheln darf den Fallback nicht
    // für alle übrigen div-Karten abschalten.
    for (const element of document.querySelectorAll('div')) add(element);

    const cards = [];
    const seen = new Set();
    for (const item of candidates) {
      const lines = item.text.split(/\n+/).map((line) => line.trim()).filter(Boolean);
      const explicitName = item.element.querySelector(
        '[data-testid*="name"], [data-testid*="title"], [class*="offer-name"], [class*="product-name"], h2, h3, h4'
      )?.textContent?.trim() || item.image.alt?.trim() || item.image.title?.trim() || null;
      const sourceId = item.element.getAttribute('data-offer-id')
        || item.element.getAttribute('data-product-id')
        || item.element.getAttribute('data-id')
        || null;
      const sourceUrl = item.element.querySelector('a[href]')?.href || (item.element.matches('a[href]') ? item.element.href : location.href);
      let productId = null;
      try { productId = new URL(sourceUrl).searchParams.get('productId'); } catch (_) { /* visible URL may be relative */ }
      const priceText = lines
        .filter((line) => /€/.test(line) && !visibleUnitPriceLineRe.test(line))
        .join(' ');
      const productDescriptionText = findProductDescription(lines);
      const priceLabel = findPriceLabel(lines);
      const unitPriceText = lines.find((line) => /pro Einheit|kg\s*=|l\s*=|kg[- ]?Preis|l[- ]?Preis|\/kg|\/l/i.test(line)) || '';
      const validityText = lines.find((line) => /gültig|endet|noch\s+\d+\s+tage/i.test(line)) || '';
      const packSizeText = productDescriptionText || lines.find((line) => visiblePackRe.test(line) && !visibleUnitPriceLineRe.test(line)) || '';
      const key = `${sourceId ?? ''}|${item.text}|${sourceUrl}`;
      if (seen.has(key)) continue;
      seen.add(key);
      cards.push({
        cardId: sourceId || productId,
        sourceUrl,
        imageUrl: item.image.currentSrc || item.image.src || null,
        text: item.text,
        name: explicitName,
        productDescription: productDescriptionText,
        priceText,
        priceLabel,
        packSizeText,
        unitPriceText,
        validityText,
        cardKey: key
      });
    }
    return { bodyText, pageUrl: location.href, locationText, cards };
  }, isKaufland);
  if (!isKaufland) return snapshot;
  return { ...snapshot, cards: extractKauflandGridCards(snapshot.kauflandGridRecords) };
}

export function extractKauflandGridCards(records = []) {
  const isOfferCardClass = (value) => {
    const classes = new Set(String(value ?? '').split(/\s+/).filter(Boolean));
    return classes.has('rounded-lg') && classes.has('border') && classes.has('cursor-pointer') && classes.has('flex');
  };
  const validRecords = records.filter((record) => record
    && Number.isInteger(record.gridId)
    && record.isDirectGridChild === true
    && record.isRendered === true
    && isOfferCardClass(record.anchorClass)
    && typeof record.productId === 'string'
    && record.productId.trim() !== ''
    && record.productId !== 'notProvided');
  const uniqueIdsByGrid = new Map();
  for (const record of validRecords) {
    const ids = uniqueIdsByGrid.get(record.gridId) ?? new Set();
    ids.add(record.productId);
    uniqueIdsByGrid.set(record.gridId, ids);
  }
  // Detail panels and related-offer widgets can contain their own links; the offers grid is the largest productId grid.
  const selectedGridId = [...uniqueIdsByGrid.entries()]
    .sort((left, right) => right[1].size - left[1].size)[0]?.[0];
  if (selectedGridId == null) return [];

  const packLineRe = /\b(?:\d+\s*[x×]\s*)?\d+(?:[,.]\d+)?\s*[- ]?(?:kg|g|l|ml|cl|stück|stk\.?|pack(?:ung)?|portion(?:en)?)(?:\s*[- ]?(?:packg?\.?|packung))?\b/i;
  const unitLineRe = /(?:pro\s+einheit|(?:kg|g|l|ml|cl|stück|stk\.?)\s*(?:=|[- ]?preis)|\/\s*(?:100\s*(?:g|ml)|kg|g|l|ml|cl|stück|stk\.?|liter)|€\s*\/\s*(?:100\s*(?:g|ml)|kg|g|l|ml|cl|stück|stk\.?|liter)|je\s+(?:100\s*(?:g|ml)|kg|g|l|ml|cl|liter|stück))/i;
  const seenProductIds = new Set();
  const cards = [];
  for (const record of validRecords) {
    if (record.gridId !== selectedGridId || seenProductIds.has(record.productId)) continue;
    seenProductIds.add(record.productId);
    const text = String(record.text ?? '').trim();
    const lines = text.split(/\n+/).map((line) => line.trim()).filter(Boolean);
    const findDescription = () => {
      const start = lines.findIndex((line) => packLineRe.test(line) && !unitLineRe.test(line));
      if (start < 0) return '';
      const description = [lines[start]];
      for (const line of lines.slice(start + 1)) {
        if (/€/.test(line) || unitLineRe.test(line) || /(?:gültig|endet|noch\s+\d+\s+tage)/i.test(line)) break;
        if (/^(?:produktbeschreibung|preisdetails|angebotspreis|preis\s+pro\s+einheit)$/i.test(line)) break;
        description.push(line);
      }
      return description.join(' ').replace(/\s+/g, ' ').trim();
    };
    const productDescription = findDescription();
    const priceText = lines.filter((line) => /€/.test(line) && !unitLineRe.test(line)).join(' ');
    const packSizeText = productDescription || lines.find((line) => packLineRe.test(line) && !unitLineRe.test(line)) || '';
    cards.push({
      cardId: record.productId,
      cardKey: record.productId,
      sourceUrl: record.sourceUrl,
      imageUrl: record.imageUrl || null,
      text,
      name: record.name || null,
      productDescription,
      priceText,
      priceLabel: lines.find((line) => /^(?:angebotspreis|aktionspreis|sonderpreis|ab\s+\d)/i.test(line)) || null,
      packSizeText,
      unitPriceText: lines.find((line) => /pro Einheit|kg\s*=|l\s*=|kg[- ]?Preis|l[- ]?Preis|\/kg|\/l/i.test(line)) || '',
      validityText: lines.find((line) => /gültig|endet|noch\s+\d+\s+tage/i.test(line)) || ''
    });
  }
  return cards;
}

function productIdFromUrl(value) {
  try {
    return new URL(value).searchParams.get('productId');
  } catch (_) {
    return null;
  }
}

async function activateOfferCategory(page, market, config) {
  const label = market.offerCategory ?? config.offerCategory ?? null;
  if (!label) return { label: null, status: 'not-configured' };

  const category = page.getByText(label, { exact: true }).first();
  if (!await category.count()) return { label, status: 'unavailable' };
  try {
    await category.scrollIntoViewIfNeeded().catch(() => {});
    await category.click({ timeout: market.offerCategoryTimeoutMs ?? 10000 });
    await page.waitForTimeout(market.afterOfferCategoryWaitMs ?? 1200);
    return { label, status: 'selected' };
  } catch (error) {
    return {
      label,
      status: 'failed',
      error: error instanceof Error ? error.message : String(error)
    };
  }
}

async function readKaufdaDetailSnapshot(page, sourceUrl, detailConfig) {
  if (!isKaufdaSourceUrl(sourceUrl) || !productIdFromUrl(sourceUrl)) return { skipped: true };
  try {
    await page.goto(sourceUrl, { waitUntil: 'domcontentloaded', timeout: detailConfig.navigationTimeoutMs });
    await page.waitForTimeout(detailConfig.waitMs);
    const detailReady = await page.waitForFunction(
      () => /Produktbeschreibung|Preisdetails/i.test(document.body?.innerText ?? ''),
      null,
      { timeout: detailConfig.fieldTimeoutMs ?? detailConfig.navigationTimeoutMs }
    ).then(() => true).catch(() => false);
    if (!detailReady) return { skipped: false, error: 'KaufDA-Detailfelder wurden nicht sichtbar.' };
    const fields = await page.evaluate(() => {
      const lines = (document.body?.innerText ?? '').split(/\n+/).map((line) => line.trim()).filter(Boolean);
      const productStart = lines.findIndex((line) => /^produktbeschreibung$/i.test(line));
      const priceStart = lines.findIndex((line) => /^preisdetails$/i.test(line));
      const noteStart = lines.findIndex((line) => /^irrtümer und änderungen vorbehalten/i.test(line));
      const productEnd = productStart >= 0 ? (priceStart > productStart ? priceStart : lines.length) : -1;
      const priceEnd = priceStart >= 0 ? (noteStart > priceStart ? noteStart : lines.length) : lines.length;
      const productDescription = productStart >= 0
        ? lines.slice(productStart + 1, productEnd).join(' ').replace(/\s+/g, ' ').trim()
        : '';
      const priceSection = lines.slice(priceStart >= 0 ? priceStart + 1 : 0, priceEnd);
      const unitPriceLine = /(?:pro\s+einheit|(?:kg|g|l|ml|cl|stück|stk\.?)\s*(?:=|[- ]?preis)|\/\s*(?:kg|g|l|ml|cl|stück|stk\.?))/i;
      const priceHeading = [...document.querySelectorAll('div.text-lg.font-bold')]
        .find((element) => /^preisdetails$/i.test(element.innerText.trim()));
      // The title sits inside the accordion header; the price rows are in the
      // sibling of that header, not in a sibling of the title itself.
      const priceAccordion = priceHeading?.parentElement?.nextElementSibling;
      const priceBlocks = [...(priceAccordion?.children ?? [])]
        .filter((block) => block.getBoundingClientRect().height > 0)
        .map((block) => {
          const [row, ...context] = [...block.children];
          const [amount, label] = [...(row?.children ?? [])];
          const terms = context.map((element) => element.innerText.trim());
          return {
            amountText: amount?.innerText.trim() ?? '',
            label: label?.innerText.trim() ?? '',
            conditions: terms.join(' '),
            unitPriceText: terms.find((term) => unitPriceLine.test(term)) ?? ''
          };
        });
      const priceLines = priceSection.filter((line) => /€/.test(line) && !unitPriceLine.test(line));
      const discountLines = lines.filter((line) => /€/.test(line) && /sparen/i.test(line));
      const priceText = [...new Set([...discountLines, ...priceLines])].join(' ');
      const unitPriceText = priceSection.find((line) => unitPriceLine.test(line)) || '';
      const priceLabel = priceSection.find((line) => /^(?:angebotspreis|aktionspreis|sonderpreis)$/i.test(line)) || null;
      const validityText = lines.find((line) => /(?:gültig|endet|noch\s+\d+\s+tage)/i.test(line)) || '';
      return { productDescription, priceText, priceLabel, priceBlocks, unitPriceText, validityText };
    });
    return { skipped: false, ...fields };
  } catch (error) {
    return { skipped: false, error: error instanceof Error ? error.message : String(error) };
  }
}

async function enrichCardsFromImages(cards, config) {
  const imageOcr = config.imageOcr ?? DEFAULT_CONFIG.imageOcr;
  if (imageOcr.enabled !== true) {
    return {
      cards,
      attempted: 0,
      failed: 0,
      verified: 0
    };
  }
  try {
    const { enrichCardsWithImageOcr } = await import('./image-ocr.mjs');
    return await enrichCardsWithImageOcr(cards, imageOcr);
  } catch (error) {
    return {
      cards: cards.map((card) => ({
        ...card,
        imageProductStatus: 'failed',
        imageOcrError: error instanceof Error ? error.message : String(error)
      })),
      attempted: cards.length,
      failed: cards.length,
      verified: 0,
      error: error instanceof Error ? error.message : String(error)
    };
  }
}

async function enrichCardsFromDetails(page, cards, market, config, fetchedAt) {
  const detailConfig = config.detail ?? DEFAULT_CONFIG.detail;
  if (detailConfig.enabled === false) return { cards, attempted: 0, failed: 0 };
  const candidates = cards
    .map((raw) => ({ raw, initial: assessOffer(raw, market, config, fetchedAt) }))
    .filter(({ raw, initial }) => {
      const knownUncertainFoodName = initial.state === 'uncertain'
        && termsFound(raw.name ?? '', config.classification.uncertainTerms).length > 0;
      return initial.recognized && (initial.state === 'accepted' || knownUncertainFoodName) && productIdFromUrl(raw.sourceUrl);
    });
  if (!candidates.length) return { cards, attempted: 0, failed: 0 };

  let cursor = 0;
  let failed = 0;
  const enriched = new Map();
  const worker = async () => {
    const detailPage = await page.context().newPage();
    try {
      while (true) {
        const index = cursor++;
        if (index >= candidates.length) break;
        const { raw } = candidates[index];
        const detail = await readKaufdaDetailSnapshot(detailPage, raw.sourceUrl, detailConfig);
        if (detail.error) {
          failed += 1;
          continue;
        }
        const detailText = [detail.productDescription, detail.priceText, detail.unitPriceText, detail.validityText].filter(Boolean).join('\n');
        enriched.set(rawCardKey(raw), {
          ...raw,
          productDescription: detail.productDescription || raw.productDescription || '',
          priceText: detail.priceText || raw.priceText || '',
          cardPriceText: raw.priceText,
          priceBlocks: detail.priceBlocks,
          priceLabel: detail.priceLabel ?? raw.priceLabel ?? null,
          unitPriceText: detail.unitPriceText || raw.unitPriceText || '',
          validityText: detail.validityText || raw.validityText || '',
          text: [raw.text, detailText].filter(Boolean).join('\n')
        });
      }
    } finally {
      await detailPage.close();
    }
  };
  const workerCount = Math.min(Math.max(1, Number(detailConfig.concurrency) || 1), candidates.length);
  await Promise.all(Array.from({ length: workerCount }, () => worker()));
  return {
    cards: cards.map((raw) => enriched.get(rawCardKey(raw)) ?? raw),
    attempted: candidates.length,
    failed
  };
}

function rawCardKey(raw) {
  return raw.cardKey ?? `${raw.cardId ?? ''}|${raw.sourceUrl ?? ''}|${raw.name ?? ''}|${raw.priceText ?? ''}|${raw.packSizeText ?? ''}`;
}

export async function collectOffersFromPage(page, market, configInput = {}, expectedCountHint = null, expectedCountKindHint = null) {
  const config = mergeConfig(configInput);
  const scroll = { ...DEFAULT_CONFIG.scroll, ...(config.scroll ?? {}) };
  let expectedCount = expectedCountHint;
  let expectedCountKind = expectedCountKindHint;
  let pass = 0;
  let stableAtEnd = 0;
  let scrollExhausted = false;
  let previousCardCount = -1;
  const rawCards = new Map();
  let lastSnapshot = { bodyText: '', cards: [] };

  const addSnapshot = (snapshot) => {
    lastSnapshot = snapshot;
    const measurement = parseOfferCountDetails(snapshot.bodyText);
    if (measurement.kind === 'prospect-pages') {
      expectedCount = measurement.count;
      expectedCountKind = measurement.kind;
    } else {
      if (expectedCount == null && measurement.count != null) expectedCount = measurement.count;
      if (!expectedCountKind && measurement.kind) expectedCountKind = measurement.kind;
    }
    for (const card of snapshot.cards) {
      rawCards.set(rawCardKey(card), {
        ...card,
        sourcePage: card.sourcePage ?? snapshot.pageUrl ?? null,
        visibleLocation: card.visibleLocation ?? snapshot.locationText ?? null,
        locationStatus: card.locationStatus ?? matchVisibleLocation(snapshot.locationText, market.location ?? config.location)
      });
    }
  };

  while (pass < scroll.maxPasses) {
    addSnapshot(await readKaufdaSnapshot(page, market));
    const loadedCardCount = rawCards.size;
    if (expectedCountKind === 'cards' && expectedCount > 0 && loadedCardCount >= expectedCount) break;
    const progress = await page.evaluate(({ stepPx }) => {
      const scroller = document.scrollingElement || document.documentElement;
      const before = scroller.scrollTop;
      const max = Math.max(0, scroller.scrollHeight - window.innerHeight);
      scroller.scrollBy(0, stepPx);
      return { before, after: scroller.scrollTop, max };
    }, { stepPx: scroll.stepPx });
    await page.waitForTimeout(scroll.delayMs);
    if (loadedCardCount <= previousCardCount && progress.after >= progress.max - 4) stableAtEnd += 1;
    else stableAtEnd = 0;
    previousCardCount = loadedCardCount;
    if (stableAtEnd >= scroll.stablePassesAtEnd) {
      scrollExhausted = true;
      break;
    }
    pass += 1;
  }

  addSnapshot(await readKaufdaSnapshot(page, market));
  const fetchedAt = new Date().toISOString();
  const visibleLocation = lastSnapshot.locationText ?? null;
  const expectedLocation = market.location ?? config.location;
  const locationStatus = matchVisibleLocation(visibleLocation, expectedLocation);
  const imageScan = locationStatus === 'mismatch'
    ? { cards: [...rawCards.values()], attempted: 0, failed: 0, verified: 0 }
    : await enrichCardsFromImages([...rawCards.values()], config);
  const detailScan = locationStatus === 'mismatch'
    ? { cards: imageScan.cards, attempted: 0, failed: 0 }
    : await enrichCardsFromDetails(page, imageScan.cards, market, config, fetchedAt);
  const assessments = detailScan.cards.map((raw) => assessOffer(raw, market, config, fetchedAt));
  const scannedOffers = dedupeOffers(assessments.map((item) => item.offer).filter(Boolean));
  const offers = locationStatus === 'mismatch' ? [] : scannedOffers.map((offer) => locationStatus === 'matched'
    ? { ...offer, marketLocationStatus: 'matched' }
    : { ...offer, marketLocationStatus: 'unknown', planningStatus: 'needs-review', status: 'needs-review', reviewStatus: 'needs-review' });
  const reviewItems = assessments.map((item) => item.reviewItem).filter(Boolean).slice(0, config.maxReviewItems);
  const recognizedOfferCount = assessments.filter((item) => item.recognized).length;
  const categoryScopeActive = config.categoryScopeActive === true && config.offerCategoryMode === 'include-all';
  const uncertainCount = assessments.filter((item) => item.classification?.label === 'uncertain').length;
  const rejectedCount = assessments.filter((item) => item.classification?.label === 'nonfood' || item.state === 'rejected').length;
  const unrecognizedCount = assessments.filter((item) => item.state === 'unrecognized').length;
  const loadedCardCount = rawCards.size;
  const targetReached = Boolean(expectedCountKind === 'cards' && expectedCount > 0 && loadedCardCount >= expectedCount && lastSnapshot.cards.length > 0);
  const warnings = [];
  const errors = [];
  if (!lastSnapshot.cards.length) warnings.push('Keine sichtbaren Angebotskarten erkannt; KaufDA-Struktur möglicherweise geändert.');
  if (config.imageOcr?.enabled === true && imageScan.failed) warnings.push(`${imageScan.failed} Angebotsbilder konnten nicht per OCR gelesen werden; betroffene Produktnamen bleiben prüfpflichtig.`);
  if (config.imageOcr?.enabled === true && imageScan.attempted && imageScan.verified < imageScan.attempted) warnings.push(`${imageScan.attempted - imageScan.verified} Angebotsbilder konnten den Produktnamen nicht sicher bestätigen.`);
  if (detailScan.failed) warnings.push(`${detailScan.failed} Detailansichten konnten nicht gelesen werden; betroffene Felder bleiben prüfpflichtig.`);
  if (expectedCount == null) warnings.push('KaufDA-Zielzahl der Angebote war nicht sichtbar; Vollständigkeit ist nicht messbar.');
  if (expectedCountKind === 'prospect-pages') warnings.push(`KaufDA zeigt ${expectedCount} Prospektseiten. Diese Zahl ist keine Sollzahl für Angebotskacheln. ${scrollExhausted ? 'Die Kachelliste wurde bis zum stabilen Scroll-Ende erfasst.' : 'Die Kachelliste wurde nicht nachweislich bis zum Ende erfasst.'} Fehlende Produkte sind kein negatives Angebotsergebnis.`);
  else if (expectedCount != null && !targetReached) warnings.push(`Zielzahl nicht erreicht: ${loadedCardCount}/${expectedCount} Karten.`);
  if (!targetReached && !scrollExhausted) warnings.push('Die Kachelliste erreichte kein stabiles Scroll-Ende; die Erfassung ist unvollständig.');
  if (uncertainCount && categoryScopeActive) warnings.push(`${uncertainCount} Karten haben eine unsichere Wortlistenklassifikation; die ausgewählte KaufDA-Kategorie bleibt für den Angebotsumfang maßgeblich.`);
  else if (uncertainCount) warnings.push(`${uncertainCount} erkannte Karten bleiben wegen unsicherer Lebensmittelklassifikation in der Prüfung.`);
  if (locationStatus === 'unknown') warnings.push('Sichtbarer Marktstandort fehlt oder konnte nicht sicher gelesen werden; Angebote bleiben prüfpflichtig.');
  if (locationStatus === 'mismatch') {
    const expectedLabel = [expectedLocation.city, expectedLocation.zip].filter(Boolean).join(' ');
    errors.push(`Sichtbarer KaufDA-Standort passt nicht zur Zielregion ${expectedLabel || '(unbekannt)'}; Angebote dieses Marktes werden nicht veröffentlicht.`);
  }
  return {
    offers,
    reviewItems,
    expectedCardCount: expectedCountKind === 'cards' ? expectedCount : null,
    expectedPageCount: expectedCountKind === 'prospect-pages' ? expectedCount : null,
    expectedCountKind,
    expectedCount,
    pageUrl: lastSnapshot.pageUrl ?? null,
    visibleLocation,
    expectedLocation,
    locationStatus,
    categoryScoped: categoryScopeActive,
    categoryOfferCount: offers.length,
    loadedCardCount,
    imageOcrAttempted: imageScan.attempted,
    imageOcrVerified: imageScan.verified,
    imageOcrFailed: imageScan.failed,
    recognizedOfferCount,
    foodOfferCount: offers.length,
    uncertainCount,
    rejectedCount,
    unrecognizedCount,
    passes: pass + 1,
    targetReached,
    scrollExhausted,
    completenessStatus: marketCollectionStatus({ loadedCardCount, locationStatus, targetReached, scrollExhausted, expectedCountKind }),
    errors: !lastSnapshot.cards.length
      ? ['Keine sichtbaren Angebotskarten erkannt; KaufDA-Struktur oder Einstiegsseite möglicherweise geändert.', ...errors]
      : errors,
    warnings
  };
}

export async function collectProspectOffersFromPage(page, market, configInput = {}, { debugProspect = false, debugSpread = null, debugScreenshotPath = null } = {}) {
  const config = mergeConfig(configInput);
  const waitMs = Math.max(0, Number(market.prospectPageWaitMs ?? 900));
  const initialText = await page.locator('body').innerText().catch(() => '');
  const viewerCounter = await page.evaluate(() => [...document.querySelectorAll('button')]
    .map((button) => button.innerText || button.getAttribute('aria-label') || '')
    .find((value) => /^\s*\d{1,3}(?:\s*[-–]\s*\d{1,3})?\s*\/\s*\d{1,3}\s*$/.test(value)) ?? '');
  const countMatch = viewerCounter.match(/\b\d{1,3}\s*\/\s*(\d{1,3})\b/)
    ?? initialText.match(/\b(?:seite|page)\s+\d+\s+(?:von|of)\s+(\d{1,3})\b/i);
  const expectedPageCount = Number(countMatch?.[1]);
  const visibleLocation = (await page.evaluate(() => document.body?.innerText ?? '')).split(/\n+/)
    .map((line) => line.trim()).find((line) => /\bkm\b/i.test(line) && /,/.test(line)) ?? null;
  const locationStatus = matchVisibleLocation(visibleLocation, market.location ?? config.location);
  const warnings = [];
  const errors = [];
  const ocrDiagnostics = {
    pageSpreads: 0,
    ocrLines: 0,
    productRegions: 0,
    assignedLines: 0,
    regionsWithAssignedLines: 0,
    priceLines: 0,
    assignedPriceLines: 0,
    packLines: 0,
    assignedPackLines: 0,
    verifiedProductRegions: 0,
    pageDetails: [],
    debugPages: []
  };
  if (!Number.isInteger(expectedPageCount) || expectedPageCount < 1) {
    return {
      offers: [], reviewItems: [], expectedPageCount: null, expectedCountKind: 'prospect-pages',
      loadedCardCount: 0, recognizedOfferCount: 0, unrecognizedCount: 0, pageTraversalStatus: 'failed',
      visibleLocation, locationStatus, targetReached: false, scrollExhausted: false,
      completenessStatus: 'failed', warnings, errors: ['Prospekt-Seitenzahl ist im sichtbaren Viewer nicht erkennbar.']
    };
  }
  if (locationStatus === 'mismatch') errors.push('Der sichtbare KaufDA-Standort passt nicht zum konfigurierten Kaufland-Markt.');
  const { createImageTextReader, matchImageProductName } = await import('./image-ocr.mjs');
  const reader = await createImageTextReader({ language: config.imageOcr?.language ?? 'deu+eng' });
  const collected = [];
  let visitedPageCount = 0;
  let failedPageCount = 0;
  let pageWithNoProductLinks = 0;
  try {
    const firstUrl = new URL(page.url());
    for (let pageNumber = 1; pageNumber <= expectedPageCount; pageNumber += 2) {
      const pageUrl = new URL(firstUrl);
      pageUrl.searchParams.set('page', String(pageNumber));
      try {
        await page.goto(pageUrl.href, { waitUntil: 'domcontentloaded', timeout: market.navigationTimeoutMs ?? 30000 });
        await page.waitForTimeout(waitMs);
        const regions = await page.evaluate(() => [...document.querySelectorAll('a[id^="overlay-"], a[aria-description*="Link"]')]
          .map((anchor) => {
            const rect = anchor.getBoundingClientRect();
            const image = anchor.querySelector('img');
            const label = anchor.getAttribute('aria-label')
              || anchor.getAttribute('aria-description')
              || anchor.getAttribute('title')
              || anchor.innerText
              || image?.alt
              || image?.title
              || '';
            return {
              id: anchor.id || anchor.href,
              name: String(label).replace(/\s+/g, ' ').trim(),
              href: anchor.href,
              x: rect.x, y: rect.y, width: rect.width, height: rect.height,
              visible: rect.width > 12 && rect.height > 12 && rect.bottom > 0 && rect.right > 0
                && rect.top < innerHeight && rect.left < innerWidth && rect.right < innerWidth * 0.82
            };
          })
          .filter((region) => region.visible && region.name.length >= 2 && region.width * region.height > 1200));
        const screenshot = await page.screenshot({ type: 'png', scale: 'css' });
        if (debugProspect && pageNumber === debugSpread && debugScreenshotPath) {
          await fs.mkdir(path.dirname(debugScreenshotPath), { recursive: true });
          await fs.writeFile(debugScreenshotPath, screenshot);
        }
        const viewport = page.viewportSize();
        const ocrLines = scaleOcrLinesToViewport(await reader.recognize(screenshot, { tessedit_pageseg_mode: '11' }), screenshot, viewport);
        const grouped = assignOcrLinesToRegions(ocrLines, regions);
        const assignedLines = grouped.flatMap((region) => region.ocrLines);
        const isPriceLine = (line) => /\d+(?:[,.]\d{1,2})?\s*€/.test(line.text) && !UNIT_PRICE_LINE_RE.test(line.text);
        const isPackLine = (line) => (PACK_RE.test(line.text) || PACK_RANGE_RE.test(line.text)) && !UNIT_PRICE_LINE_RE.test(line.text);
        const pageDetails = {
          firstPage: pageNumber,
          lastPage: Math.min(expectedPageCount, pageNumber + 1),
          ocrLineCount: ocrLines.length,
          productRegionCount: grouped.length,
          assignedLineCount: assignedLines.length,
          regionsWithAssignedLines: grouped.filter((region) => region.ocrLines.length).length,
          priceLineCount: ocrLines.filter(isPriceLine).length,
          assignedPriceLineCount: assignedLines.filter(isPriceLine).length,
          packLineCount: ocrLines.filter(isPackLine).length,
          assignedPackLineCount: assignedLines.filter(isPackLine).length,
          verifiedProductRegionCount: 0
        };
        ocrDiagnostics.pageSpreads += 1;
        ocrDiagnostics.ocrLines += pageDetails.ocrLineCount;
        ocrDiagnostics.productRegions += pageDetails.productRegionCount;
        ocrDiagnostics.assignedLines += pageDetails.assignedLineCount;
        ocrDiagnostics.regionsWithAssignedLines += pageDetails.regionsWithAssignedLines;
        ocrDiagnostics.priceLines += pageDetails.priceLineCount;
        ocrDiagnostics.assignedPriceLines += pageDetails.assignedPriceLineCount;
        ocrDiagnostics.packLines += pageDetails.packLineCount;
        ocrDiagnostics.assignedPackLines += pageDetails.assignedPackLineCount;
        if (debugProspect && (pageNumber === 3 || pageDetails.assignedPriceLineCount > 0)) {
          const lineKey = (line) => `${line.text}|${line.box.x},${line.box.y},${line.box.width},${line.box.height}`;
          const assignedKeys = new Set(assignedLines.map(lineKey));
          ocrDiagnostics.debugPages.push({
            firstPage: pageNumber,
            lastPage: Math.min(expectedPageCount, pageNumber + 1),
            pageSegmentationMode: 'sparse-text',
            ocrLines: ocrLines.map((line) => ({
              text: line.text,
              confidence: line.confidence,
              box: line.box,
              assigned: assignedKeys.has(lineKey(line))
            })),
            regions: grouped.map((region) => ({
              name: region.name,
              box: { x: region.x, y: region.y, width: region.width, height: region.height },
              text: region.text,
              ocrLines: region.ocrLines
            }))
          });
        }
        const medianX = grouped.length ? [...grouped].map((region) => region.x + region.width / 2).sort((a, b) => a - b)[Math.floor(grouped.length / 2)] : (page.viewportSize()?.width ?? 870) / 2;
        const headerBySide = ['left', 'right'].map((side) => {
          const sideRegions = grouped.filter((region) => (region.x + region.width / 2 < medianX) === (side === 'left'));
          const topY = sideRegions.length ? Math.min(...sideRegions.map((region) => region.y)) : 280;
          const headerLines = ocrLines.filter((line) => {
            const centerX = line.box.x + line.box.width / 2;
            const centerY = line.box.y + line.box.height / 2;
            return (centerX < medianX) === (side === 'left') && centerY < Math.max(260, topY + 28);
          }).map((line) => line.text);
          return normalizeText(headerLines.join(' '));
        });
        let pageLinkCount = 0;
        for (const region of grouped) {
          pageLinkCount += 1;
          const side = region.x + region.width / 2 < medianX ? 0 : 1;
          const pageValidityText = headerBySide[side];
          const validityText = /\d{1,2}\.\d{1,2}/.test(region.text) ? region.text : pageValidityText;
          const imageMatch = matchImageProductName({
            cardName: region.name,
            ocrLines: region.ocrLines,
            minConfidence: config.imageOcr?.minConfidence
          });
          if (imageMatch.status === 'verified') pageDetails.verifiedProductRegionCount += 1;
          const productName = normalizeProspectProductName(region.name, imageMatch);
          const sourcePageNumber = Math.min(expectedPageCount, pageNumber + side);
          const sourcePage = new URL(pageUrl);
          sourcePage.searchParams.set('page', String(sourcePageNumber));
          const raw = {
            cardId: `${region.id}:page-${sourcePageNumber}`,
            name: productName,
            text: [region.name, region.text, validityText].filter(Boolean).join('\n'),
            priceText: region.text,
            validityText,
            sourceUrl: region.href && isKaufdaSourceUrl(region.href) ? region.href : pageUrl.href,
            sourcePage: sourcePage.href,
            imageProductName: imageMatch.status === 'verified' ? productName : imageMatch.imageProductName,
            imageProductStatus: imageMatch.status,
            imageOcrConfidence: imageMatch.confidence,
            visibleLocation,
            locationStatus
          };
          const assessment = assessOffer(raw, market, { ...config, categoryScopeActive: false }, new Date().toISOString());
          if (assessment.offer && locationStatus !== 'mismatch') {
            collected.push(locationStatus === 'matched' ? { ...assessment.offer, marketLocationStatus: 'matched' } : {
              ...assessment.offer, marketLocationStatus: 'unknown', planningStatus: 'needs-review', status: 'needs-review', reviewStatus: 'needs-review'
            });
          } else if (assessment.reviewItem) {
            collected.push({ reviewItem: assessment.reviewItem });
          }
        }
        ocrDiagnostics.verifiedProductRegions += pageDetails.verifiedProductRegionCount;
        ocrDiagnostics.pageDetails.push(pageDetails);
        if (!pageLinkCount) pageWithNoProductLinks += 1;
        visitedPageCount += 2;
      } catch (error) {
        failedPageCount += 2;
        warnings.push(`Prospektseite ${pageNumber}–${Math.min(expectedPageCount, pageNumber + 1)} konnte nicht sicher ausgewertet werden: ${error instanceof Error ? error.message : String(error)}`);
      }
    }
  } finally {
    await reader.close();
  }
  const offers = dedupeOffers(collected.filter((item) => item.id).map((item) => item));
  const reviewItems = collected.filter((item) => item.reviewItem).map((item) => item.reviewItem).slice(0, config.maxReviewItems);
  const recognizedOfferCount = offers.length;
  const unrecognizedCount = reviewItems.length + pageWithNoProductLinks;
  if (pageWithNoProductLinks) warnings.push(`${pageWithNoProductLinks} Prospekt-Doppelseiten enthielten keine sicher zuordenbaren Produktlinks.`);
  warnings.push('Der Prospekt wurde seitenweise besucht. Die Angebotsvollständigkeit ist nicht aus einer Kachel-Zielzahl ableitbar; fehlende Artikel bleiben unbekannt.');
  const pageTraversalStatus = failedPageCount === 0 && visitedPageCount >= expectedPageCount ? 'complete' : 'incomplete';
  return {
    offers,
    reviewItems,
    expectedPageCount,
    expectedCountKind: 'prospect-pages',
    loadedCardCount: collected.length,
    recognizedOfferCount,
    foodOfferCount: offers.length,
    uncertainCount: reviewItems.filter((item) => item.classification?.label === 'uncertain').length,
    rejectedCount: reviewItems.filter((item) => item.classification?.label === 'nonfood').length,
    unrecognizedCount,
    imageOcrAttempted: visitedPageCount / 2,
    imageOcrVerified: offers.filter((offer) => offer.fieldStatus?.imageProduct === 'verified').length,
    imageOcrFailed: failedPageCount / 2,
    ocrDiagnostics,
    passes: visitedPageCount / 2,
    targetReached: false,
    scrollExhausted: pageTraversalStatus === 'complete',
    pageTraversalStatus,
    visibleLocation,
    locationStatus,
    categoryScoped: false,
    categoryOfferCount: offers.length,
    completenessStatus: locationStatus === 'mismatch' ? 'failed' : 'incomplete',
    errors,
    warnings
  };
}

function buildMarketResult(market, config, startedAt) {
  return {
    market: marketLabel(market),
    marketKey: market.key ?? null,
    store: market.store ?? marketLabel(market),
    location: market.location ?? config.location,
    sourceUrl: market.url ?? null,
    sourceMode: market.sourceMode ?? 'kaufda',
    sourceStatus: 'not-attempted',
    sourceProvenance: null,
    offerCategory: market.offerCategory ?? config.offerCategory ?? null,
    collectionMode: market.collectionMode ?? 'tiles',
    offerCategoryStatus: 'not-attempted',
    categoryScoped: false,
    categoryOfferCount: 0,
    fetchedAt: startedAt,
    startedAt,
    finishedAt: null,
    expectedCardCount: null,
    expectedPageCount: null,
    loadedPageCount: 0,
    expectedCountKind: null,
    loadedCardCount: 0,
    imageOcrAttempted: 0,
    imageOcrVerified: 0,
    imageOcrFailed: 0,
    recognizedOfferCount: 0,
    foodOfferCount: 0,
    uncertainCount: 0,
    rejectedCount: 0,
    unrecognizedCount: 0,
    passes: 0,
    targetReached: false,
    scrollExhausted: false,
    pageUrl: null,
    visibleLocation: null,
    expectedLocation: market.location ?? config.location,
    locationStatus: 'unknown',
    completenessStatus: 'failed',
    warnings: [],
    errors: [],
    offers: [],
    reviewItems: []
  };
}

/** Run KaufDA only as an explicitly labelled fallback after an official source fails. */
async function scanKaufdaFallbackPage(page, market, config, planningDate) {
  if (!isKaufdaSourceUrl(market.url)) throw new Error('KaufDA-Fallback-URL ist nicht freigegeben.');
  await page.goto(market.url, { waitUntil: 'domcontentloaded', timeout: market.navigationTimeoutMs ?? 90000 });
  await page.waitForTimeout(market.initialWaitMs ?? 3500);
  const initialFailure = kaufdaPageFailure(page.url());
  if (initialFailure) throw new Error(initialFailure);
  const marketResults = page.getByRole('listitem').filter({ hasText: market.store ?? market.label ?? market.key });
  const marketResultCount = await marketResults.count();
  if (!marketResultCount) throw new Error(`Kein KaufDA-Fallback-Treffer für ${market.label ?? market.key} gefunden.`);
  const candidates = [];
  for (let index = 0; index < marketResultCount; index += 1) {
    candidates.push({ index, text: await marketResults.nth(index).innerText().catch(() => '') });
  }
  const scored = candidates.map((candidate) => ({
    ...candidate,
    score: scoreKaufdaMarketResult(candidate.text, { referenceDate: new Date(), targetDate: planningDate })
  })).filter((candidate) => Number.isFinite(candidate.score));
  if (!scored.length) throw new Error('KaufDA-Fallback lieferte keinen aktuell gültigen Treffer.');
  const bestScore = Math.max(...scored.map((candidate) => candidate.score));
  const best = scored.filter((candidate) => candidate.score === bestScore);
  if (best.length !== 1) throw new Error('KaufDA-Fallback-Treffer ist für den Zielmarkt nicht eindeutig.');
  await marketResults.nth(best[0].index).click();
  await page.waitForTimeout(market.afterMarketClickWaitMs ?? 5000);
  const offersTab = page.getByRole('tab', { name: /^Angebote$/i }).first();
  const fallbackTab = page.getByRole('button', { name: /^Angebote\s*(?:\(|\d|$)/i }).first();
  const tab = (await offersTab.count()) ? offersTab : fallbackTab;
  if (!await tab.count()) throw new Error('KaufDA-Fallback-Angebotsansicht ist nicht sichtbar.');
  await tab.click();
  await page.waitForTimeout(market.afterOffersTabWaitMs ?? 2500);
  const bodyText = await page.locator('body').innerText().catch(() => '');
  const count = parseOfferCountDetails(bodyText);
  const categoryScan = await activateOfferCategory(page, market, config);
  const scan = await collectOffersFromPage(page, market, {
    ...config,
    categoryScopeActive: categoryScan.status === 'selected'
  }, count.count, count.kind);
  scan.offerCategory = categoryScan.label;
  scan.offerCategoryStatus = categoryScan.status;
  scan.categoryScoped = categoryScan.status === 'selected';
  scan.collectionMode = 'tiles';
  return {
    ...scan,
    sourceMode: 'kaufda-fallback',
    sourceStatus: scan.completenessStatus === 'failed' ? 'failed' : 'fallback',
    sourceUrl: page.url(),
    fallbackSource: 'kaufda',
    fallbackTargetDate: planningDate,
    // Tile scrolling is not a proof that every offer card in the fallback
    // issue was read.  Keep the fallback explicitly partial until a card
    // count/coverage proof is available.
    completenessStatus: 'incomplete',
    sourceCoverageStatus: 'cards-read-offers-not-verified',
    targetReached: false
  };
}

function normalizeSourceProvenance(result, market) {
  const existing = result.sourceProvenance ?? {};
  result.sourceProvenance = {
    primary: existing.primary ?? {
      sourceMode: result.sourceMode ?? market.sourceMode ?? 'kaufda',
      sourceUrl: result.sourceUrl ?? market.url ?? null,
      status: result.sourceStatus ?? 'not-attempted'
    },
    fallback: existing.fallback ?? null
  };
  return result;
}

async function tryKaufdaFallback(getBrowser, market, config, planningDate) {
  if (market.fallbackSource !== 'kaufda') return null;
  const browser = await getBrowser();
  if (!browser) return null;
  const context = await browser.newContext(buildBrowserContextOptions(config, market));
  const page = await context.newPage();
  try {
    return await scanKaufdaFallbackPage(page, market, config, planningDate);
  } finally {
    await context.close();
  }
}

async function fallbackUnavailableOfficialScan({ getBrowser, market, config, planningDate, scan, primaryUrl }) {
  if (!['failed', 'not-available'].includes(scan.sourceStatus) || market.fallbackSource !== 'kaufda') return scan;
  const primaryError = scan.errors?.join('; ') || `Offizielle Quelle meldet ${scan.sourceStatus}.`;
  try {
    const fallback = await tryKaufdaFallback(getBrowser, market, config, planningDate);
    if (!fallback) throw new Error('Kein KaufDA-Fallback verfügbar.');
    return {
      ...fallback,
      sourceProvenance: {
        primary: { sourceMode: market.sourceMode, sourceUrl: primaryUrl, status: scan.sourceStatus, error: primaryError },
        fallback: { sourceMode: 'kaufda-fallback', sourceUrl: fallback.sourceUrl, status: fallback.sourceStatus }
      },
      warnings: [`Offizielle Quelle meldet ${scan.sourceStatus}; KaufDA wurde als gekennzeichneter Fallback verwendet.`, ...(fallback.warnings ?? [])],
      errors: fallback.errors ?? []
    };
  } catch (fallbackError) {
    return {
      ...scan,
      sourceProvenance: {
        primary: { sourceMode: market.sourceMode, sourceUrl: primaryUrl, status: scan.sourceStatus, error: primaryError },
        fallback: { sourceMode: 'kaufda-fallback', status: 'failed', error: fallbackError instanceof Error ? fallbackError.message : String(fallbackError) }
      },
      errors: [...(scan.errors ?? []), `KaufDA-Fallback: ${fallbackError instanceof Error ? fallbackError.message : String(fallbackError)}`]
    };
  }
}

export function assertSafeOutputTarget(configInput, outputPath, marketKey = null) {
  if (!marketKey || !outputPath) return;
  const config = mergeConfig(configInput);
  if (!config.markets.some((market) => market.key === marketKey)) {
    throw new Error(`Unbekannter Markt für Einzelmarktlauf: ${marketKey}`);
  }
  const configuredFeedPath = path.resolve(config.output.directory, config.output.file);
  if (path.resolve(outputPath) === configuredFeedPath) {
    throw new Error('Ein Einzelmarktlauf darf den konfigurierten Gesamtfeed nicht überschreiben. Für einen Test bitte einen abweichenden --output-Pfad angeben.');
  }
}

async function readAldiVisibleKaufdaLocation(market) {
  if (!isKaufdaSourceUrl(market.url)) return null;
  const response = await fetch(market.url, { signal: AbortSignal.timeout(30000) });
  if (!response.ok || !isKaufdaSourceUrl(response.url || market.url)) return null;
  const html = await response.text();
  const button = html.match(/<button\b[^>]*aria-label=["']Standort ändern["'][^>]*>/i)?.[0];
  return button?.match(/\btitle=["']([^"']+)["']/i)?.[1]?.replaceAll('&amp;', '&').trim() ?? null;
}

async function scanAldiOfficialProspect(market, config, planningDate) {
  const fetchedAt = new Date().toISOString();
  const locationCheckStartedAt = Date.now();
  let visibleLocation = null;
  try { visibleLocation = await readAldiVisibleKaufdaLocation(market); } catch { /* location remains unknown; do not block official extraction */ }
  const locationStatus = matchVisibleLocation(visibleLocation, market.location ?? config.location);
  const locationCheckMs = Date.now() - locationCheckStartedAt;
  const collected = await collectAldiOfficialProspect({ indexUrl: market.officialProspectUrl, targetDate: planningDate });
  const base = {
    sourceMode: 'aldi-official-prospect',
    sourceStatus: collected.status,
    sourceUrl: collected.metadata?.viewerUrl ?? market.officialProspectUrl,
    officialIssueUrl: collected.selection?.candidate?.url ?? null,
    issueValidityDates: collected.metadata?.validityDates ?? [],
    expectedPageCount: collected.pagesExpected ?? null,
    loadedPageCount: collected.pagesRead ?? 0,
    sourceCoverageStatus: collected.status === 'available' ? 'pages-read-offers-not-verified' : collected.status,
    hotspotCount: collected.hotspotCount ?? 0,
    productHotspotCount: collected.productHotspotCount ?? 0,
    unpricedProductCount: collected.unpricedProductCount ?? 0,
    expectedCountKind: 'prospect-pages',
    expectedCount: collected.pagesExpected ?? null,
    loadedCardCount: collected.cards?.length ?? 0,
    // A complete page traversal is not a visible card target.  Keep this
    // false for prospect-page sources; completeness is represented by the
    // page counters and sourceCoverageStatus instead.
    targetReached: false,
    locationStatus,
    visibleLocation,
    expectedLocation: market.location ?? config.location,
    pageUrl: collected.metadata?.viewerUrl ?? null,
    collectionMode: 'official-prospect',
    offerCategory: null,
    offerCategoryStatus: 'not-attempted',
    categoryScoped: false,
    timings: {
      locationCheckMs,
      sourceAndPdfMs: collected.retrievalMs ?? null,
      pdfCacheHit: collected.pdfCacheHit ?? null,
      pdfSha256: collected.pdfSha256 ?? null,
      pdfExtractionMs: collected.pdfExtractionMs ?? null,
      hotspotFetchMs: collected.hotspotFetchMs ?? null,
      totalSourceMs: collected.totalMs ?? null,
      ocrMs: 0
    }
  };
  if (collected.status === 'not-available') {
    return {
      ...base,
      completenessStatus: 'incomplete',
      offers: [], reviewItems: [], recognizedOfferCount: 0, foodOfferCount: 0,
      uncertainCount: 0, rejectedCount: 0, unrecognizedCount: 0,
      warnings: [`Kein offizieller ALDI-Prospekt für ${planningDate} verfügbar.`], errors: []
    };
  }
  if (collected.status === 'failed') {
    return {
      ...base,
      sourceStatus: 'failed',
      completenessStatus: 'failed',
      offers: [], reviewItems: [], recognizedOfferCount: 0, foodOfferCount: 0,
      uncertainCount: 0, rejectedCount: 0, unrecognizedCount: 0,
      warnings: [], errors: collected.spreadErrors ?? ['ALDI-Prospekt konnte nicht vollständig gelesen werden.']
    };
  }

  const assessments = collected.cards.map((raw) => assessOffer({ ...raw, imageProductStatus: 'not-required' }, market, {
    ...config,
    categoryScopeActive: false,
    targetDate: planningDate
  }, fetchedAt));
  let offers = assessments.map((item) => item.offer).filter(Boolean).map((offer) => ({
    ...offer,
    marketLocationStatus: locationStatus,
    ...(locationStatus === 'matched' ? {} : { status: 'needs-review', reviewStatus: 'needs-review', planningStatus: 'needs-review' })
  }));
  const cardCountsByPdfPage = assessments.reduce((counts, assessment) => {
    const pageNumber = assessment.offer?.sourcePageNumber ?? assessment.reviewItem?.sourcePageNumber;
    if (!Number.isInteger(pageNumber)) return counts;
    const entry = counts[pageNumber] ?? { cards: 0, food: 0, uncertain: 0, nonfood: 0, ready: 0, review: 0 };
    entry.cards += 1;
    if (assessment.classification?.label === 'food') entry.food += 1;
    if (assessment.classification?.label === 'uncertain') entry.uncertain += 1;
    if (assessment.classification?.label === 'nonfood') entry.nonfood += 1;
    if (assessment.offer?.planningStatus === 'ready') entry.ready += 1;
    else entry.review += 1;
    counts[pageNumber] = entry;
    return counts;
  }, {});
  const reviewItems = assessments.map((item) => item.reviewItem).filter((item) => item && item.classification?.label !== 'nonfood');
  for (const assessment of assessments) {
    if (assessment.offer?.planningStatus === 'needs-review') reviewItems.push(assessment.offer);
  }
  const nonfoodCount = assessments.filter((item) => item.classification?.label === 'nonfood').length;
  const uncertainCount = assessments.filter((item) => item.classification?.label === 'uncertain').length;
  const unrecognizedCount = assessments.filter((item) => item.state === 'unrecognized').length;
  const recognizedOfferCount = assessments.filter((item) => item.recognized).length;
  if (locationStatus === 'mismatch') offers = [];
  const coverageComplete = collected.pagesRead === collected.pagesExpected;
  const unresolved = reviewItems.length > 0 || unrecognizedCount > 0 || locationStatus !== 'matched';
  // The official adapter proves page traversal, but not one-to-one offer-card
  // coverage.  Do not claim complete until card coverage has its own evidence.
  const cardCoverageVerified = collected.cardCoverageStatus === 'complete';
  const completenessStatus = collected.status === 'available' && coverageComplete && cardCoverageVerified && !unresolved ? 'complete' : 'incomplete';
  return {
    ...base,
    sourceStatus: collected.status,
    completenessStatus,
    recognizedOfferCount,
    foodOfferCount: offers.length,
    categoryOfferCount: offers.length,
    uncertainCount,
    rejectedCount: nonfoodCount + assessments.filter((item) => item.state === 'rejected' && item.classification?.label !== 'nonfood').length,
    unrecognizedCount,
    reviewItemCount: reviewItems.length,
    reviewItemsTruncated: reviewItems.length > config.maxReviewItems,
    cardCountsByPdfPage,
    offers,
    reviewItems: reviewItems.slice(0, config.maxReviewItems),
    warnings: [
      ...(coverageComplete ? [] : [`Nur ${collected.pagesRead}/${collected.pagesExpected} Prospektseiten gelesen.`]),
      ...(collected.status === 'incomplete' ? ['Der offizielle Viewer liefert keine verifizierte Preis-/Angebotskarte für jede Prospektseite; die vollständige Erfassung bleibt offen.'] : []),
      ...(collected.unpricedProductCount ? [`${collected.unpricedProductCount} Viewer-Produktverknüpfungen hatten keinen Preis und wurden nicht als Angebot übernommen.`] : []),
      ...(unresolved ? [`${reviewItems.length + unrecognizedCount} Angebotskarten bleiben prüfpflichtig.`] : []),
      ...(locationStatus === 'unknown' ? ['KaufDA hat den Zielort in der öffentlichen Suche nicht sichtbar bestätigt; Preise bleiben prüfpflichtig.'] : [])
    ],
    errors: []
  };
}

async function scanEdekaOfficialOffers(market, config, planningDate) {
  const startedAt = Date.now();
  const collected = await collectEdekaOfficialOffers({
    marketUrl: market.officialMarketUrl,
    storeId: market.officialStoreId,
    expectedAddress: market.officialAddress,
    targetDate: planningDate
  });
  const elapsedMs = Date.now() - startedAt;
  const base = {
    sourceMode: 'edeka-official-offers',
    sourceUrl: collected.issueUrl ?? null,
    officialIssueUrl: collected.issueUrl ?? null,
    issueValidityDates: collected.validFrom && collected.validUntil ? [collected.validFrom, collected.validUntil] : null,
    sourceVersion: {
      kind: 'official-market-offers-snapshot',
      sha256: collected.sourceSnapshotSha256 ?? null,
      validFrom: collected.validFrom ?? null,
      validUntil: collected.validUntil ?? null
    },
    sourceStatus: collected.status,
    expectedPageCount: null,
    loadedPageCount: 0,
    expectedCountKind: 'cards',
    expectedCount: collected.expectedCardCount ?? null,
    expectedCardCount: collected.expectedCardCount ?? null,
    loadedCardCount: collected.loadedCardCount ?? 0,
    targetReached: collected.targetReached === true,
    collectionMode: 'official-offers',
    offerCategory: null,
    offerCategoryStatus: 'not-attempted',
    categoryScoped: false,
    locationStatus: collected.status === 'mismatch' ? 'mismatch' : 'matched',
    visibleLocation: collected.visibleAddress ?? null,
    expectedLocation: market.officialAddress,
    sourceCoverageStatus: collected.status === 'incomplete' ? 'offers-read-not-verified' : collected.status,
    timings: { sourceAndPdfMs: elapsedMs, pdfExtractionMs: 0, hotspotFetchMs: 0, totalSourceMs: elapsedMs, ocrMs: 0 }
  };
  if (collected.status === 'not-available') {
    return {
      ...base,
      completenessStatus: 'incomplete',
      offers: [], reviewItems: [], reviewItemCount: 0, reviewItemsTruncated: false,
      recognizedOfferCount: 0, foodOfferCount: 0, uncertainCount: 0, rejectedCount: 0, unrecognizedCount: 0,
      warnings: [`Kein offizieller EDEKA-Prospekt für ${planningDate} verfügbar.`], errors: []
    };
  }
  if (collected.status === 'mismatch') {
    return {
      ...base, completenessStatus: 'failed', offers: [], reviewItems: [], reviewItemCount: 0, reviewItemsTruncated: false,
      recognizedOfferCount: 0, foodOfferCount: 0, uncertainCount: 0, rejectedCount: 0, unrecognizedCount: 0,
      warnings: [], errors: [`Die offizielle EDEKA-Angebotsseite bestätigt nicht ${market.officialAddress}.`]
    };
  }
  if (collected.status === 'failed') {
    return {
      ...base, completenessStatus: 'failed', offers: [], reviewItems: [], reviewItemCount: 0, reviewItemsTruncated: false,
      recognizedOfferCount: 0, foodOfferCount: 0, uncertainCount: 0, rejectedCount: 0, unrecognizedCount: 0,
      warnings: [], errors: ['Die offizielle EDEKA-Angebotsseite lieferte keine verwertbaren Angebotskarten.']
    };
  }
  const assessments = collected.cards.map((raw) => assessOffer({ ...raw, imageProductStatus: 'not-required' }, market, {
    ...config, categoryScopeActive: false, targetDate: planningDate
  }, new Date().toISOString()));
  const offers = assessments.map((item) => item.offer).filter(Boolean).map((offer) => ({ ...offer, marketLocationStatus: 'matched' }));
  const reviewItems = assessments.flatMap((item) => [
    ...(item.reviewItem && item.classification?.label !== 'nonfood' ? [item.reviewItem] : []),
    ...(item.offer?.planningStatus === 'needs-review' ? [item.offer] : [])
  ]);
  const nonfoodCount = assessments.filter((item) => item.classification?.label === 'nonfood').length;
  const uncertainCount = assessments.filter((item) => item.classification?.label === 'uncertain').length;
  const unrecognizedCount = assessments.filter((item) => item.state === 'unrecognized').length + (collected.invalidCardCount ?? 0);
  return {
    ...base,
    completenessStatus: 'incomplete',
    recognizedOfferCount: assessments.filter((item) => item.recognized).length,
    foodOfferCount: offers.length,
    uncertainCount,
    rejectedCount: nonfoodCount,
    unrecognizedCount,
    reviewItemCount: reviewItems.length,
    reviewItemsTruncated: reviewItems.length > config.maxReviewItems,
    offers,
    reviewItems: reviewItems.slice(0, config.maxReviewItems),
    warnings: [
      collected.completenessNote,
      ...(collected.invalidCardCount ? [`${collected.invalidCardCount} EDEKA-Karten hatten keinen eindeutigen Produkt- oder Preisdatensatz.`] : []),
      ...(reviewItems.length || unrecognizedCount ? [`${reviewItems.length + unrecognizedCount} EDEKA-Angebote bleiben prüfpflichtig.`] : [])
    ],
    errors: []
  };
}

async function scanNettoOfficialProspect(market, config, planningDate) {
  const startedAt = Date.now();
  const collected = await collectNettoOfficialProspect({ storeId: market.officialStoreId, expectedAddress: market.officialAddress, targetDate: planningDate });
  const assessedCards = collected.cards.map((raw) => {
    const assessment = assessOffer({ ...raw, sourceUrl: raw.sourcePage ?? collected.viewerUrl, imageProductStatus: 'not-required' }, market, { ...config, categoryScopeActive: false, targetDate: planningDate }, new Date().toISOString());
    return { raw, assessment };
  });
  const assessments = assessedCards.map(({ assessment }) => assessment);
  const offers = assessedCards.flatMap(({ raw, assessment }) => {
    if (!assessment.offer) return [];
    const independentlyVerified = (raw.bindingStatus === 'verified' || hasTolerableOfficialCardBinding(raw, market))
      && assessment.offer.status === 'verified'
      && assessment.offer.planningStatus === 'ready'
      && collected.locationStatus === 'matched';
    return [{
      ...assessment.offer,
      marketLocationStatus: collected.locationStatus,
      status: independentlyVerified ? 'verified' : 'needs-review',
      reviewStatus: independentlyVerified ? 'ready' : 'needs-review',
      planningStatus: independentlyVerified ? 'ready' : 'needs-review'
    }];
  });
  const reviewItems = assessedCards.flatMap(({ assessment }) => [
    ...(assessment.reviewItem && assessment.classification?.label !== 'nonfood' ? [assessment.reviewItem] : []),
    ...(assessment.offer?.planningStatus === 'needs-review'
      ? [{ ...assessment.offer, reasons: assessment.reasons }]
      : [])
  ]);
  const nonfoodCount = assessments.filter((item) => item.classification?.label === 'nonfood').length;
  const uncertainCount = assessments.filter((item) => item.classification?.label === 'uncertain').length;
  const unrecognizedCount = assessments.filter((item) => item.state === 'unrecognized').length;
  return {
    sourceMode: 'netto-official-prospect', sourceUrl: collected.viewerUrl, officialIssueUrl: collected.viewerUrl,
    issueId: collected.issuePath ?? null, edition: collected.issuePath ?? null, prospectVersion: collected.issuePath ?? null,
    issueValidityDates: collected.validFrom && collected.validUntil ? [collected.validFrom, collected.validUntil] : null,
    officialIssueIndexUrl: collected.issueIndexUrl, officialValidityText: collected.validityText,
    officialValidFrom: collected.validFrom, officialValidUntil: collected.validUntil,
    sourceStatus: collected.status, sourceCoverageStatus: collected.sourceCoverageStatus,
    expectedPageCount: collected.pagesExpected, loadedPageCount: collected.pagesRead, expectedCountKind: 'prospect-pages',
    expectedCount: collected.pagesExpected, loadedCardCount: collected.cards.length, targetReached: false,
    collectionMode: 'official-prospect', offerCategory: null, offerCategoryStatus: 'not-attempted', categoryScoped: false,
    locationStatus: collected.locationStatus, visibleLocation: collected.visibleAddress, expectedLocation: market.officialAddress,
    completenessStatus: 'incomplete', recognizedOfferCount: assessments.filter((item) => item.recognized).length,
    foodOfferCount: assessments.filter((item) => item.classification?.label === 'food').length, uncertainCount,
    rejectedCount: nonfoodCount, unrecognizedCount, reviewItemCount: reviewItems.length,
    reviewItemsTruncated: reviewItems.length > config.maxReviewItems,
    cardCountsByPdfPage: collected.cards.reduce((counts, card) => { counts[card.sourcePageNumber] = (counts[card.sourcePageNumber] ?? 0) + 1; return counts; }, {}),
    offers, reviewItems: reviewItems.slice(0, config.maxReviewItems), pdfSha256: collected.pdfSha256,
    timings: { sourceAndPdfMs: collected.retrievalMs, pdfCacheHit: collected.pdfCacheHit, pdfExtractionMs: collected.pdfExtractionMs, totalSourceMs: collected.totalMs, ocrMs: 0 },
    warnings: [
      `Offizieller Netto-Prospekt gelesen: ${collected.pagesRead}/${collected.pagesExpected} Seiten; ${collected.cards.length} räumliche Preisanker.`,
      `${collected.cards.filter((card) => card.bindingStatus === 'verified').length} Karten auf unabhängig abgeglichenen Seiten sind einzeln belegt; alle übrigen Karten bleiben needs-review und die Gesamtmarktabdeckung bleibt unvollständig.`
    ],
    errors: [], finishedAt: new Date().toISOString(), startedAt
  };
}

async function scanKauflandOfficialIndex(market, config, planningDate) {
  const collected = await collectKauflandOfficialProspect({
    viewerUrl: market.officialViewerUrl,
    flyerIdentifier: market.officialFlyerIdentifier,
    storeUrl: market.officialStoreUrl,
    expectedAddress: market.officialAddress,
    targetDate: planningDate
  });
  const fetchedAt = new Date().toISOString();
  const cardsById = new Map(collected.cards.map((card) => [card.cardId, card]));
  const attachPageProvenance = (entry) => {
    const card = cardsById.get(entry?.sourceId);
    if (!entry || !card) return entry;
    return {
      ...entry,
      evidence: {
        ...(entry.evidence ?? {}),
        source: {
          ...(entry.evidence?.source ?? {}),
          viewerPageNumber: card.viewerPageNumber,
          viewerPageUrl: card.viewerPageUrl,
          pdfPageNumber: card.pdfPageNumber
        }
      }
    };
  };
  const assessments = collected.cards.map((card) => assessOffer({
    cardId: card.cardId,
    name: card.name,
    text: [card.name, card.pdfText, card.pdfPriceText].filter(Boolean).join('\n'),
    priceText: card.pdfPriceText ?? '',
    packSizeText: card.pdfText ?? '',
    source: 'kaufland-official-prospect-index',
    sourceUrl: card.sourceUrl,
    // sourcePage is the navigable viewer URL. sourcePageNumber is the
    // physical PDF page; the viewer page number is retained in evidence.source.
    sourcePage: card.viewerPageUrl,
    sourcePageNumber: card.pdfPageNumber,
    marketLocationStatus: collected.locationStatus,
    imageProductStatus: 'not-required',
    validFrom: collected.flyer?.metadataStartDate ?? null,
    validUntil: collected.flyer?.metadataEndDate ?? null
  }, market, { ...config, categoryScopeActive: false, targetDate: planningDate }, fetchedAt));
  // DE4873 links can be emitted by the same official issue that is explicitly
  // bound to target store 5103. They are accepted only after the independent
  // target-store page is matched; otherwise every card remains review-only.
  const detailLinkStatuses = collected.cards.map((card) => kauflandDetailLinkStatus(card.detailUrl, collected.locationStatus));
  const detailLinksValidated = detailLinkStatuses.length > 0 && detailLinkStatuses.every((status) => status !== 'needs-review');
  const offers = assessments.map((item) => attachPageProvenance(item.offer)).filter(Boolean).map((offer) => {
    const evidenceSource = {
      ...(offer.evidence?.source ?? {}),
      detailLinkStore: 'DE4873',
      targetStore: '5103',
      status: detailLinksValidated ? 'validated-same-official-issue' : 'needs-review'
    };
    return detailLinksValidated ? {
      ...offer,
      marketLocationStatus: collected.locationStatus,
      evidence: { ...offer.evidence, source: evidenceSource }
    } : {
      ...offer,
      marketLocationStatus: collected.locationStatus,
      status: 'needs-review',
      reviewStatus: 'needs-review',
      planningStatus: 'needs-review',
      evidence: { ...offer.evidence, source: evidenceSource }
    };
  });
  const reviewItems = [
    ...offers,
    ...assessments.map((item) => attachPageProvenance(item.reviewItem)).filter((item) => item && item.classification?.label !== 'nonfood')
  ];
  const offerCountByPdfPage = offers.reduce((counts, offer) => {
    const pageNumber = offer?.sourcePageNumber ?? offer?.evidence?.source?.pdfPageNumber;
    if (Number.isInteger(pageNumber)) counts[pageNumber] = (counts[pageNumber] ?? 0) + 1;
    return counts;
  }, {});
  const nonfoodCount = assessments.filter((item) => item.classification?.label === 'nonfood').length;
  const base = {
    sourceMode: 'kaufland-official-index',
    sourceUrl: collected.flyer?.viewerUrl ?? market.officialViewerUrl ?? market.officialStoreUrl,
    officialIssueUrl: collected.flyer?.viewerUrl ?? null,
    prospectId: collected.flyer?.id ?? null,
    edition: collected.flyer?.flyerIdentifier ?? null, prospectVersion: collected.flyer?.flyerIdentifier ?? null,
    prospectTitle: collected.flyer?.title ?? null,
    issueValidityDates: collected.flyer ? [collected.flyer.metadataStartDate, collected.flyer.metadataEndDate] : null,
    pdfSha256: collected.pdfSha256 ?? null,
    sourceStatus: collected.status,
    collectionMode: 'official-prospect',
    offerCategory: null,
    offerCategoryStatus: 'not-attempted',
    categoryScoped: false,
    locationStatus: collected.locationStatus,
    visibleLocation: collected.visibleAddress ?? null,
    expectedLocation: market.officialAddress ?? market.location ?? config.location,
    expectedPageCount: null,
    loadedPageCount: collected.pages?.length ?? 0,
    expectedCountKind: 'official-viewer-page-index',
    expectedCount: null,
    loadedCardCount: collected.cards?.length ?? 0,
    targetReached: false,
    completenessStatus: collected.status === 'failed' ? 'failed' : 'incomplete',
    recognizedOfferCount: assessments.filter((item) => item.recognized).length,
    foodOfferCount: assessments.filter((item) => item.classification?.label === 'food').length,
    uncertainCount: assessments.filter((item) => item.classification?.label === 'uncertain').length,
    rejectedCount: nonfoodCount,
    unrecognizedCount: assessments.filter((item) => item.state === 'unrecognized').length,
    reviewItemCount: reviewItems.length,
    reviewItemsTruncated: reviewItems.length > config.maxReviewItems,
    offerCountByPdfPage,
    offers,
    reviewItems: reviewItems.slice(0, config.maxReviewItems),
    timings: { sourceAndPdfMs: collected.retrievalMs ?? null, totalSourceMs: collected.retrievalMs ?? null, pdfTextMs: collected.pdfExtractionMs ?? null, ocrMs: 0 },
    warnings: collected.status === 'not-available' ? [`Kein offizieller Kaufland-Prospekt für ${planningDate} verfügbar.`] : [
      ...(detailLinksValidated ? ['DE4873-Detail-Links stammen aus derselben offiziell auf DE5103 gebundenen Ausgabe; die Filialseite ist bestätigt.'] : ['Der offizielle Viewerindex enthält keine belegte Produkt-Preis-Zuordnung; Karten bleiben review-only.']),
      ...(collected.pdfTextStatus === 'available' ? [`PDF-Text ordnet ${offers.length} Karten räumlich Produkt, Packung und Preis zu.`] : []),
      ...(collected.pdfTextStatus === 'failed' ? ['Der offizielle Kaufland-PDF-Text konnte nicht gelesen werden; Karten bleiben ohne Preisbeleg review-only.'] : []),
      ...(collected.locationStatus === 'matched' ? [] : ['Die offizielle Filialseite konnte die Nürnberger Straße 12 nicht sichtbar bestätigen; Standortstatus bleibt unknown.']),
      ...(collected.promotionPageCount ? [`${collected.promotionPageCount} Promotionsseiten haben keinen strukturierten Produktkartenindex.`] : [])
    ],
    errors: []
  };
  if (collected.status === 'failed') base.errors = collected.errors ?? ['Kaufland-Viewerindex konnte nicht gelesen werden.'];
  return base;
}

async function scanLidlOfficialProspect(market, config, planningDate) {
  const startedAt = Date.now();
  const collected = await collectLidlOfficialProspect({
    indexUrl: market.officialProspectUrl,
    storeUrl: market.officialStoreUrl,
    expectedAddress: market.officialAddress,
    targetDate: planningDate
  });
  const base = {
    sourceMode: 'lidl-official-prospect',
    sourceStatus: collected.status,
    sourceUrl: collected.metadata?.apiUrl ?? market.officialProspectUrl,
    officialIssueUrl: collected.metadata?.issueUrl ?? null,
    issueValidityDates: collected.metadata ? [collected.metadata.validFrom, collected.metadata.validUntil] : [],
    expectedPageCount: collected.pagesExpected ?? null,
    loadedPageCount: collected.pagesRead ?? 0,
    sourceCoverageStatus: collected.status === 'available' ? 'pages-read-offers-not-verified' : collected.status,
    expectedCountKind: 'prospect-pages',
    expectedCount: collected.pagesExpected ?? null,
    loadedCardCount: 0,
    // Page counts do not establish a visible card target.  The full-feed
    // verifier must not treat prospect traversal as a card-target success.
    targetReached: false,
    locationStatus: collected.status === 'mismatch' ? 'mismatch' : resolveLidlOfferLocationStatus({
      storeLocationStatus: collected.locationStatus,
      prospectBranchBindingStatus: collected.metadata?.branchBindingStatus ?? 'unknown'
    }),
    visibleLocation: collected.visibleAddress ?? null,
    expectedLocation: market.officialAddress,
    pageUrl: collected.metadata?.issueUrl ?? null,
    collectionMode: 'official-prospect',
    offerCategory: null,
    offerCategoryStatus: 'not-attempted',
    categoryScoped: false,
    timings: {
      sourceAndPdfMs: collected.retrievalMs ?? null,
      pdfCacheHit: collected.pdfCacheHit ?? null,
      pdfSha256: collected.pdfSha256 ?? null,
      pdfDownloadMs: collected.pdfDownloadMs ?? null,
      sourceMetadataMs: collected.sourceMetadataMs ?? null,
      pdfExtractionMs: collected.pdfExtractionMs ?? null,
      hotspotFetchMs: 0,
      totalSourceMs: collected.totalMs ?? Date.now() - startedAt,
      ocrMs: 0
    }
  };
  if (collected.status === 'mismatch') {
    return {
      ...base, completenessStatus: 'failed', offers: [], reviewItems: [], reviewItemCount: 0,
      reviewItemsTruncated: false, recognizedOfferCount: 0, foodOfferCount: 0, uncertainCount: 0,
      rejectedCount: 0, unrecognizedCount: 0, warnings: [],
      errors: [`Die offizielle Lidl-Filialseite bestätigt nicht ${market.officialAddress}.`]
    };
  }
  if (collected.status === 'failed') {
    return {
      ...base, sourceStatus: 'failed', completenessStatus: 'failed', offers: [], reviewItems: [],
      reviewItemCount: 0, reviewItemsTruncated: false, recognizedOfferCount: 0, foodOfferCount: 0,
      uncertainCount: 0, rejectedCount: 0, unrecognizedCount: 0, warnings: [],
      errors: collected.errors ?? ['Der offizielle Lidl-Prospekt konnte nicht gelesen werden.']
    };
  }
  const available = collected.status === 'available';
  const segmentedPages = available ? collected.pages.map((page) => {
    const options = {
      validFrom: collected.metadata.validFrom,
      validUntil: collected.metadata.validUntil,
      pdfSha256: collected.pdfSha256
    };
    return {
      pageNumber: page.pageNumber,
      expectedFoodCount: getLidlManualReferenceFoodCardCount(collected.pdfSha256, page.pageNumber),
      ...extractLidlProspectPageCards(page, options)
    };
  }) : [];
  const segmentedCards = segmentedPages.flatMap((page) => page.cards);
  const unmatchedPrices = segmentedPages.flatMap((page) => page.unmatchedPrices.map((item) => ({ ...item, pageNumber: page.pageNumber })));
  const fetchedAt = new Date().toISOString();
  const cardAssessments = segmentedCards.map((card) => assessOffer({
    ...card,
    name: card.product,
    text: card.text,
    price: card.price,
    priceText: card.priceText,
    packSizeText: card.packSizeText,
    unitPriceText: card.unitPriceText,
    validity: card.couponPromotion
      ? { status: 'unknown', validFrom: null, validUntil: null, text: card.validityText }
      : { status: 'complete', validFrom: card.validFrom, validUntil: card.validUntil, text: `Prospektseite ${card.sourcePageNumber}: ${card.validFrom} bis ${card.validUntil}` },
    ...(card.couponPromotion ? { activationRequired: true, validityText: card.validityText } : {}),
    sourceUrl: `${collected.metadata.issueUrl}#page=${card.sourcePageNumber}`,
    source: 'lidl-official-prospect',
    // Keep the page/card provenance split: sourcePage is a navigable page URL;
    // the printed page and card identity remain in sourcePageNumber/sourceId.
    sourcePage: `${collected.metadata.issueUrl}#page=${card.sourcePageNumber}`,
    cardId: card.cardId
  }, market, { ...config, targetDate: planningDate, categoryScopeActive: false }, fetchedAt));
  const foodAssessments = cardAssessments.filter((item) => item.classification?.label !== 'nonfood');
  const offers = foodAssessments.map((item) => item.offer).filter(Boolean).map((offer) => {
    const card = segmentedCards.find((candidate) => candidate.cardId === offer.sourceId);
    const cardLoyaltyPrice = Number.isFinite(card?.loyaltyPrice)
      && Number.isFinite(offer.price)
      && card.loyaltyPrice < offer.price
      ? card.loyaltyPrice
      : null;
    return {
      ...offer,
      ...(cardLoyaltyPrice != null ? {
        loyaltyPrice: cardLoyaltyPrice,
        loyaltyProgram: card.loyaltyProgram,
        loyaltyActivationRequired: false,
        evidence: { ...offer.evidence, price: { ...offer.evidence?.price, loyaltyPrice: cardLoyaltyPrice, loyaltyProgram: card.loyaltyProgram } }
      } : {}),
      // The national prospect is not assigned to a branch, even when the
      // independently checked store page matches the configured address.
      marketLocationStatus: base.locationStatus,
      status: 'needs-review',
      reviewStatus: 'needs-review',
      planningStatus: 'needs-review'
    };
  });
  const reviewItems = foodAssessments.map((item) => {
    const reviewItem = item.offer
      ? offers.find((offer) => offer.sourceId === item.offer.sourceId) ?? item.reviewItem
      : item.reviewItem;
    const card = segmentedCards.find((candidate) => candidate.cardId === reviewItem?.sourceId);
    const cardLoyaltyPrice = Number.isFinite(card?.loyaltyPrice)
      && Number.isFinite(reviewItem?.price)
      && card.loyaltyPrice < reviewItem.price
      ? card.loyaltyPrice
      : null;
    return reviewItem && cardLoyaltyPrice != null
      ? { ...reviewItem, loyaltyPrice: cardLoyaltyPrice, loyaltyProgram: card.loyaltyProgram, loyaltyActivationRequired: false }
      : reviewItem;
  }).filter(Boolean);
  reviewItems.push(...unmatchedPrices.map((item) => ({
    market: market.label,
    sourceUrl: `${collected.metadata.issueUrl}#page=${item.pageNumber}`,
    sourcePageNumber: item.pageNumber,
    source: 'lidl-official-prospect',
    evidence: { price: { visibleText: item.text, currentPrice: null } },
    state: 'needs-review',
    reasons: ['Preisanker liegt außerhalb aller dokumentierten Angebotskartenfelder.']
  })));
  const nonfoodCount = cardAssessments.filter((item) => item.classification?.label === 'nonfood' || item.state === 'rejected').length;
  const uncertainCount = foodAssessments.filter((item) => item.classification?.label === 'uncertain').length;
  const unrecognizedCount = foodAssessments.filter((item) => item.state === 'unrecognized').length;
  const reviewLimit = Math.max(config.maxReviewItems, segmentedCards.length + unmatchedPrices.length);
  const referencePages = segmentedPages.filter((page) => page.expectedFoodCount != null);
  const referenceRecognized = referencePages.reduce((sum, page) => sum + cardAssessments.filter((assessment) =>
    assessment.offer?.sourcePageNumber === page.pageNumber && assessment.classification?.label === 'food' && assessment.recognized).length, 0);
  return {
    ...base,
    completenessStatus: 'incomplete',
    loadedCardCount: segmentedCards.length,
    expectedOfferCardCount: null,
    layoutDetectedPageCount: segmentedPages.filter((page) => page.status === 'grid-detected').length,
    auditedEmptyPageCount: segmentedPages.filter((page) => page.status === 'audited-empty').length,
    unknownLayoutPageCount: segmentedPages.filter((page) => page.status === 'unknown-layout').length,
    manualReferencePageCount: referencePages.length,
    manualReferenceExpectedFoodCardCount: referencePages.reduce((sum, page) => sum + page.expectedFoodCount, 0),
    manualReferenceRecognizedFoodCardCount: referenceRecognized,
    recognizedOfferCount: foodAssessments.filter((item) => item.recognized).length,
    foodOfferCount: foodAssessments.filter((item) => item.classification?.label === 'food').length,
    uncertainCount,
    rejectedCount: nonfoodCount,
    unrecognizedCount,
    reviewItemCount: reviewItems.length,
    reviewItemsTruncated: reviewItems.length > reviewLimit,
    offers,
    reviewItems: reviewItems.slice(0, reviewLimit),
    warnings: [
      ...(collected.status === 'not-available' ? [`Kein offizieller Lidl-Aktionsprospekt für ${planningDate} verfügbar.`] : []),
      ...(available ? [`Prospektseiten vollständig gelesen (${collected.pagesRead}/${collected.pagesExpected}); eine seitenzahlunabhängige Layoutsuche fand auf ${segmentedPages.filter((page) => page.status === 'grid-detected').length} Seiten regelmäßige Preis-/Kartengitter mit ${segmentedCards.length} Kartenfeldern. ${segmentedPages.filter((page) => page.status === 'audited-empty').length} Seiten sind für diese PDF-Version unabhängig als Food-Angebotsseiten ausgeschlossen; ${segmentedPages.filter((page) => page.status === 'unknown-layout').length} Seiten haben ein unbekanntes oder unregelmäßiges Layout und bleiben prüfpflichtig. Seitenabdeckung ist kein Nachweis vollständiger Angebotsabdeckung.`] : []),
      ...(available && segmentedPages.some((page) => page.status === 'coupon-cards-review') ? [
        `Couponseiten mit Review-Karten: ${segmentedPages.filter((page) => page.status === 'coupon-cards-review').map((page) => `S. ${page.pageNumber} (${page.cards.length} Karten; Preis und Coupon-Gültigkeit nicht vollständig gedruckt)`).join(', ')}. Diese Karten werden nicht als Festpreisangebote ausgegeben.`
      ] : []),
      ...segmentedPages.filter((page) => page.cards.length && page.expectedFoodCount != null).map((page) => {
        const pageAssessments = cardAssessments.filter((assessment) => assessment.offer?.sourcePageNumber === page.pageNumber
          || assessment.reviewItem?.sourcePageNumber === page.pageNumber);
        const foodCandidates = pageAssessments.filter((item) => item.classification?.label !== 'nonfood');
        const excludedCount = pageAssessments.length - foodCandidates.length;
        return `Seite ${page.pageNumber}: ${foodCandidates.filter((item) => item.recognized).length}/${page.expectedFoodCount} manuell erwartete Lebensmittel-/Getränkekarten erkannt; ${excludedCount} Nonfood-/Tierfutter-Nachbarkarten ausgeschlossen.`;
      }),
      ...(available && segmentedPages.some((page) => page.status === 'unknown-layout') ? [
        `Unbekannte Lidl-Layouts: ${segmentedPages.filter((page) => page.status === 'unknown-layout').map((page) => `S. ${page.pageNumber} (${page.reason})`).join(', ')}.`
      ] : []),
      ...(unmatchedPrices.length ? [`Die segmentierten Prospektseiten enthalten ${unmatchedPrices.length} Preisanker außerhalb der bekannten Kartenfelder; diese bleiben ungeordnet.`] : []),
      ...(available && collected.textPageCount !== collected.pagesExpected ? [`PDF-Text ist nur auf ${collected.textPageCount}/${collected.pagesExpected} Seiten verfügbar; lokale OCR-/Layoutprüfung erforderlich.`] : []),
      ...(available && collected.metadata?.regions?.some((region) => region.code === '0') ? ['Die Prospektmetadaten nennen Regioncode 0; eine gesonderte Zuordnung dieser Ausgabe zur Ziel-Filiale ist nicht belegt.'] : [])
    ],
    errors: []
  };
}
export async function runParser(configInput, { outputPath = null, marketKey = null, headed = false, debugProspect = false, debugSpread = null, targetDate = null } = {}) {
  const planningDate = targetDate == null ? resolvePlanningDate() : parseTargetDate(targetDate);
  if (!planningDate) throw new Error('--date muss ein gültiges Datum im Format YYYY-MM-DD sein.');
  const config = mergeConfig({ ...configInput, targetDate: planningDate });
  assertSafeOutputTarget(config, outputPath, marketKey);
  if (debugSpread != null && (!Number.isInteger(debugSpread) || debugSpread < 1 || debugSpread % 2 === 0)) {
    throw new Error('--debug-spread muss die ungerade Startseite eines Spreads sein (z. B. 41).');
  }
  const { chromium } = await import('playwright');
  const selectedMarkets = config.markets.filter((market) => !marketKey || market.key === marketKey);
  let browser = null;
  const getBrowser = async () => {
    if (browser) return browser;
    browser = await chromium.launch({
      headless: !headed,
      ...(process.env.KAUFDA_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.KAUFDA_CHROMIUM_EXECUTABLE_PATH } : {})
    });
    return browser;
  };
  const results = [];
  try {
    for (const market of config.markets) {
      if (marketKey && market.key !== marketKey) continue;
      const startedAt = new Date().toISOString();
      const result = buildMarketResult(market, config, startedAt);
      if (market.sourceMode === 'aldi-official-prospect') {
        try {
          const scan = await scanAldiOfficialProspect(market, config, planningDate);
          Object.assign(result, await fallbackUnavailableOfficialScan({
            getBrowser, market, config, planningDate, scan, primaryUrl: market.officialProspectUrl
          }));
        } catch (error) {
          const officialError = error instanceof Error ? error.message : String(error);
          try {
            const fallback = await tryKaufdaFallback(getBrowser, market, config, planningDate);
            if (!fallback) throw new Error('Kein KaufDA-Fallback konfiguriert.');
            Object.assign(result, fallback, {
              sourceProvenance: {
                primary: { sourceMode: market.sourceMode, sourceUrl: market.officialProspectUrl, status: 'failed', error: officialError },
                fallback: { sourceMode: 'kaufda-fallback', sourceUrl: fallback.sourceUrl, status: fallback.sourceStatus }
              },
              warnings: [`Offizielle ALDI-Quelle fehlgeschlagen; KaufDA wurde als gekennzeichneter Fallback verwendet: ${officialError}`, ...(fallback.warnings ?? [])],
              errors: fallback.errors ?? []
            });
          } catch (fallbackError) {
            result.sourceMode = market.sourceMode;
            result.sourceStatus = 'failed';
            result.completenessStatus = 'failed';
            result.sourceProvenance = { primary: { sourceMode: market.sourceMode, sourceUrl: market.officialProspectUrl, status: 'failed', error: officialError }, fallback: { sourceMode: 'kaufda-fallback', status: 'failed', error: fallbackError instanceof Error ? fallbackError.message : String(fallbackError) } };
            result.errors.push(`Offizielle ALDI-Quelle: ${officialError}`, `KaufDA-Fallback: ${fallbackError instanceof Error ? fallbackError.message : String(fallbackError)}`);
          }
        }
        result.finishedAt = new Date().toISOString();
        results.push(normalizeSourceProvenance(result, market));
        continue;
      }
      if (market.sourceMode === 'edeka-official-offers') {
        try {
          const scan = await scanEdekaOfficialOffers(market, config, planningDate);
          Object.assign(result, await fallbackUnavailableOfficialScan({
            getBrowser, market, config, planningDate, scan, primaryUrl: market.officialMarketUrl
          }));
        } catch (error) {
          const officialError = error instanceof Error ? error.message : String(error);
          try {
            const fallback = await tryKaufdaFallback(getBrowser, market, config, planningDate);
            if (!fallback) throw new Error('Kein KaufDA-Fallback konfiguriert.');
            Object.assign(result, fallback, {
              sourceProvenance: {
                primary: { sourceMode: market.sourceMode, sourceUrl: market.officialMarketUrl, status: 'failed', error: officialError },
                fallback: { sourceMode: 'kaufda-fallback', sourceUrl: fallback.sourceUrl, status: fallback.sourceStatus }
              },
              warnings: [`Offizielle EDEKA-Quelle fehlgeschlagen; KaufDA wurde als gekennzeichneter Fallback verwendet: ${officialError}`, ...(fallback.warnings ?? [])],
              errors: fallback.errors ?? []
            });
          } catch (fallbackError) {
            result.sourceMode = market.sourceMode;
            result.sourceStatus = 'failed';
            result.completenessStatus = 'failed';
            result.sourceProvenance = { primary: { sourceMode: market.sourceMode, sourceUrl: market.officialMarketUrl, status: 'failed', error: officialError }, fallback: { sourceMode: 'kaufda-fallback', status: 'failed', error: fallbackError instanceof Error ? fallbackError.message : String(fallbackError) } };
            result.errors.push(`Offizielle EDEKA-Quelle: ${officialError}`, `KaufDA-Fallback: ${fallbackError instanceof Error ? fallbackError.message : String(fallbackError)}`);
          }
        }
        result.finishedAt = new Date().toISOString();
        results.push(normalizeSourceProvenance(result, market));
        continue;
      }
      if (market.sourceMode === 'kaufland-official-index') {
        try { Object.assign(result, await scanKauflandOfficialIndex(market, config, planningDate)); }
        catch (error) { result.sourceMode = market.sourceMode; result.sourceUrl = market.officialViewerUrl ?? market.officialStoreUrl ?? null; result.sourceStatus = 'failed'; result.completenessStatus = 'failed'; result.errors.push(error instanceof Error ? error.message : String(error)); }
        result.finishedAt = new Date().toISOString(); results.push(normalizeSourceProvenance(result, market)); continue;
      }
      if (market.sourceMode === 'lidl-official-prospect') {
        try { Object.assign(result, await scanLidlOfficialProspect(market, config, planningDate)); }
        catch (error) { result.sourceMode = market.sourceMode; result.sourceStatus = 'failed'; result.completenessStatus = 'failed'; result.errors.push(error instanceof Error ? error.message : String(error)); }
        result.finishedAt = new Date().toISOString(); results.push(normalizeSourceProvenance(result, market)); continue;
      }
      if (market.sourceMode === 'netto-official-prospect') {
        const primarySourceUrl = nettoRoutingIndexUrl(planningDate) ?? market.officialStoreUrl ?? null;
        try {
          const scan = await scanNettoOfficialProspect(market, config, planningDate);
          Object.assign(result, await fallbackUnavailableOfficialScan({ getBrowser, market, config, planningDate, scan, primaryUrl: primarySourceUrl }));
        } catch (error) {
          const officialError = error instanceof Error ? error.message : String(error);
          try {
            const fallback = await tryKaufdaFallback(getBrowser, market, config, planningDate);
            if (!fallback) throw new Error('Kein KaufDA-Fallback konfiguriert.');
            Object.assign(result, fallback, { sourceProvenance: { primary: { sourceMode: market.sourceMode, sourceUrl: primarySourceUrl, status: 'failed', error: officialError }, fallback: { sourceMode: 'kaufda-fallback', sourceUrl: fallback.sourceUrl, status: fallback.sourceStatus } }, warnings: [`Offizielle Netto-Quelle fehlgeschlagen; KaufDA wurde als gekennzeichneter Fallback verwendet: ${officialError}`, ...(fallback.warnings ?? [])], errors: fallback.errors ?? [] });
          } catch (fallbackError) {
            result.sourceMode = market.sourceMode; result.sourceUrl = primarySourceUrl; result.sourceStatus = 'failed'; result.completenessStatus = 'failed';
            result.sourceProvenance = { primary: { sourceMode: market.sourceMode, sourceUrl: primarySourceUrl, status: 'failed', error: officialError }, fallback: { sourceMode: 'kaufda-fallback', status: 'failed', error: fallbackError instanceof Error ? fallbackError.message : String(fallbackError) } };
            result.errors.push(`Offizielle Netto-Quelle: ${officialError}`, `KaufDA-Fallback: ${fallbackError instanceof Error ? fallbackError.message : String(fallbackError)}`);
          }
        }
        result.finishedAt = new Date().toISOString(); results.push(normalizeSourceProvenance(result, market)); continue;
      }
      if (!market.url) {
        result.errors.push('Keine KaufDA-URL konfiguriert.');
        result.finishedAt = new Date().toISOString();
        results.push(normalizeSourceProvenance(result, market));
        continue;
      }
      const browserForMarket = await getBrowser();
      const context = await browserForMarket.newContext(buildBrowserContextOptions(config, market));
      const page = await context.newPage();
      try {
        await page.goto(market.url, { waitUntil: 'domcontentloaded', timeout: market.navigationTimeoutMs ?? 90000 });
        await page.waitForTimeout(market.initialWaitMs ?? 3500);
        const initialPageFailure = kaufdaPageFailure(page.url());
        if (initialPageFailure) throw new Error(initialPageFailure);
        let expectedCountHint = null;
        let expectedCountKindHint = null;
        const rememberExpectedCount = async () => {
          const bodyText = await page.locator('body').innerText().catch(() => '');
          const measurement = parseOfferCountDetails(bodyText);
          if (measurement.kind === 'prospect-pages') {
            expectedCountHint = measurement.count;
            expectedCountKindHint = measurement.kind;
          } else {
            expectedCountHint ??= measurement.count;
            expectedCountKindHint ??= measurement.kind;
          }
        };
        const activateOffersTab = async () => {
          await rememberExpectedCount();
          const offersTab = page.getByRole('tab', { name: /^Angebote$/i }).first();
          const fallbackTab = page.getByRole('button', { name: /^Angebote\s*(?:\(|\d|$)/i }).first();
          const tab = (await offersTab.count()) ? offersTab : fallbackTab;
          if (!await tab.count()) return false;
          await tab.click();
          await page.waitForTimeout(market.afterOffersTabWaitMs ?? 2500);
          return true;
        };
        const activateProspectTab = async () => {
          const tab = page.getByRole('tab', { name: /^Prospekt$/i }).first();
          const fallback = page.getByRole('button', { name: /^Prospekt(?:\s|$)/i }).first();
          const selected = (await tab.count()) ? tab : fallback;
          if (!await selected.count()) return false;
          await selected.click();
          await page.waitForTimeout(market.afterProspectTabWaitMs ?? 2000);
          return true;
        };
        if (/\/search(?:[/?]|$)/i.test(page.url())) {
          const marketResults = page.getByRole('listitem').filter({ hasText: market.store ?? market.label ?? market.key });
          const marketResultCount = await marketResults.count();
          if (!marketResultCount) throw new Error(`Kein KaufDA-Suchergebnis für „${market.store ?? market.label ?? market.key}“ gefunden; aktuelle Seite: ${page.url()}`);
          let selectedIndex = 0;
          const candidateTexts = [];
          const nettoMarket = isNettoMarket(market);
          for (let index = 0; index < marketResultCount; index += 1) {
            const result = marketResults.nth(index);
            const text = await result.innerText().catch(() => '');
            const candidate = { text };
            if (nettoMarket) candidate.imageLabels = await result.locator('img').evaluateAll((images) => images.map((image) => ({ alt: image.getAttribute('alt') ?? '', title: image.getAttribute('title') ?? '' }))).catch(() => []);
            candidateTexts.push(candidate);
          }
          if (nettoMarket) {
            const selection = selectNettoMarketResult(candidateTexts, { referenceDate: new Date(), targetDate: planningDate, foodTerms: [...config.classification.foodTerms, ...(market.includeTerms ?? [])], excludeTerms: config.excludeTerms, nonFoodTerms: config.classification.nonFoodTerms });
            if (selection.index == null) {
              const reason = selection.reason === 'ambiguous-current-offer-evidence' ? 'Mehrere aktuell gültige Netto-Angebotskacheln sind gleich plausibel.' : 'Kein aktuell gültiger Netto-Treffer mit eindeutigem Angebots- oder Lebensmittelbeleg gefunden.';
              throw new Error(`${reason} Es wurde kein Treffer geöffnet.`);
            }
            selectedIndex = selection.index;
          } else {
            let selectedScore = Number.NEGATIVE_INFINITY;
            for (let index = 0; index < candidateTexts.length; index += 1) {
              const candidateScore = scoreKaufdaMarketResult(candidateTexts[index].text, { referenceDate: new Date(), targetDate: planningDate });
              if (candidateScore > selectedScore) { selectedIndex = index; selectedScore = candidateScore; }
            }
          }
          await marketResults.nth(selectedIndex).click();
          await page.waitForTimeout(market.afterMarketClickWaitMs ?? 5000);
        }
        if (market.sourceMode === 'aldi-official-prospect') {
          const snapshot = await readKaufdaSnapshot(page, market);
          const visibleLocation = snapshot.locationText ?? null;
          const locationStatus = matchVisibleLocation(visibleLocation, market.location ?? config.location);
          if (locationStatus === 'mismatch') {
            Object.assign(result, {
              sourceMode: market.sourceMode,
              sourceStatus: 'failed',
              visibleLocation,
              locationStatus,
              completenessStatus: 'failed',
              errors: ['Der sichtbare KaufDA-Standort passt nicht zu ALDI SÜD Zellingen; offizielle Angebote wurden nicht übernommen.']
            });
          } else {
            const scan = await scanAldiOfficialProspect(page, market, config, planningDate, locationStatus, visibleLocation);
            Object.assign(result, scan);
          }
          result.finishedAt = new Date().toISOString();
          results.push(normalizeSourceProvenance(result, market));
          continue;
        }
        const selectedPageFailure = kaufdaPageFailure(page.url());
        if (selectedPageFailure) throw new Error(selectedPageFailure);
        let scan;
        if (market.collectionMode === 'prospect') {
          if (!await activateProspectTab()) throw new Error('Kaufland-Prospektansicht war im ausgewählten Markt nicht sichtbar.');
          const debugScreenshotPath = debugSpread == null
            ? null
            : path.resolve('generated', 'parts', 'debug', `${slug(market.key)}-spread-${debugSpread}-${debugSpread + 1}.png`);
          scan = await collectProspectOffersFromPage(page, market, config, { debugProspect, debugSpread, debugScreenshotPath });
          scan.offerCategory = null;
          scan.offerCategoryStatus = 'not-attempted';
          scan.collectionMode = 'prospect';
        } else {
          await activateOffersTab();
          const categoryScan = await activateOfferCategory(page, market, config);
          const pageConfig = {
            ...config,
            categoryScopeActive: categoryScan.status === 'selected'
          };
          scan = await collectOffersFromPage(page, market, pageConfig, expectedCountHint, expectedCountKindHint);
          scan.offerCategory = categoryScan.label;
          scan.offerCategoryStatus = categoryScan.status;
          scan.categoryScoped = pageConfig.categoryScopeActive;
          scan.collectionMode = 'tiles';
          if (categoryScan.status === 'unavailable') {
            scan.warnings.push(`KaufDA-Kategorie „${categoryScan.label}“ war in dieser Ansicht nicht verfügbar; die Lebensmittelklassifikation bleibt als Sicherheitsfilter aktiv.`);
          } else if (categoryScan.status === 'failed') {
            scan.warnings.push(`KaufDA-Kategorie „${categoryScan.label}“ konnte nicht ausgewählt werden: ${categoryScan.error}`);
          }
        }
        Object.assign(result, scan);
        result.finishedAt = new Date().toISOString();
        results.push(normalizeSourceProvenance(result, market));
      } catch (error) {
        if (market.sourceMode === 'aldi-official-prospect') result.sourceStatus = 'failed';
        result.errors.push(error instanceof Error ? error.message : String(error));
        result.finishedAt = new Date().toISOString();
        results.push(normalizeSourceProvenance(result, market));
      } finally {
        await context.close();
      }
    }
  } finally {
    await browser?.close();
  }

  const offers = dedupeOffers(results.flatMap((result) => result.offers ?? []));
  const document = buildOffersDocument({ config, results, offers });
  if (outputPath) {
    const validation = marketKey
      ? validateOutputDocument(document, { allowEmptyOffers: true, targetDate: planningDate })
      : validateFullOutputDocument(document, config, planningDate);
    if (!validation.valid) throw new Error(`Angebotsdatei wird wegen fehlgeschlagener Markt-/Feed-Prüfung nicht geschrieben: ${validation.errors.join('; ')}`);
    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, `${JSON.stringify(document, null, 2)}\n`, 'utf8');
  }
  return document;
}

function failedMarketResult(result) {
  return result.completenessStatus === 'failed' || (Array.isArray(result.errors) && result.errors.length > 0) || Boolean(result.error);
}

function publishedMarketResult(result) {
  const { offers: _offers, reviewItems: _reviewItems, ...metadata } = result;
  if (!failedMarketResult(result)) {
    const provenance = result.sourceProvenance && Object.fromEntries(Object.entries(result.sourceProvenance).map(([key, source]) => {
      if (!['failed', 'not-available'].includes(source?.status)) return [key, source];
      return [key, { sourceMode: source.sourceMode, status: source.status, error: 'Quellenprüfung fehlgeschlagen.' }];
    }));
    return {
      ...metadata,
      ...(provenance ? { sourceProvenance: provenance } : {}),
      ...(Array.isArray(result.warnings) ? { warnings: result.warnings.length ? ['Marktabdeckung oder Quelle prüfen.'] : [] } : {})
    };
  }
  // Failed source diagnostics may contain URLs, credentials or arbitrary page text.
  // Publish only the configured identity and the failure state.
  return {
    market: result.market,
    marketKey: result.marketKey,
    store: result.store,
    location: result.location,
    locationStatus: result.locationStatus,
    completenessStatus: 'failed',
    sourceStatus: 'failed',
    errors: ['Marktprüfung fehlgeschlagen; Details stehen im lokalen Prüfbericht.'],
    warnings: []
  };
}

export function buildOffersDocument({ config: configInput, results = [], offers = [], fetchedAt = new Date().toISOString() }) {
  const config = mergeConfig(configInput);
  const reviewResults = results.filter((result) => !failedMarketResult(result));
  const normalizedOffers = dedupeOffers(offers).map(selectPublishedOffer);
  const marketCount = results.length;
  const presentMarketKeys = new Set(results.map((result) => result.marketKey).filter(Boolean));
  const missingMarketKeys = config.markets.map((market) => market.key).filter((key) => !presentMarketKeys.has(key));
  const expectedMarketCount = Math.max(config.markets.length, presentMarketKeys.size);
  const incompleteResultCount = results.filter((result) => result.completenessStatus !== 'complete').length;
  const errorCount = results.filter((result) => (result.errors?.length ?? (result.error ? 1 : 0)) > 0).length;
  const incompleteMarketCount = incompleteResultCount + missingMarketKeys.length;
  const successfulResultCount = results.filter((result) => !(result.errors?.length ?? (result.error ? 1 : 0)) && result.completenessStatus !== 'failed').length;
  const summary = {
    marketCount,
    expectedMarketCount,
    missingMarketCount: missingMarketKeys.length,
    missingMarketKeys,
    marketSuccessCount: successfulResultCount,
    recognizedOfferCount: results.reduce((sum, result) => sum + (result.recognizedOfferCount ?? result.recognizedCount ?? 0), 0),
    foodOfferCount: normalizedOffers.length,
    categoryOfferCount: normalizedOffers.length,
    offerScope: results.some((result) => result.categoryScoped === true) ? 'selected-category' : 'food-classification',
    uncertainCount: results.reduce((sum, result) => sum + (result.uncertainCount ?? 0), 0),
    rejectedCount: results.reduce((sum, result) => sum + (result.rejectedCount ?? 0), 0),
    unrecognizedCount: results.reduce((sum, result) => sum + (result.unrecognizedCount ?? 0), 0),
    targetCardCount: results.reduce((sum, result) => sum + (result.expectedCardCount ?? (result.expectedCountKind === 'cards' ? result.expectedCount ?? 0 : 0)), 0),
    targetPageCount: results.reduce((sum, result) => sum + (result.expectedPageCount ?? 0), 0),
    loadedCardCount: results.reduce((sum, result) => sum + (result.loadedCardCount ?? 0), 0),
    targetReachedCount: results.filter((result) => result.targetReached === true).length,
    incompleteMarketCount,
    errorCount,
    completenessStatus: successfulResultCount === 0 ? 'failed' : incompleteMarketCount ? 'incomplete' : 'complete',
    planningReadyOfferCount: normalizedOffers.filter((offer) => offer.planningStatus === 'ready').length,
    planningReviewOfferCount: normalizedOffers.filter((offer) => offer.planningStatus !== 'ready').length,
    reviewItemCount: reviewResults.reduce((sum, result) => sum + (result.reviewItemCount ?? result.reviewItems?.length ?? 0), 0),
    reviewItemsTruncated: reviewResults.some((result) => result.reviewItemsTruncated === true)
      || reviewResults.reduce((sum, result) => sum + (result.reviewItemCount ?? result.reviewItems?.length ?? 0), 0) > config.maxReviewItems,
    planningCompletenessStatus: incompleteMarketCount > 0
      ? 'partial'
      : normalizedOffers.length
        ? normalizedOffers.every((offer) => offer.planningStatus === 'ready') ? 'complete' : 'partial'
        : 'empty'
  };
  return {
    schemaVersion: SCHEMA_VERSION,
    contractVersion: PWA_CONTRACT_VERSION,
    parser: { name: 'kaufda-parser', version: VERSION },
    fetchedAt,
    location: config.location,
    summary,
    markets: results.map(publishedMarketResult),
    reviewItems: reviewResults.flatMap((result) => result.reviewItems ?? []).slice(0, config.maxReviewItems),
    offers: normalizedOffers
  };
}

export function mergeMarketDocuments(configInput, documents = [], targetDate = null, { requireFreshFetchedAt = false } = {}) {
  const planningDate = targetDate == null ? resolvePlanningDate() : parseTargetDate(targetDate);
  if (!planningDate) throw new Error('--date muss ein gültiges Datum im Format YYYY-MM-DD sein.');
  const config = mergeConfig({ ...configInput, targetDate: planningDate });
  if (!documents.length) throw new Error('Keine erfolgreich geprüfte Marktdatei vorhanden; der letzte veröffentlichte Feed bleibt erhalten.');
  if (documents.length > config.markets.length) throw new Error(`Erwartet wurden höchstens ${config.markets.length} Marktdateien, erhalten wurden ${documents.length}.`);
  const configuredKeys = new Set(config.markets.map((market) => market.key));
  const documentsByMarket = new Map();
  documents.forEach((document, index) => {
    const validation = validateOutputDocument(document, { allowEmptyOffers: true, targetDate: planningDate, requireFreshFetchedAt });
    if (!validation.valid) {
      throw new Error(`Marktdatei ${index + 1} ist ungültig: ${validation.errors.join('; ')}`);
    }
    if (document.markets.length !== 1) {
      throw new Error(`Marktdatei ${index + 1} muss genau einen Markt enthalten.`);
    }
    const marketKey = document.markets[0].marketKey;
    if (!configuredKeys.has(marketKey)) throw new Error(`Unbekannter Markt in Marktdatei ${index + 1}: ${marketKey ?? 'ohne Schlüssel'}.`);
    if (documentsByMarket.has(marketKey)) throw new Error(`Doppelte Marktdatei für ${marketKey}.`);
    documentsByMarket.set(marketKey, document);
  });

  const results = config.markets.filter((configuredMarket) => documentsByMarket.has(configuredMarket.key)).map((configuredMarket) => {
    const document = documentsByMarket.get(configuredMarket.key);
    return {
      ...document.markets[0],
      offers: document.offers,
      reviewItems: document.reviewItems ?? []
    };
  });
  const merged = buildOffersDocument({
    config,
    results,
    offers: results.flatMap((result) => result.offers),
    fetchedAt: new Date().toISOString()
  });
  const validation = validateFullOutputDocument(merged, config, planningDate, { requireFreshFetchedAt });
  if (!validation.valid) throw new Error(`Zusammengeführter Gesamtfeed ist ungültig: ${validation.errors.join('; ')}`);
  if (!hasPublishableFoodOffer(merged, planningDate)) {
    throw new Error('Gesamtfeed enthält kein validiertes Lebensmittelangebot; der bisherige Feed bleibt erhalten.');
  }
  return merged;
}

export function validateConfig(configInput) {
  const config = mergeConfig(configInput);
  const errors = [];
  if (!config.location.city && !config.location.zip) errors.push('location.city oder location.zip fehlt');
  if (!config.markets.length) errors.push('Mindestens ein Markt fehlt');
  const seenKeys = new Set();
  config.markets.forEach((market, index) => {
    if (!market.key && !market.store) errors.push(`markets[${index}].key oder store fehlt`);
    if (!market.url) errors.push(`markets[${index}].url fehlt`);
    else if (!/^https:\/\/(?:www\.)?kaufda\.de\//i.test(market.url)) errors.push(`markets[${index}].url muss auf eine öffentliche KaufDA-Seite zeigen`);
    if (market.key && seenKeys.has(market.key)) errors.push(`markets[${index}].key ist doppelt: ${market.key}`);
    if (market.key) seenKeys.add(market.key);
    const collectionMode = market.collectionMode ?? 'tiles';
    const isKaufland = /kaufland/i.test(`${market.key ?? ''} ${market.store ?? ''} ${market.label ?? ''}`);
    if (!['tiles', 'prospect', 'official-prospect', 'official-offers'].includes(collectionMode)) errors.push(`markets[${index}].collectionMode ist nicht zulässig`);
    if (collectionMode === 'prospect' && !isKaufland) errors.push(`markets[${index}].collectionMode=prospect ist derzeit nur für Kaufland freigegeben`);
    const isAldiSued = market.key === 'Aldi-Sued-Zellingen';
    const isEdeka = market.key === 'Edeka-Zellingen';
    const isLidl = market.key === 'Lidl-Zellingen';
    const isNetto = market.key === 'Netto-Thuengersheim';
    if (market.sourceMode && !((market.sourceMode === 'aldi-official-prospect' && isAldiSued)
        || (market.sourceMode === 'edeka-official-offers' && isEdeka)
        || (market.sourceMode === 'kaufland-official-index' && isKaufland)
        || (market.sourceMode === 'lidl-official-prospect' && isLidl)
        || (market.sourceMode === 'netto-official-prospect' && isNetto))) errors.push(`markets[${index}].sourceMode ist für diesen Markt nicht freigegeben`);
    if (market.sourceMode === 'aldi-official-prospect' && !isAldiOfficialUrl(market.officialProspectUrl)) errors.push(`markets[${index}].officialProspectUrl muss auf die offizielle ALDI-SÜD-Prospektseite zeigen`);
    if (market.sourceMode === 'edeka-official-offers' && (!isEdekaOfficialUrl(market.officialMarketUrl)
        || !/^\d{6,8}$/.test(String(market.officialStoreId ?? '')) || !market.officialAddress)) {
      errors.push(`markets[${index}] benötigt für edeka-official-offers eine offizielle Markt-ID, URL und Filialadresse`);
    }
    if (market.sourceMode === 'kaufland-official-index'
        && ((market.officialViewerUrl && !isKauflandOfficialViewerUrl(market.officialViewerUrl, market.officialFlyerIdentifier))
          || (market.officialFlyerIdentifier && !/^DE_de_KDZ1_5103_D\d+(?:-P)?$/.test(market.officialFlyerIdentifier))
          || market.officialStoreId !== '5103'
          || !/^https:\/\/filiale\.kaufland\.de\/service\/filiale\/wuerzburg-grombuehl-5103\.html$/i.test(String(market.officialStoreUrl ?? ''))
          || !/Nürnberger Straße 12/i.test(String(market.officialAddress
            ?? market.location?.address
            ?? `${market.location?.street ?? ''} ${market.location?.streetNumber ?? ''}`)))) {
      errors.push(`markets[${index}] benötigt für kaufland-official-index den verifizierten Prospektviewer 5103 und die Zieladresse Nürnberger Straße 12`);
    }
    if (market.sourceMode === 'lidl-official-prospect' && (!isLidlProspectIndexUrl(market.officialProspectUrl)
        || !isLidlOfficialUrl(market.officialStoreUrl) || !market.officialAddress)) {
      errors.push(`markets[${index}] benötigt für lidl-official-prospect offizielle Prospekt-/Filial-URLs und eine Filialadresse`);
    }
    if (market.sourceMode === 'netto-official-prospect' && (
        String(market.officialStoreId) !== '4371'
        || !/^https:\/\/www\.netto-online\.de\/filialen\/thuengersheim\/am-strassacker-1\/4371\/?$/i.test(String(market.officialStoreUrl ?? ''))
        || !/Am Straßacker 1/i.test(String(market.officialAddress ?? '')))) {
      errors.push(`markets[${index}] benötigt für netto-official-prospect die offizielle Filialseite und Filiale 4371`);
    }
    const profileAllowed = (market.interpretationProfile === 'kaufland-v1' && isKaufland)
      || (market.interpretationProfile === 'aldi-sued-v1' && isAldiSued);
    if (market.interpretationProfile && !profileAllowed) errors.push(`markets[${index}].interpretationProfile ist für diesen Markt nicht zulässig`);
  });
  if (!Number.isInteger(config.scroll.maxPasses) || config.scroll.maxPasses < 1) errors.push('scroll.maxPasses muss positiv sein');
  if (!Number.isInteger(config.scroll.stablePassesAtEnd) || config.scroll.stablePassesAtEnd < 1) errors.push('scroll.stablePassesAtEnd muss positiv sein');
  return { valid: errors.length === 0, errors, config };
}

export function validateOutputDocument(document, { allowEmptyOffers = false, targetDate = null, requireFreshFetchedAt = false } = {}) {
  const summary = document?.summary ?? {};
  const errors = [];
  const warnings = [];
  const offers = Array.isArray(document?.offers) ? document.offers : [];
  const markets = Array.isArray(document?.markets) ? document.markets : [];
  if (!document || !Array.isArray(document.offers) || !Array.isArray(document.markets)) errors.push('Angebotsdokument ist unvollständig.');
  if (document?.schemaVersion !== SCHEMA_VERSION) errors.push(`schemaVersion muss ${SCHEMA_VERSION} sein.`);
  if (document?.contractVersion !== PWA_CONTRACT_VERSION) errors.push(`contractVersion muss ${PWA_CONTRACT_VERSION} sein.`);
  if (!isValidTimestamp(document?.fetchedAt)) errors.push('fetchedAt muss ein gültiger ISO-Zeitstempel sein.');
  const planningDate = targetDate == null ? null : parseTargetDate(targetDate);
  if (targetDate != null && !planningDate) errors.push('targetDate muss ein gültiges Datum im Format YYYY-MM-DD sein.');
  if (requireFreshFetchedAt && planningDate && isValidTimestamp(document?.fetchedAt)) {
    const fetchedDate = berlinDateOnly(document.fetchedAt);
    if (!fetchedDate) {
      errors.push('fetchedAt kann nicht in die Europe/Berlin-Zeitzone aufgelöst werden.');
    } else {
      const fetchedDay = new Date(`${fetchedDate}T00:00:00.000Z`);
      const planningDay = new Date(`${planningDate}T00:00:00.000Z`);
      const ageDays = (planningDay.getTime() - fetchedDay.getTime()) / 86_400_000;
      if (!Number.isFinite(ageDays) || ageDays < 0 || ageDays > 1) {
        errors.push(`fetchedAt ${document.fetchedAt} ist für den Planungstag ${planningDate} nicht frisch genug.`);
      }
    }
  }
  if (!Number.isInteger(summary.marketCount) || summary.marketCount !== markets.length) errors.push('summary.marketCount stimmt nicht mit markets überein.');
  if (summary.expectedMarketCount != null && (!Number.isInteger(summary.expectedMarketCount) || summary.expectedMarketCount < summary.marketCount)) errors.push('summary.expectedMarketCount ist ungültig.');
  if (summary.missingMarketCount != null && (!Number.isInteger(summary.missingMarketCount) || summary.missingMarketCount < 0)) errors.push('summary.missingMarketCount ist ungültig.');
  if (summary.missingMarketKeys != null && (!Array.isArray(summary.missingMarketKeys) || summary.missingMarketKeys.some((key) => typeof key !== 'string'))) errors.push('summary.missingMarketKeys ist ungültig.');
  if (summary.missingMarketCount != null && Array.isArray(summary.missingMarketKeys) && summary.missingMarketCount !== summary.missingMarketKeys.length) errors.push('summary.missingMarketCount stimmt nicht mit missingMarketKeys überein.');
  if (summary.expectedMarketCount != null && summary.missingMarketCount != null && summary.expectedMarketCount - summary.marketCount !== summary.missingMarketCount) errors.push('summary.expectedMarketCount stimmt nicht mit marketCount und missingMarketCount überein.');
  if (!Number.isInteger(summary.foodOfferCount) || summary.foodOfferCount !== offers.length) errors.push('summary.foodOfferCount stimmt nicht mit offers überein.');
  if (summary.categoryOfferCount != null && (!Number.isInteger(summary.categoryOfferCount) || summary.categoryOfferCount !== offers.length)) errors.push('summary.categoryOfferCount stimmt nicht mit offers überein.');
  if (!allowEmptyOffers && summary.foodOfferCount < 1) errors.push('Keine Lebensmittelangebote erkannt.');
  const readyCount = offers.filter((offer) => offer?.planningStatus === 'ready').length;
  const reviewCount = offers.filter((offer) => offer?.planningStatus !== 'ready').length;
  if (!Number.isInteger(summary.planningReadyOfferCount) || summary.planningReadyOfferCount !== readyCount) errors.push('summary.planningReadyOfferCount stimmt nicht mit offers überein.');
  if (!Number.isInteger(summary.planningReviewOfferCount) || summary.planningReviewOfferCount !== reviewCount) errors.push('summary.planningReviewOfferCount stimmt nicht mit offers überein.');
  if (!['complete', 'incomplete', 'failed'].includes(summary.completenessStatus)) errors.push('summary.completenessStatus ist ungültig.');
  const expectedPlanningStatus = summary.completenessStatus !== 'complete'
    ? markets.length ? 'partial' : 'empty'
    : !offers.length ? 'empty' : readyCount === offers.length ? 'complete' : 'partial';
  if (summary.planningCompletenessStatus !== expectedPlanningStatus) errors.push('summary.planningCompletenessStatus stimmt nicht mit offers überein.');
  if (summary.completenessStatus === 'failed') errors.push('Alle Märkte sind fehlgeschlagen.');
  if (summary.completenessStatus === 'complete' && ((summary.missingMarketCount ?? 0) > 0 || (summary.incompleteMarketCount ?? 0) > 0)) errors.push('Vollständiger Feed weist fehlende oder unvollständige Märkte aus.');
  const successfulMarkets = markets.filter((market) => market?.completenessStatus !== 'failed'
    && !(Array.isArray(market?.errors) && market.errors.length > 0));
  if (!successfulMarkets.length) errors.push('Kein erfolgreich geprüfter Markt im Feed vorhanden.');
  markets.forEach((market, index) => {
    const marketErrors = Array.isArray(market?.errors) ? market.errors : [];
    const sourceErrors = ['primary', 'fallback'].flatMap((key) => {
      const source = market?.sourceProvenance?.[key];
      if (source?.status !== 'failed' || !source.error) return [];
      const detail = normalizeText(source.error)
        .replace(/(https?:\/\/[^?\s]+)\?[^\s]*/giu, '$1?[redacted]')
        .replace(/\b(access[-_]?token|api[-_]?key|token|secret|password|authorization|signature)\b\s*[:=]\s*[^&,;\s]+/giu, '$1=[redacted]')
        .slice(0, 400);
      return detail ? [`${source.sourceMode ?? key}: ${detail}`] : [];
    });
    if (['aldi-official-prospect', 'edeka-official-offers', 'netto-official-prospect'].includes(market?.sourceMode)
        && market?.completenessStatus === 'complete'
        && market?.sourceCoverageStatus !== 'cards-verified') {
      errors.push(`markets[${index}] (${market.market ?? market.marketKey ?? 'unbekannt'}) darf ohne belegte Angebotskartenabdeckung nicht complete sein.`);
    }
    if (market?.completenessStatus === 'failed' || marketErrors.length > 0) {
      const detail = [...marketErrors, ...sourceErrors].length ? ` ${[...marketErrors, ...sourceErrors].join(' ')}` : '';
      const message = `markets[${index}] (${market.market ?? market.marketKey ?? 'unbekannt'}) ist fehlgeschlagen.${detail}`;
      const hasAssociatedOffers = !market?.marketKey || offers.some((offer) => offer?.marketKey === market.marketKey);
      if (summary.completenessStatus !== 'incomplete' || !successfulMarkets.length || hasAssociatedOffers) {
        errors.push(`${message} Angebote eines fehlgeschlagenen Markts dürfen nicht veröffentlicht werden.`);
      } else {
        warnings.push(message);
      }
    }
  });
  const marketByKey = new Map(markets.map((market) => [market?.marketKey, market]));
  offers.forEach((offer, index) => {
    const prefix = `offers[${index}]`;
    if (!offer || typeof offer !== 'object') {
      errors.push(`${prefix} ist kein Objekt.`);
      return;
    }
    if (!offer.id || !offer.product) errors.push(`${prefix} benötigt id und product.`);
    if (!Number.isFinite(offer.price) || offer.price < 0) errors.push(`${prefix}.price ist ungültig.`);
    if (!['verified', 'needs-review'].includes(offer.status)) errors.push(`${prefix}.status ist ungültig.`);
    if (!['ready', 'needs-review'].includes(offer.planningStatus)) errors.push(`${prefix}.planningStatus ist ungültig.`);
    if (offer.activationRequired === true && offer.planningStatus === 'ready') errors.push(`${prefix} darf mit aktivierungspflichtigem Rabatt nicht planningStatus=ready tragen.`);
    if (offer.minimumPurchaseQuantity > 1 && offer.planningStatus === 'ready') errors.push(`${prefix} darf bei einer Mindestabnahme von mehr als einer Einheit nicht planningStatus=ready tragen.`);
    if (hasConflictingAppPrice(offer.price, offer.loyaltyPrice, offer.activationRequired)) errors.push(`${prefix}: Der App-Preis muss niedriger als der Preis ohne App sein.`);
    if (offer.priceBasis === 'multipack-total' && (!Number.isInteger(offer.packCount) || offer.packCount < 2)) errors.push(`${prefix} kennzeichnet einen Multipack-Gesamtpreis ohne bestätigte Multipack-Menge.`);
    if (offer.priceBasis === 'weight-based-unit-unknown' && offer.planningStatus === 'ready') errors.push(`${prefix} darf ohne bestätigte Gewichtsbezugsmenge nicht planningStatus=ready tragen.`);
    const categoryScoped = offer.marketKey != null && marketByKey.get(offer.marketKey)?.categoryScoped === true;
    if (offer.classification?.label === 'nonfood') errors.push(`${prefix} ist Nonfood und darf nicht im Lebensmittelfeed enthalten sein.`);
    if (!categoryScoped && offer.classification?.label !== 'food') errors.push(`${prefix} ist nicht als food klassifiziert.`);
    if (offer.planningStatus === 'ready' && !isPlanningReadyClassification(offer.classification)) {
      errors.push(`${prefix} darf planningStatus=ready nur mit classification=food und confidence=high tragen.`);
    }
    if (planningDate && offer.planningStatus === 'ready' && isOutsideOfferPeriod(offer, planningDate)) {
      errors.push(`${prefix} liegt am ${planningDate} außerhalb seiner Gültigkeit und darf nicht planungsbereit sein.`);
    }
    if (!['matched', 'unknown'].includes(offer.marketLocationStatus)) errors.push(`${prefix}.marketLocationStatus ist nicht sicher.`);
    if (!isAllowedPublishedSourceUrl(offer.sourceUrl, offer.marketKey)) {
      errors.push(`${prefix}.sourceUrl ist für Markt ${offer.marketKey ?? 'unbekannt'} nicht freigegeben: ${offer.sourceUrl ?? 'fehlt'}.`);
    }
    if (!isValidTimestamp(offer.capturedAt) || !isValidTimestamp(offer.fetchedAt)) errors.push(`${prefix} benötigt gültige Zeitstempel.`);
    if (!isValidDateOnly(offer.validFrom) || !isValidDateOnly(offer.validUntil)) errors.push(`${prefix} enthält ein ungültiges Gültigkeitsdatum.`);
    const unexpectedFields = Object.keys(offer).filter((field) => !PUBLISHED_OFFER_FIELDS.includes(field));
    if (unexpectedFields.length) errors.push(`${prefix} enthält nicht veröffentlichbare Felder: ${unexpectedFields.join(', ')}.`);
    if (offer.planningStatus === 'ready' && ((!offer.pack && !offer.packSize) || !hasPlanningPackEvidence(offer) || (!categoryScoped && offer.fieldStatus?.imageProduct != null && !['verified', 'not-required'].includes(offer.fieldStatus.imageProduct)) || offer.status !== 'verified' || offer.marketLocationStatus !== 'matched')) {
      errors.push(`${prefix} darf nur mit belegter Packung, gültigem Kernstatus und bestätigtem Marktstandort planningStatus=ready tragen; außerhalb des Kategorieumfangs ist zusätzlich die Bildbestätigung Pflicht.`);
    }
    if (offer.planningStatus !== 'ready' && offer.status === 'verified') errors.push(`${prefix} darf mit planningStatus=needs-review nicht verified sein.`);
    if (offer.marketKey && marketByKey.get(offer.marketKey)?.locationStatus === 'mismatch') errors.push(`${prefix} verweist auf einen nicht passenden Marktstandort.`);
  });
  if (summary.completenessStatus === 'incomplete') warnings.push('Marktabdeckung ist unvollständig; planungsbereite Angebote sind nur die erkannten positiven Treffer. Fehlende Produkte sind kein negatives Angebotsergebnis.');
  if (summary.planningCompletenessStatus === 'partial') warnings.push('Ein Teil der Angebote benötigt noch eine Mengen-/Packungsprüfung.');
  if (offers.length && readyCount === 0) warnings.push('Kein Angebot ist aktuell für eine automatische Planung freigegeben.');
  return { valid: errors.length === 0, errors, warnings };
}

export function hasPublishableFoodOffer(document, referenceTime = new Date()) {
  const date = resolvePlanningDate(referenceTime);
  return Array.isArray(document?.offers) && document.offers.some((offer) =>
    offer?.status === 'verified' && offer.planningStatus === 'ready'
    && isPlanningReadyClassification(offer.classification) && hasPlanningPackEvidence(offer) && offer.marketLocationStatus === 'matched'
    && !isOutsideOfferPeriod(offer, date));
}

export function validateFullOutputDocument(document, configInput, referenceTime = new Date(), { requireFreshFetchedAt = false } = {}) {
  const date = resolvePlanningDate(referenceTime);
  const { valid: _valid, errors, warnings } = validateOutputDocument(document, { targetDate: date, requireFreshFetchedAt });
  if (document?.summary?.completenessStatus !== 'complete') {
    warnings.push('Gesamtfeed ist teilweise abgedeckt; die enthaltenen Angebote bleiben einzeln nach Evidenzstatus gekennzeichnet. Fehlende Märkte oder Karten sind kein negatives Angebotsergebnis.');
  }
  const config = mergeConfig(configInput);
  if (document?.summary?.expectedMarketCount != null && document.summary.expectedMarketCount !== config.markets.length) {
    errors.push('summary.expectedMarketCount stimmt nicht mit der Parserkonfiguration überein.');
  }
  const configuredMarkets = new Map(config.markets.map((market) => [market.key, market]));
  const marketByKey = new Map();
  for (const market of Array.isArray(document?.markets) ? document.markets : []) {
    const key = market?.marketKey;
    const expected = configuredMarkets.get(key);
    if (!expected) {
      errors.push(`Unbekannter Markt im Gesamtfeed: ${key ?? 'ohne Schlüssel'}.`);
      continue;
    }
    if (marketByKey.has(key)) errors.push(`Doppelter Markt im Gesamtfeed: ${key}.`);
    marketByKey.set(key, market);
    if (market.completenessStatus !== 'complete') warnings.push(`${key}: Marktabdeckung ist ${market.completenessStatus ?? 'unbekannt'}; positive Einzelangebote werden separat validiert.`);
    if (market.market !== marketLabel(expected) || market.store !== (expected.store ?? marketLabel(expected))) {
      errors.push(`${key}: Händler bzw. Marktname weicht von der Konfiguration ab.`);
    }
    if (market.locationStatus === 'mismatch' || (market.visibleLocation && matchVisibleLocation(market.visibleLocation, expected.location ?? config.location) === 'mismatch')) {
      const excludedFailedMarket = market.completenessStatus === 'failed'
        && !(Array.isArray(document?.offers) && document.offers.some((offer) => offer?.marketKey === key));
      if (excludedFailedMarket) warnings.push(`${key}: Standort widerspricht der Konfiguration; fehlgeschlagener Markt bleibt ausgeschlossen.`);
      else errors.push(`${key}: Der sichtbare Marktstandort widerspricht der Konfiguration.`);
    } else if (market.locationStatus !== 'matched' || matchVisibleLocation(market.visibleLocation, expected.location ?? config.location) !== 'matched') {
      warnings.push(`${key}: Der sichtbare Marktstandort ist nicht bestätigt; betroffene Angebote müssen prüfpflichtig bleiben.`);
    }
    if (!Number.isInteger(market.recognizedOfferCount) || market.recognizedOfferCount < 1) {
      warnings.push(`${key}: Keine sichtbare Karte mit Produkt und Preis erkannt; dies belegt kein negatives Angebotsergebnis.`);
    }
    if (market.expectedCountKind === 'cards') {
      if (!Number.isInteger(market.expectedCardCount) || market.expectedCardCount < 1
          || !Number.isInteger(market.loadedCardCount) || market.loadedCardCount < market.expectedCardCount
          || market.targetReached !== true) {
        warnings.push(`${key}: Das sichtbare Kartenziel ist nicht belegt oder wurde nicht erreicht.`);
      }
    } else if (market.targetReached === true) {
      errors.push(`${key}: targetReached benötigt eine sichtbare Kartenzahl als Ziel.`);
    }
  }
  const missingConfiguredMarkets = [...configuredMarkets.keys()].filter((key) => !marketByKey.has(key));
  const actualIncompleteMarketCount = missingConfiguredMarkets.length
    + [...marketByKey.values()].filter((market) => market.completenessStatus !== 'complete').length;
  if (document?.summary?.missingMarketKeys != null) {
    const declaredMissing = [...document.summary.missingMarketKeys].sort();
    const actualMissing = [...missingConfiguredMarkets].sort();
    if (JSON.stringify(declaredMissing) !== JSON.stringify(actualMissing)) errors.push('summary.missingMarketKeys stimmt nicht mit den fehlenden konfigurierten Märkten überein.');
  }
  if (document?.summary?.missingMarketCount != null && document.summary.missingMarketCount !== missingConfiguredMarkets.length) {
    errors.push('summary.missingMarketCount stimmt nicht mit den fehlenden konfigurierten Märkten überein.');
  }
  if (document?.summary?.incompleteMarketCount != null && document.summary.incompleteMarketCount !== actualIncompleteMarketCount) {
    errors.push('summary.incompleteMarketCount stimmt nicht mit fehlenden und unvollständigen Märkten überein.');
  }
  if (missingConfiguredMarkets.length) warnings.push(`Konfigurierte Märkte fehlen im aktuellen Feed: ${missingConfiguredMarkets.join(', ')}.`);
  const offers = Array.isArray(document?.offers) ? document.offers : [];
  for (const [index, offer] of offers.entries()) {
    if (!offer) continue;
    const market = marketByKey.get(offer.marketKey);
    if (!market || offer.market !== market.market || offer.store !== market.store || offer.marketLocationStatus !== market.locationStatus) {
      errors.push(`offers[${index}] passt nicht zum zugeordneten Markt im Gesamtfeed.`);
    }
  }
  return { valid: errors.length === 0, errors, warnings };
}
