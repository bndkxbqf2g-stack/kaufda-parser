import test from 'node:test';
import assert from 'node:assert/strict';
import {
  collectKauflandOfficialProspect,
  enrichKauflandCardsFromPdf,
  isKauflandOfficialViewerUrl,
  isKauflandOfficialStoreUrl,
  kauflandDetailLinkStatus,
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
  assert.equal(result.cards[0].viewerPageNumber, 1);
  assert.equal(result.cards[0].viewerPageUrl, `${viewerUrl}/view/flyer/page/1`);
  assert.equal(result.cards[0].pdfPageNumber, 1);
  assert.deepEqual(result.cards[0].bounds, { left: 2, top: 30, width: 13, height: 15 });
  assert.equal('price' in result.cards[0], false);
});

test('Kaufland trennt Viewer-Seite, Viewer-URL und physische PDF-Seite bei PROMOTION-Seiten', () => {
  const promotionPages = new Set([5, 10, 15]);
  const pages = Array.from({ length: 17 }, (_, index) => {
    const number = index + 1;
    return page(number, {
      type: promotionPages.has(number) ? 'PROMOTION' : 'STANDARD',
      links: number === 17 ? [productLink('page-17')] : []
    });
  });
  const result = parseKauflandFlyerPayload(payload({ pages }), { viewerUrl, targetDate: '2026-11-30' });
  const [card] = result.cards;

  assert.equal(card.viewerPageNumber, 17);
  assert.equal(card.viewerPageUrl, `${viewerUrl}/view/flyer/page/17`);
  assert.equal(card.pdfPageNumber, 14);
  assert.equal(card.sourcePageNumber, 14);
  assert.equal(card.sourceUrl, card.viewerPageUrl);

  const [enriched] = enrichKauflandCardsFromPdf([card], [{
    pageNumber: 14,
    width: 481.89,
    height: 793.701,
    items: [
      { text: 'K-PURLAND Hähnchen-Oberkeulenfleisch', x: 20, y: 500, width: 100, height: 8 },
      { text: '4.99', x: 20, y: 450, width: 30, height: 20 }
    ]
  }]);
  assert.equal(enriched.pdfPriceEvidence.pdfPageNumber, 14);
  assert.equal(enriched.pdfPriceEvidence.viewerPageNumber, 17);
  assert.equal(enriched.pdfPriceEvidence.viewerPageUrl, `${viewerUrl}/view/flyer/page/17`);
});

test('Kaufland bindet seitlich neben dem Produktbild liegende Preise an Seiten-2/3-Karten', () => {
  const card = parseKauflandFlyerPayload(payload({ pages: [
    page(1),
    page(2, { links: [productLink('page-2', { title: 'K-CLASSIC Hirtenkäse', left: 2, top: 28, width: 14, height: 10 })] }),
    page(3, { links: [productLink('page-3', { title: 'OATLY Haferdrink Barista', left: 55, top: 75, width: 10, height: 10 })] })
  ] }), { viewerUrl, targetDate: '2026-11-30' }).cards;
  const [page2Card] = enrichKauflandCardsFromPdf([card.find((item) => item.pdfPageNumber === 2)], [{
    pageNumber: 2, width: 481.89, height: 793.701,
    items: [{ text: '1.79', x: 99, y: 51, width: 38, height: 20 }]
  }]);
  assert.equal(page2Card.pdfPriceText, '1,79 €');
  assert.equal(page2Card.pdfPriceEvidence.pdfPageNumber, 2);

  const [page3Card] = enrichKauflandCardsFromPdf([card.find((item) => item.pdfPageNumber === 3)], [{
    pageNumber: 3, width: 481.89, height: 793.701,
    items: [
      { text: '-34%', x: 275, y: 97, width: 30, height: 14 },
      { text: '-29%', x: 246, y: 100, width: 30, height: 12 },
      { text: '1.79', x: 268, y: 98, width: 19, height: 10 },
      { text: '2.55', x: 297, y: 114, width: 12, height: 6 },
      { text: '1.66', x: 259, y: 51, width: 38, height: 20 }
    ]
  }]);
  assert.equal(page3Card.pdfPriceText, null);
  assert.match(page3Card.pdfPriceEvidence.ambiguity, /Mehrere Rabattpreise/);
});

