import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { collectEdekaOfficialOffers, parseEdekaOfficialOfferPage } from '../src/edeka-official.mjs';
import { assessOffer, buildOffersDocument, mergeConfig, validateOutputDocument } from '../src/index.mjs';

const marketUrl = 'https://www.edeka.de/maerkte/023738/';
const offersUrl = 'https://www.edeka.de/maerkte/023738/angebote/';
const address = 'EDEKA Frischemarkt Trabold, Würzburger Straße 100, 97225 Zellingen';

function page({
  storeId = '023738', shownAddress = address, validFrom = '30.11.2026', validUntil = '05.12.2026',
  promotionId = '16197900', itemName = 'Müllermilch', itemPrice = 0.59,
  itemCategory = 'Sonstiges',
  itemExpiration = '2026-12-05T00:00:00Z', includeExpiration = true, includedProductIds = ['42448853']
} = {}) {
  const event = ['show_promotion', {
    promotion_id: promotionId,
    promotion_item_name: itemName,
    promotion_item_price: itemPrice,
    promotion_item_expiration_date: itemExpiration,
    promotion_item_included_products: includedProductIds,
    promotion_item_category: itemCategory,
    promotion_variant: 'NATIONAL'
  }];
  if (!includeExpiration) delete event[1].promotion_item_expiration_date;
  const encoded = JSON.stringify(event).replaceAll('"', '&quot;');
  return `<h2>Angebote der Woche</h2><p>Gültig vom <strong>${validFrom}</strong> bis zum <strong>${validUntil}</strong>.</p>
    <p>Marktadresse: <a href="/maerkte/${storeId}/">${shownAddress}</a></p>
    <article data-tracking-event="${encoded}"><a href="#angebot-product-1">${itemName}</a>
      <span class="sr-only">App Preis von 0.59€</span><span class="sr-only">Festpreis von 0.69€</span>
      <span class="sr-only">Rabattierter Preis von 0.69€</span>
      <p>verschiedene Sorten, 400 ml</p></article>`;
}

test('liest EDEKA-Angebotskarten mit offizieller Markt-ID, Ausgabezeitraum und Preisbelegen', () => {
  const result = parseEdekaOfficialOfferPage(page(), {
    storeId: '023738', expectedAddress: address, targetDate: '2026-11-30', marketUrl, offersUrl
  });
  assert.equal(result.status, 'incomplete');
  assert.equal(result.visibleAddress, address);
  assert.equal(result.validFrom, '2026-11-30');
  assert.equal(result.validUntil, '2026-12-05');
  assert.equal(result.loadedCardCount, 1);
  assert.equal(result.expectedCardCount, 1);
  assert.equal(result.targetReached, true);
  assert.equal(result.cards[0].name, 'Müllermilch');
  assert.equal(result.cards[0].price, 0.59);
  assert.equal(result.cards[0].sourceId, '16197900');
  assert.equal(result.cards[0].sourceUrl, `${offersUrl}#angebot-product-1`);
  assert.deepEqual(result.cards[0].priceBlocks, [
    { label: 'Angebotspreis', amountText: '0.59', conditions: 'EDEKA App' },
    { label: 'Angebotspreis', amountText: '0.69', conditions: '' },
    { label: 'Angebotspreis', amountText: '0.69', conditions: '' }
  ]);

  const configPath = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'kaufda-parser.config.json');
  const sourceConfig = JSON.parse(readFileSync(configPath, 'utf8'));
  const market = sourceConfig.markets.find((item) => item.key === 'Edeka-Zellingen');
  const config = mergeConfig({ ...sourceConfig, targetDate: '2026-11-30', categoryScopeActive: false });
  const assessment = assessOffer(result.cards[0], market, config, '2026-11-29T12:00:00.000Z').offer;
  assert.equal(assessment.price, 0.69);
  assert.equal(assessment.loyaltyPrice, 0.59);
  assert.equal(assessment.loyaltyProgram, 'EDEKA App');
  assert.equal(assessment.planningStatus, 'ready');
});

