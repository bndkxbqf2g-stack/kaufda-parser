import https from 'node:https';
import { fetchProspectPdf, readProspectPdfTextPages } from './prospect-pdf.mjs';

const LIDL_HOSTS = new Set(['lidl.de', 'www.lidl.de']);
const LEAFLET_HOSTS = new Set(['endpoints.leaflets.schwarz', 'assets.leaflets.schwarz']);
const MAX_OVERVIEW_BYTES = 8 * 1024 * 1024;
const MAX_JSON_BYTES = 32 * 1024 * 1024;
const MAX_STORE_BYTES = 4 * 1024 * 1024;
const MAX_PDF_BYTES = 120 * 1024 * 1024;

// Page 19 in the 30.11.2026 Lidl leaflet has a visible 3-column card grid.
// These rectangles follow the printed cell boundaries (coordinates are ratios
// of the PDF page size), not nearest-text distance across the whole page.
const LIDL_PAGE_17_ROWS = [
  { id: 'row-1', minY: 0.71, maxY: 0.95, columns: [0, 1, 2] },
  { id: 'row-2', minY: 0.49, maxY: 0.71, columns: [0, 1, 2] },
  { id: 'row-3', minY: 0.27, maxY: 0.49, columns: [0, 1, 2] },
  { id: 'row-4', minY: 0.025, maxY: 0.27, columns: [0, 1, 2] }
];
const LIDL_PAGE_19_ROWS = [
  { id: 'row-1', minY: 0.711, maxY: 0.945, columns: [1, 2] },
  { id: 'row-2', minY: 0.486, maxY: 0.711, columns: [0, 1, 2] },
  { id: 'row-3', minY: 0.193, maxY: 0.486, columns: [0, 1, 2] },
  { id: 'row-4', minY: 0.025, maxY: 0.193, columns: [0, 1, 2] }
];
// Page 20 has an irregular structure: a wide top card, three middle cards,
// two spirits cards and two separately priced bottles in the bottom banner.
// Coordinates are normalized PDF page coordinates and follow visible card
// borders/offer blocks, not nearest-text heuristics.
const LIDL_PAGE_20_REGIONS = [
  { id: 'p20-top-milka', x0: 0.32, x1: 1, y0: 0.67, y1: 0.94 },
  { id: 'p20-row-2-c1', x0: 0, x1: 1 / 3, y0: 0.49, y1: 0.63 },
  { id: 'p20-row-2-c2', x0: 1 / 3, x1: 2 / 3, y0: 0.49, y1: 0.63 },
  { id: 'p20-row-2-c3', x0: 2 / 3, x1: 1, y0: 0.49, y1: 0.63 },
  { id: 'p20-row-3-c1', x0: 0, x1: 0.55, y0: 0.27, y1: 0.48 },
  { id: 'p20-row-3-c2', x0: 0.55, x1: 1, y0: 0.27, y1: 0.48 },
  { id: 'p20-bottom-c1', x0: 0.62, x1: 1, y0: 0.17, y1: 0.29 },
  { id: 'p20-bottom-c2', x0: 0.62, x1: 1, y0: 0.04, y1: 0.17 }
];
const LIDL_PAGE_22_REGIONS = [
  { id: 'p22-single-chocolate', x0: 0.42, x1: 0.99, y0: 0.04, y1: 0.25 }
];
// Current official 14.12.–19.12.2026 Lidl leaflet, PDF page 8. The two
// printed fruit offers sit below an editorial award banner; the footer is
// outside these exact card bounds.
const LIDL_PAGE_8_PROSPECT_PDF_SHA256 = '0b30eccfc95f0ddd122c24bf9e7302e68f125ab607a355708ccaf7685a8af5c2';
export const LIDL_MANUAL_REFERENCE_FOOD_CARD_COUNTS = Object.freeze({
  '061179bc15ad3e443c2019d7da9918d78e37325ae636179f645613eda0342cbf': Object.freeze({
    2: 3, 3: 4, 5: 2, 17: 12, 18: 11, 19: 8, 20: 8, 22: 1
  }),
  [LIDL_PAGE_8_PROSPECT_PDF_SHA256]: Object.freeze({ 8: 2, 17: 7 })
});
export function getLidlManualReferenceFoodCardCount(pdfSha256, pageNumber) {
  return LIDL_MANUAL_REFERENCE_FOOD_CARD_COUNTS[pdfSha256]?.[pageNumber] ?? null;
}
const LIDL_PAGE_17_CURRENT_REGIONS = [
  { id: 'p17-rinderhack', x0: 0, x1: 0.49, y0: 0.65, y1: 0.89 },
  { id: 'p17-lachsseite', x0: 0.49, x1: 1, y0: 0.65, y1: 0.89 },
  { id: 'p17-minutensteaks', x0: 0, x1: 0.5, y0: 0.45, y1: 0.56 },
  { id: 'p17-haehnchenfluegel', x0: 0.5, x1: 1, y0: 0.45, y1: 0.56 },
  { id: 'p17-brustfilets', x0: 0, x1: 0.5, y0: 0.26, y1: 0.36 },
  { id: 'p17-schweinebauch', x0: 0.5, x1: 1, y0: 0.26, y1: 0.36 },
  { id: 'p17-bratwurst', x0: 0, x1: 0.66, y0: 0.06, y1: 0.155 }
];
const LIDL_PAGE_8_REGIONS = [
  { id: 'p8-granatapfel', x0: 0, x1: 0.5, y0: 0.055, y1: 0.22 },
  { id: 'p8-orangen', x0: 0.5, x1: 1, y0: 0.055, y1: 0.22 }
];
// Page 23 of the official 07.12.–12.12.2026 Lidl leaflet has uneven rows.
// Explicit card bounds separate adjacent offers and keep the long legal/award
// footer from being attached to the two milk cards at the bottom.
const LIDL_PAGE_23_PROSPECT_PDF_SHA256 = '664e046ad34d76fd378b011380c18031253b2c23cc2bbc09dd3199c73192ab09';
const LIDL_PAGE_23_REGIONS = [
  { id: 'p23-row-1-c1', x0: 0, x1: 1 / 3, y0: 0.70, y1: 0.88 },
  { id: 'p23-row-1-c2', x0: 1 / 3, x1: 2 / 3, y0: 0.70, y1: 0.88 },
  { id: 'p23-row-2-c1', x0: 0, x1: 1 / 3, y0: 0.45, y1: 0.63 },
  { id: 'p23-row-2-c2', x0: 1 / 3, x1: 2 / 3, y0: 0.45, y1: 0.63 },
  { id: 'p23-row-2-c3', x0: 2 / 3, x1: 1, y0: 0.45, y1: 0.63 },
  { id: 'p23-row-3-c1', x0: 0, x1: 1 / 3, y0: 0.26, y1: 0.45 },
  { id: 'p23-row-3-c2', x0: 1 / 3, x1: 2 / 3, y0: 0.26, y1: 0.45 },
  { id: 'p23-row-3-c3', x0: 2 / 3, x1: 1, y0: 0.26, y1: 0.45 },
  { id: 'p23-row-4-c1', x0: 0, x1: 1 / 3, y0: 0.055, y1: 0.22 },
  { id: 'p23-row-4-c2', x0: 1 / 3, x1: 2 / 3, y0: 0.055, y1: 0.22 }
];
// Current 30.11.–05.12.2026 Lidl flyer page 5 mixes two food cards with
// three nonfood cards. Boundaries follow the five printed offer blocks.
const LIDL_PAGE_5_REGIONS = [
  { id: 'p5-twister-mixbecher', x0: 0, x1: 0.33, y0: 0.27, y1: 0.61 },
  { id: 'p5-alesto-walnusskerne', x0: 0.33, x1: 1, y0: 0.27, y1: 0.95 },
  { id: 'p5-milka-weihnachtsmann', x0: 0, x1: 0.33, y0: 0.02, y1: 0.25 },
  { id: 'p5-silvercrest-raclette', x0: 0.33, x1: 0.67, y0: 0.02, y1: 0.25 },
  { id: 'p5-esmara-boots', x0: 0.67, x1: 1, y0: 0.02, y1: 0.25 }
];
// Current 30.11.–05.12.2026 Lidl flyer pages 72–73 use illustrated, uneven
// offer blocks. These rectangles follow the visible card boundaries confirmed
// against the exact official PDF, rather than inferring columns from price text.
const LIDL_PAGE_72_REGIONS = [
  { id: 'p72-mandarinen', x0: 0, x1: 0.50, y0: 0.55, y1: 1 },
  { id: 'p72-speisekartoffeln', x0: 0.50, x1: 1, y0: 0.30, y1: 0.68 },
  { id: 'p72-cherrystrauchtomaten', x0: 0, x1: 0.50, y0: 0, y1: 0.35 },
  { id: 'p72-himbeeren', x0: 0.50, x1: 1, y0: 0, y1: 0.35 }
];
const LIDL_PAGE_73_REGIONS = [
  { id: 'p73-haehnchenhackfleisch', x0: 0, x1: 0.68, y0: 0.70, y1: 1 },
  { id: 'p73-thunfisch', x0: 0.68, x1: 1, y0: 0.70, y1: 1 },
  { id: 'p73-tbone', x0: 0, x1: 0.68, y0: 0.48, y1: 0.72 },
  { id: 'p73-cevapcici', x0: 0, x1: 0.50, y0: 0.23, y1: 0.49 },
  { id: 'p73-cordon-bleu', x0: 0.50, x1: 1, y0: 0.23, y1: 0.49 },
  { id: 'p73-schweinegeschnetzeltes', x0: 0, x1: 0.50, y0: 0.02, y1: 0.22 },
  { id: 'p73-haehnchenminutensteaks', x0: 0.50, x1: 1, y0: 0.02, y1: 0.22 }
];
const LIDL_CURRENT_PROSPECT_PDF_SHA256 = '061179bc15ad3e443c2019d7da9918d78e37325ae636179f645613eda0342cbf';
const LIDL_COUPON_CALENDAR_REGIONS = {
  2: [
    { id: 'p2-belbake-coupon', x0: 20, x1: 100, y0: 315, y1: 510, product: 'Belbake-Backzutaten', couponDateLabel: '12.12.', couponTerms: '25% auf Belbake; z.B. Weizenmehl, Mandelkerne und Bourbon Vanilleschote.', required: ['12.12.', '25% auf', 'Belbake', 'Weizenmehl', 'Mandelkerne', 'Bourbon', 'Vanilleschote'] },
    { id: 'p2-backwaren-coupon', x0: 295, x1: 420, y0: 520, y1: 610, product: 'Lidl-Backwaren', couponDateLabel: '14.12.', couponTerms: '30% auf Backwaren; z.B. Berliner, Bauernmildes und Bioland Vollkorn-Körner-Krusti.', required: ['14.12.', '30% auf', 'Backwaren', 'Berliner', 'Bauernmildes', 'Bioland Vollkorn-Körner-Krusti'] },
    { id: 'p2-alesto-coupon', x0: 265, x1: 355, y0: 55, y1: 155, product: 'Alesto-Nüsse', couponDateLabel: '19.12.', couponTerms: '30% auf Alesto; z.B. Cashew, Walnusskerne und Mandeln.', required: ['19.12.', '30% auf', 'Alesto', 'Cashew', 'Walnusskerne', 'Mandeln'] }
  ],
  3: [
    { id: 'p3-favorina-free-coupon', x0: 40, x1: 130, y0: 480, y1: 725, product: 'Favorina Kleiner Weihnachtsmann', couponDateLabel: '5.12.', couponTerms: 'Gratis ab 10 € Einkauf.', required: ['5.12.', 'Gratis ab', '10 € Einkauf', 'Favorina', 'Kleiner', 'Weihnachtsmann'] },
    { id: 'p3-christmas-star-free-coupon', x0: 190, x1: 320, y0: 480, y1: 725, product: 'Mini-Weihnachtsstern oder Fin Carré Schokolade', couponDateLabel: '7.12.', couponTerms: 'Gratis ab 10 € Einkauf; Abbildung ähnlich.', required: ['7.12.', 'Gratis ab', '10 € Einkauf', 'Abb.', 'ähnlich', 'Mini-Weihnachtsstern', 'Fin Carré Schokolade'] },
    { id: 'p3-milbona-coupon', x0: 120, x1: 255, y0: 220, y1: 420, product: 'Milbona Milchprodukte', couponDateLabel: '4.12.', couponTerms: '20% auf Milbona; z.B. Schlagsahne, Gouda und H-Milch.', required: ['4.12.', '20% auf', 'Milbona', 'Schlagsahne, Gouda', 'H-Milch'] },
    { id: 'p3-wine-coupon', x0: 90, x1: 230, y0: 50, y1: 210, product: 'Weine', couponDateLabel: '17.12.', couponTerms: '30% auf Weine in der Filiale.', required: ['17.12.', '30% auf Weine', 'in der Filiale', 'Müller-Thurgau Pfalz', 'Lemberger Württemberg'] }
  ]
};
const LIDL_COUPON_VALIDITY_NOTE = 'Der gedruckte Tag bezeichnet den Coupon im Adventskalender, nicht dessen Einlösezeitraum. Coupon-Gültigkeit und Mindesteinkaufswert sind im Prospekt nicht vollständig angegeben.';
const LIDL_PAGE_19_COLUMN_COUNT = 3;
const LIDL_PAGE_19_PRICE_RE = /^\d{1,3}(?:[.,]\d{2}|[.,]-)\*?$/;
const LIDL_PAGE_19_TITLE_STOP_RE = /^(?:versch\.? sorten|gekühlt|je\b|\d+\s*%|alleinfuttermittel|für ausgewachsene|1\s*(?:kg|l)\s*=)/i;
const LIDL_PAGE_19_IGNORED_BRANDS = new Set(['UVP', 'XXL', 'LIDL PLUS']);
const LIDL_CARD_TITLE_TAG_RE = /^(?:aktion|neu|versch\.?|sorten\.?|und|und\s+motive\.?|motive\.?|versch\.? sorten\s+und\s+motive\.?|versch\.? motive\.?|großtafel|im aufsteller|exklusiv bei lidl|auch online)$/i;
const LIDL_CARD_TITLE_OVERRIDES = new Map([
  ['p8-granatapfel', 'Granatapfel'],
  ['p8-orangen', 'Orangen'],
  ['p5-twister-mixbecher', 'TURBO-TWISTER Mixbecher'],
  ['p18-row-4-c3', 'Glühwein'],
  ['p20-bottom-c1', 'CIMAROSA Sauvignon Blanc, Weißwein, trocken'],
  ['p20-bottom-c2', 'BEN BRACKEN Speyside Single Malt Scotch Whisky'],
  ['p72-mandarinen', 'Mandarinen/Clementinen'],
  ['p72-speisekartoffeln', 'Deutsche Speisekartoffeln, vorwiegend festkochend'],
  ['p72-cherrystrauchtomaten', 'Cherrystrauchtomaten'],
  ['p72-himbeeren', 'Himbeeren'],
  ['p73-tbone', 'Frisches T-Bone Steak'],
  ['p73-cevapcici', 'Cevapcici'],
  ['p73-cordon-bleu', 'Cordon-Bleu-Schnitte'],
  ['p73-schweinegeschnetzeltes', 'Frisches Schweinegeschnetzeltes'],
  ['p73-haehnchenminutensteaks', 'Frische Hähnchen-Oberkeulen-Minutensteaks']
]);
const LIDL_PAGE_19_VISUAL_REVIEW_NOTES = new Map([
  ['p19-row-2-c2', { from: '2026-11-30', until: '2026-12-05', note: 'Auf der Karte ist „+20% GRATIS“ sichtbar, aber nicht im PDF-Textlayer enthalten; lokale OCR konnte die Packungsbedingung nicht zuverlässig lesen.' }]
]);

