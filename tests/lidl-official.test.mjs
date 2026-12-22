import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import {
  collectLidlOfficialProspect,
  extractLidlPageCards,
  extractLidlPage17Cards,
  extractLidlPage18Cards,
  extractLidlPage19Cards,
  extractLidlPage20Cards,
  extractLidlPage22Cards,
  extractLidlPage5Cards,
  extractLidlPage72Cards,
  extractLidlPage73Cards,
  extractLidlCouponCalendarCards,
  extractLidlProspectPageCards,
  getLidlManualReferenceFoodCardCount,
  extractLidlProspectLinks,
  readLidlStoreAddress,
  resolveLidlOfferLocationStatus,
  selectLidlOverviewProspect,
  selectLidlProspectForDate
} from '../src/lidl-official.mjs';
import { assessOffer, buildOffersDocument, classifyFood, loadConfig, mergeConfig, validateConfig, validateOutputDocument } from '../src/index.mjs';

const storeUrl = 'https://www.lidl.de/s/de-DE/filialen/zellingen/am-guessgraben-2/';
const indexUrl = 'https://endpoints.leaflets.schwarz/v4/overview?client_locale=lidl%2Fde-DE';
const prospectUrl = 'https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&amp;lf=HHZ';
const flyerId = '01a216f1-9cd1-7c44-8578-8c3f225ff220';
const pdfUrl = `https://assets.leaflets.schwarz/leaflets/pdfs/${flyerId}/Aktionsprospekt-30-11-2026-05-12-2026-01.pdf`;
const storeHtml = `<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org', '@type': 'GroceryStore', name: 'Lidl - Zellingen',
  address: { '@type': 'PostalAddress', streetAddress: 'Am Güßgraben 2', postalCode: '97225', addressLocality: 'Zellingen' }
})}</script>`;
const indexHtml = `<a id="flyer-${flyerId}" data-track-id="${flyerId}" href="${prospectUrl}">Aktionsprospekt 30.11.2026 – 05.12.2026</a>`;
const flyer = {
  id: flyerId, title: '30.11.2026 – 05.12.2026', locale: 'de-DE', clientLocale: 'lidl/de-DE',
  countryCode: 'DE', offerStartDate: '2026-11-30', offerEndDate: '2026-12-05',
  regions: [{ code: '0' }], hiResPdfUrl: pdfUrl, pages: [{ number: 1 }, { number: 2 }]
};
const overviewFlyer = {
  id: flyerId, name: 'Aktionsprospekt', title: flyer.title, offerStartDate: flyer.offerStartDate,
  offerEndDate: flyer.offerEndDate, regions: [{ type: 'national', code: '0' }],
  flyerJson: 'https://endpoints.leaflets.schwarz/v4/flyer?version=4&flyer_identifier=aktionsprospekt-30-11-2026-05-12-2026-3bde78&client=lidl',
  flyerUrlAbsolute: prospectUrl.replaceAll('&amp;', '&'), pdfUrl, hiResPdfUrl: pdfUrl
};
const overview = { success: true, categories: [{ name: 'Filial-Angebote', subcategories: [{ name: 'Unsere Aktionsprospekte', flyers: [overviewFlyer] }] }] };
const page19Golden = JSON.parse(fs.readFileSync(new URL('./fixtures/lidl-page19-golden.json', import.meta.url), 'utf8'));
const page17Golden = JSON.parse(fs.readFileSync(new URL('./fixtures/lidl-page17-golden.json', import.meta.url), 'utf8'));
const page18Golden = JSON.parse(fs.readFileSync(new URL('./fixtures/lidl-page18-golden.json', import.meta.url), 'utf8'));
const page20Golden = JSON.parse(fs.readFileSync(new URL('./fixtures/lidl-page20-golden.json', import.meta.url), 'utf8'));
const page22Golden = JSON.parse(fs.readFileSync(new URL('./fixtures/lidl-page22-golden.json', import.meta.url), 'utf8'));
const currentLidlPage23 = JSON.parse(fs.readFileSync(new URL('./fixtures/lidl-page23-2026-12-09.json', import.meta.url), 'utf8'));
const currentLidlPages72And73 = JSON.parse(fs.readFileSync(new URL('./fixtures/lidl-pages72-73-2026-12-05.json', import.meta.url), 'utf8'));
const currentLidlPage5 = JSON.parse(fs.readFileSync(new URL('./fixtures/lidl-page5-2026-12-05.json', import.meta.url), 'utf8'));
const currentLidlPage8 = JSON.parse(fs.readFileSync(new URL('./fixtures/lidl-page8-2026-12-15.json', import.meta.url), 'utf8'));
const currentLidlPage4 = JSON.parse(fs.readFileSync(new URL('./fixtures/lidl-page4-2026-12-22.json', import.meta.url), 'utf8'));
const currentLidlPage17 = JSON.parse(fs.readFileSync(new URL('./fixtures/lidl-page17-2026-12-15.json', import.meta.url), 'utf8'));
const currentLidlPages17To22 = JSON.parse(fs.readFileSync(new URL('./fixtures/lidl-pages17-22-current-2026-12-05.json', import.meta.url), 'utf8'));
const currentLidlCouponPages = [
  {
    pageNumber: 2, width: 467.717, height: 793.701, items: [
      { text: '12.12.', x: 52.9, y: 496.9, width: 24.0 },
      { text: '25% auf', x: 35.8, y: 472.7, width: 37.1 },
      { text: 'Belbake', x: 33.5, y: 462.3, width: 38.6 },
      { text: 'Belbake', x: 52.9, y: 360.8, width: 25.8 },
      { text: 'z.B. Weizenmehl,', x: 52.9, y: 352.8, width: 51.9 },
      { text: 'Mandelkerne,', x: 52.9, y: 344.8, width: 42.0 },
      { text: 'Bourbon', x: 52.9, y: 336.8, width: 26.8 },
      { text: 'Vanilleschote', x: 52.9, y: 328.8, width: 41.3 },
      { text: '14.12.', x: 304.3, y: 596.1, width: 24.3 },
      { text: '30% auf', x: 323.1, y: 562.3, width: 38.0 },
      { text: 'Backwaren', x: 314.2, y: 551.9, width: 52.7 },
      { text: 'z.B. Berliner, Bauernmildes,', x: 304.3, y: 535.7, width: 83.9 },
      { text: 'Bioland Vollkorn-Körner-Krusti', x: 304.3, y: 527.7, width: 94.2 },
      { text: '19.12.', x: 274.0, y: 142.5, width: 24.2 },
      { text: '30% auf', x: 284.8, y: 116.4, width: 38.0 },
      { text: 'Alesto', x: 287.0, y: 105.9, width: 30.6 },
      { text: 'Alesto', x: 274.0, y: 86.4, width: 20.1 },
      { text: 'z.B. Cashew,', x: 274.0, y: 78.4, width: 36.9 },
      { text: 'Walnusskerne,', x: 274.0, y: 70.4, width: 43.6 },
      { text: 'Mandeln', x: 274.0, y: 62.4, width: 26.8 }
    ]
  },
  {
    pageNumber: 3, width: 467.717, height: 793.701, items: [
      { text: '5.12.', x: 50.9, y: 706.6, width: 19.7 },
      { text: 'Gratis ab', x: 44.6, y: 682.3, width: 42.9 },
      { text: '10 € Einkauf', x: 35.2, y: 671.9, width: 57.9 },
      { text: 'Favorina', x: 50.9, y: 547.7, width: 27.4 },
      { text: 'Kleiner', x: 50.9, y: 539.7, width: 21.8 },
      { text: 'Weihnachtsmann', x: 50.9, y: 531.7, width: 53.2 },
      { text: '7.12.', x: 207.2, y: 706.6, width: 19.0 },
      { text: 'Gratis ab', x: 202.1, y: 682.3, width: 42.9 },
      { text: '10 € Einkauf', x: 192.8, y: 671.9, width: 57.9 },
      { text: 'Abb.', x: 207.2, y: 562.7, width: 11.9 },
      { text: 'ähnlich', x: 207.2, y: 555.5, width: 19.3 },
      { text: 'Mini-Weihnachtsstern', x: 207.2, y: 539.6, width: 67.5 },
      { text: 'oder Fin Carré Schokolade', x: 207.2, y: 531.6, width: 80.7 },
      { text: '4.12.', x: 155.9, y: 398.8, width: 20.1 },
      { text: '20% auf', x: 133.5, y: 377.3, width: 38.2 },
      { text: 'Milbona', x: 131.2, y: 366.8, width: 39.9 },
      { text: 'Milbona', x: 155.9, y: 246.5, width: 26.3 },
      { text: 'z.B. Schlagsahne, Gouda,', x: 155.9, y: 238.5, width: 75.1 },
      { text: 'H-Milch', x: 155.9, y: 230.5, width: 24.3 },
      { text: '17.12.', x: 122.3, y: 198.4, width: 23.1 },
      { text: '30% auf Weine', x: 96.3, y: 176.7, width: 70.5 },
      { text: 'in der Filiale', x: 100.4, y: 166.2, width: 59.4 },
      { text: 'z.B. Müller-Thurgau Pfalz/', x: 122.3, y: 88.5, width: 76.1 },
      { text: 'Lemberger Württemberg QbA', x: 122.3, y: 67.5, width: 67.2 }
    ]
  }
];

