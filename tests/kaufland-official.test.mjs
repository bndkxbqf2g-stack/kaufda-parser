import test from 'node:test';
import assert from 'node:assert/strict';
import {
  collectKauflandOfficialProspect,
  isKauflandOfficialViewerUrl,
  isKauflandOfficialStoreUrl,
  parseKauflandFlyerPayload
} from '../src/kaufland-official.mjs';
import { runParser } from '../src/index.mjs';

const viewerUrl = 'https://leaflets.kaufland.com/de-DE/DE_de_KDZ1_5103_D49/ar/5103';
const flyerId = '01a211a4-5d55-79e3-8d73-f7de6c99a281';

function page(number, { type = 'STANDARD', links = [] } = {}) {
  return {
    number, type, title: `Seite ${number}`, altText: '', links,
    image: `https://imgproxy.leaflets.schwarz/example/page-${number}.jpg`
  };
}

function productLink(id = 'link-1', overrides = {}) {
  return {
    id, displayType: 'product',
    url: 'https://filiale.kaufland.de/angebote/detail.storeName=DE4873.articleId=01364646.advertisingWeek=48.iframe.html',
    title: 'K-PURLAND Hähnchen-Oberkeulenfleisch',
    width: 13, height: 15, top: 30, left: 2,
    productDetails: { productId: '01364646', title: 'K-PURLAND Hähnchen-Oberkeulenfleisch' },
    ...overrides
  };
}

function payload({ regions = ['4873', '5103'], pages = [page(1, { links: [productLink()] }), page(2, { type: 'PROMOTION' })] } = {}) {
  return {
    success: true,
    flyer: {
      id: flyerId,
      title: '29.11.2026 - 05.12.2026',
      startDate: '2026-11-28',
      endDate: '2026-12-05',
      pdfUrl: `https://assets.leaflets.schwarz/leaflets/pdfs/${flyerId}/prospekt.pdf`,
      regions: regions.map((code) => ({ code })),
      pages
    }
  };
}

test('Kaufland official metadata binds target 5103 and indexes standard pages separately from promotions', () => {
  assert.equal(isKauflandOfficialViewerUrl(viewerUrl), true);
  assert.equal(isKauflandOfficialViewerUrl(`https://leaflets.kaufland.com/other/${flyerId}/DE_de_KDZ1_5103_D49/ar/5103`), false);
  const result = parseKauflandFlyerPayload(payload(), { viewerUrl, targetDate: '2026-11-30' });
  assert.equal(result.status, 'available');
  assert.equal(result.locationStatus, 'unknown');
  assert.equal(result.standardPageCount, 1);
  assert.equal(result.promotionPageCount, 1);
  assert.equal(result.indexedProductLinkCount, 1);
  assert.equal(result.cards[0].sourcePageNumber, 1);
  assert.equal(result.cards[0].pdfPageNumber, 1);
  assert.deepEqual(result.cards[0].bounds, { left: 2, top: 30, width: 13, height: 15 });
  assert.equal('price' in result.cards[0], false);
});

test('Kaufland official metadata fails closed for wrong store, page gaps and invalid links', () => {
  assert.equal(isKauflandOfficialViewerUrl('https://leaflets.kaufland.com/de-DE/DE_de_KDZ1_4873_D49/ar/4873'), false);
  assert.throws(() => parseKauflandFlyerPayload(payload({ regions: ['4873'] }), { viewerUrl, targetDate: '2026-11-30' }), /Filialkennung 5103/);
  assert.throws(() => parseKauflandFlyerPayload(payload({ pages: [page(1), page(3)] }), { viewerUrl, targetDate: '2026-11-30' }), /Lücken/);
  const unsafeLink = parseKauflandFlyerPayload(payload({ pages: [page(1, { links: [productLink('unsafe', { url: 'http://filiale.kaufland.de/offer', left: 95 })] })] }), { viewerUrl, targetDate: '2026-11-30' });
  assert.equal(unsafeLink.cards.length, 0);
  assert.equal(unsafeLink.invalidCardCount, 1);
});