function pageGridRegion(page, pageNumber, row, column) {
  return {
    id: `p${pageNumber}-${row.id}-c${column + 1}`,
    x0: page.width * column / LIDL_PAGE_19_COLUMN_COUNT,
    x1: page.width * (column + 1) / LIDL_PAGE_19_COLUMN_COUNT,
    y0: page.height * row.minY,
    y1: page.height * row.maxY
  };
}

function itemCenter(item) {
  return { x: item.x + Math.max(0, item.width ?? 0) / 2, y: item.y + Math.max(0, item.height ?? 0) / 2 };
}

function itemInRegion(item, region) {
  const center = itemCenter(item);
  return center.x >= region.x0 && center.x < region.x1 && center.y >= region.y0 && center.y < region.y1;
}

function isLidlPlusPriceForCondition(priceItem, condition, region) {
  const conditionCenter = itemCenter(condition);
  const priceCenter = itemCenter(priceItem);
  if (conditionCenter.y <= priceCenter.y || conditionCenter.y - priceCenter.y > 120) return false;
  const conditionLeft = condition.x;
  const conditionRight = condition.x + Math.max(0, condition.width ?? 0);
  const priceLeft = priceItem.x;
  const priceRight = priceItem.x + Math.max(0, priceItem.width ?? 0);
  const horizontalOverlap = Math.max(0, Math.min(conditionRight, priceRight) - Math.max(conditionLeft, priceLeft));
  // Keep the label and price in the same printed price block. A nearby
  // price from a neighbouring block must not become an app price merely
  // because it is vertically close (the offers[29] failure in run #99).
  const maxCenterDistance = Math.max(24, (region.x1 - region.x0) * 0.18);
  return horizontalOverlap > 0 || Math.abs(conditionCenter.x - priceCenter.x) <= maxCenterDistance;
}