function response(url, body, contentType = 'text/plain') {
  const bytes = typeof body === 'string' ? new TextEncoder().encode(body) : body;
  return { ok: true, status: 200, url, headers: { get: () => contentType }, arrayBuffer: async () => bytes.slice().buffer };
}

function fetchSequence({ index = overview, api = { success: true, flyer }, pdf = new TextEncoder().encode('%PDF-1.7\nfixture') } = {}) {
  const calls = [];
  const fetchImpl = async (url) => {
    calls.push(url);
    if (url === indexUrl) return response(url, JSON.stringify(index), 'application/json');
    if (url.startsWith('https://endpoints.leaflets.schwarz/v4/flyer?')) return response(url, JSON.stringify(api), 'application/json');
    if (url === storeUrl) return response(url, storeHtml, 'text/html');
    if (url === pdfUrl) return response(url, pdf, 'application/pdf');
    throw new Error(`Unexpected URL ${url}`);
  };
  return { fetchImpl, calls };
}

test('selects the official Lidl weekly prospect using its displayed offer dates', () => {
  const lidlIndexUrl = 'https://www.lidl.de/c/online-prospekte/s10005610';
  assert.equal(extractLidlProspectLinks(indexHtml, lidlIndexUrl)[0].identifier, 'aktionsprospekt-30-11-2026-05-12-2026-3bde78');
  assert.equal(selectLidlProspectForDate(indexHtml, '2026-11-30', lidlIndexUrl).flyerId, flyerId);
  assert.equal(selectLidlProspectForDate(indexHtml, '2026-12-05', lidlIndexUrl).validUntil, '2026-12-05');
  assert.equal(selectLidlProspectForDate(indexHtml, '2026-12-06', lidlIndexUrl), null);
  assert.throws(() => selectLidlProspectForDate(indexHtml, '2026-02-30', lidlIndexUrl), /ungültig/);
  assert.deepEqual(extractLidlProspectLinks(indexHtml, 'https://example.com/'), []);
});

test('confirms the configured Lidl branch only from its official JSON-LD address', () => {
  assert.equal(readLidlStoreAddress(storeHtml, 'Am Güßgraben 2, 97225 Zellingen'), 'Am Güßgraben 2, 97225 Zellingen');
  assert.equal(readLidlStoreAddress(storeHtml, 'Am Güßgraben 3, 97225 Zellingen'), null);
});

test('selects only the national official flyer and does not infer a store assignment', () => {
  assert.equal(selectLidlOverviewProspect(overview, '2026-11-30').flyerId, flyerId);
  const regionalOnly = structuredClone(overview);
  regionalOnly.categories[0].subcategories[0].flyers[0].regions = [{ type: 'offer_region', code: '19' }];
  assert.equal(selectLidlOverviewProspect(regionalOnly, '2026-11-30'), null);
  const ambiguous = structuredClone(overview);
  ambiguous.categories[0].subcategories[0].flyers.push({ ...overviewFlyer, id: 'another-id' });
  assert.equal(selectLidlOverviewProspect(ambiguous, '2026-11-30'), null);
});

test('reads the complete official PDF text layer and keeps offer coverage open', async () => {
  const { fetchImpl, calls } = fetchSequence();
  const result = await collectLidlOfficialProspect({
    indexUrl, storeUrl, expectedAddress: 'Am Güßgraben 2, 97225 Zellingen', targetDate: '2026-11-30', fetchImpl,
    pdfReader: async (bytes) => {
      assert.equal(new TextDecoder().decode(bytes.subarray(0, 5)), '%PDF-');
      return [{ pageNumber: 1, items: [{ text: 'Käse', x: 20, y: 50 }] }, { pageNumber: 2, items: [{ text: '2,99 €', x: 300, y: 80 }] }];
    }
  });
  assert.equal(result.status, 'available');
  assert.equal(result.visibleAddress, 'Am Güßgraben 2, 97225 Zellingen');
  assert.equal(result.locationStatus, 'matched');
  assert.equal(result.metadata.flyerId, flyerId);
  assert.equal(result.metadata.issueUrl, prospectUrl.replaceAll('&amp;', '&'));
  assert.equal(result.metadata.validFrom, '2026-11-30');
  assert.equal(result.pagesExpected, 2);
  assert.equal(result.pagesRead, 2);
  assert.equal(result.textPageCount, 2);
  assert.equal(result.textItemCount, 2);
  assert.equal(typeof result.pdfDownloadMs, 'number');
  assert.equal(typeof result.sourceMetadataMs, 'number');
  assert.equal(typeof result.pdfExtractionMs, 'number');
  assert.equal(result.retrievalMs, result.sourceMetadataMs + result.pdfDownloadMs);
  assert.equal(calls.length, 4);
});

test('segments Lidl page 19 cards inside printed cells and preserves the eight manual food matches', () => {
  const result = extractLidlPage19Cards(page19Golden.page, page19Golden.expectedValidity);
  const cards = new Map(result.cards.map((card) => [card.cardId, card]));
  assert.equal(result.cards.length, 11, 'the page contains eight human food/drink cards and three neighboring nonfood/petfood cards');
  assert.deepEqual(result.unmatchedPrices, []);

  for (const expected of page19Golden.expectedFoodCards) {
    const card = cards.get(expected.cardId);
    assert.ok(card, `missing spatial card ${expected.cardId}`);
    assert.equal(card.product, expected.product, expected.cardId);
    assert.equal(card.price, expected.price, expected.cardId);
    assert.equal(card.packSizeText, expected.packSizeText, expected.cardId);
    if (expected.unitPriceText) assert.equal(card.unitPriceText, expected.unitPriceText, expected.cardId);
    if (expected.loyaltyUnitPriceText) assert.equal(card.loyaltyUnitPriceText, expected.loyaltyUnitPriceText, expected.cardId);
    if (expected.referencePrice != null) assert.equal(card.referencePrice?.value, expected.referencePrice, expected.cardId);
    if (expected.discountText) assert.ok(card.discountTexts.includes(expected.discountText), expected.cardId);
    if (expected.loyaltyDiscountText) assert.ok(card.discountTexts.includes(expected.loyaltyDiscountText), expected.cardId);
    if (expected.promotionText) assert.equal(card.promotionText, expected.promotionText, expected.cardId);
    if (expected.depositText) assert.equal(card.depositText, expected.depositText, expected.cardId);
    if (expected.loyaltyPrice != null) assert.equal(card.loyaltyPrice, expected.loyaltyPrice, expected.cardId);
    assert.equal(card.validFrom, page19Golden.expectedValidity.validFrom, expected.cardId);
    assert.equal(card.validUntil, page19Golden.expectedValidity.validUntil, expected.cardId);
    for (const evidence of expected.evidence) assert.ok(card.text.includes(evidence), `${expected.cardId} missing visible evidence: ${evidence}`);
    assert.equal(card.state, expected.needsReview ? 'needs-review' : 'candidate', expected.cardId);
    if (expected.visualNote) assert.ok(card.reasons.some((reason) => /OCR|Textlayer/i.test(reason)), expected.cardId);
  }

  const paulaner = cards.get('p19-row-3-c1');
  assert.equal(paulaner.price, 7.99);
  assert.equal(paulaner.loyaltyPrice, 7.49);
  assert.equal(paulaner.loyaltyProgram, 'Lidl Plus');
  assert.ok(paulaner.text.includes('Mit Lidl Plus'));

  for (const neighbor of page19Golden.excludedNeighborCards) {
    const card = cards.get(neighbor.cardId);
    assert.ok(card, `neighbor card ${neighbor.cardId} should stay in its own cell`);
    assert.equal(card.product, neighbor.product);
    assert.equal(card.price, neighbor.price);
  }
  assert.ok(!cards.get('p19-row-1-c2').text.includes('BABYBEL'));
  assert.ok(!cards.get('p19-row-2-c3').text.includes('THOMY'));
});

test('dispatches audited Lidl reference pages before the generic layout detector', () => {
  const reference = extractLidlProspectPageCards(page19Golden.page, page19Golden.expectedValidity);
  assert.equal(reference.cards.length, 11);
  assert.equal(reference.cards.find((card) => card.cardId === 'p19-row-2-c1')?.product, 'BÜRGER Gnocchi XXL');

  const unknown = extractLidlProspectPageCards({
    pageNumber: 41,
    width: 600,
    height: 800,
    items: [
      { text: 'MÜSLI', x: 55, y: 690, width: 100, height: 16 },
      { text: '500 g', x: 55, y: 660, width: 65, height: 14 },
      { text: '2.49*', x: 72, y: 620, width: 55, height: 32 },
      { text: 'KÄSE', x: 355, y: 690, width: 90, height: 16 },
      { text: '250 g', x: 355, y: 660, width: 65, height: 14 },
      { text: '1.99*', x: 372, y: 620, width: 55, height: 32 }
    ]
  });
  assert.equal(unknown.status, 'unknown-layout');
  assert.equal(unknown.cards.length, 0);
});