test('trennt eine App-Höchstabgabemenge von der Packungsgröße bei Stückware', () => {
  const html = page({ itemName: 'Kaki „Rojo Brillante“', itemPrice: 0.59 })
    .replace('verschiedene Sorten, 400 ml', 'Höchstabgabemenge zum App Preis: 3 Stück, Stück');
  const result = parseEdekaOfficialOfferPage(html, {
    storeId: '023738', expectedAddress: address, targetDate: '2026-11-30', marketUrl, offersUrl
  });
  const raw = result.cards[0];
  assert.equal(raw.productDescription, 'Höchstabgabemenge zum App Preis: 3 Stück, Stück');
  assert.match(raw.priceBlocks[0].conditions, /Höchstabgabemenge zum App Preis: 3 Stück/);

  const configPath = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'kaufda-parser.config.json');
  const sourceConfig = JSON.parse(readFileSync(configPath, 'utf8'));
  const market = sourceConfig.markets.find((item) => item.key === 'Edeka-Zellingen');
  const config = mergeConfig({ ...sourceConfig, targetDate: '2026-11-30', categoryScopeActive: true, offerCategoryMode: 'include-all' });
  const assessmentResult = assessOffer(raw, market, config, '2026-11-29T12:00:00.000Z');
  const assessment = assessmentResult.offer;
  assert.equal(assessment.pack, '1 Stück');
  assert.equal(assessment.packSizeValue, 1);
  assert.equal(assessment.purchaseLimitText, '3 Stück zum App-Preis');
  assert.equal(assessmentResult.classification.label, 'food');
  assert.equal(assessmentResult.classification.confidence, 'high');
  assert.ok(assessmentResult.classification.matches.includes('kaki'));
});

test('bindet EDEKA-Review-Metadaten an den Hash des abgerufenen offiziellen Angebotsseiten-Snapshots', async () => {
  const html = page();
  const result = await collectEdekaOfficialOffers({
    marketUrl, offersUrl, storeId: '023738', expectedAddress: address, targetDate: '2026-11-30',
    fetchImpl: async (url) => ({
      ok: true,
      url,
      headers: { get: () => null },
      text: async () => html
    })
  });
  assert.equal(result.sourceSnapshotSha256, createHash('sha256').update(html, 'utf8').digest('hex'));
  assert.equal(result.validFrom, '2026-11-30');
  assert.equal(result.validUntil, '2026-12-05');
});