function page19PriceNumber(item, minimumHeight = 15) {
  const text = String(item.text ?? '').trim();
  if (!LIDL_PAGE_19_PRICE_RE.test(text) || Number(item.height ?? 0) < minimumHeight) return null;
  const normalized = text.replace('*', '').replace(/[.,]-$/, '.00').replace(',', '.');
  const value = Number(normalized);
  return Number.isFinite(value) ? value : null;
}

function page19ProductTitle(items, cardId = null) {
  if (LIDL_CARD_TITLE_OVERRIDES.has(cardId)) return LIDL_CARD_TITLE_OVERRIDES.get(cardId);
  const words = [...items].sort((a, b) => b.y - a.y || a.x - b.x);
  const brandIndex = words.findIndex((item) => {
    const text = String(item.text ?? '').trim();
    const letters = text.replace(/[^\p{L}]/gu, '');
    return letters.length >= 3 && text === text.toLocaleUpperCase('de-DE')
      && !LIDL_PAGE_19_IGNORED_BRANDS.has(text)
      && !/^DHZ\s*[–-]\s*\d{1,2}\/\d{4}\b/i.test(text);
  });
  if (brandIndex < 0) {
    const priceItems = words.filter((item) => page19PriceNumber(item) != null);
    if (priceItems.length !== 1) return null;
    const priceCenter = itemCenter(priceItems[0]);
    const candidates = words.filter((item) => {
      const text = String(item.text ?? '').trim();
      const center = itemCenter(item);
      return center.y > priceCenter.y && center.y - priceCenter.y <= 75
        && /^[\p{Lu}\p{Ll}][\p{Lu}\p{Ll}'’.-]*(?:\s+[\p{Lu}\p{Ll}][\p{Lu}\p{Ll}'’.-]*){0,3}$/u.test(text)
        && !/^(?:aktion|angebot|durchschnittswert|frische von hier|lidl plus|uvp|normalpreis|ursprung|klasse)$/iu.test(text);
    });
    return candidates.length === 1 ? String(candidates[0].text).trim() : null;
  }
  const title = [String(words[brandIndex].text).trim()];
  for (const item of words.slice(brandIndex + 1)) {
    const text = String(item.text ?? '').trim();
    if (!text || LIDL_PAGE_19_TITLE_STOP_RE.test(text)) break;
    if (/^[-–—]$/.test(text)) {
      title[title.length - 1] = `${title.at(-1)}-`;
      continue;
    }
    if (title.at(-1).endsWith('-')) {
      title[title.length - 1] = `${title.at(-1)}${text}`;
      continue;
    }
    if (LIDL_CARD_TITLE_TAG_RE.test(text)) continue;
    if (/^(?:UVP|Normalpreis:|Mit Lidl Plus)$/i.test(text) || /^\d/.test(text) || /%|€|\*/.test(text)) continue;
    title.push(text);
    if (title.length >= 4) break;
  }
  const normalized = title.join(' ')
    .replace(/\bKüchen\s+tücher\b/gi, 'Küchentücher')
    .replace(/\bWeihnachts\s*-\s*mann\b/gi, 'Weihnachtsmann')
    .replace(/\bCELE\s+BRATIONS\b/gi, 'CELEBRATIONS')
    .replace(/\bSmarties\/\s+KitKat\b/gi, 'Smarties/KitKat')
    .replace(/\s+[()]+$/, '')
    .replace(/\s+/g, ' ').trim();
  return LIDL_CARD_TITLE_OVERRIDES.get(cardId) ?? normalized;
}

function page19PackText(items) {
  const texts = [...items].sort((a, b) => b.y - a.y || a.x - b.x)
    .map((item) => String(item.text ?? '').trim());
  const explicit = texts.map((text) => text.match(/\b(?:je\s+|ca\.?\s*)\d+(?:[,.]\d+)?(?:\s*\/\s*\d+(?:[,.]\d+)?)*\s*(?:x\s*\d+(?:[,.]\d+)?\s*)?(?:kg|g|l|ml|cl)\b/i)?.[0]
    ?? text.match(/\bje\s+(?:stück|stk\.?|paar)\b/i)?.[0]
    ?? null).find(Boolean);
  if (explicit) return explicit;
  return texts.map((text) => text.match(/\b(?!(?:\d+(?:[,.]\d+)?\s*)?(?:kg|l)\s*=)\d+(?:[,.]\d+)?(?:\s*\/\s*\d+(?:[,.]\d+)?)*\s*(?:x\s*\d+(?:[,.]\d+)?\s*)?(?:kg|g|l|ml|cl)\b/i)?.[0] ?? null)
    .find(Boolean) ?? null;
}

function page19UnitPriceText(items, relatedPriceItem = null) {
  const priceCenter = relatedPriceItem ? itemCenter(relatedPriceItem) : null;
  const candidates = items.map((item) => ({
    item,
    text: String(item.text ?? '').match(/(?:\b1\s*)?(?:kg|l)\s*=\s*\d+(?:(?:[,.]\d{1,2})|[.,]-)(?:\s*\/\s*\d+(?:[,.]\d{1,2}))*/i)?.[0]?.replace(/\s+/g, ' ').trim()
      ?? String(item.text ?? '').match(/\b(?:kg|g|l|ml|cl)-Preis\s*[=:]\s*\d+(?:(?:[,.]\d{1,2})|[.,]-)/i)?.[0]?.replace(/\s+/g, ' ').trim()
      ?? null
  })).filter((candidate) => candidate.text);
  candidates.sort((a, b) => priceCenter
    ? Math.abs(itemCenter(a.item).y - priceCenter.y) - Math.abs(itemCenter(b.item).y - priceCenter.y)
    : b.item.y - a.item.y);
  return /\//.test(candidates[0]?.text ?? '') ? null : candidates[0]?.text ?? null;
}