test('classifies all 40 current Lidl food and beverage cards on pages 17–22', async () => {
  assert.equal(currentLidlPages17To22.sourcePdfSha256, currentLidlPages72And73.sourcePdfSha256);
  const { config } = validateConfig(await loadConfig('kaufda-parser.config.json'));
  const market = config.markets.find((entry) => entry.key === 'Lidl-Zellingen');
  const classificationConfig = { ...config, targetDate: '2026-12-05', categoryScopeActive: false };
  const expectedVariantPacks = new Map([
    ['MILKA Tafelschokolade', '250/275/276/300 g'],
    ['ALESTO Nüsse/Früchte', '100/80/125 g'],
    ['AOSTE Stickado/ Longhetti', '60/65/70/90 g']
  ]);
  let foodCount = 0;
  let nonFoodCount = 0;

  for (const reference of currentLidlPages17To22.pages) {
    const result = extractLidlProspectPageCards(reference.page, {
      ...currentLidlPages17To22.targetValidity,
      pdfSha256: currentLidlPages17To22.sourcePdfSha256
    });
    assert.equal(result.status, 'grid-detected', `page ${reference.page.pageNumber}`);
    assert.deepEqual(result.unmatchedPrices, [], `page ${reference.page.pageNumber}`);
    const cards = new Map(result.cards.map((card) => [card.cardId, card]));

    for (const expected of reference.expectedFoodCards) {
      const card = cards.get(expected.cardId);
      assert.ok(card, `missing ${expected.cardId}`);
      assert.equal(card.product, expected.product, expected.cardId);
      assert.equal(card.price, expected.price, expected.cardId);
      assert.equal(card.packSizeText, expected.packSizeText, expected.cardId);
      assert.equal(card.validFrom, '2026-11-30', expected.cardId);
      assert.equal(card.validUntil, '2026-12-05', expected.cardId);
      const assessment = assessOffer({
        ...card,
        name: card.product,
        text: card.text,
        source: 'lidl-official-prospect',
        sourceUrl: `${currentLidlPages17To22.officialIssueUrl}#page=${card.sourcePageNumber}`,
        sourcePage: `${currentLidlPages17To22.officialIssueUrl}#page=${card.sourcePageNumber}`,
        validity: { status: 'complete', validFrom: card.validFrom, validUntil: card.validUntil },
        cardId: card.cardId
      }, market, classificationConfig, '2026-12-05T00:00:00Z');
      assert.equal(assessment.classification.label, 'food', expected.cardId);
      assert.ok(assessment.offer, `${expected.cardId} must produce an offer record`);
      assert.equal(assessment.offer.product, expected.product, expected.cardId);
      assert.equal(assessment.offer.price, expected.price, expected.cardId);
      assert.equal(assessment.offer.validFrom, '2026-11-30', expected.cardId);
      assert.equal(assessment.offer.validUntil, '2026-12-05', expected.cardId);
      const expectedPack = expectedVariantPacks.get(expected.product);
      if (expectedPack) {
        assert.equal(assessment.offer.pack, expectedPack, expected.cardId);
        assert.equal(assessment.offer.packSizeValue, null, expected.cardId);
        assert.equal(assessment.offer.fieldStatus.packSize, 'ambiguous', expected.cardId);
        assert.equal(assessment.offer.planningStatus, 'needs-review', expected.cardId);
      }
      foodCount += 1;
    }

    for (const card of result.cards) {
      if (reference.expectedFoodCards.some((expected) => expected.cardId === card.cardId)) continue;
      const assessment = assessOffer({
        ...card,
        name: card.product,
        text: card.text,
        source: 'lidl-official-prospect',
        sourceUrl: `${currentLidlPages17To22.officialIssueUrl}#page=${card.sourcePageNumber}`,
        sourcePage: `${currentLidlPages17To22.officialIssueUrl}#page=${card.sourcePageNumber}`,
        validity: { status: 'complete', validFrom: card.validFrom, validUntil: card.validUntil },
        cardId: card.cardId
      }, market, classificationConfig, '2026-12-05T00:00:00Z');
      assert.equal(assessment.classification.label, 'nonfood', card.cardId);
      nonFoodCount += 1;
    }
  }

  assert.equal(foodCount, 40);
  assert.equal(nonFoodCount, 3);
});

test('parse → Einzelmarkt-Verify behält konkrete Lidl-Seiten-URL und getrennte Kartenbelege', async () => {
  const sourceConfig = await loadConfig('kaufda-parser.config.json');
  const market = sourceConfig.markets.find((entry) => entry.key === 'Lidl-Zellingen');
  const config = mergeConfig({ ...sourceConfig, targetDate: '2026-11-30', categoryScopeActive: false });
  const card = extractLidlPage19Cards(page19Golden.page, page19Golden.expectedValidity).cards
    .find((candidate) => candidate.cardId === 'p19-row-2-c3');
  const pageUrl = `${prospectUrl.replaceAll('&amp;', '&')}#page=${card.sourcePageNumber}`;
  const offer = assessOffer({
    ...card,
    name: card.product,
    text: card.text,
    price: card.price,
    priceText: card.priceText,
    packSizeText: card.packSizeText,
    sourceUrl: pageUrl,
    sourcePage: pageUrl,
    source: 'lidl-official-prospect',
    cardId: card.cardId,
    imageProductStatus: 'not-required',
    validity: { status: 'complete', validFrom: card.validFrom, validUntil: card.validUntil }
  }, market, config, '2026-11-29T12:00:00.000Z').offer;
  const document = buildOffersDocument({
    config,
    results: [{ marketKey: market.key, market: market.label, store: market.store, locationStatus: 'matched', completenessStatus: 'incomplete', errors: [] }],
    offers: [{ ...offer, marketLocationStatus: 'matched' }],
    fetchedAt: '2026-11-29T12:00:00.000Z'
  });
  assert.equal(document.offers[0].sourcePage, pageUrl);
  assert.equal(document.offers[0].sourcePageNumber, 19);
  assert.equal(document.offers[0].sourceId, card.cardId);
  assert.equal(document.offers[0].evidence.sourcePage, pageUrl);
  assert.equal(validateOutputDocument(document, { targetDate: '2026-11-30' }).valid, true);
  const schema = JSON.parse(fs.readFileSync(new URL('../schemas/vorratskompass-offers-v1.schema.json', import.meta.url), 'utf8'));
  const ajv = new Ajv2020({ allErrors: true, strict: false });
  addFormats(ajv);
  const validateSchema = ajv.compile(schema);
  assert.equal(validateSchema(document), true, (validateSchema.errors ?? []).map((error) => `${error.instancePath} ${error.message}`).join('; '));
});

test('ordnet einen vertikal nahen Lidl-Plus-Preis aus einem anderen Preisblock nicht zu', () => {
  const page = structuredClone(page19Golden.page);
  page.items = page.items.filter((item) => !(item.text === '7.49*' && item.x < 50));
  page.items.push({ text: '6.49*', x: 116, y: 231.7323, width: 50, height: 40 });
  const result = extractLidlPage19Cards(page, page19Golden.expectedValidity);
  const card = result.cards.find((candidate) => candidate.cardId === 'p19-row-3-c1');
  assert.ok(card);
  assert.equal(card.price, null);
  assert.equal(card.loyaltyPrice, null);
  assert.equal(card.loyaltyProgram, null);
  assert.equal(card.state, 'needs-review');
});

test('detects a prospect card grid from price geometry without page-specific coordinates', () => {
  const independentGrid = {
    pageNumber: 41,
    width: 600,
    height: 800,
    items: [
      { text: 'MÜSLI', x: 55, y: 690, width: 100, height: 16 },
      { text: '500 g', x: 55, y: 660, width: 65, height: 14 },
      { text: '2.49*', x: 72, y: 620, width: 55, height: 32 },
      { text: 'KÄSE', x: 355, y: 690, width: 90, height: 16 },
      { text: '250 g', x: 355, y: 660, width: 65, height: 14 },
      { text: '1.99*', x: 372, y: 620, width: 55, height: 32 },
      { text: 'SAFT', x: 55, y: 330, width: 80, height: 16 },
      { text: '1 l', x: 55, y: 300, width: 40, height: 14 },
      { text: '1.29*', x: 72, y: 260, width: 55, height: 32 },
      { text: 'TEE', x: 355, y: 330, width: 60, height: 16 },
      { text: '20 Beutel', x: 355, y: 300, width: 70, height: 14 },
      { text: '1.49*', x: 372, y: 260, width: 55, height: 32 }
    ]
  };
  const result = extractLidlPageCards(independentGrid, { validFrom: '2026-11-30', validUntil: '2026-12-05' });
  assert.equal(result.status, 'grid-detected');
  assert.equal(result.rowCount, 2);
  assert.equal(result.columnCount, 2);
  assert.equal(result.cards.length, 4);
  assert.equal(result.unmatchedPrices.length, 0);

  const unknown = extractLidlPageCards({ ...independentGrid, items: independentGrid.items.slice(0, 3) });
  assert.equal(unknown.status, 'unknown-layout');
  assert.equal(unknown.cards.length, 0);
  assert.equal(unknown.unmatchedPrices.length, 1);
});