test('übernimmt frühe Kartenenden, begrenzt sie auf die Ausgabe und prüft abgelaufene Karten', () => {
  const promotions = [
    { promotionId: '16196818', itemName: 'EDEKA Bio Clementinen', itemPrice: 1.49, itemExpiration: '2026-11-30T00:00:00Z', expectedValidUntil: '2026-11-30' },
    { promotionId: '16195253', itemName: 'Fürst von Metternich Sekt', itemPrice: 4.79, itemExpiration: '2026-11-30T00:00:00Z', includedProductIds: ['4003310112001'], expectedValidUntil: '2026-11-30' },
    { promotionId: '16195557', itemName: 'nur mit der App 33% Rabatt', itemPrice: null, itemExpiration: '2026-12-02T00:00:00Z', includedProductIds: ['7622400011498'], expectedValidUntil: '2026-12-02' }
  ];
  for (const promotion of promotions) {
    const result = parseEdekaOfficialOfferPage(page(promotion), {
      storeId: '023738', expectedAddress: address, targetDate: '2026-11-30', marketUrl, offersUrl
    });
    assert.equal(result.validUntil, '2026-12-05');
    assert.equal(result.cards[0].promotionId, promotion.promotionId);
    assert.equal(result.cards[0].validity.validUntil, promotion.expectedValidUntil);
  }

  const afterExpiry = parseEdekaOfficialOfferPage(page({
    promotionId: '16196818', itemName: 'EDEKA Bio Clementinen', itemPrice: 1.49,
    itemExpiration: '2026-11-30T00:00:00Z'
  }), { storeId: '023738', expectedAddress: address, targetDate: '2026-12-01', marketUrl, offersUrl });
  const configPath = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'kaufda-parser.config.json');
  const sourceConfig = JSON.parse(readFileSync(configPath, 'utf8'));
  const market = sourceConfig.markets.find((item) => item.key === 'Edeka-Zellingen');
  const config = mergeConfig({ ...sourceConfig, targetDate: '2026-12-01', categoryScopeActive: false });
  const expired = assessOffer(afterExpiry.cards[0], market, config, '2026-11-30T12:00:00.000Z');
  assert.notEqual(expired.offer?.planningStatus, 'ready');

  const neighbor = parseEdekaOfficialOfferPage(page({
    promotionId: '16197900', itemName: 'Müllermilch', itemPrice: 0.59,
    itemExpiration: '2026-12-05T00:00:00Z'
  }), { storeId: '023738', expectedAddress: address, targetDate: '2026-12-01', marketUrl, offersUrl });
  assert.equal(neighbor.cards[0].validity.validUntil, '2026-12-05');
  assert.equal(assessOffer(neighbor.cards[0], market, config, '2026-11-30T12:00:00.000Z').offer?.planningStatus, 'ready');

  for (const invalidExpiration of ['2026-12-05Tnot-a-time', '2026-11-29T00:00:00Z']) {
    const invalid = parseEdekaOfficialOfferPage(page({ itemExpiration: invalidExpiration }), {
      storeId: '023738', expectedAddress: address, targetDate: '2026-11-30', marketUrl, offersUrl
    });
    assert.equal(invalid.cards.length, 0);
    assert.equal(invalid.invalidCardCount, 1);
    assert.equal(invalid.expectedCardCount, 1);
    assert.equal(invalid.targetReached, false);
  }
  const laterThanIssue = parseEdekaOfficialOfferPage(page({ itemExpiration: '2026-12-06T00:00:00Z' }), {
    storeId: '023738', expectedAddress: address, targetDate: '2026-11-30', marketUrl, offersUrl
  });
  assert.equal(laterThanIssue.cards[0].validity.validUntil, '2026-12-05');
  const missingExpiration = parseEdekaOfficialOfferPage(page({ includeExpiration: false }), {
    storeId: '023738', expectedAddress: address, targetDate: '2026-11-30', marketUrl, offersUrl
  });
  assert.equal(missingExpiration.cards[0].validity.validUntil, '2026-12-05');
});

test('zählt eindeutige offizielle EDEKA-Promotionen statt mehrfacher DOM-Einbettungen', () => {
  const article = page().match(/<article\b[\s\S]*?<\/article>/i)?.[0];
  assert.ok(article);
  const html = page().replace(article, `${article}${article}${article}`);
  const result = parseEdekaOfficialOfferPage(html, {
    storeId: '023738', expectedAddress: address, targetDate: '2026-11-30', marketUrl, offersUrl
  });
  assert.equal(result.expectedCardCount, 1);
  assert.equal(result.loadedCardCount, 1);
  assert.equal(result.invalidCardCount, 0);
  assert.equal(result.targetReached, true);
});

test('meldet eine offizielle EDEKA-Promotion ohne ID als fehlenden Kartenanker', () => {
  const malformedEvent = JSON.stringify(['show_promotion', {
    promotion_item_name: 'Unbekannte Karte',
    promotion_item_price: 1.99
  }]).replaceAll('"', '&quot;');
  const html = page().replace(/<article\b[\s\S]*?<\/article>/i,
    `<article data-tracking-event="${malformedEvent}"><a>Unbekannte Karte</a></article>`);
  const result = parseEdekaOfficialOfferPage(html, {
    storeId: '023738', expectedAddress: address, targetDate: '2026-11-30', marketUrl, offersUrl
  });
  assert.equal(result.status, 'failed');
  assert.equal(result.expectedCardCount, 1);
  assert.equal(result.loadedCardCount, 0);
  assert.equal(result.invalidCardCount, 1);
  assert.equal(result.targetReached, false);
});