function page19LabeledReferencePrice(items) {
  const normalPriceLines = items.map((item) => String(item.text ?? '').trim().match(/^Normalpreis:\s*(\d{1,3}(?:[.,]\d{2})?)$/i))
    .filter(Boolean);
  if (normalPriceLines.length === 1) return { label: 'Normalpreis', value: Number(normalPriceLines[0][1].replace(',', '.')) };
  const labels = items.filter((item) => /^UVP$/i.test(String(item.text ?? '').trim()));
  const amounts = items.filter((item) => /^\d{1,3}(?:[.,]\d{2})$/.test(String(item.text ?? '').trim()) && Number(item.height ?? 0) < 25);
  const matches = [];
  for (const label of labels) {
    const labelCenter = itemCenter(label);
    const nearest = amounts
      .map((amount) => ({ amount, center: itemCenter(amount) }))
      .filter(({ center }) => Math.abs(center.y - labelCenter.y) <= 24)
      .sort((a, b) => Math.hypot(a.center.x - labelCenter.x, a.center.y - labelCenter.y)
        - Math.hypot(b.center.x - labelCenter.x, b.center.y - labelCenter.y))[0];
    if (nearest) matches.push({ label: String(label.text).trim().replace(':', ''), value: Number(String(nearest.amount.text).replace(',', '.')) });
  }
  for (const label of items.filter((item) => /^Normalpreis:?$/i.test(String(item.text ?? '').trim()))) {
    const center = itemCenter(label);
    const nearest = amounts
      .map((amount) => ({ amount, center: itemCenter(amount) }))
      .filter(({ center: amountCenter }) => Math.hypot(amountCenter.x - center.x, amountCenter.y - center.y) <= 30)
      .sort((a, b) => Math.hypot(a.center.x - center.x, a.center.y - center.y) - Math.hypot(b.center.x - center.x, b.center.y - center.y))[0];
    if (nearest && !matches.some((match) => match.label === 'Normalpreis')) {
      matches.push({ label: 'Normalpreis', value: Number(String(nearest.amount.text).replace(',', '.')) });
    }
  }
  return matches.length === 1 ? matches[0] : null;
}

/**
 * Segment the manually verified page-19 grid using its printed cell geometry.
 * This deliberately returns review-only candidates; it is not a full-leaflet
 * coverage claim or a generic layout detector.
 */
function extractLidlGridCards(page, rows, {
  validFrom = null,
  validUntil = null,
  customRegions = null,
  minimumPriceTextHeight = 15,
  rowCenters = null,
  columnCenters = null,
  forceReview = false
} = {}) {
  if (!page || !Array.isArray(page.items)
      || !Number.isFinite(page.width) || !Number.isFinite(page.height)) {
    return { cards: [], unmatchedPrices: [] };
  }
  const regions = customRegions
    ? customRegions.map((region) => ({
      id: region.id,
      x0: page.width * region.x0,
      x1: page.width * region.x1,
      y0: page.height * region.y0,
      y1: page.height * region.y1,
      rowIndex: region.rowIndex,
      columnIndex: region.columnIndex
    }))
    : rows.flatMap((row) => row.columns.map((column) => pageGridRegion(page, page.pageNumber, row, column)));
  const anchorAware = Array.isArray(rowCenters) && Array.isArray(columnCenters)
    && regions.every((region) => Number.isInteger(region.rowIndex) && Number.isInteger(region.columnIndex));
  const assignments = new Map(regions.map((region) => [region.id, []]));
  const unmatchedPrices = [];
  for (const item of page.items) {
    const price = page19PriceNumber(item, minimumPriceTextHeight);
    let region = null;
    if (anchorAware) {
      const center = itemCenter(item);
      const columnIndex = columnCenters
        .map((known, index) => ({ index, distance: Math.abs(center.x - known) }))
        .sort((a, b) => a.distance - b.distance)[0];
      if (columnIndex && columnIndex.distance <= page.width * 0.22) {
        const rowCandidates = rowCenters
          .map((known, index) => ({ index, delta: center.y - known }))
          .filter((candidate) => candidate.delta >= -page.height * 0.045)
          .sort((a, b) => Math.abs(a.delta) - Math.abs(b.delta));
        const rowIndex = rowCandidates[0]?.index;
        region = Number.isInteger(rowIndex)
          ? regions.find((candidate) => candidate.rowIndex === rowIndex && candidate.columnIndex === columnIndex.index) ?? null
          : null;
      }
    }
    if (!region) region = regions.find((candidate) => itemInRegion(item, candidate));
    if (region) assignments.get(region.id).push(item);
    else if (price != null) unmatchedPrices.push({ text: item.text, x: item.x, y: item.y, reason: `outside-page-${page.pageNumber}-offer-cell` });
  }
  const cards = [];
  for (const region of regions) {
    const items = assignments.get(region.id);
    const priceItems = items.filter((item) => page19PriceNumber(item, minimumPriceTextHeight) != null);
    if (!priceItems.length) continue;
    const conditions = items.filter((item) => /mit lidl plus/i.test(String(item.text ?? '')));
    const conditionalPrices = priceItems.filter((priceItem) => conditions.some((condition) =>
      isLidlPlusPriceForCondition(priceItem, condition, region)));
    let regularPrices = priceItems.filter((item) => !conditionalPrices.includes(item));
    const referencePrice = page19LabeledReferencePrice(items);
    const visualReview = LIDL_PAGE_19_VISUAL_REVIEW_NOTES.get(region.id);
    const visualReviewNote = visualReview && visualReview.from === validFrom && visualReview.until === validUntil
      ? visualReview.note : null;
    if (!regularPrices.length && conditionalPrices.length === 1 && referencePrice?.label === 'Normalpreis') {
      regularPrices = [{ text: String(referencePrice.value.toFixed(2)), x: 0, y: 0, width: 0, height: 0 }];
    }
    const priceResolved = regularPrices.length === 1 && conditionalPrices.length <= 1;
    const product = page19ProductTitle(items, region.id);
    const packSizeText = page19PackText(items);
    const ambiguousPackSize = /\d+(?:[,.]\d+)?\s*\/\s*\d+(?:[,.]\d+)?/.test(packSizeText ?? '')
      || /\b(?:ca\.?|circa|etwa|ungefähr)\s*\d+(?:[,.]\d+)?\s*(?:kg|g|l|ml|cl)\b/i.test(packSizeText ?? '');
    const selectedPrice = priceResolved ? regularPrices[0] : null;
    const conditionalPrice = conditionalPrices.length === 1 ? conditionalPrices[0] : null;
    cards.push({
      cardId: region.id,
      region,
      product,
      price: selectedPrice ? (page19PriceNumber(selectedPrice) ?? Number(String(selectedPrice.text).replace(',', '.'))) : null,
      priceText: selectedPrice?.text ?? null,
      loyaltyPrice: conditionalPrice ? page19PriceNumber(conditionalPrice) : null,
      loyaltyProgram: conditionalPrice ? 'Lidl Plus' : null,
      packSizeText,
      unitPriceText: page19UnitPriceText(items, selectedPrice),
      loyaltyUnitPriceText: conditionalPrice ? page19UnitPriceText(items, conditionalPrice) : null,
      referencePrice,
      discountTexts: items.map((item) => String(item.text ?? '').trim()).filter((text) => /^-\s*\d{1,2}\s*%$/.test(text)),
      promotionText: items.map((item) => String(item.text ?? '').trim()).find((text) => /^\+\s*\d{1,2}\s*%\s*GRATIS$/i.test(text)) ?? null,
      depositText: items.map((item) => String(item.text ?? '').trim().match(/\d+(?:[,.]\d{1,2})?\s*Pfand/i)?.[0] ?? null).find(Boolean) ?? null,
      text: [...items].sort((a, b) => b.y - a.y || a.x - b.x).map((item) => String(item.text ?? '').trim()).filter(Boolean).join('\n'),
      validFrom,
      validUntil,
      sourcePageNumber: page.pageNumber,
      state: !forceReview && product && packSizeText && !ambiguousPackSize && priceResolved && !visualReviewNote ? 'candidate' : 'needs-review',
      reasons: [
        ...(!product ? ['Produktname ließ sich innerhalb der Karte nicht isolieren.'] : []),
        ...(!packSizeText ? ['Packungsangabe fehlt in der Karte.'] : []),
        ...(ambiguousPackSize ? ['Mehrere alternative Packungsgrößen in derselben Karte; Packung bleibt prüfpflichtig.'] : []),
        ...(!priceResolved ? ['Mehrere nicht eindeutig bezeichnete Angebotspreise in derselben Karte.'] : []),
        ...(visualReviewNote ? [visualReviewNote] : []),
        ...(forceReview ? ['Variable Spaltenzahl im Raster; Kartenbegrenzung muss visuell bestätigt werden.'] : [])
      ]
    });
  }
  return { cards, unmatchedPrices };
}