test('normalisiert Lidl-Preise der Form 9.- ohne Referenzzeilen zu verschlucken', () => {
  const page = {
    pageNumber: 30,
    width: 600,
    height: 800,
    items: [
      { text: 'CHEF SELECT', x: 45, y: 680, width: 120, height: 14 },
      { text: 'Schweinefilet', x: 45, y: 650, width: 120, height: 14 },
      { text: 'Je 750 g', x: 45, y: 620, width: 80, height: 12 },
      { text: '9.-*', x: 60, y: 580, width: 55, height: 32 },
      { text: 'CHEF SELECT', x: 345, y: 680, width: 120, height: 14 },
      { text: 'Kartoffelgratin', x: 345, y: 650, width: 120, height: 14 },
      { text: 'Je 400 g', x: 345, y: 620, width: 80, height: 12 },
      { text: '2.99*', x: 360, y: 580, width: 55, height: 32 },
      { text: 'DELUXE', x: 45, y: 280, width: 80, height: 14 },
      { text: 'Hirschkeule', x: 45, y: 250, width: 100, height: 14 },
      { text: '16.00*', x: 60, y: 210, width: 55, height: 32 },
      { text: 'DELUXE', x: 345, y: 280, width: 80, height: 14 },
      { text: 'Lammfilets', x: 345, y: 250, width: 100, height: 14 },
      { text: '12.99*', x: 360, y: 210, width: 55, height: 32 }
    ]
  };
  const result = extractLidlPageCards(page, { validFrom: '2026-11-30', validUntil: '2026-12-05' });
  assert.equal(result.status, 'grid-detected');
  assert.equal(result.cards.find((card) => card.price === 9)?.price, 9);
});

test('erkennt eine einzelne stabile Drei-Karten-Zeile nur als prüfpflichtig', () => {
  const page = {
    pageNumber: 36,
    width: 600,
    height: 800,
    items: [
      { text: 'CHAMPAGNER', x: 45, y: 680, width: 120, height: 14 },
      { text: '0,75 l', x: 45, y: 650, width: 50, height: 12 },
      { text: '21.99*', x: 60, y: 580, width: 55, height: 32 },
      { text: 'ROTWEIN', x: 245, y: 680, width: 120, height: 14 },
      { text: '0,75 l', x: 245, y: 650, width: 50, height: 12 },
      { text: '4.99*', x: 260, y: 580, width: 55, height: 32 },
      { text: 'WEISSWEIN', x: 445, y: 680, width: 120, height: 14 },
      { text: '0,75 l', x: 445, y: 650, width: 50, height: 12 },
      { text: '11.99*', x: 460, y: 580, width: 55, height: 32 }
    ]
  };
  const result = extractLidlPageCards(page, { validFrom: '2026-11-30', validUntil: '2026-12-05' });
  assert.equal(result.status, 'grid-detected');
  assert.equal(result.cards.length, 3);
  assert.equal(result.cards.every((card) => card.state === 'needs-review'), true);
});

test('bindet Text aus einer benachbarten Rasterzeile nicht an den falschen Preisanker', () => {
  const items = [];
  const columns = [80, 280, 480];
  const rows = [80, 280, 500];
  for (const [rowIndex, y] of rows.entries()) {
    for (const [columnIndex, x] of columns.entries()) {
      const price = rowIndex === 0 && columnIndex === 2 ? '5.99*'
        : rowIndex === 1 && columnIndex === 2 ? '0.89*'
          : `${rowIndex + columnIndex + 1}.99*`;
      items.push({ text: price, x, y, width: 52, height: 32 });
      items.push({ text: 'MILBONA', x: x - 15, y: y + 92, width: 45, height: 10 });
      items.push({ text: rowIndex === 0 && columnIndex === 2 ? 'Weißkäse' : 'Käse', x: x - 15, y: y + 80, width: 45, height: 10 });
      items.push({ text: rowIndex === 0 && columnIndex === 2 ? 'Je 1,5 kg' : 'Je 150 g', x: x - 15, y: y + 48, width: 45, height: 8 });
    }
  }
  const result = extractLidlPageCards({ pageNumber: 24, width: 600, height: 800, items });
  const bottomRight = result.cards.find((card) => card.cardId === 'p24-row-3-c3');
  const middleRight = result.cards.find((card) => card.cardId === 'p24-row-2-c3');
  assert.equal(result.status, 'grid-detected');
  assert.equal(bottomRight?.product, 'MILBONA Weißkäse');
  assert.equal(bottomRight?.price, 5.99);
  assert.equal(bottomRight?.packSizeText, 'Je 1,5 kg');
  assert.equal(middleRight?.product, 'MILBONA Käse');
  assert.equal(middleRight?.price, 0.89);
  assert.equal(middleRight?.packSizeText, 'Je 150 g');
});

test('automatische Erkennung meldet bekannte unregelmäßige Layouts nicht als vollständige Angebotskarten', () => {
  const unknown = extractLidlPageCards(page20Golden.page, page20Golden.expectedValidity);
  assert.equal(unknown.status, 'unknown-layout');
  assert.equal(unknown.cards.length, 0);
  assert.equal(unknown.unmatchedPrices.length, 8);
});



test('erkennt ein stabiles Zwei-zu-Drei-Raster trotz ausgelassener Spalte', () => {
  const irregular = {
    pageNumber: 28,
    width: 600,
    height: 800,
    items: [
      { text: '42.99*', x: 205, y: 40, width: 55, height: 32 },
      { text: '3.99*', x: 405, y: 40, width: 55, height: 32 },
      { text: '2.99*', x: 95, y: 220, width: 55, height: 32 },
      { text: '1.99*', x: 250, y: 220, width: 55, height: 32 },
      { text: '3.49*', x: 405, y: 220, width: 55, height: 32 },
      { text: 'PALETA SERRANA', x: 20, y: 70, width: 120, height: 16 },
      { text: 'DELUXE ZIEGENFRISCHKÄSE', x: 315, y: 70, width: 180, height: 16 },
      { text: 'DELUXE SALAMI TRIO', x: 40, y: 270, width: 160, height: 16 },
      { text: 'GOURMET-SALAMI', x: 200, y: 270, width: 140, height: 16 },
      { text: 'DELUXE SALAMI', x: 390, y: 270, width: 120, height: 16 }
    ]
  };
  const result = extractLidlPageCards(irregular, { validFrom: '2026-11-30', validUntil: '2026-12-05' });
  assert.equal(result.status, 'grid-detected');
  assert.equal(result.cards.length, 5);
  assert.equal(result.unmatchedPrices.length, 0);
  assert.equal(result.cards.every((card) => card.state === 'needs-review'), true);
});

test('ordnet sparse Randzeilen an die wiederkehrende Drei-Spaltenachse zu', () => {
  const items = [
    { text: '1.59*', x: 155, y: 40, width: 54, height: 40 },
    { text: '2.49*', x: 368, y: 40, width: 56, height: 40 },
    { text: '2.29*', x: 78, y: 220, width: 58, height: 40 },
    { text: '1.49*', x: 372, y: 220, width: 53, height: 40 },
    { text: '2.49*', x: 75, y: 395, width: 56, height: 40 },
    { text: '2.49*', x: 229, y: 395, width: 56, height: 40 },
    { text: '2.22*', x: 365, y: 395, width: 57, height: 40 },
    { text: '1.59*', x: 227, y: 570, width: 53, height: 40 },
    { text: '2.49*', x: 368, y: 570, width: 56, height: 40 }
  ];
  const result = extractLidlPageCards({ pageNumber: 38, width: 468, height: 794, items }, { validFrom: '2026-11-30', validUntil: '2026-12-05' });
  assert.equal(result.status, 'grid-detected');
  assert.equal(result.cards.length, 9);
  assert.equal(result.unmatchedPrices.length, 0);
  assert.equal(result.cards.every((card) => card.state === 'needs-review'), true);
});

test('ordnet einen isolierten oberen Preisanker der wiederkehrenden Lidl-Spaltenachse zu', () => {
  const items = [
    { text: '1.39*', x: 205, y: 40, width: 55, height: 32 },
    { text: '2.99*', x: 70, y: 220, width: 55, height: 32 },
    { text: '2.22*', x: 250, y: 220, width: 55, height: 32 },
    { text: '1.29*', x: 430, y: 220, width: 55, height: 32 },
    { text: '1.49*', x: 70, y: 400, width: 55, height: 32 },
    { text: '6.99*', x: 250, y: 400, width: 55, height: 32 },
    { text: '3.29*', x: 430, y: 400, width: 55, height: 32 },
    { text: '6.49*', x: 70, y: 580, width: 55, height: 32 },
    { text: '0.89*', x: 250, y: 580, width: 55, height: 32 },
    { text: '2.49*', x: 430, y: 580, width: 55, height: 32 }
  ];
  const result = extractLidlPageCards({ pageNumber: 76, width: 600, height: 800, items }, {
    validFrom: '2026-11-30',
    validUntil: '2026-12-05'
  });
  assert.equal(result.status, 'grid-detected');
  assert.equal(result.cards.length, 10);
  assert.equal(result.unmatchedPrices.length, 0);
  assert.equal(result.cards.every((card) => card.state === 'needs-review'), true);
});