test('Kaufland reports an unavailable issue separately from a technical fetch error', async () => {
  const outside = parseKauflandFlyerPayload(payload(), { viewerUrl, targetDate: '2026-12-06' });
  assert.equal(outside.status, 'not-available');

  const collected = await collectKauflandOfficialProspect({
    viewerUrl,
    targetDate: '2026-11-30',
    fetchImpl: async (url, options) => {
      assert.match(String(url), /flyer_identifier=DE_de_KDZ1_5103_D49/);
      assert.equal(options.redirect, 'error');
      return new Response(JSON.stringify(payload()), {
        status: 200,
        headers: { 'content-type': 'application/json' }
      });
    }
  });
  assert.equal(collected.status, 'available');
  assert.equal(collected.cards.length, 1);
  assert.throws(() => parseKauflandFlyerPayload({ success: true }, { viewerUrl, targetDate: '2026-11-30' }), /unerwartete oder unvollständige/);
  await assert.rejects(() => collectKauflandOfficialProspect({
    viewerUrl,
    targetDate: '2026-11-30',
    fetchImpl: async () => new Response('blocked', { status: 403 })
  }), /HTTP 403/);
});

test('Kaufland accepts only the exact official Grombühl store address as a location proof', async () => {
  const storeUrl = 'https://filiale.kaufland.de/service/filiale/wuerzburg-grombuehl-5103.html';
  assert.equal(isKauflandOfficialStoreUrl(storeUrl), true);
  assert.equal(isKauflandOfficialStoreUrl('https://filiale.kaufland.de/service/filiale/wuerzburg-lengfeld-4873.html'), false);
  const html = '<div itemprop="streetAddress" content="Nürnberger Straße 12">Nürnberger Straße 12</div><div class="m-store-info__city">97076 Würzburg</div>';
  const result = await collectKauflandOfficialProspect({
    viewerUrl,
    targetDate: '2026-11-30',
    storeUrl,
    expectedAddress: 'Nürnberger Straße 12, 97076 Würzburg-Grombühl',
    fetchImpl: async (url) => String(url).includes('/service/filiale/')
      ? new Response(html, { status: 200, headers: { 'content-type': 'text/html' } })
      : new Response(JSON.stringify(payload()), { status: 200, headers: { 'content-type': 'application/json' } })
  });
  assert.equal(result.locationStatus, 'matched');
  assert.equal(result.visibleAddress, 'Nürnberger Straße 12, 97076 Würzburg');
});

test('normaler Parserlauf hält Kaufland-Karten ohne Preis und Adressbeleg review-only', async () => {
  const config = {
    location: { city: 'Würzburg', zip: '97076' },
    markets: [{
      key: 'Kaufland-Wuerzburg',
      label: 'Kaufland Würzburg',
      store: 'Kaufland',
      url: 'https://www.kaufda.de/search?query=Kaufland&city=W%C3%BCrzburg&zip=97076',
      sourceMode: 'kaufland-official-index',
      officialViewerUrl: viewerUrl,
      officialFlyerIdentifier: 'DE_de_KDZ1_5103_D49',
      officialAddress: 'Nürnberger Straße 12, 97076 Würzburg-Grombühl',
      location: { city: 'Würzburg', zip: '97076', address: 'Nürnberger Straße 12' },
      requirePackForPlanning: true,
      requireFoodConfidenceForPlanning: true
    }]
  };
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => new Response(JSON.stringify(payload()), {
    status: 200,
    headers: { 'content-type': 'application/json' }
  });
  try {
    const document = await runParser(config, { marketKey: 'Kaufland-Wuerzburg', targetDate: '2026-11-30' });
    assert.equal(document.offers.length, 0);
    assert.equal(document.markets[0].sourceMode, 'kaufland-official-index');
    assert.equal(document.markets[0].locationStatus, 'unknown');
    assert.equal(document.markets[0].completenessStatus, 'incomplete');
    assert.equal(document.markets[0].loadedCardCount, 1);
    assert.equal(document.reviewItems.length, 1);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