test('Kaufland trennt einen tieferen Kartenpreis trotz schmalem oberen Produktlink', () => {
  const [upper, lower] = parseKauflandFlyerPayload(payload({ pages: [
    page(1),
    page(2, { links: [
      productLink('upper', { title: 'FROSTA Fertiggericht', left: 35, top: 53, width: 15, height: 10 }),
      productLink('lower', { title: 'OATLY Haferdrink Barista', left: 55, top: 75, width: 10, height: 10 })
    ] })
  ] }), { viewerUrl, targetDate: '2026-11-30' }).cards;
  const enriched = enrichKauflandCardsFromPdf([upper, lower], [{
    pageNumber: 2, width: 481.89, height: 793.701,
    items: [
      { text: 'FROSTA', x: 170, y: 310, width: 40, height: 8 },
      { text: '2.29', x: 180, y: 270, width: 38, height: 20 },
      { text: '1.66', x: 259, y: 51, width: 38, height: 20 }
    ]
  }]);
  assert.equal(enriched[0].pdfPriceText, '2,29 €');
  assert.equal(enriched[0].pdfPriceEvidence.currentPrice, 2.29);
});

test('Kaufland keeps text from an almost aligned neighboring column out of the product region', () => {
  const [dallmayr, oranges] = parseKauflandFlyerPayload(payload({ pages: [
    page(1),
    page(2),
    page(3, { links: [
      productLink('dallmayr', {
        title: 'DALLMAYR Prodomo', left: 53.9419, top: 25.5668, width: 12.6556, height: 9.9496
      }),
      productLink('oranges', {
        title: 'Span. Orangen', left: 67.4274, top: 35.7683, width: 11.6183, height: 9.9496
      })
    ] })
  ] }), { viewerUrl, targetDate: '2026-11-30' }).cards;
  const [dallmayrCard] = enrichKauflandCardsFromPdf([dallmayr, oranges], [{
    pageNumber: 3, width: 481.89, height: 793.701,
    items: [
      { text: 'DALLMAYR', x: 261.6378, y: 569.4059, width: 43.976, height: 8 },
      { text: '2-KG-NETZ', x: 332.3131, y: 562.0123, width: 51.343, height: 10 },
      { text: 'je 500-g-Packg.', x: 261.6378, y: 531.006, width: 44.4654, height: 6 },
      { text: 'XTRA:', x: 261.6378, y: 516.606, width: 18.174, height: 6 },
      { text: '-45%', x: 299, y: 516, width: 20, height: 6 },
      { text: '-42%', x: 299, y: 478, width: 20, height: 6 },
      { text: '5.49', x: 264.812, y: 488.2677, width: 20.77, height: 10 },
      { text: '9.99', x: 294.1982, y: 505.3275, width: 12.18, height: 6 },
      { text: '4.99', x: 254.7373, y: 441.496, width: 40.92, height: 20 }
    ]
  }]);

  assert.doesNotMatch(dallmayrCard.pdfText, /2-KG-NETZ/);
  assert.match(dallmayrCard.pdfText, /je 500-g-Packg/);
  assert.match(dallmayrCard.pdfText, /5\.49/);
  assert.match(dallmayrCard.pdfText, /4\.99/);
  assert.equal(dallmayrCard.pdfPriceEvidence.currentPrice, 5.49);
  assert.equal(dallmayrCard.pdfPriceEvidence.previousPrice, 9.99);
  assert.equal(dallmayrCard.pdfPriceEvidence.loyaltyPrice, 4.99);
  assert.match(dallmayrCard.pdfPriceText, /5,49 € statt 9,99 € Kaufland Card XTRA 4,99 €/);
});