test('segments Lidl page 17 cards and keeps app prices, normal prices, and variant packs in their own cells', () => {
  const result = extractLidlPage17Cards(page17Golden.page, page17Golden.expectedValidity);
  const cards = new Map(result.cards.map((card) => [card.cardId, card]));
  assert.equal(result.cards.length, page17Golden.expectedFoodCards.length);
  assert.deepEqual(result.unmatchedPrices, []);
  for (const expected of page17Golden.expectedFoodCards) {
    const card = cards.get(expected.cardId);
    assert.ok(card, `missing spatial card ${expected.cardId}`);
    assert.equal(card.product, expected.product, expected.cardId);
    assert.equal(card.price, expected.price, expected.cardId);
    assert.equal(card.packSizeText, expected.packSizeText, expected.cardId);
    for (const evidence of expected.evidence) assert.ok(card.text.includes(evidence), `${expected.cardId} missing visible evidence: ${evidence}`);
  }
  assert.equal(cards.get('p17-row-1-c3').loyaltyPrice, 2.99);
  assert.equal(cards.get('p17-row-2-c3').loyaltyPrice, 1.19);
  assert.deepEqual(cards.get('p17-row-3-c3').referencePrice, { label: 'Normalpreis', value: 2.19 });
  assert.equal(cards.get('p17-row-3-c3').loyaltyPrice, 1.19);
  assert.deepEqual(cards.get('p17-row-4-c3').referencePrice, { label: 'Normalpreis', value: 7.99 });
  assert.equal(cards.get('p17-row-4-c3').loyaltyPrice, 5.99);
});

test('segments Lidl page 18 food cards without inventing the empty neighbor cell', async () => {
  const result = extractLidlPage18Cards(page18Golden.page, page18Golden.expectedValidity);
  const cards = new Map(result.cards.map((card) => [card.cardId, card]));
  assert.equal(result.cards.length, page18Golden.expectedFoodCards.length);
  assert.deepEqual(result.unmatchedPrices, []);
  assert.equal(cards.has('p18-row-3-c3'), false);
  for (const expected of page18Golden.expectedFoodCards) {
    const card = cards.get(expected.cardId);
    assert.ok(card, `missing spatial card ${expected.cardId}`);
    assert.equal(card.product, expected.product, expected.cardId);
    assert.equal(card.price, expected.price, expected.cardId);
    assert.equal(card.packSizeText, expected.packSizeText, expected.cardId);
    for (const evidence of expected.evidence) assert.ok(card.text.includes(evidence), `${expected.cardId} missing visible evidence: ${evidence}`);
  }
  const { config } = validateConfig(await loadConfig('kaufda-parser.config.json'));
  const market = config.markets.find((entry) => entry.key === 'Lidl-Zellingen');
  const mulledWine = cards.get('p18-row-4-c3');
  const assessment = assessOffer({
    ...mulledWine,
    name: mulledWine.product,
    text: mulledWine.text,
    price: mulledWine.price,
    priceText: mulledWine.priceText,
    packSizeText: mulledWine.packSizeText,
    sourceUrl: prospectUrl.replaceAll('&amp;', '&'),
    source: 'lidl-official-prospect',
    cardId: mulledWine.cardId
  }, market, { ...config, targetDate: '2026-11-30', categoryScopeActive: false }, '2026-11-29T00:00:00Z');
  assert.equal(assessment.classification.label, 'food');
  assert.ok(assessment.offer, 'Glühwein is a beverage offer and should be retained for review');
  assert.equal(assessment.recognized, true);
});

test('segments all eight Lidl page 20 offers without crossing its irregular card boundaries', () => {
  const result = extractLidlPage20Cards(page20Golden.page, page20Golden.expectedValidity);
  const cards = new Map(result.cards.map((card) => [card.cardId, card]));
  assert.equal(cards.size, 8, 'page 20 visibly contains eight separate food/beverage offer cards');
  assert.deepEqual(result.unmatchedPrices, []);
  for (const expected of page20Golden.expectedFoodCards) {
    const card = cards.get(expected.cardId);
    assert.ok(card, `missing spatial card ${expected.cardId}`);
    assert.equal(card.product, expected.product, expected.cardId);
    assert.equal(card.price, expected.price, expected.cardId);
    assert.equal(card.packSizeText, expected.packSizeText, expected.cardId);
    assert.equal(card.validFrom, page20Golden.expectedValidity.validFrom, expected.cardId);
    assert.equal(card.validUntil, page20Golden.expectedValidity.validUntil, expected.cardId);
    assert.equal(card.state, expected.needsReview ? 'needs-review' : 'candidate', expected.cardId);
  }
  assert.equal(cards.get('p20-bottom-c1').price, 3.39, 'the adjacent small 3.99 reference price is not the offer price');
  assert.equal(cards.get('p20-bottom-c2').price, 13.99, 'the adjacent 17.99 reference price belongs to this bottle only');
  assert.equal(cards.get('p20-top-milka').unitPriceText, null, 'two visible pack/unit variants are not collapsed to one unit price');
  assert.equal(cards.get('p20-row-2-c2').unitPriceText, null, 'four visible pack/unit variants remain unresolved');
});

test('segments the single Lidl page 22 chocolate card and leaves headline/reference prices out of its price field', () => {
  const result = extractLidlPage22Cards(page22Golden.page, page22Golden.expectedValidity);
  assert.equal(result.cards.length, 1);
  assert.deepEqual(result.unmatchedPrices, []);
  const [card] = result.cards;
  const [expected] = page22Golden.expectedFoodCards;
  assert.equal(card.cardId, expected.cardId);
  assert.equal(card.product, expected.product);
  assert.equal(card.price, expected.price);
  assert.equal(card.packSizeText, expected.packSizeText);
  assert.ok(card.discountTexts.includes(expected.discountText));
  for (const evidence of expected.evidence) assert.ok(card.text.includes(evidence), `missing card evidence: ${evidence}`);
  assert.equal(card.referencePrice, null, '0.79 has no explicit price label in the PDF text layer');
});

test('reads an unambiguous visible Lidl product title without turning page footers into product names', async () => {
  const { page, sourcePdfSha256 } = currentLidlPage4;
  assert.equal(page.pageNumber, 4);
  assert.equal(sourcePdfSha256, '6886c4b432e89488a82052193d759afa115d7fadf4f8ba1400d635368312242e');
  const result = extractLidlProspectPageCards(page, { validFrom: '2026-12-21', validUntil: '2026-12-26' });
  const cards = new Map(result.cards.map((card) => [card.cardId, card]));
  assert.equal(cards.get('p4-row-3-c2').product, 'Bauerngurken');
  assert.equal(cards.get('p4-row-3-c2').price, 2.49);
  assert.equal(cards.get('p4-row-3-c2').packSizeText, '750 g');
  assert.equal(cards.get('p4-row-3-c1').product, null, 'the DHZ issue footer is not a product title');
  const { config } = validateConfig(await loadConfig('kaufda-parser.config.json'));
  const market = config.markets.find((entry) => entry.key === 'Lidl-Zellingen');
  const card = cards.get('p4-row-3-c2');
  const assessment = assessOffer({ ...card, name: card.product, source: 'lidl-official-prospect',
    sourceUrl: 'https://www.lidl.de/l/prospekte/aktionsprospekt-21-12-2026-26-12-2026/ar/0#page=4',
    sourcePageNumber: 4, validity: { status: 'complete', validFrom: card.validFrom, validUntil: card.validUntil } },
  market, { ...config, targetDate: '2026-12-22', categoryScopeActive: false }, '2026-12-22T00:00:00Z');
  assert.equal(assessment.offer?.fieldStatus.imageProduct, 'missing');
  assert.equal(assessment.offer?.planningStatus, 'ready', 'an exact official card binding can verify the card without image OCR');
});

