import test from 'node:test';
import assert from 'node:assert/strict';
import { aldiViewerPageRoute, collectAldiOfficialProspect, extractAldiPdfTextRecords, extractAldiProductRecords, extractAldiProspectLinks, isAldiOfficialUrl, mapAldiHotspotsWithConcurrency, parseAldiPageValidity, readAldiHotspotsPayload, readAldiViewerMetadata, selectAldiProspectForDate } from '../src/aldi-official.mjs';

test('bounds concurrent ALDI hotspot reads while retaining spread order', async () => {
  let active = 0;
  let maximumActive = 0;
  const results = await mapAldiHotspotsWithConcurrency([1, 2, 3, 4, 5, 6], 2, async (value) => {
    active += 1;
    maximumActive = Math.max(maximumActive, active);
    await new Promise((resolve) => setTimeout(resolve, (7 - value) * 3));
    active -= 1;
    return value * 10;
  });
  assert.equal(maximumActive, 2);
  assert.deepEqual(results, [10, 20, 30, 40, 50, 60]);
});

test('selects one ALDI Süd official prospect by target ISO week', () => {
  const html = '<a href="https://prospekt.aldi-sued.de/kw48-26-op">Vorwoche</a>'
    + '<a href="https://prospekt.aldi-sued.de/kw49-26-op-mp">Prospekt der aktuellen Woche</a>'
    + '<a href="https://elsewhere.example/kw49-26-op">fremd</a>';
  const selected = selectAldiProspectForDate(html, '2026-11-30');
  assert.equal(selected.status, 'selected');
  assert.equal(selected.candidate.url, 'https://prospekt.aldi-sued.de/kw49-26-op-mp');
  assert.deepEqual(selected.targetWeek, { year: 2026, week: 49 });
  assert.equal(selectAldiProspectForDate(html, '2026-11-29').candidate.url, 'https://prospekt.aldi-sued.de/kw48-26-op');
});

test('ALDI prospect selection fails closed for invalid, missing and ambiguous weeks', () => {
  assert.equal(selectAldiProspectForDate('', '2026-02-29').status, 'invalid-date');
  assert.equal(selectAldiProspectForDate('<a href="/kw48-26-op">KW48</a>', '2026-11-30').status, 'not-available');
  const duplicateWeek = '<a href="/kw49-26-op">A</a><a href="/kw49-26-op-extra">B</a>';
  assert.equal(selectAldiProspectForDate(duplicateWeek, '2026-11-30').status, 'ambiguous');
});

test('accepts only official HTTPS domains and prospect slugs', () => {
  const links = extractAldiProspectLinks(
    '<a href="/kw49-26-op-mp">ALDI Prospekt</a><a href="https://evil.example/kw49-26-op">fake</a>',
    'https://www.aldi-sued.de/prospekte'
  );
  assert.equal(links.length, 1);
  assert.equal(links[0].isoWeek, 49);
  assert.equal(isAldiOfficialUrl('http://prospekt.aldi-sued.de/kw49-26-op'), false);
});

test('sendet beim offiziellen ALDI-Index browserähnliche Abruf-Header', async () => {
  let request;
  await assert.rejects(() => collectAldiOfficialProspect({
    indexUrl: 'https://www.aldi-sued.de/prospekte',
    targetDate: '2026-11-30',
    fetchImpl: async (url, options) => {
      request = { url, options };
      return { ok: false, status: 403, url };
    }
  }), /HTTP 403/);
  assert.equal(request.url, 'https://www.aldi-sued.de/prospekte');
  assert.match(request.options.headers['user-agent'], /Vorratskompass-Angebotsfeed/);
  assert.equal(request.options.headers.accept.includes('text/html'), true);
});

test('maps physical PDF pages to the viewer spread routes', () => {
  assert.equal(aldiViewerPageRoute(1, 34), '1');
  assert.equal(aldiViewerPageRoute(2, 34), '2-3');
  assert.equal(aldiViewerPageRoute(3, 34), '2-3');
  assert.equal(aldiViewerPageRoute(5, 34), '4-5');
  assert.equal(aldiViewerPageRoute(33, 34), '32-33');
  assert.equal(aldiViewerPageRoute(34, 34), '34');
});