test('Kaufland ignoriert einen räumlich nicht zugeordneten Rabattaufdruck der Nachbarkarte', () => {
  const [card] = parseKauflandFlyerPayload(payload({ pages: [
    page(1),
    page(2, { links: [productLink('iglo', {
      title: 'IGLO Apfel-Rotkohl', left: 68.04979, top: 16.1209, width: 19.5021, height: 7.8086
    })] })
  ] }), { viewerUrl, targetDate: '2026-11-30' }).cards;
  const [enriched] = enrichKauflandCardsFromPdf([card], [{
    pageNumber: 2, width: 481.89, height: 793.701,
    items: [
      { text: '-33%', x: 427.0557, y: 637.4199, width: 38.8024, height: 15.5833 },
      { text: '1.79', x: 433.069, y: 612.7559, width: 26.7756, height: 14.167 },
      { text: '2.69', x: 439.6784, y: 625.8071, width: 13.5569, height: 7.083 },
      // The Nutella card is lower in the same column. Its badge is within
      // the generous image-link region, while its price lies below it.
      { text: '-27%', x: 427.0868, y: 449.6955, width: 38.7401, height: 15.5833 }
    ]
  }]);
  assert.equal(enriched.pdfPriceText, '1,79 € statt 2,69 €');
  assert.equal(enriched.pdfPriceEvidence.currentPrice, 1.79);
  assert.equal(enriched.pdfPriceEvidence.previousPrice, 2.69);
});

test('Kaufland verwendet die reale PROMOTION-Positionierung 12/13 für die physische PDF-Seite', () => {
  const pages = Array.from({ length: 17 }, (_, index) => {
    const number = index + 1;
    return page(number, {
      type: number === 12 || number === 13 ? 'PROMOTION' : 'STANDARD',
      links: number === 17 ? [productLink('real-promotion-offset')] : []
    });
  });
  const result = parseKauflandFlyerPayload(payload({ pages }), { viewerUrl, targetDate: '2026-11-30' });
  const [card] = result.cards;
  assert.equal(card.viewerPageNumber, 17);
  assert.equal(card.pdfPageNumber, 15);
  assert.equal(card.sourcePageNumber, 15);
});

test('Kaufland official metadata fails closed for wrong store, page gaps and invalid links', () => {
  assert.equal(isKauflandOfficialViewerUrl('https://leaflets.kaufland.com/de-DE/DE_de_KDZ1_4873_D49/ar/4873'), false);
  assert.throws(() => parseKauflandFlyerPayload(payload({ regions: ['4873'] }), { viewerUrl, targetDate: '2026-11-30' }), /Filialkennung 5103/);
  assert.throws(() => parseKauflandFlyerPayload(payload({ pages: [page(1), page(3)] }), { viewerUrl, targetDate: '2026-11-30' }), /Lücken/);
  const unsafeLink = parseKauflandFlyerPayload(payload({ pages: [page(1, { links: [productLink('unsafe', { url: 'http://filiale.kaufland.de/offer', left: 95 })] })] }), { viewerUrl, targetDate: '2026-11-30' });
  assert.equal(unsafeLink.cards.length, 0);
  assert.equal(unsafeLink.invalidCardCount, 1);
});