test('segments the two fruit offers on the exact current Lidl page 8 and excludes award footnotes', async () => {
  const { page, sourcePdfSha256, sourceIssueUrl, visualAudit } = currentLidlPage8;
  assert.equal(page.pageNumber, 8);
  assert.equal(sourcePdfSha256, '0b30eccfc95f0ddd122c24bf9e7302e68f125ab607a355708ccaf7685a8af5c2');
  const result = extractLidlProspectPageCards(page, { pdfSha256: sourcePdfSha256 });
  assert.equal(result.status, 'grid-detected');
  assert.equal(result.cards.length, visualAudit.cards.length);
  assert.equal(getLidlManualReferenceFoodCardCount(sourcePdfSha256, page.pageNumber), visualAudit.cards.length);
  assert.deepEqual(result.unmatchedPrices, []);

  const cards = new Map(result.cards.map((card) => [card.cardId, card]));
  for (const expected of visualAudit.cards) {
    const card = cards.get(expected.cardId);
    assert.ok(card, `missing ${expected.cardId}`);
    assert.equal(card.product, expected.product);
    assert.equal(card.price, expected.price);
    assert.equal(card.packSizeText, expected.packSizeText);
    assert.equal(card.unitPriceText, expected.unitPriceText);
    assert.equal(card.validFrom, '2026-12-14');
    assert.equal(card.validUntil, '2026-12-19');
    assert.equal(card.bindingStatus, 'verified');
    assert.doesNotMatch(card.text, /Retail Award|YouGov|gesamten Handelsgruppen/i);
  }

  const { config } = validateConfig(await loadConfig('kaufda-parser.config.json'));
  const market = config.markets.find((entry) => entry.key === 'Lidl-Zellingen');
  for (const expected of visualAudit.cards) {
    const card = cards.get(expected.cardId);
    const assessment = assessOffer({
      ...card,
      name: card.product,
      text: card.text,
      price: card.price,
      priceText: card.priceText,
      packSizeText: card.packSizeText,
      source: 'lidl-official-prospect',
      sourceUrl: `${sourceIssueUrl}#page=8`,
      sourcePageNumber: 8,
      validity: { status: 'complete', validFrom: card.validFrom, validUntil: card.validUntil }
    }, market, { ...config, targetDate: '2026-12-15', categoryScopeActive: false }, '2026-12-15T00:00:00Z');
    assert.equal(assessment.classification.label, 'food', expected.cardId);
    assert.equal(assessment.classification.confidence, 'high', expected.cardId);
    assert.ok(assessment.offer, `${expected.cardId} should be retained as a verified market offer`);
    assert.equal(assessment.offer.marketKey, 'Lidl-Zellingen');
    assert.equal(assessment.offer.fieldStatus.product, 'visible');
    assert.equal(assessment.offer.fieldStatus.imageProduct, 'not-required');
  }
});

test('segments all seven food cards on the exact current Lidl page 17 and binds manual reference counts to PDF versions', () => {
  const { page, sourcePdfSha256, visualAudit } = currentLidlPage17;
  assert.equal(page.pageNumber, 17);
  assert.equal(sourcePdfSha256, '0b30eccfc95f0ddd122c24bf9e7302e68f125ab607a355708ccaf7685a8af5c2');
  const result = extractLidlProspectPageCards(page, {
    pdfSha256: sourcePdfSha256,
    validFrom: '2026-12-14',
    validUntil: '2026-12-19'
  });
  assert.equal(result.cards.length, visualAudit.cards.length);
  assert.deepEqual(result.unmatchedPrices, []);
  assert.equal(getLidlManualReferenceFoodCardCount(sourcePdfSha256, page.pageNumber), 7);
  assert.equal(getLidlManualReferenceFoodCardCount('061179bc15ad3e443c2019d7da9918d78e37325ae636179f645613eda0342cbf', 17), 12);
  assert.equal(getLidlManualReferenceFoodCardCount(sourcePdfSha256, 18), null);

  const cards = new Map(result.cards.map((card) => [card.cardId, card]));
  for (const expected of visualAudit.cards) {
    const card = cards.get(expected.cardId);
    assert.ok(card, `missing ${expected.cardId}`);
    assert.equal(card.product, expected.product);
    assert.equal(card.price, expected.price);
    assert.equal(card.packSizeText, expected.packSizeText);
    assert.equal(card.bindingStatus, 'verified');
  }
  assert.equal(cards.get('p17-minutensteaks').loyaltyPrice, 4.99);
  assert.equal(cards.get('p17-minutensteaks').unitPriceText, '1 kg = 18.72');
  assert.equal(cards.get('p17-minutensteaks').loyaltyUnitPriceText, '1 kg = 15.59');
  assert.equal(cards.get('p17-haehnchenfluegel').loyaltyPrice, 4.49);
  assert.equal(cards.get('p17-haehnchenfluegel').unitPriceText, '1 kg = 4.99');
  assert.equal(cards.get('p17-haehnchenfluegel').loyaltyUnitPriceText, '1 kg = 4.08');
  assert.equal(cards.get('p17-bratwurst').state, 'needs-review');
  assert.match(cards.get('p17-bratwurst').reasons.join(' '), /Standardpackung 400 g/);
  assert.equal(extractLidlProspectPageCards(page, { pdfSha256: 'unverified' }).status, 'unknown-layout');
});

test('classifies the visually verified Schweinebauch card as food for Lidl', () => {
  const config = JSON.parse(fs.readFileSync(new URL('../kaufda-parser.config.json', import.meta.url), 'utf8'));
  const market = config.markets.find((entry) => entry.key === 'Lidl-Zellingen');
  assert.ok(market.foodTerms.includes('schweinebauch'));
  const classification = classifyFood('Frischer Schweinebauch', '', {
    ...config,
    classification: {
      ...config.classification,
      foodTerms: [...config.classification.foodTerms, ...market.foodTerms]
    }
  });
  assert.equal(classification.label, 'food');
  assert.equal(classification.confidence, 'high');
});

test('keeps current Lidl page 8 in unknown-layout for any other PDF version', () => {
  const result = extractLidlProspectPageCards(currentLidlPage8.page, { pdfSha256: '0'.repeat(64) });
  assert.equal(result.status, 'unknown-layout');
  assert.equal(result.reason, 'unverified-source-version');
  assert.deepEqual(result.cards, []);
  assert.equal(result.unmatchedPrices.length, 2);
});

test('binds all ten cards on the exact Lidl page 23 and excludes its long footer from milk cards', () => {
  const { page, sourcePdfSha256, expectedCards, expectedValidity } = currentLidlPage23;
  assert.equal(sourcePdfSha256, '664e046ad34d76fd378b011380c18031253b2c23cc2bbc09dd3199c73192ab09');
  const result = extractLidlProspectPageCards(page, { pdfSha256: sourcePdfSha256 });
  assert.equal(result.status, 'grid-detected');
  assert.equal(result.cards.length, expectedCards.length);
  assert.equal(result.unmatchedPrices.length, 0);

  const byProduct = new Map(result.cards.map((card) => [card.product, card]));
  for (const expected of expectedCards) {
    const card = byProduct.get(expected.product);
    assert.ok(card, `missing card: ${expected.product}`);
    assert.equal(card.price, expected.price, expected.product);
    assert.equal(card.packSizeText, expected.packSizeText, expected.product);
    assert.equal(card.unitPriceText, expected.unitPriceText, expected.product);
    assert.equal(card.validFrom, expectedValidity.validFrom, expected.product);
    assert.equal(card.validUntil, expectedValidity.validUntil, expected.product);
  }

  const whippedCream = byProduct.get('MILBONA Schlagsahne, laktosefrei');
  assert.doesNotMatch(whippedCream.text, /12x 1 l|ausgenommen Aktionsartikel|Vorauswahl durch ProVeg/i);
  const oatDrink = byProduct.get('VEMONDO Bio Barista Haferdrink');
  assert.doesNotMatch(oatDrink.text, /Zum\s+6\. Mal|in Folge|gewonnen/i);
});

test('keeps Lidl page 23 review-only when the official PDF version is not verified', () => {
  const result = extractLidlProspectPageCards(currentLidlPage23.page, { pdfSha256: '0'.repeat(64) });
  assert.equal(result.status, 'unknown-layout');
  assert.equal(result.reason, 'unverified-source-version');
  assert.deepEqual(result.cards, []);
  assert.ok(result.unmatchedPrices.length > 0);
});