test('verwirft abweichende Filialen und meldet nicht passende Angebotszeiträume getrennt', () => {
  const mismatch = parseEdekaOfficialOfferPage(page({ storeId: '023739' }), {
    storeId: '023738', expectedAddress: address, targetDate: '2026-11-30', marketUrl, offersUrl
  });
  assert.equal(mismatch.status, 'mismatch');
  assert.equal(mismatch.cards.length, 0);

  const unavailable = parseEdekaOfficialOfferPage(page(), {
    storeId: '023738', expectedAddress: address, targetDate: '2026-11-29', marketUrl, offersUrl
  });
  assert.equal(unavailable.status, 'not-available');
  assert.equal(unavailable.cards.length, 0);
});


test('behält offizielle EDEKA-Karten ohne Preis als prüfpflichtige Anker', () => {
  const encoded = JSON.stringify(['show_promotion', {
    promotion_id: 'unpriced-1',
    promotion_item_name: 'Oryza Basis Reis',
    promotion_item_price: null,
    promotion_item_expiration_date: '2026-12-05T00:00:00Z',
    promotion_item_included_products: [],
    promotion_item_category: 'Grundnahrung'
  }]).replaceAll('"', '&quot;');
  const html = page().replace(/<article[\s\S]*?<\/article>/, `<article data-tracking-event="${encoded}"><a href="#angebot-unpriced-1">Oryza Basis Reis</a><p>verschiedene Sorten</p></article>`);
  const result = parseEdekaOfficialOfferPage(html, {
    storeId: '023738', expectedAddress: address, targetDate: '2026-11-30', marketUrl, offersUrl
  });
  assert.equal(result.loadedCardCount, 1);
  assert.equal(result.invalidCardCount, 0);
  assert.equal(result.cards[0].promotionId, 'unpriced-1');
  assert.equal(result.cards[0].price, null);
  const configPath = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'kaufda-parser.config.json');
  const sourceConfig = JSON.parse(readFileSync(configPath, 'utf8'));
  const market = sourceConfig.markets.find((item) => item.key === 'Edeka-Zellingen');
  const config = mergeConfig({ ...sourceConfig, targetDate: '2026-11-30', categoryScopeActive: false });
  const assessment = assessOffer(result.cards[0], market, config, '2026-11-29T12:00:00.000Z');
  assert.equal(assessment.offer, undefined);
  assert.equal(assessment.state, 'unrecognized');
  assert.match(assessment.reviewItem.evidence.visibleText, /Oryza Basis Reis/);
});

test('wertet strukturierten Nullpreis ohne sichtbaren Euro-Preis nicht als kostenloses Produkt', () => {
  const pointsOnly = page({
    promotionId: 'points-only-1', itemName: 'Gut & Günstig Stapelchips', itemPrice: 0
  }).replace(/<span class="sr-only">[\s\S]*?<\/span>/g, '')
    .replace('<p>verschiedene Sorten, 400 ml</p>', '<p>15 PAYBACK-Extra-Punkte, 150 g Packung</p>');
  const pointsResult = parseEdekaOfficialOfferPage(pointsOnly, {
    storeId: '023738', expectedAddress: address, targetDate: '2026-11-30', marketUrl, offersUrl
  });
  assert.equal(pointsResult.cards[0].price, null);
  assert.equal(pointsResult.cards[0].priceText, null);
  assert.equal(pointsResult.cards[0].cardPriceText, null);

  const configPath = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'kaufda-parser.config.json');
  const sourceConfig = JSON.parse(readFileSync(configPath, 'utf8'));
  const market = sourceConfig.markets.find((item) => item.key === 'Edeka-Zellingen');
  const config = mergeConfig({ ...sourceConfig, targetDate: '2026-11-30', categoryScopeActive: true, offerCategoryMode: 'include-all' });
  const pointsAssessment = assessOffer(pointsResult.cards[0], market, config, '2026-11-29T12:00:00.000Z');
  assert.equal(pointsAssessment.offer, undefined);
  assert.equal(pointsAssessment.state, 'unrecognized');
  assert.equal(pointsAssessment.reviewItem.price, null);
  assert.equal(pointsAssessment.reviewItem.fieldStatus.price, 'missing');

  const explicitZero = pointsOnly.replace('15 PAYBACK-Extra-Punkte', '0,00 €');
  const freeResult = parseEdekaOfficialOfferPage(explicitZero, {
    storeId: '023738', expectedAddress: address, targetDate: '2026-11-30', marketUrl, offersUrl
  });
  assert.equal(freeResult.cards[0].price, 0);
  assert.equal(freeResult.cards[0].priceText, '0.00 €');
});