test('Kaufland accepts only the current official PDP detail route on its viewer host', () => {
  const officialDetailUrl = 'https://leaflets.kaufland.com/pdp/detail.storeName=DE4873.articleId=01364646.advertisingWeek=51.html';
  const result = parseKauflandFlyerPayload(payload({ pages: [page(1, { links: [productLink('pdp-route', { url: officialDetailUrl })] })] }), {
    viewerUrl,
    targetDate: '2026-11-30'
  });
  assert.equal(result.cards.length, 1);
  assert.equal(result.invalidCardCount, 0);
  assert.equal(result.cards[0].detailUrl, officialDetailUrl);

  const invalidRoutes = [
    'https://leaflets.kaufland.com/pdp/detail.storeName=DE5103.articleId=01364646.advertisingWeek=51.html',
    `${officialDetailUrl}?redirect=https://attacker.example`,
    'https://attacker.example/pdp/detail.storeName=DE4873.articleId=01364646.advertisingWeek=51.html'
  ];
  for (const url of invalidRoutes) {
    const rejected = parseKauflandFlyerPayload(payload({ pages: [page(1, { links: [productLink('invalid-pdp-route', { url })] })] }), {
      viewerUrl,
      targetDate: '2026-11-30'
    });
    assert.equal(rejected.cards.length, 0, url);
    assert.equal(rejected.invalidCardCount, 1, url);
  }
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

test('Kaufland selects the dated DE5103 issue from the current official store page', async () => {
  const storeUrl = 'https://filiale.kaufland.de/service/filiale/wuerzburg-grombuehl-5103.html';
  const dynamicViewerUrl = 'https://leaflets.kaufland.com/de-DE/DE_de_KDZ1_5103_D50/ar/5103';
  const html = `<div itemprop="streetAddress" content="Nürnberger Straße 12"></div><div class="m-store-info__city">97076 Würzburg</div><a href="${dynamicViewerUrl}">Prospekt</a>`;
  const currentPayload = payload({ regions: ['5103'] });
  currentPayload.flyer.startDate = '2026-12-06';
  currentPayload.flyer.endDate = '2026-12-12';
  currentPayload.flyer.title = '06.12.2026 - 12.12.2026';
  const requested = [];

  const result = await collectKauflandOfficialProspect({
    targetDate: '2026-12-09',
    storeUrl,
    expectedAddress: 'Nürnberger Straße 12, 97076 Würzburg-Grombühl',
    fetchImpl: async (url) => {
      const requestedUrl = String(url);
      requested.push(requestedUrl);
      if (requestedUrl === storeUrl) return new Response(html, { status: 200, headers: { 'content-type': 'text/html' } });
      if (requestedUrl.includes('/v4/flyer?')) {
        assert.match(requestedUrl, /flyer_identifier=DE_de_KDZ1_5103_D50/);
        return new Response(JSON.stringify(currentPayload), { status: 200, headers: { 'content-type': 'application/json' } });
      }
      return new Response('PDF unavailable in fixture', { status: 503 });
    }
  });

  assert.equal(result.status, 'available');
  assert.equal(result.flyer.flyerIdentifier, 'DE_de_KDZ1_5103_D50');
  assert.equal(result.flyer.viewerUrl, dynamicViewerUrl);
  assert.equal(result.locationStatus, 'matched');
  assert.ok(requested.includes(storeUrl));
  assert.equal(requested.filter((url) => url.includes('/v4/flyer?')).length, 1);
});

test('Kaufland accepts the official DE5103 prospect identifier suffix used by the current weekly link', async () => {
  const storeUrl = 'https://filiale.kaufland.de/service/filiale/wuerzburg-grombuehl-5103.html';
  const dynamicViewerUrl = 'https://leaflets.kaufland.com/de-DE/DE_de_KDZ1_5103_D51-P/ar/5103';
  const html = `<div itemprop="streetAddress" content="Nürnberger Straße 12"></div><div class="m-store-info__city">97076 Würzburg</div><a href="${dynamicViewerUrl}">Prospekt</a>`;
  const currentPayload = payload({ regions: ['5103'] });
  currentPayload.flyer.startDate = '2026-12-14';
  currentPayload.flyer.endDate = '2026-12-19';
  currentPayload.flyer.title = '14.12.2026 - 19.12.2026';
  const requested = [];

  const result = await collectKauflandOfficialProspect({
    targetDate: '2026-12-15',
    storeUrl,
    expectedAddress: 'Nürnberger Straße 12, 97076 Würzburg-Grombühl',
    fetchImpl: async (url) => {
      const requestedUrl = String(url);
      requested.push(requestedUrl);
      if (requestedUrl === storeUrl) return new Response(html, { status: 200, headers: { 'content-type': 'text/html' } });
      if (requestedUrl.includes('/v4/flyer?')) {
        assert.match(requestedUrl, /flyer_identifier=DE_de_KDZ1_5103_D51-P/);
        return new Response(JSON.stringify(currentPayload), { status: 200, headers: { 'content-type': 'application/json' } });
      }
      return new Response('PDF unavailable in fixture', { status: 503 });
    }
  });

  assert.equal(isKauflandOfficialViewerUrl(dynamicViewerUrl), true);
  assert.equal(result.status, 'available');
  assert.equal(result.flyer.flyerIdentifier, 'DE_de_KDZ1_5103_D51-P');
  assert.equal(result.flyer.viewerUrl, dynamicViewerUrl);
  assert.equal(result.locationStatus, 'matched');
  assert.ok(requested.includes(storeUrl));
  assert.equal(requested.filter((url) => url.includes('/v4/flyer?')).length, 1);
});

test('Kaufland refuses dynamic selection when the official page has no DE5103 prospect link', async () => {
  const storeUrl = 'https://filiale.kaufland.de/service/filiale/wuerzburg-grombuehl-5103.html';
  const html = '<div itemprop="streetAddress" content="Nürnberger Straße 12"></div><div class="m-store-info__city">97076 Würzburg</div>';
  await assert.rejects(() => collectKauflandOfficialProspect({
    targetDate: '2026-12-09',
    storeUrl,
    expectedAddress: 'Nürnberger Straße 12, 97076 Würzburg-Grombühl',
    fetchImpl: async () => new Response(html, { status: 200, headers: { 'content-type': 'text/html' } })
  }), /kein offizieller Prospektlink für DE5103/);
});

test('Kaufland refuses dynamic selection when multiple official issues match the target date', async () => {
  const storeUrl = 'https://filiale.kaufland.de/service/filiale/wuerzburg-grombuehl-5103.html';
  const links = [50, 51].map((issue) => `https://leaflets.kaufland.com/de-DE/DE_de_KDZ1_5103_D${issue}/ar/5103`).join(' ');
  const html = `<div itemprop="streetAddress" content="Nürnberger Straße 12"></div><div class="m-store-info__city">97076 Würzburg</div>${links}`;
  const currentPayload = payload({ regions: ['5103'] });
  currentPayload.flyer.startDate = '2026-12-06';
  currentPayload.flyer.endDate = '2026-12-12';
  await assert.rejects(() => collectKauflandOfficialProspect({
    targetDate: '2026-12-09',
    storeUrl,
    expectedAddress: 'Nürnberger Straße 12, 97076 Würzburg-Grombühl',
    fetchImpl: async (url) => String(url) === storeUrl
      ? new Response(html, { status: 200, headers: { 'content-type': 'text/html' } })
      : new Response(JSON.stringify(currentPayload), { status: 200, headers: { 'content-type': 'application/json' } })
  }), /Mehrere offizielle Kaufland-Ausgaben passen zum Zieldatum/);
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

test('Kaufland behandelt DE4873-Links bei bestätigtem DE5103-Prospekt als dieselbe Ausgabe', () => {
  const detail = 'https://filiale.kaufland.de/angebote/detail.storeName=DE4873.articleId=01364646.advertisingWeek=48.iframe.html';
  assert.equal(kauflandDetailLinkStatus(detail, 'matched'), 'validated-same-official-issue');
  assert.equal(kauflandDetailLinkStatus(detail, 'unknown'), 'needs-review');
  assert.equal(kauflandDetailLinkStatus(detail, 'mismatch'), 'needs-review');
});

test('Kaufland PDF text assigns a visible price block to the same card region', () => {
  const card = {
    cardId: 'kaufland-1-jacobs',
    name: 'JACOBS Krönung oder Origins oder CAFÉ HAG Kaffee',
    pdfPageNumber: 1,
    bounds: { left: 51.0373, top: 25.5667, width: 15.7676, height: 11.8388 }
  };
  const page = {
    pageNumber: 1,
    width: 481.89,
    height: 793.701,
    items: [
      { text: 'JACOBS Krönung', x: 248.315, y: 571.3323, width: 64, height: 8 },
      { text: 'je 450 - 500-g-Packg.', x: 248.315, y: 516.1323, width: 61, height: 6 },
      { text: 'XTRA -50%', x: 272.7459, y: 452.5331, width: 36, height: 14 },
      { text: '5.99', x: 264.6671, y: 473.7323, width: 21, height: 10 },
      { text: '9.99', x: 294.1982, y: 490.7921, width: 12, height: 6 },
      { text: '4.99', x: 254.7373, y: 426.9606, width: 41, height: 20 },
      { text: 'EHRMANN Almighurt', x: 252.6614, y: 385.4374, width: 40, height: 8 }
    ]
  };
  const [enriched] = enrichKauflandCardsFromPdf([card], [page]);
  assert.match(enriched.pdfText, /450 - 500-g-Packg/);
  assert.match(enriched.pdfPriceText, /5,99 €.*statt 9,99 €.*XTRA 4,99 €/);
  assert.equal(enriched.pdfPriceEvidence.currentPrice, 5.99);
  assert.equal(enriched.pdfPriceEvidence.previousPrice, 9.99);
  assert.equal(enriched.pdfPriceEvidence.loyaltyPrice, 4.99);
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
    assert.deepEqual(document.markets[0].offerCountByPdfPage, {});
    assert.equal(document.reviewItems.length, 1);
    assert.equal(document.reviewItems[0].sourcePageNumber, 1);
    assert.equal(document.reviewItems[0].evidence.source.viewerPageNumber, 1);
    assert.equal(document.reviewItems[0].evidence.source.viewerPageUrl, `${viewerUrl}/view/flyer/page/1`);
    assert.equal(document.reviewItems[0].evidence.source.pdfPageNumber, 1);
  } finally {
    globalThis.fetch = originalFetch;
  }
});


test('Kaufland lässt mehrere Rabattpreise ohne eindeutige XTRA-Bedingung prüfpflichtig', () => {
  const card = {
    cardId: 'kaufland-3-oatly',
    name: 'OATLY Haferdrink Barista',
    pdfPageNumber: 3,
    bounds: { left: 55.394, top: 74.811, width: 9.544, height: 9.95 }
  };
  const page = {
    pageNumber: 3,
    width: 481.89,
    height: 793.701,
    items: [
      { text: 'OATLY Haferdrink Barista', x: 268.8, y: 157.3, width: 42, height: 8 },
      { text: '2.55', x: 297.3, y: 114.8, width: 12, height: 6 },
      { text: '-29%', x: 246.8, y: 110.6, width: 31, height: 12 },
      { text: '1.79', x: 268.2, y: 97.7, width: 19, height: 10 },
      { text: '-34%', x: 275.5, y: 76.5, width: 36, height: 14 },
      { text: '1.66', x: 259, y: 51, width: 38, height: 20 }
    ]
  };
  const [enriched] = enrichKauflandCardsFromPdf([card], [page]);
  assert.equal(enriched.pdfPriceText, null);
  assert.deepEqual(enriched.pdfPriceEvidence.ambiguousPrices, [2.55, 1.79, 1.66]);
  assert.match(enriched.pdfPriceEvidence.ambiguity, /XTRA|Bedingungszuordnung/);
});