test('segments all food cards on pages 72–73 of the exact current Lidl prospect', async () => {
  assert.equal(currentLidlPages72And73.pageCount, 79);
  const expected = new Map([
    ['p72-mandarinen', { product: 'Mandarinen/Clementinen', price: 0.95, pack: 'Je 1 kg', unit: null, loyaltyPrice: null }],
    ['p72-speisekartoffeln', { product: 'Deutsche Speisekartoffeln, vorwiegend festkochend', price: 2.29, pack: 'Je 2,5 kg', unit: '1 kg = 0.92', loyaltyPrice: null }],
    ['p72-cherrystrauchtomaten', { product: 'Cherrystrauchtomaten', price: 2.99, pack: 'Je 500 g', unit: '1 kg = 5.98', loyaltyPrice: 2.79 }],
    ['p72-himbeeren', { product: 'Himbeeren', price: 1.79, pack: 'Je 125 g', unit: '1 kg = 14.32', loyaltyPrice: null }],
    ['p73-haehnchenhackfleisch', { product: 'METZGERFRISCH Hähnchen Hackfleisch Gewürzt.', price: 4.99, pack: 'Je 800 g', unit: '1 kg = 6.24', loyaltyPrice: null }],
    ['p73-thunfisch', { product: 'FISCHERSTOLZ MSC Thunfisch Filetportionen', price: 4.49, pack: 'Je 200 g', unit: '1 kg = 22.45', loyaltyPrice: null }],
    ['p73-tbone', { product: 'Frisches T-Bone Steak', price: 9.79, pack: 'Ca. 445 g', unit: 'kg-Preis = 21.99', loyaltyPrice: null, state: 'needs-review' }],
    ['p73-cevapcici', { product: 'Cevapcici', price: 6.99, pack: 'Je 800 g', unit: '1 kg = 8.74', loyaltyPrice: null }],
    ['p73-cordon-bleu', { product: 'Cordon-Bleu-Schnitte', price: 6.99, pack: 'Je 1 kg', unit: null, loyaltyPrice: null }],
    ['p73-schweinegeschnetzeltes', { product: 'Frisches Schweinegeschnetzeltes', price: 4.99, pack: 'Je 800 g', unit: '1 kg = 6.24', loyaltyPrice: null }],
    ['p73-haehnchenminutensteaks', { product: 'Frische Hähnchen-Oberkeulen-Minutensteaks', price: 3.33, pack: 'Je 360 g', unit: '1 kg = 9.25', loyaltyPrice: null }]
  ]);
  const cards = [];
  for (const page of currentLidlPages72And73.pages) {
    const result = extractLidlProspectPageCards(page, {
      validFrom: '2026-11-30',
      validUntil: '2026-12-05',
      pdfSha256: currentLidlPages72And73.sourcePdfSha256
    });
    assert.equal(result.status, 'grid-detected', `page ${page.pageNumber}`);
    assert.deepEqual(result.unmatchedPrices, [], `page ${page.pageNumber}`);
    cards.push(...result.cards);
    for (const card of result.cards) {
      const expectedCard = expected.get(card.cardId);
      assert.ok(expectedCard, `unexpected card ${card.cardId}`);
      assert.equal(card.product, expectedCard.product, card.cardId);
      assert.equal(card.price, expectedCard.price, card.cardId);
      assert.equal(card.packSizeText, expectedCard.pack, card.cardId);
      assert.equal(card.unitPriceText, expectedCard.unit, card.cardId);
      assert.equal(card.loyaltyPrice, expectedCard.loyaltyPrice, card.cardId);
      assert.equal(card.validFrom, '2026-12-03', card.cardId);
      assert.equal(card.validUntil, '2026-12-05', card.cardId);
      assert.equal(card.state, expectedCard.state ?? 'candidate', card.cardId);
    }
  }
  assert.equal(cards.length, 11);
  assert.equal(expected.size, cards.length);
  assert.equal(cards.find((card) => card.cardId === 'p73-haehnchenminutensteaks')?.price, 3.33,
    'the Hähnchen-Minutensteaks price is separated from the neighboring Schweinegeschnetzeltes price');
  const tbone = cards.find((card) => card.cardId === 'p73-tbone');
  const { config } = validateConfig(await loadConfig('kaufda-parser.config.json'));
  const market = config.markets.find((entry) => entry.key === 'Lidl-Zellingen');
  const assessment = assessOffer({
    ...tbone,
    name: tbone.product,
    priceText: tbone.priceText,
    packSizeText: tbone.packSizeText,
    unitPriceText: tbone.unitPriceText,
    validity: { status: 'complete', validFrom: tbone.validFrom, validUntil: tbone.validUntil },
    source: 'lidl-official-prospect',
    sourceUrl: `${currentLidlPages72And73.sourceIssueUrl}#page=73`,
    sourcePage: `${currentLidlPages72And73.sourceIssueUrl}#page=73`,
    cardId: tbone.cardId
  }, market, { ...config, targetDate: '2026-12-05', categoryScopeActive: false }, '2026-12-05T00:00:00Z');
  assert.equal(assessment.offer.packSizeValue, null, 'the approximate 445 g is not published as a fixed quantity');
  assert.equal(assessment.offer.fieldStatus.packSize, 'ambiguous');
  assert.equal(assessment.offer.unitPrice, 21.99);
  assert.equal(assessment.offer.planningStatus, 'needs-review');

  for (const cardId of ['p73-cevapcici', 'p73-cordon-bleu', 'p73-schweinegeschnetzeltes']) {
    const card = cards.find((candidate) => candidate.cardId === cardId);
    const classified = assessOffer({
      ...card,
      name: card.product,
      priceText: card.priceText,
      packSizeText: card.packSizeText,
      unitPriceText: card.unitPriceText,
      validity: { status: 'complete', validFrom: card.validFrom, validUntil: card.validUntil },
      source: 'lidl-official-prospect',
      sourceUrl: `${currentLidlPages72And73.sourceIssueUrl}#page=73`,
      sourcePage: `${currentLidlPages72And73.sourceIssueUrl}#page=73`,
      cardId: card.cardId
    }, market, { ...config, targetDate: '2026-12-05', categoryScopeActive: false }, '2026-12-05T00:00:00Z');
    assert.equal(classified.classification.label, 'food', `${cardId} should be retained as food`);
    assert.ok(classified.offer, `${cardId} should produce an offer record`);
  }
});

test('segments, binds and classifies all five offer cards on page 5 of the exact current Lidl prospect', async () => {
  assert.equal(currentLidlPage5.sourcePdfSha256, currentLidlPages72And73.sourcePdfSha256);
  assert.equal(currentLidlPage5.page.pageNumber, 5);
  const result = extractLidlPage5Cards(currentLidlPage5.page, {
    pdfSha256: currentLidlPage5.sourcePdfSha256
  });
  assert.equal(result.cards.length, 5);
  assert.deepEqual(result.unmatchedPrices, []);
  const cards = new Map(result.cards.map((card) => [card.cardId, card]));
  for (const expected of currentLidlPage5.expectedCards) {
    const card = cards.get(expected.cardId);
    assert.ok(card, `missing ${expected.cardId}`);
    assert.equal(card.product, expected.product, expected.cardId);
    assert.equal(card.price, expected.price, expected.cardId);
    assert.equal(card.packSizeText, expected.packSizeText, expected.cardId);
    assert.equal(card.validFrom, '2026-11-30', expected.cardId);
    assert.equal(card.validUntil, '2026-12-05', expected.cardId);
    if (Object.hasOwn(expected, 'referencePrice')) assert.deepEqual(card.referencePrice, expected.referencePrice, expected.cardId);
    if (Object.hasOwn(expected, 'loyaltyPrice')) assert.equal(card.loyaltyPrice, expected.loyaltyPrice, expected.cardId);
    assert.equal(card.state, expected.state ?? 'candidate', expected.cardId);
  }
  const walnuts = cards.get('p5-alesto-walnusskerne');
  assert.equal(walnuts.priceText, '1.49*');
  assert.equal(walnuts.referencePrice, null, 'the crossed-out 2.49 has no explicit reference-price label');
  assert.ok(walnuts.text.includes('2.49'), 'the additional printed value remains in the source evidence');
  assert.ok(walnuts.reasons.some((reason) => reason.includes('kein Referenzpreis')));

  const { config } = validateConfig(await loadConfig('kaufda-parser.config.json'));
  const market = config.markets.find((entry) => entry.key === 'Lidl-Zellingen');
  const assessments = result.cards.map((card) => assessOffer({
    ...card,
    name: card.product,
    text: card.text,
    price: card.price,
    priceText: card.priceText,
    packSizeText: card.packSizeText,
    source: 'lidl-official-prospect',
    sourcePageNumber: card.sourcePageNumber,
    validity: { status: 'complete', validFrom: card.validFrom, validUntil: card.validUntil }
  }, market, { ...config, targetDate: '2026-12-05', categoryScopeActive: false }, '2026-12-05T00:00:00Z'));
  assert.equal(assessments.filter((item) => item.classification.label === 'food').length, 2);
  assert.equal(assessments.filter((item) => item.classification.label === 'nonfood').length, 3);
  const classificationByCard = new Map(result.cards.map((card, index) => [card.cardId, assessments[index].classification.label]));
  assert.equal(classificationByCard.get('p5-milka-weihnachtsmann'), 'food');
});

test('page 5 manual Lidl card parsing fails closed for an unverified PDF version', () => {
  const result = extractLidlPage5Cards(currentLidlPage5.page, { pdfSha256: '0'.repeat(64) });
  assert.equal(result.status, 'unknown-layout');
  assert.equal(result.reason, 'unverified-source-version');
  assert.deepEqual(result.cards, []);
  assert.ok(result.unmatchedPrices.length > 0);
});