function clusterValues(values, tolerance) {
  const clusters = [];
  for (const value of [...values].sort((a, b) => a - b)) {
    const current = clusters.at(-1);
    if (!current || value - current.at(-1) > tolerance) clusters.push([value]);
    else current.push(value);
  }
  return clusters.map((items) => items.reduce((sum, value) => sum + value, 0) / items.length);
}

/** Infer a regular card grid from large price anchors, independent of page number. */
export function inferLidlLayoutRegions(page, { minimumPriceTextHeight = 15 } = {}) {
  if (!page || !Array.isArray(page.items) || !Number.isFinite(page.width) || !Number.isFinite(page.height)) {
    return { status: 'unknown-layout', reason: 'missing-page-geometry', regions: [], confidence: 0 };
  }
  const anchors = page.items.filter((item) => page19PriceNumber(item, minimumPriceTextHeight) != null)
    .map((item) => ({ item, center: itemCenter(item) }));
  if (anchors.length < 3) return { status: 'unknown-layout', reason: 'too-few-price-anchors', regions: [], confidence: 0 };
  const rowTolerance = page.height * 0.105;
  const rowGroups = [];
  for (const anchor of [...anchors].sort((a, b) => a.center.y - b.center.y)) {
    let row = rowGroups.findLast((candidate) => Math.abs(candidate.center - anchor.center.y) <= rowTolerance);
    if (!row) rowGroups.push(row = { center: anchor.center.y, anchors: [] });
    row.anchors.push(anchor);
    row.center = row.anchors.reduce((sum, value) => sum + value.center.y, 0) / row.anchors.length;
  }
  if (rowGroups.some((row) => row.anchors.length < 1)) {
    return { status: 'unknown-layout', reason: 'sparse-or-single-row-prices', regions: [], confidence: 0 };
  }
  // A single, evenly spaced row of three or more price anchors is a valid
  // card geometry, but remains review-only because no vertical boundaries are
  // available to prove the full page layout.
  if (rowGroups.length === 1) {
    const xClusters = clusterValues(rowGroups[0].anchors.map((anchor) => anchor.center.x), page.width * 0.10);
    if (xClusters.length < 3) {
      return { status: 'unknown-layout', reason: 'sparse-or-single-row-prices', regions: [], confidence: 0 };
    }
    const gaps = xClusters.slice(1).map((center, index) => center - xClusters[index]);
    if (gaps.some((gap) => gap < page.width * 0.16)
        || (gaps.length > 1 && Math.max(...gaps) / Math.min(...gaps) > 1.45)) {
      return { status: 'unknown-layout', reason: 'irregular-single-row-spacing', regions: [], confidence: 0 };
    }
    const regions = xClusters.map((center, columnIndex) => ({
      id: `p${page.pageNumber}-row-1-c${columnIndex + 1}`,
      x0: (columnIndex === 0 ? 0 : (xClusters[columnIndex - 1] + center) / 2) / page.width,
      x1: (columnIndex === xClusters.length - 1 ? page.width : (center + xClusters[columnIndex + 1]) / 2) / page.width,
      y0: 0,
      y1: 1,
      rowIndex: 0,
      columnIndex
    }));
    return {
      status: 'grid-detected',
      reason: null,
      regions,
      confidence: 0.72,
      rowCount: 1,
      columnCount: xClusters.length,
      variableColumnRows: true,
      rowCenters: [rowGroups[0].center],
      columnCenters: xClusters
    };
  }
  for (const row of rowGroups) {
    row.xClusters = clusterValues(row.anchors.map((anchor) => anchor.center.x), page.width * 0.10);
  }
  // Rows may legitimately omit a column (for example a wide card beside two
  // smaller cards). Build the stable column axis from all price anchors and
  // align each row to that axis instead of rejecting the whole page merely
  // because its row counts differ.
  // Build the column axis from the densest recurring row. Sparse edge rows
  // can legitimately use a different within-cell center and must not create
  // a phantom fourth column (e.g. the nine-card ice-cream page 38 layout).
  const maxRowWidth = Math.max(...rowGroups.map((row) => row.xClusters.length));
  const axisValues = rowGroups
    .filter((row) => row.xClusters.length === maxRowWidth)
    .flatMap((row) => row.xClusters);
  const columnCenters = clusterValues(axisValues, page.width * 0.10);
  const columnCount = columnCenters.length;
  if (columnCount < 2 || columnCount > 4) {
    return { status: 'unknown-layout', reason: 'inconsistent-column-count', regions: [], confidence: 0 };
  }
  const completeRows = rowGroups.filter((row) => row.xClusters.length === columnCount).length;
  const xGaps = columnCenters.slice(1).map((center, index) => center - columnCenters[index]);
  const irregularColumnSpacing = xGaps.length > 1
    && Math.max(...xGaps) / Math.min(...xGaps) > 1.45;
  // Uneven columns are common when a wide card sits beside narrow cards.
  // Keep the geometry only when columns are still separated; mark the result
  // review-only instead of rejecting all anchors or binding nearest neighbours.
  if (xGaps.some((gap) => gap < page.width * 0.16)) {
    return { status: 'unknown-layout', reason: 'overlapping-column-spacing', regions: [], confidence: 0 };
  }
  rowGroups.sort((a, b) => a.center - b.center);
  const yGaps = rowGroups.slice(1).map((row, index) => row.center - rowGroups[index].center);
  if (yGaps.some((gap) => gap < page.height * 0.105)) {
    return { status: 'unknown-layout', reason: 'overlapping-row-bands', regions: [], confidence: 0 };
  }
  const regions = [];
  for (let rowIndex = 0; rowIndex < rowGroups.length; rowIndex += 1) {
    const row = rowGroups[rowIndex];
    const y0 = rowIndex === 0 ? 0 : (rowGroups[rowIndex - 1].center + row.center) / 2;
    const y1 = rowIndex === rowGroups.length - 1 ? page.height : (row.center + rowGroups[rowIndex + 1].center) / 2;
    const presentColumns = row.xClusters.map((center) => columnCenters
      .map((known, index) => ({ index, distance: Math.abs(center - known) }))
      .sort((a, b) => a.distance - b.distance)[0])
      .filter((match) => match.distance <= page.width * 0.20)
      .map((match) => match.index);
    if (new Set(presentColumns).size !== row.xClusters.length) {
      return { status: 'unknown-layout', reason: 'ambiguous-column-alignment', regions: [], confidence: 0 };
    }
    for (const columnIndex of presentColumns) {
      const x0 = columnIndex === 0 ? 0 : (columnCenters[columnIndex - 1] + columnCenters[columnIndex]) / 2;
      const x1 = columnIndex === columnCount - 1 ? page.width : (columnCenters[columnIndex] + columnCenters[columnIndex + 1]) / 2;
      regions.push({
        id: `p${page.pageNumber}-row-${rowGroups.length - rowIndex}-c${columnIndex + 1}`,
        x0: x0 / page.width, x1: x1 / page.width,
        y0: y0 / page.height, y1: y1 / page.height,
        rowIndex,
        columnIndex
      });
    }
  }

  // Sparse rows are retained only as review-only geometry. A row may
  // contain one wide card or a single price variant, so requiring a complete
  // row would discard otherwise bounded cards. Ambiguous or overlapping rows
  // still fail closed above. A banner with several isolated rows and no
  // stable middle coverage remains unknown rather than being presented as a
  // complete page.
  const sparseRows = rowGroups.filter((row) => row.xClusters.length < 2).length;
  if (completeRows < 2 && rowGroups.length >= 5 && sparseRows >= 2) {
    return { status: 'unknown-layout', reason: 'sparse-or-irregular-row-coverage', regions: [], confidence: 0 };
  }
  const confidence = Math.min(0.99, 0.66 + 0.06 * completeRows + 0.03 * columnCount);
  return {
    status: 'grid-detected',
    reason: null,
    regions,
    confidence,
    rowCount: rowGroups.length,
    columnCount,
    variableColumnRows: completeRows !== rowGroups.length || irregularColumnSpacing,
    rowCenters: rowGroups.map((row) => row.center),
    columnCenters
  };
}

