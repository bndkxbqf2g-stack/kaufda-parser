import test from 'node:test';
import assert from 'node:assert/strict';
import { collectNettoOfficialProspect, extractNettoOfficialPageCards, isNettoOfficialPdfUrl, isNettoOfficialViewerUrl, nettoOfficialPageUrl } from '../src/netto-official.mjs';

function fixturePage(pageNumber, cards) {
  const items = [];
  for (const [index, card] of cards.entries()) {
    const x = 30 + (index % 3) * 175;
    const top = 120 + Math.floor(index / 3) * 170;
    const y = 793.701 - top;
    items.push({ text: card.name, x, y, width: 90, height: 10 });
    items.push({ text: card.pack, x, y: y - 16, width: 35, height: 10 });
    items.push({ text: `${card.price.toFixed(2).replace('.', '.')}*`, x: x + 85, y: y - 46, width: 30, height: 20 });
  }
  return { pageNumber, width: 566.929, height: 793.701, items };
}

test('Netto official page candidates preserve physical page and review-only binding', () => {
  const pages = [
    fixturePage(79, [
      { name: 'Dressing', pack: '250 ml', price: 0.79 },
      { name: 'Beilagensalat', pack: '1 kg', price: 2.29 },
      { name: 'Salatschale', pack: '300 g', price: 2.29 }
    ]),
    fixturePage(80, [
      { name: 'Quarkiger Genuss', pack: '500 g', price: 1.49 },
      { name: 'Brotaufstrich', pack: '150 g', price: 1.19 },
      { name: 'Flammkuchenteig', pack: '280 g', price: 0.99 },
      { name: 'Hummus', pack: '200 g', price: 0.79 },
      { name: 'Frische Tortelloni', pack: '400 g', price: 1.69 },
      { name: 'Gnocchi', pack: '600 g', price: 1.49 },
      { name: 'Delikatess Fleischsalat', pack: '400 g', price: 1.49 },
      { name: 'Doppel Sandwich', pack: '185 g', price: 1.79 }
    ]),
    fixturePage(81, [{ name: 'XOX Pommes', pack: '125 g', price: 1.79 }])
  ];
  const cards = pages.flatMap((page) => extractNettoOfficialPageCards(page, {
    sourceUrl: 'https://wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371',
    validFrom: '2026-11-30',
    validUntil: '2026-12-05'
  }));
  assert.equal(cards.length, 12);
  assert.deepEqual(cards.map((card) => card.sourcePageNumber), [79, 79, 79, 80, 80, 80, 80, 80, 80, 80, 80, 81]);
  assert.deepEqual(cards.map((card) => card.product), [
    'Dressing', 'Beilagensalat', 'Salatschale', 'Quarkiger Genuss',
    'Brotaufstrich', 'Flammkuchenteig', 'Hummus', 'Frische Tortelloni',
    'Gnocchi', 'Delikatess Fleischsalat', 'Doppel Sandwich', 'XOX Pommes'
  ]);
  assert.deepEqual(cards.map((card) => card.packSize), [
    '250 ml', '1 kg', '300 g', '500 g', '150 g', '280 g', '200 g',
    '400 g', '600 g', '400 g', '185 g', '125 g'
  ]);
  assert.equal(new Set(cards.map((card) => card.cardId)).size, 12);
  assert.ok(cards.every((card) => card.bindingStatus === 'needs-review'));
  assert.ok(cards.every((card) => card.sourcePage.endsWith(`#page=${card.sourcePageNumber}`)));
});

test('Netto official page URL rejects non-HTTPS and invalid pages', () => {
  assert.equal(nettoOfficialPageUrl('http://example.test/prospect', 79), null);
  assert.equal(nettoOfficialPageUrl('https://example.test/prospect', 0), null);
  assert.equal(nettoOfficialPageUrl('https://example.test/prospect', 79), 'https://example.test/prospect#page=79');
});

test('Netto official collector preserves store, PDF hash and physical page bindings review-only', async () => {
  const pdfUrl = 'https://view.publitas.com/100989/3576546/pdfs/test.pdf';
  const viewerUrl = 'https://wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371';
  assert.equal(isNettoOfficialPdfUrl(pdfUrl), true);
  assert.equal(isNettoOfficialViewerUrl(viewerUrl, '4371'), true);
  const page = fixturePage(79, [{ name: 'Milch', pack: '1 l', price: 0.66 }]);
  const result = await collectNettoOfficialProspect({ pdfUrl, viewerUrl, storeId: '4371', expectedAddress: 'Am Straßacker 1, 97291 Thüngersheim', validFrom: '2026-11-30', validUntil: '2026-12-05', fetchImpl: async (url) => ({ ok: true, status: 200, url, arrayBuffer: async () => new TextEncoder().encode('%PDF-test').buffer }), pdfReader: async () => [page] });
  assert.equal(result.locationStatus, 'matched');
  assert.equal(result.storeId, '4371');
  assert.equal(result.pagesRead, 1);
  assert.equal(result.cards[0].sourcePageNumber, 79);
  assert.equal(result.cards[0].bindingStatus, 'needs-review');
  assert.equal(result.cardCoverageStatus, 'unverified');
  assert.match(result.pdfSha256, /^[0-9a-f]{64}$/);
});

test('Netto official explicit card regions keep same-card page bindings fail-closed', () => {
  const page = fixturePage(79, [
    { name: 'Dressing', pack: '250 ml', price: 0.79 },
    { name: 'Beilagensalat', pack: '1 kg', price: 2.29 },
    { name: 'Salatschale', pack: '300 g', price: 2.29 }
  ]);
  const cards = extractNettoOfficialPageCards(page, {
    sourceUrl: 'https://wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371',
    cardRegions: [
      { region: [0, 100, 170, 300], cardId: 'netto-p79-dressing' },
      { region: [170, 100, 350, 300], cardId: 'netto-p79-beilagensalat' },
      { region: [350, 100, 566, 300], cardId: 'netto-p79-salatschale' }
    ]
  });
  assert.deepEqual(cards.map((card) => [card.product, card.packSize, card.price]), [
    ['Dressing', '250 ml', 0.79],
    ['Beilagensalat', '1 kg', 2.29],
    ['Salatschale', '300 g', 2.29]
  ]);
  assert.ok(cards.every((card) => card.sourcePageNumber === 79 && card.bindingStatus === 'needs-review'));
});