test('sendet beim offiziellen EDEKA-Abruf einen browserähnlichen User-Agent', async () => {
  const originalFetch = globalThis.fetch;
  let request;
  globalThis.fetch = async (url, options) => {
    request = { url, options };
    const body = page();
    return {
      ok: true,
      status: 200,
      url: offersUrl,
      headers: new Headers({ 'content-type': 'text/html; charset=utf-8' }),
      text: async () => body
    };
  };
  try {
    const result = await collectEdekaOfficialOffers({
      marketUrl, storeId: '023738', expectedAddress: address, targetDate: '2026-11-30'
    });
    assert.equal(result.status, 'incomplete');
    assert.equal(result.loadedCardCount, 1);
    assert.equal(request.url, offersUrl);
    assert.match(request.options.headers['user-agent'], /Vorratskompass-Angebotsfeed/);
    assert.equal(request.options.headers.accept, 'text/html');
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('lehnt EDEKA-Seiten mit fremder Markt-ID oder fehlender Gültigkeit ab', () => {
  assert.throws(() => parseEdekaOfficialOfferPage(page(), {
    storeId: '023739', expectedAddress: address, targetDate: '2026-11-30', marketUrl, offersUrl
  }), /passt nicht zur konfigurierten Markt-ID/);
  assert.throws(() => parseEdekaOfficialOfferPage(page({ validFrom: '01.12.2026' }).replace('Gültig vom <strong>01.12.2026</strong> bis zum <strong>05.12.2026</strong>.', ''), {
    storeId: '023738', expectedAddress: address, targetDate: '2026-11-30', marketUrl, offersUrl
  }), /keine eindeutige Gültigkeit/);
});

test('behält den strukturierten EDEKA-Produktnamen und prüft sichtbare Stückware konsistent', () => {
  const configPath = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'kaufda-parser.config.json');
  const sourceConfig = JSON.parse(readFileSync(configPath, 'utf8'));
  const market = sourceConfig.markets.find((item) => item.key === 'Edeka-Zellingen');
  const config = mergeConfig({ ...sourceConfig, targetDate: '2026-11-30', categoryScopeActive: false });
  const raw = parseEdekaOfficialOfferPage(page().replace('Müllermilch', 'EDEKA Regional Fränkisches Salat Trio mit Wurzelballen')
    .replace('verschiedene Sorten, 400 ml', 'länger frisch dank Wurzelballen, Stück'), {
    storeId: '023738', expectedAddress: address, targetDate: '2026-11-30', marketUrl, offersUrl
  }).cards[0];
  raw.price = 1.49;
  raw.priceText = '1,49 €';
  raw.cardPriceText = '1,49 €';
  raw.sourceId = '16196284';
  raw.validity = { status: 'complete', validFrom: '2026-11-30', validUntil: '2026-12-05', text: '30.11.–05.12.' };
  const assessment = assessOffer({ ...raw, imageProductStatus: 'not-required' }, market, config, '2026-11-29T12:00:00.000Z');

  assert.equal(assessment.offer.product, 'EDEKA Regional Fränkisches Salat Trio mit Wurzelballen');
  assert.equal(assessment.offer.packSize, '1 Stück');
  assert.equal(assessment.offer.fieldStatus.packSize, 'inferred');
  assert.equal(assessment.offer.planningStatus, 'ready');
  const document = buildOffersDocument({
    config,
    results: [{ market: market.label, marketKey: market.key, store: market.store, locationStatus: 'matched', categoryScoped: false, completenessStatus: 'incomplete', errors: [] }],
    offers: [{ ...assessment.offer, marketLocationStatus: 'matched' }],
    fetchedAt: '2026-11-29T12:00:00.000Z'
  });
  assert.equal(validateOutputDocument(document, { targetDate: '2026-11-30' }).valid, true);
});

test('klassifiziert Preis-Metadaten nicht als Reis und schließt eine Nordmanntanne aus', () => {
  const configPath = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'kaufda-parser.config.json');
  const sourceConfig = JSON.parse(readFileSync(configPath, 'utf8'));
  const market = sourceConfig.markets.find((item) => item.key === 'Edeka-Zellingen');
  const config = mergeConfig({ ...sourceConfig, targetDate: '2026-11-30', categoryScopeActive: false });
  const raw = {
    source: 'edeka-official-weekly-offers', name: 'Nordmanntanne',
    text: 'Angebot:\nNordmanntanne\nFestpreis von 24.99€\naus Deutschland, mind. 1,50 m hoch, Stück',
    productDescription: 'aus Deutschland, mind. 1,50 m hoch, Stück',
    price: 24.99, priceText: '24,99 €', packSizeText: '1,50 m hoch, Stück',
    sourceUrl: `${offersUrl}#angebot-tree`, sourceId: 'tree-1', imageProductStatus: 'not-required',
    validity: { status: 'complete', validFrom: '2026-11-30', validUntil: '2026-12-05', text: '30.11.–05.12.' }
  };
  const result = assessOffer(raw, market, config, '2026-11-29T12:00:00.000Z');
  assert.equal(result.classification.label, 'nonfood');
  assert.equal(result.offer, undefined);
  assert.equal(result.state, 'rejected');
});

test('nutzt eindeutige offizielle EDEKA-Warengruppen für unbekannte Lebensmittelmarken', () => {
  const configPath = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'kaufda-parser.config.json');
  const sourceConfig = JSON.parse(readFileSync(configPath, 'utf8'));
  const market = sourceConfig.markets.find((item) => item.key === 'Edeka-Zellingen');
  const config = mergeConfig({ ...sourceConfig, targetDate: '2026-12-05', categoryScopeActive: false });
  const examples = [
    ['Molkerei & Käse', 'miree Frischkäsezubereitung'],
    ['Grundnahrung', 'Kölln Blütenzarte flocken oder Kernige'],
    ['Tiefkühl', 'McCain Frites'],
    ['Fisch & Meeresfrüchte', 'Nordsee Auswahl'],
    ['Fleisch & Wurst', 'Irisches falsches Filet'],
    ['Knabbern & Naschen', 'DeBeukelaer Prinzen Rolle']
  ];

  for (const [itemCategory, itemName] of examples) {
    const raw = parseEdekaOfficialOfferPage(page({ itemCategory, itemName }), {
      storeId: '023738', expectedAddress: address, targetDate: '2026-12-05', marketUrl, offersUrl
    }).cards[0];
    const assessment = assessOffer({ ...raw, imageProductStatus: 'not-required' }, market, config, '2026-12-05T00:00:00.000Z');
    assert.equal(raw.sourceCategory, itemCategory);
    assert.equal(assessment.classification.label, 'food', itemName);
    assert.equal(assessment.classification.confidence, 'high', itemName);
    assert.deepEqual(assessment.classification.matches, [itemCategory], itemName);
  }
});