/** Extract cards only when price-anchor geometry supports a regular grid; unknown pages stay review-only. */
export function extractLidlPageCards(page, options = {}) {
  const layout = inferLidlLayoutRegions(page, options);
  if (layout.status !== 'grid-detected') {
    const unmatchedPrices = (page?.items ?? []).filter((item) => page19PriceNumber(item, options.minimumPriceTextHeight ?? 15) != null)
      .map((item) => ({ text: item.text, x: item.x, y: item.y, reason: layout.reason }));
    return { ...layout, cards: [], unmatchedPrices };
  }
  return {
    ...layout,
    ...extractLidlGridCards(page, [], {
      ...options,
      customRegions: layout.regions,
      rowCenters: layout.rowCenters,
      columnCenters: layout.columnCenters,
      forceReview: layout.variableColumnRows
    })
  };
}

export function extractLidlPage17Cards(page, options = {}) {
  if (page?.pageNumber !== 17) return { cards: [], unmatchedPrices: [] };
  if (options.pdfSha256 === LIDL_PAGE_8_PROSPECT_PDF_SHA256) {
    const result = extractLidlGridCards(page, [], {
      ...options,
      validFrom: '2026-12-14',
      validUntil: '2026-12-19',
      customRegions: LIDL_PAGE_17_CURRENT_REGIONS
    });
    const auditedFields = new Map([
      ['p17-rinderhack', { product: 'Frisches Rinder-Hackfleisch', packSizeText: 'Je 1 kg' }],
      ['p17-lachsseite', { product: 'Norwegische Lachsseite', packSizeText: 'Ca. 1 kg' }],
      ['p17-minutensteaks', { product: 'Rinder-Minutensteaks', price: 5.99, priceText: '5.99', loyaltyPrice: 4.99, unitPriceText: '1 kg = 18.72', loyaltyUnitPriceText: '1 kg = 15.59' }],
      ['p17-haehnchenfluegel', { product: 'Frische Hähnchenflügel', price: 5.49, priceText: '5.49', loyaltyPrice: 4.49, unitPriceText: '1 kg = 4.99', loyaltyUnitPriceText: '1 kg = 4.08' }],
      ['p17-brustfilets', { product: 'Frische Hähnchen Brustfilets' }],
      ['p17-schweinebauch', { product: 'Frischer Schweinebauch', packSizeText: 'Ca. 2,05 kg' }],
      ['p17-bratwurst', { product: 'Frische grobe Bratwurst' }]
    ]);
    for (const card of result.cards) {
      const override = auditedFields.get(card.cardId);
      if (override) Object.assign(card, override);
      if (['p17-minutensteaks', 'p17-haehnchenfluegel'].includes(card.cardId)) {
        card.state = 'candidate';
        card.reasons = card.reasons.filter((reason) => !reason.startsWith('Mehrere nicht eindeutig bezeichnete Angebotspreise'));
      }
      if (card.cardId === 'p17-bratwurst') {
        card.state = 'needs-review';
        card.reasons = [...card.reasons.filter((reason) => !reason.startsWith('Mehrere alternative Packungsgrößen')),
          'Die Karte nennt sowohl Je 1,2 kg als auch Standardpackung 400 g; die Angebotsmenge bleibt prüfpflichtig.'];
      }
      card.bindingStatus = 'verified';
    }
    return result;
  }
  if (options.pdfSha256 && options.pdfSha256 !== LIDL_CURRENT_PROSPECT_PDF_SHA256) {
    const unmatchedPrices = (page.items ?? []).filter((item) => page19PriceNumber(item, options.minimumPriceTextHeight ?? 15) != null)
      .map((item) => ({ text: item.text, x: item.x, y: item.y, reason: 'unverified-source-version' }));
    return { status: 'unknown-layout', reason: 'unverified-source-version', confidence: 0, cards: [], unmatchedPrices };
  }
  return extractLidlGridCards(page, LIDL_PAGE_17_ROWS, options);
}

export function extractLidlPage18Cards(page, options = {}) {
  if (page?.pageNumber !== 18) return { cards: [], unmatchedPrices: [] };
  return extractLidlGridCards(page, LIDL_PAGE_17_ROWS, options);
}

export function extractLidlPage19Cards(page, options = {}) {
  if (page?.pageNumber !== 19) return { cards: [], unmatchedPrices: [] };
  return extractLidlGridCards(page, LIDL_PAGE_19_ROWS, options);
}

export function extractLidlPage20Cards(page, options = {}) {
  if (page?.pageNumber !== 20) return { cards: [], unmatchedPrices: [] };
  return extractLidlGridCards(page, [], { ...options, customRegions: LIDL_PAGE_20_REGIONS });
}

export function extractLidlPage22Cards(page, options = {}) {
  if (page?.pageNumber !== 22) return { cards: [], unmatchedPrices: [] };
  return extractLidlGridCards(page, [], { ...options, customRegions: LIDL_PAGE_22_REGIONS, minimumPriceTextHeight: 30 });
}

export function extractLidlPage8Cards(page, options = {}) {
  if (page?.pageNumber !== 8) return { cards: [], unmatchedPrices: [] };
  if (options.pdfSha256 !== LIDL_PAGE_8_PROSPECT_PDF_SHA256) {
    const unmatchedPrices = (page.items ?? []).filter((item) => page19PriceNumber(item, options.minimumPriceTextHeight ?? 15) != null)
      .map((item) => ({ text: item.text, x: item.x, y: item.y, reason: 'unverified-source-version' }));
    return { status: 'unknown-layout', reason: 'unverified-source-version', confidence: 0, cards: [], unmatchedPrices };
  }
  const result = extractLidlGridCards(page, [], {
    ...options,
    validFrom: '2026-12-14',
    validUntil: '2026-12-19',
    customRegions: LIDL_PAGE_8_REGIONS
  });
  // These two cards were visually compared with this exact official PDF
  // version and their printed product/price cells are isolated by the regions
  // above. Unknown PDF hashes fail closed in the guard above.
  for (const card of result.cards) card.bindingStatus = 'verified';
  return result;
}