test('reads the viewer hotspot collection and fails closed on unknown shapes', () => {
  const hotspots = [{ id: 'a', type: 'product', position: { left: 0.2 }, products: [] }];
  assert.deepEqual(readAldiHotspotsPayload(hotspots), hotspots);
  assert.deepEqual(readAldiHotspotsPayload({ data: { page: { hotspots } } }), hotspots);
  assert.equal(readAldiHotspotsPayload({ products: hotspots }), null);
  assert.deepEqual(readAldiHotspotsPayload({ hotspots: [] }), []);
});

test('reads official viewer page count, PDF link and target issue week from embedded metadata', () => {
  const html = '<meta name="description" content="Angebote: Montag 30.11.2026 | Donnerstag 03.12.2026">'
    + '<title>ALDI Prospekt</title>'
    + '<script>var data = {"numPages":34,"config":{"downloadPdfUrl":"https://view.publitas.com/73714/123/pdfs/catalog.pdf"}};</script>';
  const metadata = readAldiViewerMetadata(html, 'https://prospekt.aldi-sued.de/kw49-26-op', '2026-11-30');
  assert.equal(metadata.status, 'available');
  assert.equal(metadata.validityStatus, 'issue-week-matches');
  assert.equal(metadata.pageCount, 34);
  assert.equal(metadata.pdfUrl, 'https://view.publitas.com/73714/123/pdfs/catalog.pdf');
  const midweek = readAldiViewerMetadata(html, 'https://prospekt.aldi-sued.de/kw49-26-op', '2026-12-02');
  assert.equal(midweek.status, 'available');
  assert.equal(midweek.validityStatus, 'issue-week-matches');
  const oldIssue = readAldiViewerMetadata(html, 'https://prospekt.aldi-sued.de/kw49-26-op', '2026-11-29');
  assert.equal(oldIssue.validityStatus, 'target-date-not-listed');
  assert.equal(oldIssue.status, 'target-date-not-listed');
  assert.equal(readAldiViewerMetadata(html, 'https://evil.example/x').status, 'invalid-source');
});

test('parses printed ALDI page validity with weekday labels and incomplete date years', () => {
  assert.deepEqual(parseAldiPageValidity(['Mo. 30.11. – Sa. 5.12.'], '2026-11-30'), {
    status: 'complete', validFrom: '2026-11-30', validUntil: '2026-12-05', text: 'Mo. 30.11. – Sa. 5.12.'
  });
  assert.deepEqual(parseAldiPageValidity(['Gültig von 30.11. – Sa. 5.12.'], '2026-11-30'), {
    status: 'complete', validFrom: '2026-11-30', validUntil: '2026-12-05', text: 'Gültig von 30.11. – Sa. 5.12.'
  });
  assert.deepEqual(parseAldiPageValidity(['ab Do. 3.12.'], '2026-11-30'), {
    status: 'partial', validFrom: '2026-12-03', validUntil: null, text: 'ab Do. 3.12.'
  });
});