test('erkennt im offiziellen EDEKA-Obst-und-Gemüseangebot gelistete Frischware', () => {
  const configPath = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'kaufda-parser.config.json');
  const sourceConfig = JSON.parse(readFileSync(configPath, 'utf8'));
  const market = sourceConfig.markets.find((item) => item.key === 'Edeka-Zellingen');
  const config = mergeConfig({ ...sourceConfig, targetDate: '2026-11-30', categoryScopeActive: false });
  const examples = [
    ['Gut & Günstig Mango „Palmer“', 'aus Brasilien, Kl. I, Stück', 'mango'],
    ['Gut & Günstig Möhren', 'aus Deutschland, Kl. I, 2 kg Packung', 'möhre'],
    ['EDEKA Regional Fränkischer Porree', 'Kl. I, Stück', 'porree'],
    ['EDEKA Herzstücke Tafelbirnen „Xenia“', 'aus Deutschland, Kl. I, 1 kg', 'birne']
  ];

  for (const [itemName, description, expectedMatch] of examples) {
    const raw = parseEdekaOfficialOfferPage(page({ itemName, itemCategory: 'Sonstiges' })
      .replace('verschiedene Sorten, 400 ml', description), {
      storeId: '023738', expectedAddress: address, targetDate: '2026-11-30', marketUrl, offersUrl
    }).cards[0];
    const assessment = assessOffer(raw, market, config, '2026-11-29T12:00:00.000Z');
    assert.equal(assessment.classification.label, 'food', itemName);
    assert.equal(assessment.classification.confidence, 'high', itemName);
    assert.ok(assessment.classification.matches.includes(expectedMatch), itemName);
  }
});