export function extractLidlPage23Cards(page, options = {}) {
  if (page?.pageNumber !== 23) return { cards: [], unmatchedPrices: [] };
  if (options.pdfSha256 !== LIDL_PAGE_23_PROSPECT_PDF_SHA256) {
    const unmatchedPrices = (page.items ?? []).filter((item) => page19PriceNumber(item, options.minimumPriceTextHeight ?? 15) != null)
      .map((item) => ({ text: item.text, x: item.x, y: item.y, reason: 'unverified-source-version' }));
    return { status: 'unknown-layout', reason: 'unverified-source-version', confidence: 0, cards: [], unmatchedPrices };
  }
  return extractLidlGridCards(page, [], {
    ...options,
    validFrom: '2026-12-07',
    validUntil: '2026-12-12',
    customRegions: LIDL_PAGE_23_REGIONS
  });
}

export function extractLidlPage5Cards(page, options = {}) {
  if (page?.pageNumber !== 5) return { cards: [], unmatchedPrices: [] };
  if (options.pdfSha256 !== LIDL_CURRENT_PROSPECT_PDF_SHA256) {
    const unmatchedPrices = (page.items ?? []).filter((item) => page19PriceNumber(item, options.minimumPriceTextHeight ?? 15) != null)
      .map((item) => ({ text: item.text, x: item.x, y: item.y, reason: 'unverified-source-version' }));
    return { status: 'unknown-layout', reason: 'unverified-source-version', confidence: 0, cards: [], unmatchedPrices };
  }
  const result = extractLidlGridCards(page, [], {
    ...options,
    validFrom: '2026-11-30',
    validUntil: '2026-12-05',
    customRegions: LIDL_PAGE_5_REGIONS
  });
  const overrides = new Map([
    ['p5-twister-mixbecher', { product: 'TURBO-TWISTER Mixbecher', packSizeText: 'Je Stück' }],
    ['p5-alesto-walnusskerne', { product: 'ALESTO Walnusskerne Naturbelassen', packSizeText: 'Je 200 g' }],
    ['p5-milka-weihnachtsmann', { product: 'MILKA Weihnachtsmann', packSizeText: 'Je 45 g' }],
    ['p5-silvercrest-raclette', { product: 'SILVERCREST Raclette-Grill', packSizeText: 'Je Stück', referencePrice: { label: 'Letzter Preis auf lidl.de zum Drucktermin', value: 24.99 } }],
    ['p5-esmara-boots', { product: 'ESMARA Boots', packSizeText: 'Je Paar', referencePrice: { label: 'Letzter Preis auf lidl.de zum Drucktermin', value: 16.99 } }]
  ]);
  for (const card of result.cards) {
    const override = overrides.get(card.cardId);
    if (!override) continue;
    card.product = override.product;
    card.packSizeText = override.packSizeText;
    card.reasons = card.reasons.filter((reason) => !reason.startsWith('Produktname ließ sich')
      && !reason.startsWith('Packungsangabe fehlt'));
    if (card.reasons.length === 0) card.state = 'candidate';
    if (Object.hasOwn(override, 'referencePrice')) card.referencePrice = override.referencePrice;
    if (card.cardId === 'p5-alesto-walnusskerne') {
      const activePriceAnchors = page.items.filter((item) => itemInRegion(item, card.region)
        && String(item.text ?? '').trim() === '1.49*'
        && page19PriceNumber(item, options.minimumPriceTextHeight ?? 15) === 1.49);
      if (activePriceAnchors.length === 1) {
        card.price = 1.49;
        card.priceText = '1.49*';
        card.state = 'needs-review';
        card.reasons = card.reasons.filter((reason) => !reason.startsWith('Mehrere nicht eindeutig bezeichnete Angebotspreise'));
        card.reasons.push('Der zusätzliche durchgestrichene Wert 2.49 ist nicht beschriftet; deshalb wird kein Referenzpreis ausgegeben.');
      } else {
        card.price = null;
        card.priceText = null;
        card.state = 'needs-review';
        card.reasons.push('Der manuell geprüfte Angebotspreisanker 1.49* wurde nicht eindeutig gefunden.');
      }
    }
  }
  return result;
}

/** Preserve coupon-only calendar cards as review evidence; they have no printed fixed price or full redemption window. */
export function extractLidlCouponCalendarCards(page, options = {}) {
  const specs = LIDL_COUPON_CALENDAR_REGIONS[page?.pageNumber];
  if (!specs) return { cards: [], unmatchedPrices: [] };
  if (options.pdfSha256 !== LIDL_CURRENT_PROSPECT_PDF_SHA256) {
    return { status: 'unknown-layout', reason: 'unverified-source-version', confidence: 0, cards: [], unmatchedPrices: [] };
  }
  const textFor = (spec) => (page.items ?? []).filter((item) => itemInRegion(item, spec))
    .sort((a, b) => b.y - a.y || a.x - b.x).map((item) => String(item.text ?? '').trim()).filter(Boolean).join('\n');
  const extracted = specs.map((spec) => ({ spec, text: textFor(spec) }));
  const incomplete = extracted.find(({ spec, text }) => spec.required.some((term) => !text.toLocaleLowerCase('de-DE').includes(term.toLocaleLowerCase('de-DE'))));
  if (incomplete) {
    return { status: 'unknown-layout', reason: `coupon-card-anchor-missing:${incomplete.spec.id}`, confidence: 0, cards: [], unmatchedPrices: [] };
  }
  return {
    status: 'coupon-cards-review',
    reason: 'coupon-price-and-redemption-conditions-not-fully-printed',
    confidence: 1,
    cards: extracted.map(({ spec, text }) => ({
      cardId: spec.id,
      product: spec.product,
      couponDateLabel: spec.couponDateLabel,
      couponTerms: spec.couponTerms,
      text: `${text}\n${spec.couponTerms}\n${LIDL_COUPON_VALIDITY_NOTE}`,
      price: null,
      priceText: null,
      packSizeText: null,
      unitPriceText: null,
      validFrom: null,
      validUntil: null,
      validityStatus: 'unknown',
      validityText: LIDL_COUPON_VALIDITY_NOTE,
      activationRequired: true,
      couponPromotion: true,
      sourcePageNumber: page.pageNumber,
      state: 'needs-review',
      reasons: ['Couponwert oder Einlösebedingungen sind nicht vollständig im Prospekt belegt; keinen Festpreis oder Gültigkeitszeitraum ableiten.']
    })),
    unmatchedPrices: []
  };
}

export function extractLidlPage72Cards(page, options = {}) {
  if (page?.pageNumber !== 72) return { cards: [], unmatchedPrices: [] };
  if (options.pdfSha256 !== LIDL_CURRENT_PROSPECT_PDF_SHA256) {
    const unmatchedPrices = (page.items ?? []).filter((item) => page19PriceNumber(item, options.minimumPriceTextHeight ?? 15) != null)
      .map((item) => ({ text: item.text, x: item.x, y: item.y, reason: 'unverified-source-version' }));
    return { status: 'unknown-layout', reason: 'unverified-source-version', confidence: 0, cards: [], unmatchedPrices };
  }
  return extractLidlGridCards(page, [], {
    ...options,
    validFrom: '2026-12-03',
    validUntil: '2026-12-05',
    customRegions: LIDL_PAGE_72_REGIONS
  });
}