test('maps each official product hotspot to its own price, spread page and source evidence', () => {
  const records = extractAldiProductRecords([{
    id: 'card-42',
    type: 'product',
    position: { left: 0.72, top: 0.2, width: 0.2, height: 0.3 },
    products: [{
      id: 7821,
      brand: 'Milsani',
      title: 'Premium-Joghurt',
      description: 'Versch. Sorten, je 200-g-Becher',
      price: 1.47,
      discountedPrice: 1.11,
      productType: 'Joghurts/Quark - Joghurt Natur',
      customLabel1: 'Mo. 30.11. – Sa. 5.12.',
      customLabel9: 'kg-Preis 2.45'
    }]
  }], {
    viewerUrl: 'https://prospekt.aldi-sued.de/kw49-26-op',
    spreadStartPage: 4,
    pageCount: 34,
    targetDate: '2026-11-30',
    pageValidity: new Map([[5, { status: 'complete', validFrom: '2026-11-30', validUntil: '2026-12-05', text: 'Mo. 30.11. – Sa. 5.12.' }]])
  });

  assert.equal(records.length, 1);
  assert.equal(records[0].cardId, '4-5:hotspot-card-42:product-7821');
  assert.equal(records[0].name, 'Milsani Premium-Joghurt');
  assert.equal(records[0].price, 1.11);
  assert.equal(records[0].priceDetails.previousPrice, 1.47);
  assert.equal(records[0].packSizeText, 'Versch. Sorten, je 200-g-Becher');
  assert.equal(records[0].unitPriceText, 'kg-Preis 2.45');
  assert.equal(records[0].sourceCategory, 'Joghurts/Quark - Joghurt Natur');
  assert.equal(records[0].validFrom, '2026-11-30');
  assert.equal(records[0].validUntil, '2026-12-05');
  assert.equal(records[0].source, 'aldi-official-prospect-viewer');
  assert.equal(records[0].sourcePage, 'https://prospekt.aldi-sued.de/kw49-26-op/page/4-5');
  assert.equal(records[0].sourcePageNumber, 5);
  assert.equal(records[0].sourceUrl, 'https://prospekt.aldi-sued.de/kw49-26-op/product/7821');
});

test('extracts missing ALDI PDF text cards conservatively as review-only records', () => {
  const item = (text, x, y, width = 20, height = 10) => ({ text, x, y, width, height });
  const page = {
    pageNumber: 5,
    pageCount: 34,
    width: 481.89,
    height: 850.394,
    items: [
      item('HEINZ', 148, 322), item('Tomato Ketchup', 148, 309, 70, 11), item('400-ml-Flasche;', 148, 296, 54),
      item('1', 157, 207, 18, 48), item('.', 174, 207, 12, 48), item('49', 190, 221, 15, 29),
      item('DR. OETKER', 381, 780, 36, 9), item('Backmischung', 381, 767, 64, 11), item('je 380- bzw. 430-g-', 381, 744, 64),
      item('2', 385, 644, 25, 48), item('.', 410, 644, 12, 48), item('00', 426, 659, 18, 29)
    ]
  };
  const records = extractAldiPdfTextRecords(page, {
    viewerUrl: 'https://prospekt.aldi-sued.de/kw49-26-op',
    pageValidity: { status: 'complete', validFrom: '2026-11-30', validUntil: '2026-12-05', text: 'Mo. 30.11. – Sa. 5.12.' }
  });
  assert.equal(records.length, 2);
  assert.deepEqual(records.map((record) => [record.name, record.price]).sort(), [
    ['DR. OETKER Backmischung', 2],
    ['HEINZ Tomato Ketchup', 1.49]
  ]);
  assert.ok(records.every((record) => record.bindingStatus === 'needs-review'));
  assert.ok(records.every((record) => record.sourcePageNumber === 5));
});

test('extracts ALDI cards whose PDF price is a single combined text token', () => {
  const item = (text, x, y, width = 30, height = 8) => ({ text, x, y, width, height });
  const page = {
    pageNumber: 24,
    pageCount: 34,
    width: 481.89,
    height: 850.394,
    items: [
      item('MEINE METZGEREI', 17, 105), item('Spießbraten', 17, 93, 54, 11),
      item('versch. Gewichte,', 17, 59, 56, 10), item('z. B. 1000 g', 17, 48, 38, 10),
      item('6.99*', 58, 140, 27, 8)
    ]
  };
  const records = extractAldiPdfTextRecords(page, {
    viewerUrl: 'https://prospekt.aldi-sued.de/kw49-26-op',
    pageValidity: { status: 'partial', validFrom: '2026-12-04', validUntil: null, text: 'ab Fr. 4.12.' }
  });
  assert.equal(records.length, 1);
  assert.equal(records[0].name, 'MEINE METZGEREI Spießbraten');
  assert.equal(records[0].price, 6.99);
  assert.equal(records[0].bindingStatus, 'needs-review');
});