test('preserves Lidl Plus Advent-calendar coupons as review-only cards without invented price or validity', async () => {
  const expectedCouponIds = [
    'p2-belbake-coupon', 'p2-backwaren-coupon', 'p2-alesto-coupon',
    'p3-favorina-free-coupon', 'p3-christmas-star-free-coupon', 'p3-milbona-coupon', 'p3-wine-coupon'
  ];
  const cards = currentLidlCouponPages.flatMap((page) => {
    const result = extractLidlProspectPageCards(page, { pdfSha256: currentLidlPages72And73.sourcePdfSha256 });
    assert.equal(result.status, 'coupon-cards-review');
    assert.equal(result.cards.length, page.pageNumber === 2 ? 3 : 4);
    return result.cards;
  });
  assert.deepEqual(cards.map((card) => card.cardId), expectedCouponIds);
  for (const card of cards) {
    assert.equal(card.price, null, card.cardId);
    assert.equal(card.priceText, null, card.cardId);
    assert.equal(card.validFrom, null, card.cardId);
    assert.equal(card.validUntil, null, card.cardId);
    assert.equal(card.validityStatus, 'unknown', card.cardId);
    assert.equal(card.activationRequired, true, card.cardId);
    assert.ok(card.text.includes(card.couponTerms), card.cardId);
  }
  const gratis = cards.find((card) => card.cardId === 'p3-favorina-free-coupon');
  assert.match(gratis.couponTerms, /Gratis ab 10 € Einkauf/);
  assert.equal(gratis.price, null, 'the conditional free item must not become a zero-price offer');

  const { config } = validateConfig(await loadConfig('kaufda-parser.config.json'));
  const market = config.markets.find((entry) => entry.key === 'Lidl-Zellingen');
  for (const card of cards) {
    const assessment = assessOffer({ ...card, name: card.product, validity: { status: card.validityStatus, validFrom: null, validUntil: null, text: card.validityText }, activationRequired: true, source: 'lidl-official-prospect', sourceUrl: `${prospectUrl}#page=${card.sourcePageNumber}`, sourcePage: `${prospectUrl}#page=${card.sourcePageNumber}` }, market, { ...config, targetDate: '2026-12-05', categoryScopeActive: false }, '2026-12-05T00:00:00Z');
    assert.ok(!assessment.offer, card.cardId);
    assert.equal(assessment.reviewItem?.price, null, card.cardId);
    assert.equal(assessment.reviewItem?.fieldStatus?.validity, 'unknown', card.cardId);
  }
});

test('Lidl coupon calendar extraction fails closed for unknown source versions and incomplete card anchors', () => {
  const page = currentLidlCouponPages[0];
  const unknownVersion = extractLidlCouponCalendarCards(page, { pdfSha256: '0'.repeat(64) });
  assert.equal(unknownVersion.status, 'unknown-layout');
  assert.equal(unknownVersion.reason, 'unverified-source-version');
  assert.deepEqual(unknownVersion.cards, []);

  const missingAnchor = structuredClone(page);
  missingAnchor.items = missingAnchor.items.filter((item) => item.text !== 'Walnusskerne,');
  const incomplete = extractLidlCouponCalendarCards(missingAnchor, { pdfSha256: currentLidlPages72And73.sourcePdfSha256 });
  assert.equal(incomplete.status, 'unknown-layout');
  assert.match(incomplete.reason, /p2-alesto-coupon/);
  assert.deepEqual(incomplete.cards, []);
});

test('unknown Lidl PDF versions fail closed for the manually audited pages 72–73', () => {
  for (const page of currentLidlPages72And73.pages) {
    const result = extractLidlProspectPageCards(page, { pdfSha256: '0'.repeat(64) });
    assert.equal(result.status, 'unknown-layout');
    assert.equal(result.reason, 'unverified-source-version');
    assert.equal(result.cards.length, 0);
    assert.ok(result.unmatchedPrices.length > 0);
  }
});

test('marks visually audited Lidl nonfood pages empty only for the exact current PDF', () => {
  for (const pageNumber of [1, 10, 39, 42, 45, 50, 58, 59, 65, 66, 70, 71, 77, 79]) {
    const page = { pageNumber, items: [] };
    const verified = extractLidlProspectPageCards(page, { pdfSha256: currentLidlPages72And73.sourcePdfSha256 });
    assert.equal(verified.status, 'audited-empty');
    assert.equal(verified.reason, 'source-verified-no-food-cards');
    assert.deepEqual(verified.cards, []);
    assert.deepEqual(verified.unmatchedPrices, []);

    const unknownVersion = extractLidlProspectPageCards(page, { pdfSha256: '0'.repeat(64) });
    assert.equal(unknownVersion.status, 'unknown-layout');
    assert.equal(unknownVersion.reason, 'unverified-source-version');
  }
});

test('leaves a price outside any printed offer cell unassigned', () => {
  const page = structuredClone(page19Golden.page);
  page.items.push({ text: '9.99*', x: 10, y: 600, width: 45, height: 40 });
  const result = extractLidlPage19Cards(page, page19Golden.expectedValidity);
  assert.equal(result.unmatchedPrices.length, 1);
  assert.equal(result.unmatchedPrices[0].text, '9.99*');
  assert.ok(result.cards.every((card) => card.price !== 9.99 && card.loyaltyPrice !== 9.99));
});

test('treats a Lidl Plus price that is not lower than the card price as review-only', async () => {
  const { config } = validateConfig(await loadConfig('kaufda-parser.config.json'));
  const market = config.markets.find((entry) => entry.key === 'Lidl-Zellingen');
  const assessment = assessOffer({
    cardId: 'lidl-invalid-plus-price',
    name: 'True Fruits Smoothie',
    text: 'True Fruits Smoothie 250 ml Mit Lidl Plus',
    price: 2.29,
    priceText: '2,29 €',
    packSizeText: '250 ml',
    loyaltyPrice: 2.69,
    loyaltyProgram: 'Lidl Plus',
    sourceUrl: prospectUrl.replaceAll('&amp;', '&'),
    source: 'lidl-official-prospect',
    validity: { status: 'complete', validFrom: '2026-11-30', validUntil: '2026-12-05' }
  }, market, { ...config, targetDate: '2026-11-30', categoryScopeActive: false }, '2026-11-29T00:00:00Z');
  assert.equal(assessment.offer.loyaltyPrice, null);
  assert.equal(assessment.offer.planningStatus, 'needs-review');
  assert.match(assessment.offer.evidence.price.reviewReason, /nicht niedriger/);
});

test('classifies the eight page-19 food/drink cards separately from neighboring nonfood and pet food', async () => {
  const { config } = validateConfig(await loadConfig('kaufda-parser.config.json'));
  const market = config.markets.find((entry) => entry.key === 'Lidl-Zellingen');
  const { cards } = extractLidlPage19Cards(page19Golden.page, page19Golden.expectedValidity);
  const assessments = cards.map((card) => assessOffer({
    ...card,
    name: card.product,
    price: card.price,
    priceText: card.priceText,
    packSizeText: card.packSizeText,
    text: card.text,
    validity: { status: 'complete', validFrom: card.validFrom, validUntil: card.validUntil },
    sourceUrl: prospectUrl.replaceAll('&amp;', '&'),
    source: 'lidl-official-prospect',
    cardId: card.cardId,
    ...(card.state === 'needs-review' ? { priceReviewReason: card.reasons.join(' ') } : {})
  }, market, { ...config, targetDate: '2026-11-30', categoryScopeActive: false }, '2026-11-29T00:00:00Z'));
  assert.equal(assessments.filter((item) => item.recognized && item.classification.label !== 'nonfood').length, 8);
  assert.equal(assessments.filter((item) => item.classification.label === 'nonfood').length, 3);
  const productOf = (item) => item.name ?? item.offer?.product ?? item.reviewItem?.product;
  assert.equal(assessments.find((item) => productOf(item) === 'FLORALYS Küchentücher').classification.label, 'nonfood');
  assert.ok(assessments.find((item) => productOf(item) === 'PAULANER Spezi').recognized);
});

test('reports an absent target-week prospect without confusing it with a location match', async () => {
  const absentOverview = structuredClone(overview);
  absentOverview.categories[0].subcategories[0].flyers[0].offerStartDate = '2026-11-23';
  absentOverview.categories[0].subcategories[0].flyers[0].offerEndDate = '2026-11-28';
  const absent = fetchSequence({ index: absentOverview });
  const result = await collectLidlOfficialProspect({ indexUrl, storeUrl, expectedAddress: 'Am Güßgraben 2, 97225 Zellingen', targetDate: '2026-11-30', fetchImpl: absent.fetchImpl });
  assert.equal(result.status, 'not-available');
  assert.equal(result.locationStatus, 'unknown');
  assert.equal(absent.calls.length, 1);
});

test('binds Lidl offers to a branch only when the prospect itself confirms that branch', () => {
  assert.equal(resolveLidlOfferLocationStatus({
    storeLocationStatus: 'matched',
    prospectBranchBindingStatus: 'unknown'
  }), 'unknown');
  assert.equal(resolveLidlOfferLocationStatus({
    storeLocationStatus: 'matched',
    prospectBranchBindingStatus: 'verified'
  }), 'matched');
  assert.equal(resolveLidlOfferLocationStatus({
    storeLocationStatus: 'unknown',
    prospectBranchBindingStatus: 'verified'
  }), 'unknown');
});

test('enables the official Lidl source only for the configured Zellingen branch', async () => {
  const config = await loadConfig('kaufda-parser.config.json');
  const validation = validateConfig(config);
  assert.equal(validation.valid, true, validation.errors.join('\n'));
  const market = validation.config.markets.find((item) => item.key === 'Lidl-Zellingen');
  assert.equal(market.sourceMode, 'lidl-official-prospect');
  assert.equal(market.officialAddress, 'Am Güßgraben 2, 97225 Zellingen');
});