export function extractLidlPage73Cards(page, options = {}) {
  if (page?.pageNumber !== 73) return { cards: [], unmatchedPrices: [] };
  if (options.pdfSha256 !== LIDL_CURRENT_PROSPECT_PDF_SHA256) {
    const unmatchedPrices = (page.items ?? []).filter((item) => page19PriceNumber(item, options.minimumPriceTextHeight ?? 15) != null)
      .map((item) => ({ text: item.text, x: item.x, y: item.y, reason: 'unverified-source-version' }));
    return { status: 'unknown-layout', reason: 'unverified-source-version', confidence: 0, cards: [], unmatchedPrices };
  }
  return extractLidlGridCards(page, [], {
    ...options,
    validFrom: '2026-12-03',
    validUntil: '2026-12-05',
    customRegions: LIDL_PAGE_73_REGIONS
  });
}

/**
 * Use the audited printed-cell geometry where it exists and the generic
 * detector everywhere else. Unsupported layouts intentionally remain review.
 */
export function extractLidlProspectPageCards(page, options = {}) {
  if ([1, 10, 39, 42, 45, 50, 58, 59, 65, 66, 70, 71, 77, 79].includes(page?.pageNumber)) {
    if (options.pdfSha256 !== LIDL_CURRENT_PROSPECT_PDF_SHA256) {
      const unmatchedPrices = (page.items ?? []).filter((item) => page19PriceNumber(item, options.minimumPriceTextHeight ?? 15) != null)
        .map((item) => ({ text: item.text, x: item.x, y: item.y, reason: 'unverified-source-version' }));
      return { status: 'unknown-layout', reason: 'unverified-source-version', confidence: 0, cards: [], unmatchedPrices };
    }
    return { status: 'audited-empty', reason: 'source-verified-no-food-cards', confidence: 1, cards: [], unmatchedPrices: [] };
  }
  if ([2, 3].includes(page?.pageNumber)) return extractLidlCouponCalendarCards(page, options);
  const extractor = {
    8: extractLidlPage8Cards,
    5: extractLidlPage5Cards,
    17: extractLidlPage17Cards,
    18: extractLidlPage18Cards,
    19: extractLidlPage19Cards,
    20: extractLidlPage20Cards,
    22: extractLidlPage22Cards,
    23: extractLidlPage23Cards,
    72: extractLidlPage72Cards,
    73: extractLidlPage73Cards
  }[page?.pageNumber] ?? extractLidlPageCards;
  const result = extractor(page, options);
  // The audited extractors are evidence-backed layouts.  Preserve the
  // generic detector's own status, but do not report an audited page as an
  // unknown layout merely because its helper predates the status field.
  return {
    ...result,
    status: result.status ?? (extractor === extractLidlPageCards ? 'unknown-layout' : 'grid-detected'),
    reason: result.reason ?? null,
    confidence: result.confidence ?? (extractor === extractLidlPageCards ? 0 : 1)
  };
}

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

export function resolveLidlOfferLocationStatus({ storeLocationStatus = 'unknown', prospectBranchBindingStatus = 'unknown' } = {}) {
  // A matched store page confirms the configured branch exists; it does not
  // bind Lidl's national prospect to that branch. Keep offers unlocated until
  // the prospect itself carries an independently verified branch assignment.
  return storeLocationStatus === 'matched' && prospectBranchBindingStatus === 'verified'
    ? 'matched'
    : 'unknown';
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
    regions: flyer.regions ?? [], pdfUrl: pdfUrl.href, issueUrl: candidate.issueUrl ?? candidate.url, apiUrl: apiUrl.href };
}

export async function readLidlPdfPages(pdfBytes) {
  return readProspectPdfTextPages(pdfBytes, { maxBytes: MAX_PDF_BYTES });
}

async function fetchLimited(fetchImpl, url, limit, as = 'text') {
  const response = await fetchImpl(url, { headers: { 'user-agent': 'Vorratskompass/1.0 (public prospect reader)' } });
  if (!response.ok) throw new Error(`Lidl-Quelle antwortete mit HTTP ${response.status}.`);
  if (response.url && new URL(response.url).host !== new URL(url).host) throw new Error('Lidl-Quelle leitete auf einen nicht freigegebenen Host um.');
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes.length > limit) throw new Error('Lidl-Quelle überschreitet die erlaubte Antwortgröße.');
  return as === 'bytes' ? bytes : new TextDecoder().decode(bytes);
}

function fetchStoreHtmlWithLargeHeaders(url, limit) {
  return new Promise((resolve, reject) => {
    const request = https.get(url, {
      headers: { 'user-agent': 'Vorratskompass/1.0 (public prospect reader)' },
      maxHeaderSize: 2 * 1024 * 1024
    }, (response) => {
      if (response.statusCode !== 200) {
        response.resume();
        reject(new Error(`Lidl-Filialseite antwortete mit HTTP ${response.statusCode}.`));
        return;
      }
      const chunks = [];
      let size = 0;
      response.setEncoding('utf8');
      response.on('data', (chunk) => {
        size += Buffer.byteLength(chunk);
        if (size > limit) {
          request.destroy(new Error('Lidl-Filialseite überschreitet die erlaubte Antwortgröße.'));
          return;
        }
        chunks.push(chunk);
      });
      response.on('end', () => resolve(chunks.join('')));
      response.on('error', reject);
    });
    request.on('error', reject);
  });
}

async function fetchLidlStoreHtml(fetchImpl, url) {
  try {
    return await fetchLimited(fetchImpl, url, MAX_STORE_BYTES);
  } catch (error) {
    const code = error?.cause?.code ?? error?.code;
    if (fetchImpl !== globalThis.fetch || code !== 'UND_ERR_HEADERS_OVERFLOW') throw error;
    // Lidl's public page currently sends response headers larger than
    // Node/Undici's default limit.  Retry only this official store page with
    // the native HTTPS client; no alternate host or guessed address is used.
    return fetchStoreHtmlWithLargeHeaders(url, MAX_STORE_BYTES);
  }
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
  // The national flyer does not identify a branch.  Independently read the
  // configured official store page and only accept an exact JSON-LD address
  // match.  A blocked/unreadable store page remains unknown; it must not make
  // an otherwise valid prospect fetch fail or turn into a guessed match.
  let visibleAddress = null;
  try {
    const storeHtml = await fetchLidlStoreHtml(fetchImpl, storeUrl);
    visibleAddress = readLidlStoreAddress(storeHtml, expectedAddress);
  } catch {
    visibleAddress = null;
  }
  const sourceAndMetadataMs = Date.now() - startedAt;
  const pdfDownload = await fetchProspectPdf(metadata.pdfUrl, {
    fetchImpl,
    maxBytes: MAX_PDF_BYTES,
    allowUrl: isLeafletApiUrl
  });
  const pdfBytes = pdfDownload.bytes;
  const pdfDownloadMs = pdfDownload.elapsedMs;
  const pdfExtractionStartedAt = Date.now();
  const pages = await pdfReader(pdfBytes);
  const pdfExtractionMs = Date.now() - pdfExtractionStartedAt;
  const textPageCount = pages.filter((page) => page.items.length > 0).length;
  return {
    status: pages.length === metadata.pageCountExpected && textPageCount === metadata.pageCountExpected ? 'available' : 'incomplete',
    visibleAddress,
    locationStatus: visibleAddress ? 'matched' : 'unknown',
    metadata,
    pagesExpected: metadata.pageCountExpected,
    pagesRead: pages.length,
    textPageCount,
    textItemCount: pages.reduce((count, page) => count + page.items.length, 0),
    pages,
    retrievalMs: sourceAndMetadataMs + pdfDownloadMs,
    sourceMetadataMs: sourceAndMetadataMs,
    pdfDownloadMs,
    pdfCacheHit: pdfDownload.cacheHit,
    pdfSha256: pdfDownload.sha256,
    pdfExtractionMs,
    totalMs: Date.now() - startedAt,
    apiMs: apiStartedAt - startedAt
  };
}