test('does not combine the eight distinct products on the ALDI page-4 spread', () => {
  const fixtureCards = [
    ['Bio-Wintersteaks', '6.29', '5.29', '600-g-Packung'],
    ['Bio-Hackfleisch, fettreduziert', '6.49', '4.99', '400-g-Packung'],
    ['Hähnchen-Ofenschale', '4.99', '3.99', '450-g-Packung'],
    ['Hähnchen-Unterkeulen', '4.39', null, '1-kg-Packung'],
    ['Schnitzel', '4.49', '3.33', '500-g-Packung'],
    ['Puten-Minifilets', '5.59', '4.59', '400-g-Packung'],
    ['Hüftsteak', '5.56', '4.99', 'verschiedene Gewichte, z. B. 253 g'],
    ['Minutensteaks', '3.45', '2.79', '400-g-Packung']
  ];
  const records = extractAldiProductRecords(fixtureCards.map(([title, price, discountedPrice, description], index) => ({
    id: index + 1,
    type: 'product',
    position: { left: 0.1 + index * 0.03, top: 0.2 },
    products: [{ id: 100 + index, title, price, discountedPrice, description }]
  })), {
    viewerUrl: 'https://prospekt.aldi-sued.de/kw49-26-op-mp',
    spreadStartPage: 4,
    pageCount: 34,
    targetDate: '2026-11-30'
  });
  assert.equal(records.length, 8);
  assert.deepEqual(records.map((item) => item.price), [5.29, 4.99, 3.99, 4.39, 3.33, 4.59, 4.99, 2.79]);
  assert.deepEqual(records.map((item) => item.priceDetails.previousPrice), [6.29, 6.49, 4.99, null, 4.49, 5.59, 5.56, 3.45]);
  assert.deepEqual(records.map((item) => item.sourcePageNumber), Array(8).fill(4));
});

test('keeps all eight ALDI page-4 cards separate and maps the visible sale prices', () => {
  const cards = [
    ['Bio-Wintersteaks', '6.29', '5.29', 'Vom Schwein; 600-g-Packung'],
    ['Bio-Hackfleisch, fettreduziert', '6.49', '4.99', 'Vom Rind; 400-g-Packung'],
    ['Hähnchen-Ofenschale', '4.99', '3.99', 'Gewürzt; 450-g-Packung'],
    ['Hähnchen-Unterkeulen', '4.39', null, '1-kg-Packung'],
    ['Schnitzel', '4.49', '3.33', 'Vom Schwein; 500-g-Packung'],
    ['Puten-Minifilets', '5.59', '4.59', '400-g-Packung'],
    ['Hüftsteak', '5.56', '4.99', 'Vom Rind; verschiedene Gewichte, z. B. 253 g'],
    ['Minutensteaks', '3.45', '2.79', 'Vom Schwein; 400-g-Packung']
  ];
  const records = extractAldiProductRecords(cards.map(([title, price, discountedPrice, description], index) => ({
    id: `page-4-${index + 1}`,
    type: 'product',
    position: { left: index < 4 ? 0.1 : 0.3, top: 0.1 + index * 0.1 },
    products: [{ id: 9000 + index, title, price, discountedPrice, description, customLabel1: '30.11.' }]
  })), {
    viewerUrl: 'https://prospekt.aldi-sued.de/kw49-26-op-mp',
    spreadStartPage: 4,
    pageCount: 34,
    targetDate: '2026-11-30',
    pageValidity: new Map([[4, { status: 'complete', validFrom: '2026-11-30', validUntil: '2026-12-05', text: 'Mo. 30.11. – Sa. 5.12.' }]])
  });

  assert.equal(records.length, 8);
  assert.deepEqual(records.map((record) => record.price), [5.29, 4.99, 3.99, 4.39, 3.33, 4.59, 4.99, 2.79]);
  assert.deepEqual(records.map((record) => record.priceDetails.previousPrice), [6.29, 6.49, 4.99, null, 4.49, 5.59, 5.56, 3.45]);
  assert.deepEqual(records.map((record) => record.sourcePageNumber), Array(8).fill(4));
  assert.deepEqual(records.map((record) => record.name), cards.map((card) => card[0]));
});