test('EDEKA-Warengruppen überstimmen keine eindeutigen Nonfood- oder Mischkategorien', () => {
  const configPath = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'kaufda-parser.config.json');
  const sourceConfig = JSON.parse(readFileSync(configPath, 'utf8'));
  const market = sourceConfig.markets.find((item) => item.key === 'Edeka-Zellingen');
  const config = mergeConfig({ ...sourceConfig, targetDate: '2026-12-05', categoryScopeActive: false });
  const tree = parseEdekaOfficialOfferPage(page({ itemName: 'Nordmanntanne', itemCategory: 'Obst & Gemüse' }), {
    storeId: '023738', expectedAddress: address, targetDate: '2026-12-05', marketUrl, offersUrl
  }).cards[0];
  const treeAssessment = assessOffer({ ...tree, imageProductStatus: 'not-required' }, market, config, '2026-12-05T00:00:00.000Z');
  assert.equal(treeAssessment.classification.label, 'nonfood');
  assert.equal(treeAssessment.offer, undefined);

  const petFood = parseEdekaOfficialOfferPage(page({ itemName: 'Vitakraft Hunde-Snacks', itemCategory: 'Tiernahrung' }), {
    storeId: '023738', expectedAddress: address, targetDate: '2026-12-05', marketUrl, offersUrl
  }).cards[0];
  assert.equal(assessOffer({ ...petFood, imageProductStatus: 'not-required' }, market, config, '2026-12-05T00:00:00.000Z').classification.label, 'nonfood');

  const drugstoreFood = parseEdekaOfficialOfferPage(page({ itemName: 'Freche Freunde Bio Früchte Quetschmus', itemCategory: 'Drogerie' }), {
    storeId: '023738', expectedAddress: address, targetDate: '2026-12-05', marketUrl, offersUrl
  }).cards[0];
  assert.equal(assessOffer({ ...drugstoreFood, imageProductStatus: 'not-required' }, market, config, '2026-12-05T00:00:00.000Z').classification.label, 'uncertain');

  const drink = parseEdekaOfficialOfferPage(page({ itemName: 'Underberg Kräuter-Bitter', itemCategory: 'Getränke' }), {
    storeId: '023738', expectedAddress: address, targetDate: '2026-12-05', marketUrl, offersUrl
  }).cards[0];
  assert.equal(assessOffer({ ...drink, imageProductStatus: 'not-required' }, market, config, '2026-12-05T00:00:00.000Z').classification.label, 'uncertain');
});
