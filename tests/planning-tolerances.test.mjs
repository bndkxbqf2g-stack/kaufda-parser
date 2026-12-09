import test from 'node:test';
import assert from 'node:assert/strict';
import { assessOffer, mergeConfig, validateOutputDocument } from '../src/index.mjs';

const sourcePage = 'https://www.edeka.de/maerkte/023738/angebote/#angebot-b06c37cd-e710-4ed5-bb90-9ffe720dc5df';
const edeka = {
  key: 'Edeka-Zellingen',
  label: 'EDEKA Zellingen',
  store: 'EDEKA Frischemarkt Trabold',
  url: 'https://www.edeka.de/maerkte/023738/angebote/',
  requireCompleteValidityForPlanning: true
};
const config = mergeConfig({
  targetDate: '2026-12-09',
  imageOcr: { enabled: false, required: false }
});

function pfannengericht(overrides = {}) {
  return {
    name: 'Pfannengericht',
    productDescription: 'tiefgefroren, versch. Sorten, 375g - 500g',
    text: 'Angebot: Pfannengericht FRoSTA 2,29 App 2,49 tiefgefroren, versch. Sorten, 375g - 500g',
    price: 2.49,
    loyaltyPrice: 2.29,
    loyaltyProgram: 'EDEKA App',
    priceText: '2,49 €',
    packSizeText: 'tiefgefroren, versch. Sorten, 375g - 500g',
    source: 'edeka-official-weekly-offers',
    sourceUrl: sourcePage,
    sourcePage,
    validFrom: '2026-12-07',
    validUntil: '2026-12-12',
    locationStatus: 'matched',
    marketLocationStatus: 'matched',
    visibleLocation: 'Würzburger Straße 100, 97225 Zellingen',
    ...overrides
  };
}

test('freigegebenes Pfannengericht mit belegter Gewichtsspanne ist planungsbereit', () => {
  const offer = assessOffer(
    pfannengericht(),
    edeka,
    config,
    '2026-12-09T08:00:00Z'
  ).offer;

  assert.equal(offer.classification.label, 'food');
  assert.equal(offer.classification.confidence, 'high');
  assert.equal(offer.price, 2.49);
  assert.equal(offer.loyaltyPrice, 2.29);
  assert.equal(offer.fieldStatus.packSize, 'ambiguous');
  assert.match(offer.packSize, /375.*500/);
  assert.equal(offer.evidence.market.locationStatus, 'matched');
  assert.equal(offer.sourcePage, sourcePage);
  assert.equal(offer.planningStatus, 'ready');
  assert.equal(offer.status, 'verified');

  const publishedOffer = { ...offer, marketLocationStatus: 'matched' };
  const validation = validateOutputDocument({
    schemaVersion: 'kaufda-offers/v2',
    contractVersion: 'vorratskompass-offers/v1',
    fetchedAt: '2026-12-09T08:00:00Z',
    summary: {
      marketCount: 1,
      foodOfferCount: 1,
      categoryOfferCount: 1,
      planningReadyOfferCount: 1,
      planningReviewOfferCount: 0,
      completenessStatus: 'incomplete',
      planningCompletenessStatus: 'partial'
    },
    markets: [{
      marketKey: 'Edeka-Zellingen',
      market: 'EDEKA Zellingen',
      locationStatus: 'matched',
      completenessStatus: 'incomplete',
      sourceMode: 'edeka-official-offers',
      categoryScoped: false,
      errors: []
    }],
    offers: [publishedOffer]
  }, { targetDate: '2026-12-09' });
  assert.deepEqual(validation.errors, []);
});

test('variable Packungsgrößen anderer Produkte bleiben prüfpflichtig', () => {
  const offer = assessOffer(
    pfannengericht({ name: 'Nudelgericht' }),
    edeka,
    config,
    '2026-12-09T08:00:00Z'
  ).offer;

  assert.equal(offer.fieldStatus.packSize, 'ambiguous');
  assert.equal(offer.planningStatus, 'needs-review');
});

test('Pfannengericht-Toleranz verlangt eine offizielle Angebotsseitenreferenz', () => {
  const offer = assessOffer(
    pfannengericht({
      source: 'kaufda-visible-public-page',
      sourceUrl: 'https://www.kaufda.de/angebote',
      sourcePage: null
    }),
    edeka,
    config,
    '2026-12-09T08:00:00Z'
  ).offer;

  assert.equal(offer.classification.label, 'food');
  assert.equal(offer.fieldStatus.packSize, 'ambiguous');
  assert.equal(offer.planningStatus, 'needs-review');
});
