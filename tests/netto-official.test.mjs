import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { applyNettoVerifiedPageAudit, collectNettoOfficialProspect, discoverNettoOfficialProspect, discoverNettoStorePageRoute, extractNettoOfficialIssuePageCards, extractNettoOfficialPageCards, isNettoOfficialPdfUrl, isNettoOfficialViewerUrl, nettoOfficialPageUrl, nettoRoutingIndexUrl, readNettoViewerMetadata } from '../src/netto-official.mjs';
import { assessOffer, mergeConfig } from '../src/index.mjs';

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

function observedPage(pageNumber, cards) {
  const page = { pageNumber, width: 566.929, height: 793.701, items: [] };
  const add = (text, x, top, width = 32, height = 9) => page.items.push({
    text, x, y: page.height - top - height, width, height
  });
  for (const card of cards) {
    card.nameLines.forEach((line, index) => add(line, card.nameX, card.nameTop + index * 10, 70, 9));
    add(card.pack, card.nameX, card.packTop, 38, 7.5);
    const [integer, decimal] = card.price.match(/^(\d+\.)(\d{2})$/).slice(1);
    add(integer, card.priceX, card.priceTop, 26, 26.5);
    add(decimal, card.priceX + 21.1, card.priceTop + 4, 17, 15.37);
  }
  return page;
}

function nettoPage10RegionFixture() {
  const page = { pageNumber: 10, width: 566.929, height: 793.701, items: [] };
  const add = (text, x, top, width = 64, height = 9) => page.items.push({
    text, x, y: page.height - top - height, width, height
  });
  const cards = [
    { name: ['Hähnchen-', 'Minutensteaks'], pack: '400 g', price: '4.99', unitPrice: '(12.48 / kg)', description: 'in Tomate-Paprika-Pfeffer-Marinade', region: [365, 30, 566, 320], nameX: 380, nameTop: 180, packTop: 220, priceX: 500, priceTop: 260, cardId: 'netto-p10-haehnchen-minutensteaks' },
    { name: ['Schweine-Nackensteaks'], pack: '600 g', price: '4.49', unitPrice: '(7.48 / kg)', description: 'versch. mariniert', region: [365, 315, 566, 565], nameX: 380, nameTop: 420, packTop: 455, priceX: 500, priceTop: 510, cardId: 'netto-p10-schweine-nackensteaks' },
    { name: ['Schnittbrötchen'], pack: 'Stück', price: '0.19', region: [0, 565, 210, 758], nameX: 20, nameTop: 650, packTop: 692, priceX: 150, priceTop: 710, cardId: 'netto-p10-schnittbroetchen', includeUnitOnlyPiece: true },
    { name: ['Bratwurst', 'gebrüht'], pack: '540 g', price: '3.79', unitPrice: '(7.02 / kg)', region: [210, 565, 370, 758], nameX: 225, nameTop: 650, packTop: 692, priceX: 320, priceTop: 710, cardId: 'netto-p10-bratwurst-gebrueht' },
    { name: ['Geflügelbratwurst'], pack: '400 g', price: '3.69', unitPrice: '(9.23 / kg)', region: [370, 565, 566, 758], nameX: 390, nameTop: 650, packTop: 692, priceX: 500, priceTop: 710, cardId: 'netto-p10-gefluegelbratwurst' }
  ];
  for (const card of cards) {
    card.name.forEach((line, index) => add(line, card.nameX, card.nameTop + index * 10));
    add(card.pack, card.nameX, card.packTop, 42, 8);
    add('Dauertiefpreis', card.priceX, card.priceTop - 14, 54, 8);
    if (card.unitPrice) add(card.unitPrice, card.nameX, card.packTop + 10, 52, 8);
    add(`${card.price}*`, card.priceX, card.priceTop, 35, 22);
  }
  return { page, cards };
}

test('Netto resolves the current store issue from the official weekly routing index', async () => {
  const routePath = 'hz50_kisa_grp66c5ff1088d6943c381e';
  const viewerUrl = `https://wochenprospekt.netto-online.de/${routePath}/page/1?storeid=4371&_crRouted=1`;
  const pdfUrl = 'https://view.publitas.com/100989/3592518/pdfs/current.pdf';
  const viewerHtml = `<html><head><meta name="description" content="Montag 07.12. – Samstag 12.12.26"></head><script>window.publitas={"downloadPdfUrl":"${pdfUrl}","numPages":76}</script></html>`;
  const calls = [];
  const fetchImpl = async (url) => {
    const parsed = new URL(url);
    calls.push(parsed.href);
    if (parsed.hostname === 'scripts.publitas.com') {
      assert.equal(parsed.pathname, '/netto-online/custom-routing/hz50.json');
      return { ok: true, status: 200, url: parsed.href, json: async () => ({ '4371': routePath }) };
    }
    assert.equal(parsed.href, viewerUrl);
    return { ok: true, status: 200, url: parsed.href, text: async () => viewerHtml };
  };

  assert.equal(nettoRoutingIndexUrl('2026-12-09'), 'https://scripts.publitas.com/netto-online/custom-routing/hz50.json');
  const found = await discoverNettoOfficialProspect({ storeId: '4371', targetDate: '2026-12-09', fetchImpl });
  assert.equal(found.status, 'available');
  assert.equal(found.issuePath, routePath);
  assert.equal(found.viewerUrl, viewerUrl);
  assert.equal(found.pdfUrl, pdfUrl);
  assert.equal(found.pageCount, 76);
  assert.equal(found.validFrom, '2026-12-07');
  assert.equal(found.validUntil, '2026-12-12');
  assert.match(found.validityText, /Montag 07\.12\./);
  assert.deepEqual(calls, [
    'https://scripts.publitas.com/netto-online/custom-routing/hz50.json',
    viewerUrl
  ]);
});

test('Netto dynamic issue lookup fails closed for missing, wrong-week, and redirected sources', async () => {
  const index = 'https://scripts.publitas.com/netto-online/custom-routing/hz50.json';
  await assert.rejects(discoverNettoOfficialProspect({
    storeId: '4371', targetDate: '2026-12-09',
    fetchImpl: async (url) => new URL(url).hostname === 'scripts.publitas.com'
      ? { ok: true, status: 200, url, json: async () => ({}) }
      : { ok: false, status: 404, url, text: async () => '' }
  }), /Prospektviewer HZ50 antwortete mit HTTP 404/);
  await assert.rejects(discoverNettoOfficialProspect({
    storeId: '4371', targetDate: '2026-12-09',
    fetchImpl: async (url) => ({ ok: true, status: 200, url: index.replace('hz50', 'hz49'), json: async () => ({ '4371': 'hz50_issue' }) })
  }), /Routingindex HZ50/);
  await assert.rejects(discoverNettoOfficialProspect({
    storeId: '4371', targetDate: '2026-12-09',
    fetchImpl: async (url) => ({ ok: true, status: 200, url: 'https://example.invalid/redirect', json: async () => ({ '4371': 'hz50_issue' }) })
  }), /Routingindex HZ50/);
});

test('Netto uses the verified default weekly issue when no custom route exists', async () => {
  const viewerUrl = 'https://wochenprospekt.netto-online.de/hz52_kisa/page/1?storeid=4371&_crRouted=1';
  const pdfUrl = 'https://view.publitas.com/100989/3621226/pdfs/920e94cc-d468-435a-b4f6-2a5074a9a646.pdf';
  const viewerHtml = `<meta name="description" content="Montag 21.12. – Donnerstag 24.12.26"><script>{"downloadPdfUrl":"${pdfUrl}","numPages":72}</script>`;
  const found = await discoverNettoOfficialProspect({
    storeId: '4371', targetDate: '2026-12-22',
    storeUrl: 'https://www.netto-online.de/filialen/thuengersheim/am-strassacker-1/4371',
    fetchImpl: async (url) => {
      const parsed = new URL(url);
      if (parsed.hostname === 'scripts.publitas.com') return { ok: true, status: 200, url: parsed.href, json: async () => ({}) };
      if (parsed.hostname === 'www.netto-online.de') return { ok: false, status: 403, url: parsed.href, text: async () => '' };
      assert.equal(parsed.href, viewerUrl);
      return { ok: true, status: 200, url: parsed.href, text: async () => viewerHtml };
    }
  });
  assert.equal(found.status, 'available');
  assert.equal(found.issuePath, 'hz52_kisa');
  assert.equal(found.sourceMode, 'netto-official-default-week');
  assert.equal(found.pdfUrl, pdfUrl);
  assert.equal(found.pageCount, 72);
  assert.equal(found.validFrom, '2026-12-21');
  assert.equal(found.validUntil, '2026-12-24');
});

test('Netto default weekly issue still fails closed when viewer dates do not cover the target', async () => {
  const viewerHtml = '<meta name="description" content="Montag 14.12. – Samstag 19.12.26"><script>{"downloadPdfUrl":"https://view.publitas.com/100989/3621226/pdfs/issue.pdf","numPages":72}</script>';
  await assert.rejects(discoverNettoOfficialProspect({
    storeId: '4371', targetDate: '2026-12-22',
    fetchImpl: async (url) => {
      const parsed = new URL(url);
      if (parsed.hostname === 'scripts.publitas.com') return { ok: true, status: 200, url: parsed.href, json: async () => ({}) };
      return { ok: true, status: 200, url: parsed.href, text: async () => viewerHtml };
    }
  }), /nicht eindeutig bestätigt \(target-date-not-listed\)/);
});

test('Netto discovers the current week route from the official store page when routing omits its store', async () => {
  const storeUrl = 'https://www.netto-online.de/filialen/thuengersheim/am-strassacker-1/4371';
  const routePath = 'hz52_kisa_grp_current';
  const viewerUrl = `https://wochenprospekt.netto-online.de/${routePath}/page/1?storeid=4371&_crRouted=1`;
  const viewerHtml = '<meta name="description" content="Montag 21.12. – Samstag 26.12.26"><script>{"downloadPdfUrl":"https://view.publitas.com/100989/3592518/pdfs/current.pdf","numPages":76}</script>';
  const fetchImpl = async (url) => {
    const parsed = new URL(url);
    if (parsed.hostname === 'scripts.publitas.com') return { ok: true, status: 200, url: parsed.href, json: async () => ({}) };
    if (parsed.hostname === 'www.netto-online.de') return { ok: true, status: 200, url: parsed.href, text: async () => `<a href="https://wochenprospekt.netto-online.de/${routePath}/?storeid=4371">Digitaler Wochenprospekt</a>` };
    assert.equal(parsed.href, viewerUrl);
    return { ok: true, status: 200, url: parsed.href, text: async () => viewerHtml };
  };
  assert.equal(discoverNettoStorePageRoute(`<a href="https://wochenprospekt.netto-online.de/${routePath}/?storeid=4371">Digitaler Wochenprospekt</a>`, { storeId: '4371', targetDate: '2026-12-22', storeUrl }), routePath);
  assert.equal(discoverNettoStorePageRoute(`<a href="https://wochenprospekt.netto-online.de/hz51_kisa/?storeid=4371">old</a>`, { storeId: '4371', targetDate: '2026-12-22', storeUrl }), null);
  await assert.rejects(discoverNettoOfficialProspect({
    storeId: '4371', targetDate: '2026-12-22', storeUrl,
    fetchImpl: async (url) => new URL(url).hostname === 'scripts.publitas.com'
      ? { ok: false, status: 503, url, json: async () => ({}) }
      : { ok: false, status: 403, url, text: async () => '' }
  }), /Filialseite HTTP 403/);
  const browserFallback = await discoverNettoOfficialProspect({
    storeId: '4371', targetDate: '2026-12-22', storeUrl,
    fetchImpl: async (url) => {
      const parsed = new URL(url);
      if (parsed.hostname === 'scripts.publitas.com') return { ok: true, status: 200, url: parsed.href, json: async () => ({}) };
      if (parsed.hostname === 'www.netto-online.de') return { ok: false, status: 403, url: parsed.href, text: async () => '' };
      return { ok: true, status: 200, url: parsed.href, text: async () => viewerHtml };
    },
    loadStorePage: async () => ({ ok: true, status: 200, url: storeUrl, html: `<a href="https://wochenprospekt.netto-online.de/${routePath}/?storeid=4371">Digitaler Wochenprospekt</a>` })
  });
  assert.equal(browserFallback.issuePath, routePath);
  assert.equal(browserFallback.sourceMode, 'netto-official-store-page');
  const found = await discoverNettoOfficialProspect({ storeId: '4371', targetDate: '2026-12-22', storeUrl, fetchImpl });
  assert.equal(found.status, 'available');
  assert.equal(found.issuePath, routePath);
  assert.equal(found.sourceMode, 'netto-official-store-page');
  assert.equal(found.validFrom, '2026-12-21');
  assert.equal(found.validUntil, '2026-12-26');
});

test('Netto viewer metadata rejects invalid sources and dates outside the target week', () => {
  const html = '<meta name="description" content="Montag 07.12. – Samstag 12.12.26"><script>{"downloadPdfUrl":"https://view.publitas.com/100989/3592518/pdfs/current.pdf","numPages":76}</script>';
  const url = 'https://wochenprospekt.netto-online.de/hz50_issue/page/1?storeid=4371&_crRouted=1';
  assert.equal(readNettoViewerMetadata(html, url, '2026-12-09').status, 'available');
  assert.equal(readNettoViewerMetadata(html, url, '2026-12-13').status, 'target-date-not-listed');
  assert.equal(readNettoViewerMetadata(html, 'javascript:alert(1)', '2026-12-09').status, 'invalid-source');
  assert.equal(readNettoViewerMetadata(html.replace('view.publitas.com', 'evil.invalid'), url, '2026-12-09').status, 'incomplete-metadata');
});

test('Netto collector resolves the viewer dynamically before downloading the current official PDF', async () => {
  const routePath = 'hz50_kisa_grp66c5ff1088d6943c381e';
  const viewerUrl = `https://wochenprospekt.netto-online.de/${routePath}/page/1?storeid=4371&_crRouted=1`;
  const pdfUrl = 'https://view.publitas.com/100989/3592518/pdfs/current.pdf';
  const viewerHtml = `<meta name="description" content="Montag 07.12. – Samstag 12.12.26"><script>{"downloadPdfUrl":"${pdfUrl}","numPages":76}</script>`;
  const fetchImpl = async (url) => {
    const parsed = new URL(url);
    if (parsed.hostname === 'scripts.publitas.com') return { ok: true, status: 200, url: parsed.href, json: async () => ({ '4371': routePath }) };
    if (parsed.hostname === 'wochenprospekt.netto-online.de') return { ok: true, status: 200, url: parsed.href, text: async () => viewerHtml };
    assert.equal(parsed.href, pdfUrl);
    return { ok: true, status: 200, url: parsed.href, arrayBuffer: async () => new TextEncoder().encode('%PDF-test').buffer };
  };
  const collected = await collectNettoOfficialProspect({ storeId: '4371', targetDate: '2026-12-09', expectedAddress: 'Am Straßacker 1, 97291 Thüngersheim', fetchImpl, pdfReader: async () => Array.from({ length: 76 }, (_, index) => ({ pageNumber: index + 1, items: [] })) });
  assert.equal(collected.viewerUrl, viewerUrl);
  assert.equal(collected.pdfUrl, pdfUrl);
  assert.equal(collected.issueIndexUrl, 'https://scripts.publitas.com/netto-online/custom-routing/hz50.json');
  assert.equal(collected.routeSourceMode, 'netto-official-routing');
  assert.equal(collected.locationStatus, 'matched');
  assert.equal(collected.visibleAddress, 'Am Straßacker 1, 97291 Thüngersheim');
  assert.equal(collected.validFrom, '2026-12-07');
  assert.equal(collected.validUntil, '2026-12-12');
  await assert.rejects(collectNettoOfficialProspect({ storeId: '4371', targetDate: '2026-12-09', fetchImpl, pdfReader: async () => [] }), /viewer meldet 76 Seiten, die PDF enthält 0/i);
});

test('Netto default weekly path does not claim branch location without an explicit store route', async () => {
  const pdfUrl = 'https://view.publitas.com/100989/3621226/pdfs/current.pdf';
  const storeUrl = 'https://www.netto-online.de/filialen/thuengersheim/am-strassacker-1/4371';
  const viewerHtml = `<meta name="description" content="Montag 21.12. – Donnerstag 24.12.26"><script>{"downloadPdfUrl":"${pdfUrl}","numPages":1}</script>`;
  const fetchImpl = async (value) => {
    const url = new URL(value);
    if (url.hostname === 'scripts.publitas.com') return { ok: true, status: 200, url: url.href, json: async () => ({}) };
    if (url.hostname === 'www.netto-online.de') return { ok: false, status: 403, url: url.href, text: async () => '' };
    if (url.hostname === 'wochenprospekt.netto-online.de') return { ok: true, status: 200, url: url.href, text: async () => viewerHtml };
    assert.equal(url.href, pdfUrl);
    return { ok: true, status: 200, url: url.href, arrayBuffer: async () => new TextEncoder().encode('%PDF-test').buffer };
  };
  const result = await collectNettoOfficialProspect({
    storeId: '4371', storeUrl, targetDate: '2026-12-22',
    expectedAddress: 'Am Straßacker 1, 97291 Thüngersheim', fetchImpl,
    pdfReader: async () => [{ pageNumber: 1, width: 100, height: 100, items: [] }]
  });
  assert.equal(result.issuePath, 'hz52_kisa');
  assert.equal(result.routeSourceMode, 'netto-official-default-week');
  assert.equal(result.locationStatus, 'unknown');
  assert.equal(result.visibleAddress, null);
});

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
  assert.equal(result.locationStatus, 'unknown');
  assert.equal(result.visibleAddress, null);
  assert.equal(result.routeSourceMode, null);
  assert.equal(result.storeId, '4371');
  assert.equal(result.pagesRead, 1);
  assert.equal(result.cards[0].sourcePageNumber, 79);
  assert.equal(result.cards[0].bindingStatus, 'needs-review');
  assert.equal(result.cardCoverageStatus, 'unverified');
  assert.match(result.pdfSha256, /^[0-9a-f]{64}$/);
});

test('Netto PDF candidates use the common assessment field names and become recognized offers', () => {
  const page = fixturePage(79, [{ name: 'Milch', pack: '1 l', price: 1.09 }]);
  const [raw] = extractNettoOfficialPageCards(page, {
    sourceUrl: 'https://wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371',
    validFrom: '2026-11-30',
    validUntil: '2026-12-05'
  });
  assert.equal(raw.name, 'Milch');
  assert.equal(raw.product, 'Milch');
  assert.equal(raw.packSizeText, '1 l');
  assert.equal(raw.packSize, '1 l');

  const market = {
    key: 'Netto-Thuengersheim',
    label: 'Netto Thüngersheim',
    store: 'Netto',
    requirePackForPlanning: true,
    requireFoodConfidenceForPlanning: true
  };
  const result = assessOffer({ ...raw, imageProductStatus: 'not-required' }, market,
    mergeConfig({ categoryScopeActive: false, targetDate: '2026-12-04' }),
    '2026-12-04T10:00:00.000Z');
  assert.equal(result.recognized, true);
  assert.equal(result.offer?.product, 'Milch');
  assert.equal(result.offer?.packSize, '1 l');
  assert.equal(result.offer?.price, 1.09);
  assert.equal(result.offer?.planningStatus, 'needs-review');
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

test('Netto current page 1 binds all seven food cards and their conditions to the exact official PDF', () => {
  const fixture = JSON.parse(readFileSync(new URL('./fixtures/netto-hz49-kisa-page1-current-2026-12-05.json', import.meta.url), 'utf8'));
  const options = {
    sourceUrl: fixture.sourceUrl,
    pdfSha256: fixture.pdfSha256,
    storeId: '4371',
    validFrom: '2026-11-30',
    validUntil: '2026-12-05'
  };
  const cards = extractNettoOfficialIssuePageCards(fixture.page, options);
  assert.deepEqual(cards.map(({ cardId, product, productDescription, packSize, price, priceDetails, loyaltyPrice, loyaltyProgram, unitPriceText, loyaltyUnitPriceText, minimumPurchaseQuantity, minimumPurchaseUnit, minimumPurchaseText, purchaseLimitText }) => [
    cardId, product, productDescription, packSize, price, priceDetails?.previousPrice ?? null,
    priceDetails?.discountAmount ?? null, loyaltyPrice ?? null, loyaltyProgram ?? null,
    unitPriceText, loyaltyUnitPriceText, minimumPurchaseQuantity ?? null, minimumPurchaseUnit ?? null,
    minimumPurchaseText ?? null, purchaseLimitText ?? null
  ]), [
    ['netto-p1-haehnchen-brustfilet', 'Hähnchen-Brustfilet', 'mager', '1 kg', 7.99, 9.99, 2, null, null, null, null, null, null, null, null],
    ['netto-p1-milka-weihnachtsmann', 'Milka Weihnachtsmann', 'versch. Sorten', '45 g', 0.95, 1.89, 0.94, 0.85, 'Netto App', '(21.11 / kg)', '(App: 18.89 / kg)', null, null, null, null],
    ['netto-p1-jacobs-kroenung', 'Jacobs Krönung', 'Kaffee gemahlen oder ganze Bohnen, versch. Sorten', '500 g', 5.49, 9.99, 4.5, 4.49, 'Netto App', '(10.98 / kg)', '(App: 8.98 / kg)', null, null, null, null],
    ['netto-p1-kiwi-gruen', 'Kiwi grün', 'Griechenland/Italien, Kl. I', 'Stück', 0.12, 0.44, 0.32, null, null, null, null, null, null, null, null],
    ['netto-p1-milram-kaesescheiben', 'Milram Käsescheiben', 'gekühlt, versch. Sorten', '125 g – 150 g', 1.29, 2.59, 1.3, 1.11, 'Netto App', '(8.60 – 10.32 / kg)', '(App: 7.40 – 8.88 / kg)', null, null, null, null],
    ['netto-p1-hasseroder-premium-pils', 'Hasseröder Premium Pils', null, '2 x 20 x 0,5 Liter', 15.77, 35.98, 20.21, null, null, '(0.79 / l)', null, 2, 'Kiste', '2 für', 'max. 4 Kisten'],
    ['netto-p1-toffifee', 'Toffifee', 'versch. Sorten', '125 g', 0.88, 1.49, 0.61, null, null, '(7.04 / kg)', null, null, null, null, null]
  ]);
  assert.ok(cards.every((card) => card.bindingStatus === 'verified'));
  assert.ok(cards.every((card) => card.sourcePage === `${fixture.sourceUrl}#page=1`));
  assert.ok(cards.every((card) => card.validityText === 'Montag 30.11. – Samstag 05.12.26'));
  assert.ok(cards.every((card) => card.validFrom === '2026-11-30' && card.validUntil === '2026-12-05'));

  const wrongIssue = extractNettoOfficialIssuePageCards(fixture.page, { ...options, pdfSha256: 'different-pdf' });
  assert.equal(wrongIssue.length, 16);
  assert.ok(wrongIssue.every((card) => card.bindingStatus === 'needs-review'));

  const market = JSON.parse(readFileSync(new URL('../kaufda-parser.config.json', import.meta.url), 'utf8')).markets
    .find((candidate) => candidate.key === 'Netto-Thuengersheim');
  const config = mergeConfig({ categoryScopeActive: false, targetDate: '2026-12-04' });
  const assessments = cards.map((raw) => assessOffer({ ...raw, sourceUrl: raw.sourcePage, imageProductStatus: 'not-required' }, market, config, '2026-12-04T10:00:00.000Z'));
  assert.deepEqual(assessments.map((assessment) => assessment.offer?.product), cards.map((card) => card.product));
  assert.deepEqual(assessments.map((assessment) => assessment.offer?.price), [7.99, 0.95, 5.49, 0.12, 1.29, 15.77, 0.88]);
  assert.equal(assessments[1].offer.loyaltyPrice, 0.85);
  assert.equal(assessments[2].offer.loyaltyPrice, 4.49);
  assert.equal(assessments[5].offer.minimumPurchaseQuantity, 2);
  assert.equal(assessments[5].offer.purchaseLimitText, 'max. 4 Kisten');
  assert.equal(assessments[5].offer.pack, '2 x 20 x 0,5 Liter');
  assert.equal(assessments[5].offer.packSizeValue, 20);
  assert.equal(assessments[5].offer.packCount, 40);
  assert.equal(assessments[0].offer.fieldStatus.validity, 'complete');
  assert.equal(assessments[0].offer.evidence.validity.visibleText, 'Montag 30.11. – Samstag 05.12.26');
  assert.equal(assessments[4].offer.planningStatus, 'needs-review');
  assert.equal(assessments[5].offer.planningStatus, 'needs-review');
});

test('Netto current page 2 maps only exact visible cards and keeps incomplete promotions in review', () => {
  const fixture = JSON.parse(readFileSync(new URL('./fixtures/netto-hz49-kisa-page2-current-2026-12-05.json', import.meta.url), 'utf8'));
  const viewerUrl = 'https://wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371';
  const pdfSha256 = '0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c';
  const options = { sourceUrl: viewerUrl, pdfSha256, storeId: '4371', validFrom: '2026-11-30', validUntil: '2026-12-05' };
  const candidates = extractNettoOfficialIssuePageCards(fixture, options);
  const cards = applyNettoVerifiedPageAudit(candidates, { pdfSha256, viewerUrl, storeId: '4371' });
  assert.deepEqual(cards.map(({ cardId, product, productDescription, packSize, price, priceDetails, loyaltyPrice, loyaltyUnitPriceText, unitPriceText, validFrom, validUntil }) => [
    cardId, product, productDescription, packSize, price,
    priceDetails?.previousPrice ?? null, priceDetails?.discountAmount ?? null,
    loyaltyPrice ?? null, loyaltyUnitPriceText ?? null, unitPriceText ?? null, validFrom, validUntil
  ]), [
    ['netto-p2-kinder-marken-coupon', 'Kinder Markenartikel', '30% sparen; Preise laut Etikett; weitere Bedingungen nicht vollständig auf der Prospektseite', null, null, null, null, null, null, null, '2026-11-30', '2026-12-05'],
    ['netto-p2-paprika-rot', 'Paprika rot', 'Spanien/ Marokko, Kl. I', '500 g', 1.69, 1.99, 0.3, 1.29, '(App: 2.58 / kg)', '(3.38 / kg)', '2026-11-30', '2026-12-05'],
    ['netto-p2-meggle-feine-butter', 'Meggle Feine Butter oder Streichzart', 'gekühlt', '250 g', 0.99, 2.59, 1.6, null, null, '(3.96 / kg)', '2026-11-30', '2026-12-05'],
    ['netto-p2-dr-oetker-ofenfrische', 'Dr. Oetker Pizza – Die Ofenfrische', 'tiefgekühlt, versch. Sorten', '390 g – 410 g', 1.99, 3.69, 1.7, null, null, '(4.85 – 5.10 / kg)', '2026-11-30', '2026-12-05'],
    ['netto-p2-knorr-fix', 'Knorr Fix', 'versch. Sorten', '32 g – 100 g', 0.44, 1.19, 0.75, null, null, '(4.40 – 13.75 / kg)', '2026-11-30', '2026-12-05'],
    ['netto-p2-sodastream-cylinder', 'Alcojet Tauschzylinder oder CQC Tauschzylinder', 'Tauschzylinder; Preis-/Variantenbindung nicht eindeutig', null, null, null, null, null, null, null, '2026-11-30', '2026-12-05'],
    ['netto-p2-rotkaeppchen-sekt', 'Rotkäppchen Sekt oder alkoholfrei', 'versch. Sorten', '0,2 Liter', 0.99, 1.69, 0.7, null, null, '(4.95 / l)', '2026-11-30', '2026-12-05']
  ]);
  assert.deepEqual(cards.map((card) => card.bindingStatus), ['needs-review', 'verified', 'verified', 'verified', 'verified', 'needs-review', 'verified']);

  const wrongIssue = extractNettoOfficialIssuePageCards(fixture, { ...options, pdfSha256: 'different-pdf' });
  assert.equal(wrongIssue.length, 13);
  assert.ok(wrongIssue.every((card) => card.bindingStatus === 'needs-review'));
  assert.ok(wrongIssue.every((card) => !card.cardId.startsWith('netto-p2-')));

  const market = JSON.parse(readFileSync(new URL('../kaufda-parser.config.json', import.meta.url), 'utf8')).markets
    .find((candidate) => candidate.key === 'Netto-Thuengersheim');
  const config = mergeConfig({ categoryScopeActive: false, targetDate: '2026-12-04' });
  const assessments = cards.map((raw) => assessOffer({ ...raw, sourceUrl: raw.sourcePage, imageProductStatus: 'not-required' }, market, config, '2026-12-04T10:00:00.000Z'));
  assert.deepEqual(assessments.slice(1).map((assessment) => assessment.offer?.price ?? null), [1.69, 0.99, 1.99, 0.44, null, null]);
  assert.deepEqual(assessments.slice(1).filter((assessment) => assessment.offer).map((assessment) => assessment.offer.planningStatus), ['ready', 'ready', 'needs-review', 'needs-review']);
  assert.equal(assessments[1].offer.loyaltyPrice, 1.29);
  assert.equal(assessments[2].offer.basePrice, 2.59);
  assert.equal(assessments[6].state, 'rejected');
  assert.equal(assessments[6].reviewItem.classification.label, 'nonfood');
  assert.equal(assessments[0].reviewItem.price, null);
  assert.equal(assessments[5].reviewItem.price, null);
});

test('Netto current page 3 maps all nine visible quantity-tier prices to their own product cards', () => {
  const page = JSON.parse(readFileSync(new URL('./fixtures/netto-hz49-kisa-page3-current-2026-12-05.json', import.meta.url), 'utf8'));
  const viewerUrl = 'https://wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371';
  const pdfSha256 = '0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c';
  const options = { sourceUrl: viewerUrl, pdfSha256, storeId: '4371', validFrom: '2026-11-30', validUntil: '2026-12-05' };
  const cards = extractNettoOfficialIssuePageCards(page, options);
  const tuple = (card) => [
    card.cardId, card.product, card.productDescription, card.packSize, card.price,
    card.priceDetails?.previousPrice ?? null, card.priceDetails?.discountAmount ?? null,
    card.unitPriceText ?? null, card.minimumPurchaseQuantity ?? null,
    card.minimumPurchaseUnit ?? null, card.minimumPurchaseText ?? null,
    card.validFrom, card.validUntil, card.bindingStatus
  ];
  assert.deepEqual(cards.map(tuple), [
    ['netto-p3-schloss-bier-q1', 'Schloss Bier', 'versch. Sorten; zzgl. Pfand 1,50 € pro Six-Pack', '6 x 0,5 Liter', 2.39, null, null, '(0.80 / l)', null, null, null, '2026-11-30', '2026-12-05', 'verified'],
    ['netto-p3-schloss-bier-q2', 'Schloss Bier', 'versch. Sorten; ab 2 Six-Packs je; zzgl. Pfand 1,50 € pro Six-Pack', '6 x 0,5 Liter', 2.29, null, null, '(0.76 / l)', 2, 'Six-Packs', 'ab 2 Six-Packs je', '2026-11-30', '2026-12-05', 'verified'],
    ['netto-p3-schloss-bier-q3', 'Schloss Bier', 'versch. Sorten; ab 3 Six-Packs je; zzgl. Pfand 1,50 € pro Six-Pack', '6 x 0,5 Liter', 2.19, null, null, '(0.73 / l)', 3, 'Six-Packs', 'ab 3 Six-Packs je', '2026-11-30', '2026-12-05', 'verified'],
    ['netto-p3-albi-saft-q2', 'albi Saft oder Nektar', 'versch. Sorten', '1 Liter', 1.69, 2.49, 0.8, '(1.69 / l)', 2, 'Packungen', 'ab 2 Packungen je', '2026-11-30', '2026-12-05', 'verified'],
    ['netto-p3-albi-saft-q4', 'albi Saft oder Nektar', 'versch. Sorten; ab 4 Packungen je', '1 Liter', 1.49, 2.49, 1, '(1.49 / l)', 4, 'Packungen', 'ab 4 Packungen je', '2026-11-30', '2026-12-05', 'verified'],
    ['netto-p3-albi-saft-q6', 'albi Saft oder Nektar', 'versch. Sorten; ab 6 Packungen je', '1 Liter', 1.11, 2.49, 1.38, '(1.11 / l)', 6, 'Packungen', 'ab 6 Packungen je', '2026-11-30', '2026-12-05', 'verified'],
    ['netto-p3-red-bull-q2', 'Red Bull Energy Drink', 'taurin- & koffeinhaltig, versch. Sorten; zzgl. Pfand 0,25 € je Dose', '0,355 Liter', 1.59, 1.99, 0.4, '(4.48 / l)', 2, 'Dosen', 'ab 2 Dosen je', '2026-11-30', '2026-12-05', 'verified'],
    ['netto-p3-red-bull-q4', 'Red Bull Energy Drink', 'taurin- & koffeinhaltig, versch. Sorten; ab 4 Dosen je; zzgl. Pfand 0,25 € je Dose', '0,355 Liter', 1.49, 1.99, 0.5, '(4.20 / l)', 4, 'Dosen', 'ab 4 Dosen je', '2026-11-30', '2026-12-05', 'verified'],
    ['netto-p3-red-bull-q6', 'Red Bull Energy Drink', 'taurin- & koffeinhaltig, versch. Sorten; ab 6 Dosen je; zzgl. Pfand 0,25 € je Dose', '0,355 Liter', 1.39, 1.99, 0.6, '(3.92 / l)', 6, 'Dosen', 'ab 6 Dosen je', '2026-11-30', '2026-12-05', 'verified']
  ]);

  const wrongIssue = extractNettoOfficialIssuePageCards(page, { ...options, pdfSha256: 'different-pdf' });
  assert.equal(wrongIssue.length, 23);
  assert.ok(wrongIssue.every((card) => card.bindingStatus === 'needs-review'));
  assert.ok(wrongIssue.every((card) => !card.cardId.startsWith('netto-p3-')));

  const market = JSON.parse(readFileSync(new URL('../kaufda-parser.config.json', import.meta.url), 'utf8')).markets
    .find((candidate) => candidate.key === 'Netto-Thuengersheim');
  const config = mergeConfig({ categoryScopeActive: false, targetDate: '2026-12-05' });
  const assessments = cards.map((raw) => assessOffer({ ...raw, sourceUrl: raw.sourcePage, imageProductStatus: 'not-required' }, market, config, '2026-12-05T05:30:00.000Z'));
  assert.ok(assessments.slice(3).every((assessment) => assessment.offer));
  assert.ok(assessments.slice(0, 3).every((assessment) => assessment.state === 'rejected'
    && assessment.reviewItem.classification.label === 'nonfood'));
  assert.deepEqual(assessments.slice(3).map((assessment) => assessment.offer.planningStatus), [
    'needs-review', 'needs-review', 'needs-review', 'needs-review', 'needs-review', 'needs-review'
  ]);
  assert.deepEqual(assessments.slice(3).map((assessment) => assessment.offer.minimumPurchaseQuantity ?? null), [2, 4, 6, 2, 4, 6]);
  assert.deepEqual(assessments.slice(3).map((assessment) => assessment.offer.packSize), [
    '1 Liter', '1 Liter', '1 Liter',
    '0,355 Liter', '0,355 Liter', '0,355 Liter'
  ]);
  assert.deepEqual(assessments.slice(3).map((assessment) => assessment.offer.packSizeValue), [1, 1, 1, 0.355, 0.355, 0.355]);
});

test('Netto page 10 verifies only the five exact cards from the matching audited prospect', () => {
  const { page, cards: fixtureCards } = nettoPage10RegionFixture();
  const viewerUrl = 'https://wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371';
  const regions = fixtureCards.map(({ region, cardId, includeUnitOnlyPiece }) => ({
    region, cardId, includeUnitOnlyPiece, ignoreRegionOverlayLabels: true, extractDauertiefpreisLabel: true,
    productDescription: fixtureCards.find((candidate) => candidate.cardId === cardId)?.description ?? null
  }));
  const extracted = extractNettoOfficialPageCards(page, { sourceUrl: viewerUrl, cardRegions: regions });
  assert.deepEqual(extracted.map(({ cardId, product, productDescription, packSize, price, priceLabel, unitPriceText }) => [cardId, product, productDescription, packSize, price, priceLabel, unitPriceText]), [
    ['netto-p10-haehnchen-minutensteaks', 'Hähnchen-Minutensteaks', 'in Tomate-Paprika-Pfeffer-Marinade', '400 g', 4.99, 'Dauertiefpreis', '(12.48 / kg)'],
    ['netto-p10-schweine-nackensteaks', 'Schweine-Nackensteaks', 'versch. mariniert', '600 g', 4.49, 'Dauertiefpreis', '(7.48 / kg)'],
    ['netto-p10-schnittbroetchen', 'Schnittbrötchen', null, 'Stück', 0.19, 'Dauertiefpreis', null],
    ['netto-p10-bratwurst-gebrueht', 'Bratwurst gebrüht', null, '540 g', 3.79, 'Dauertiefpreis', '(7.02 / kg)'],
    ['netto-p10-gefluegelbratwurst', 'Geflügelbratwurst', null, '400 g', 3.69, 'Dauertiefpreis', '(9.23 / kg)']
  ]);

  const pdfSha256 = '0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c';
  const verified = applyNettoVerifiedPageAudit(extracted, { pdfSha256, viewerUrl, storeId: '4371' });
  assert.ok(verified.every((card) => card.bindingStatus === 'verified'));
  assert.ok(extracted.every((card) => card.bindingStatus === 'needs-review'));

  const changedPack = extracted.map((card, index) => index === 2 ? { ...card, packSize: '2 Stück' } : card);
  assert.ok(applyNettoVerifiedPageAudit(changedPack, { pdfSha256, viewerUrl, storeId: '4371' }).every((card) => card.bindingStatus === 'needs-review'));
  assert.ok(applyNettoVerifiedPageAudit(extracted, { pdfSha256: 'different-pdf', viewerUrl, storeId: '4371' }).every((card) => card.bindingStatus === 'needs-review'));
  assert.ok(applyNettoVerifiedPageAudit(extracted, { pdfSha256, viewerUrl, storeId: 'other' }).every((card) => card.bindingStatus === 'needs-review'));

  const market = JSON.parse(readFileSync(new URL('../kaufda-parser.config.json', import.meta.url), 'utf8')).markets
    .find((candidate) => candidate.key === 'Netto-Thuengersheim');
  assert.equal(market.inferPackFromBareStueck, true);
  const config = mergeConfig({ categoryScopeActive: false, targetDate: '2026-12-04' });
  const assessments = verified.map((raw) => assessOffer({ ...raw, sourceUrl: raw.sourcePage, validFrom: '2026-11-30', validUntil: '2026-12-05', imageProductStatus: 'not-required' }, market, config, '2026-12-04T10:00:00.000Z'));
  assert.ok(assessments.every((assessment) => assessment.offer?.planningStatus === 'ready'));
  assert.equal(assessments[2].offer.pack, '1 Stück');
  assert.deepEqual(assessments.map((assessment) => assessment.offer.priceLabel), ['Dauertiefpreis', 'Dauertiefpreis', 'Dauertiefpreis', 'Dauertiefpreis', 'Dauertiefpreis']);
  assert.deepEqual(assessments.map((assessment) => assessment.offer.unitPriceText), ['(12.48 / kg)', '(7.48 / kg)', null, '(7.02 / kg)', '(9.23 / kg)']);

  const unfilteredRegion = extractNettoOfficialPageCards(page, {
    sourceUrl: viewerUrl,
    cardRegions: [{ region: fixtureCards[2].region, cardId: fixtureCards[2].cardId, includeUnitOnlyPiece: true }]
  });
  assert.equal(unfilteredRegion[0].product, 'Dauertiefpreis');
});

test('Netto binds product, pack and split price tokens by observed PDF row instead of page-wide proximity', () => {
  const pages = [
    observedPage(79, [
      { nameLines: ['Dressing'], nameX: 26.9, nameTop: 706.76, pack: '250 ml', packTop: 736.59, price: '0.79', priceX: 130.28, priceTop: 700.07 },
      { nameLines: ['Salatschale'], nameX: 205.5, nameTop: 705.84, pack: '300 g', packTop: 727.18, price: '2.29', priceX: 488.75, priceTop: 700.07 },
      { nameLines: ['Beilagensalat'], nameX: 205.5, nameTop: 522.51, pack: '1 kg', packTop: 552.34, price: '2.29', priceX: 488.75, priceTop: 515.81 }
    ]),
    observedPage(80, [
      { nameLines: ['Quarkiger', 'Genuss'], nameX: 24.09, nameTop: 144, pack: '500 g', packTop: 183.84, price: '1.49', priceX: 310.15, priceTop: 147.31 },
      { nameLines: ['Brotaufstrich'], nameX: 381.26, nameTop: 162.5, pack: '150 g', packTop: 183.84, price: '1.19', priceX: 491.01, priceTop: 147.31 },
      { nameLines: ['Flammkuchenteig'], nameX: 24.09, nameTop: 337.34, pack: '280 g', packTop: 358.67, price: '0.99', priceX: 305.37, priceTop: 331.52 },
      { nameLines: ['Hummus'], nameX: 381.37, nameTop: 346.76, pack: '200 g', packTop: 368.09, price: '0.79', priceX: 484.72, priceTop: 331.56 },
      { nameLines: ['Delikatess', 'Fleischsalat'], nameX: 381.26, nameTop: 512.17, pack: '400 g', packTop: 542.93, price: '1.49', priceX: 488.73, priceTop: 515.81 },
      { nameLines: ['Frische Tortelloni'], nameX: 24.09, nameTop: 697.34, pack: '400 g', packTop: 727.18, price: '1.69', priceX: 131.69, priceTop: 700.07 },
      { nameLines: ['Gnocchi'], nameX: 202.68, nameTop: 697.34, pack: '600 g', packTop: 727.18, price: '1.49', priceX: 310.15, priceTop: 700.07 },
      { nameLines: ['Doppel', 'Sandwich'], nameX: 381.26, nameTop: 678.84, pack: '185 g', packTop: 727.18, price: '1.79', priceX: 489.89, priceTop: 700.07 }
    ]),
    observedPage(81, [
      { nameLines: ['XOX Pommes'], nameX: 26.93, nameTop: 698, pack: '125 g', packTop: 732, price: '1.79', priceX: 433, priceTop: 641 }
    ])
  ];
  const cards = pages.flatMap((page) => extractNettoOfficialPageCards(page, {
    sourceUrl: 'https://wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371',
    validFrom: '2026-11-30',
    validUntil: '2026-12-05'
  }));

  assert.deepEqual(cards.map(({ product, packSize, price }) => [product, packSize, price]), [
    ['Beilagensalat', '1 kg', 2.29], ['Dressing', '250 ml', 0.79], ['Salatschale', '300 g', 2.29],
    ['Quarkiger Genuss', '500 g', 1.49], ['Brotaufstrich', '150 g', 1.19],
    ['Flammkuchenteig', '280 g', 0.99], ['Hummus', '200 g', 0.79],
    ['Delikatess Fleischsalat', '400 g', 1.49], ['Frische Tortelloni', '400 g', 1.69],
    ['Gnocchi', '600 g', 1.49], ['Doppel Sandwich', '185 g', 1.79],
    ['XOX Pommes', '125 g', 1.79]
  ]);
  assert.ok(cards.every((card) => card.bindingStatus === 'needs-review'));
});

test('Netto HZ51 pages 4–5 bind all 13 current produce cards to exact PDF regions and source hash', () => {
  const expected = {
    4: [
      ['hz51-p4-strawberries', 'Erdbeeren', 'Griechenland/Ägypten, Kl. I', '250 g Schale', 2.99, 3.79, '(11.96 / kg)'],
      ['hz51-p4-bananas', 'Chiquita Bananen', 'Costa Rica/Ecuador', '1 kg', 1.99, 2.49, null],
      ['hz51-p4-grapes', 'Trauben hell', 'Brasilien/Südafrika, Kl. I; kernlos', '500 g Schale', 2.22, 2.69, '(4.44 / kg)'],
      ['hz51-p4-red-kiwi', 'Jingold Kiwi rot', null, '3er Schale', 1.69, null, null],
      ['hz51-p4-clementines', 'Clementinen', 'Italien/Spanien, Kl. I', '1 kg Netz', 1.49, 1.99, null],
      ['hz51-p4-tomatoes', 'Minipflaumentomaten', 'Marokko/Spanien, Kl. I', '500 g Schale', 1.79, 2.49, '(3.58 / kg)'],
      ['hz51-p4-lemons', 'Bio Zitronen', 'Italien/Spanien, Kl. II', '500 g Netz', 1.11, 1.59, '(2.22 / kg)']
    ],
    5: [
      ['hz51-p5-cucumbers', 'Bio Gurken', 'Bulgarien/Spanien, Kl. II', 'Stück', 0.88, 0.99, null],
      ['hz51-p5-mushrooms', 'Champignons weiß', 'Niederlande/Polen, Kl. I', '400 g Schale', 1.69, 1.99, '(4.23 / kg)'],
      ['hz51-p5-broccoli', 'Brokkoli', 'Italien/Spanien, Kl. I', '500 g Schale', 1.29, null, '(2.58 / kg)'],
      ['hz51-p5-apples', 'Äpfel rot', 'Deutschland, Kl. II', '2 kg Beutel', 2.49, 2.99, '(1.25 / kg)'],
      ['hz51-p5-carrots', 'Möhren', 'Deutschland, Kl. I', '2 kg Beutel', 1.19, 1.79, '(0.60 / kg)'],
      ['hz51-p5-onions', 'Zwiebeln', 'Deutschland, Kl. II', '5 kg Sack', 3.99, 4.99, '(0.80 / kg)']
    ]
  };
  for (const pageNumber of [4, 5]) {
    const fixture = JSON.parse(readFileSync(new URL(`./fixtures/netto-hz51-page${pageNumber}-2026-12-15.json`, import.meta.url), 'utf8'));
    const options = {
      sourceUrl: fixture.sourceUrl, validFrom: '2026-12-14', validUntil: '2026-12-19',
      pdfSha256: fixture.pdfSha256, storeId: '4371'
    };
    const cards = extractNettoOfficialIssuePageCards(fixture.page, options);
    assert.deepEqual(cards.map((card) => [
      card.cardId, card.product, card.productDescription, card.packSize, card.price,
      card.priceDetails?.previousPrice ?? null, card.unitPriceText ?? null
    ]), expected[pageNumber]);
    assert.equal(cards.length, expected[pageNumber].length);
    assert.ok(cards.every((card) => card.sourcePageNumber === pageNumber && card.bindingStatus === 'verified'));

    const wrongHash = extractNettoOfficialIssuePageCards(fixture.page, { ...options, pdfSha256: 'different-pdf' });
    assert.ok(wrongHash.every((card) => card.bindingStatus === 'needs-review'));
    const changed = cards.map((card, index) => ({ ...card, bindingStatus: 'needs-review', ...(index === 0 ? { price: 99 } : {}) }));
    assert.ok(applyNettoVerifiedPageAudit(changed, options).every((card) => card.bindingStatus === 'needs-review'));
  }

  const fixture = JSON.parse(readFileSync(new URL('./fixtures/netto-hz51-page4-2026-12-15.json', import.meta.url), 'utf8'));
  const missingVisiblePack = {
    ...fixture.page,
    items: fixture.page.items.filter((item) => item.text !== '3er Schale')
  };
  const unverified = extractNettoOfficialIssuePageCards(missingVisiblePack, {
    sourceUrl: fixture.sourceUrl, validFrom: '2026-12-14', validUntil: '2026-12-19',
    pdfSha256: fixture.pdfSha256, storeId: '4371'
  });
  assert.equal(unverified.find((card) => card.cardId === 'hz51-p4-red-kiwi')?.packSize, null);
  assert.ok(unverified.every((card) => card.bindingStatus === 'needs-review'));

  const market = JSON.parse(readFileSync(new URL('../kaufda-parser.config.json', import.meta.url), 'utf8')).markets
    .find((candidate) => candidate.key === 'Netto-Thuengersheim');
  const config = mergeConfig({ categoryScopeActive: false, targetDate: '2026-12-15' });
  const assessments = [4, 5].flatMap((pageNumber) => {
    const pageFixture = JSON.parse(readFileSync(new URL(`./fixtures/netto-hz51-page${pageNumber}-2026-12-15.json`, import.meta.url), 'utf8'));
    return extractNettoOfficialIssuePageCards(pageFixture.page, {
      sourceUrl: pageFixture.sourceUrl, validFrom: '2026-12-14', validUntil: '2026-12-19',
      pdfSha256: pageFixture.pdfSha256, storeId: '4371'
    }).map((card) => ({ card, assessment: assessOffer({ ...card, sourceUrl: card.sourcePage, imageProductStatus: 'not-required' }, market, config, '2026-12-15T10:00:00Z') }));
  });
  assert.ok(assessments.every(({ assessment }) => assessment.recognized));
  assert.ok(assessments.every(({ assessment }) => assessment.offer?.classification.label === 'food'));
  assert.equal(assessments.filter(({ assessment }) => assessment.offer?.planningStatus === 'needs-review').length, 1);
  assert.equal(assessments.find(({ card }) => card.product === 'Jingold Kiwi rot')?.assessment.offer?.planningStatus, 'needs-review');
  assert.ok(assessments.filter(({ card }) => card.product !== 'Jingold Kiwi rot').every(({ assessment }) => assessment.offer?.planningStatus === 'ready'));
});

test('Netto HZ52 page 3 verifies six exact cards and rejects the audited whiskey as nonfood', () => {
  const fixture = JSON.parse(readFileSync(new URL('./fixtures/netto-hz52-page3-2026-12-22.json', import.meta.url), 'utf8'));
  const options = {
    sourceUrl: fixture.sourceUrl, validFrom: '2026-12-21', validUntil: '2026-12-24',
    pdfSha256: fixture.pdfSha256, storeId: '4371'
  };
  const cards = extractNettoOfficialIssuePageCards(fixture.page, options);
  assert.deepEqual(cards.map((card) => [card.cardId, card.product, card.packSize, card.price]), [
    ['netto-hz52-p3-jack-daniels', 'Jack Daniels Tennessee Whiskey', '1 Liter', 21.99],
    ['netto-hz52-p3-eiernudeln', 'Bernbacher Die Guten Eiernudeln', '250 g', 0.79],
    ['netto-hz52-p3-crunchips', 'Lorenz Crunchips oder NicNac’s', '110 g – 150 g', 0.99],
    ['netto-hz52-p3-merci-lovelies', 'Merci Lovelies', '185 g', 2.49],
    ['netto-hz52-p3-bertolli-olivenoel', 'Bertolli Olivenöl', '0,5 Liter', 5.99],
    ['netto-hz52-p3-deit-limonaden', 'Deit Limonaden', '12 x 1 Liter', 7.99]
  ]);
  assert.ok(cards.every((card) => card.bindingStatus === 'verified'));
  assert.ok(extractNettoOfficialIssuePageCards(fixture.page, { ...options, pdfSha256: 'wrong-hash' })
    .every((card) => card.bindingStatus === 'needs-review'));
  assert.ok(extractNettoOfficialIssuePageCards(fixture.page, { ...options, storeId: 'wrong-store' })
    .every((card) => card.bindingStatus === 'needs-review'));

  const market = JSON.parse(readFileSync(new URL('../kaufda-parser.config.json', import.meta.url), 'utf8')).markets
    .find((candidate) => candidate.key === 'Netto-Thuengersheim');
  const config = mergeConfig({ categoryScopeActive: false, targetDate: '2026-12-22' });
  const jack = assessOffer({ ...cards[0], sourceUrl: cards[0].sourcePage, imageProductStatus: 'not-required' }, market, config, '2026-12-22T10:00:00Z');
  assert.equal(jack.state, 'rejected');
  assert.equal(jack.reviewItem.classification.label, 'nonfood');
  assert.equal(jack.offer, undefined);
});

test('Netto HZ52 page 4 verifies the four exact multi-quantity beverage cards', () => {
  const fixture = JSON.parse(readFileSync(new URL('./fixtures/netto-hz52-page4-2026-12-22.json', import.meta.url), 'utf8'));
  const options = {
    sourceUrl: fixture.sourceUrl, validFrom: '2026-12-21', validUntil: '2026-12-24',
    pdfSha256: fixture.pdfSha256, storeId: '4371'
  };
  const cards = extractNettoOfficialIssuePageCards(fixture.page, options);
  assert.deepEqual(cards.map((card) => [
    card.cardId, card.product, card.productDescription, card.packSize, card.price,
    card.priceDetails?.previousPrice ?? null, card.priceDetails?.discountAmount ?? null,
    card.loyaltyPrice ?? null, card.minimumPurchaseQuantity ?? null,
    card.minimumPurchaseUnit ?? null, card.minimumPurchaseText ?? null,
    card.unitPriceText ?? null, card.loyaltyUnitPriceText ?? null
  ]), [
    ['netto-hz52-p4-le-filou-weine', 'Le Filou Weine', 'versch. Sorten', '3 x 1 Liter', 8.99, 14.37, 5.38, null, null, null, null, '(3.- / l)', null],
    ['netto-hz52-p4-red-bull', 'Red Bull Energy Drink', 'taurin- & koffeinhaltig, versch. Sorten; zzgl. Pfand 0,25 € je Dose', '6 x 250 ml', 4.99, 8.94, 3.95, null, 6, 'Dosen', '6 für', '(3.33 / l)', null],
    ['netto-hz52-p4-albi-saft', 'Albi Saft oder Nektar', 'versch. Sorten', '6 x 1 Liter', 6.99, 14.94, 7.95, 6.66, 6, 'Packungen', '6 für', '(1.17 / l)', '(1.11 / l)'],
    ['netto-hz52-p4-warsteiner', 'Warsteiner Premium Pilsener', 'zzgl. Pfand; 2 für', '2 x 20 x 0,5 Liter', 19.98, 35.98, 16, 17.98, 2, 'Kisten', '2 für', '(1.- / l)', '(0.90 / l)']
  ]);
  assert.ok(cards.every((card) => card.bindingStatus === 'verified'));
  assert.ok(cards.every((card) => card.validFrom === '2026-12-21' && card.validUntil === '2026-12-24'));

  const market = JSON.parse(readFileSync(new URL('../kaufda-parser.config.json', import.meta.url), 'utf8')).markets
    .find((candidate) => candidate.key === 'Netto-Thuengersheim');
  const config = mergeConfig({ categoryScopeActive: false, targetDate: '2026-12-22' });
  for (const card of [cards[0], cards[3]]) {
    const assessment = assessOffer({ ...card, sourceUrl: card.sourcePage, imageProductStatus: 'not-required' }, market, config, '2026-12-22T10:00:00Z');
    assert.equal(assessment.state, 'rejected');
    assert.equal(assessment.reviewItem.classification.label, 'nonfood');
    assert.equal(assessment.offer, undefined);
  }

  for (const invalid of [
    { ...options, pdfSha256: 'wrong-hash' },
    { ...options, storeId: 'wrong-store' },
    { ...options, sourceUrl: options.sourceUrl.replace('/hz52_kisa/', '/hz51_kisa/') }
  ]) {
    assert.ok(extractNettoOfficialIssuePageCards(fixture.page, invalid)
      .every((card) => card.bindingStatus === 'needs-review'));
  }
});

test('Netto HZ51 daily offers on pages 6–7 require the printed weekday and carry one-day validity', () => {
  const expected = {
    6: ['hz51-p6-hokkaido-pumpkin', 'Speisekürbis Hokkaido', 'Deutschland, Kl. I', '1 kg lose', 0.88, 1.29, '2026-12-15'],
    7: ['hz51-p7-avocado', 'Avocado', 'Kolumbien/Marokko, Kl. I, Sorte: Siehe Verpackung', '1 kg Netz', 2.99, 3.99, '2026-12-16']
  };
  const market = JSON.parse(readFileSync(new URL('../kaufda-parser.config.json', import.meta.url), 'utf8')).markets
    .find((candidate) => candidate.key === 'Netto-Thuengersheim');
  const config = mergeConfig({ categoryScopeActive: false, targetDate: '2026-12-15' });

  for (const pageNumber of [6, 7]) {
    const fixture = JSON.parse(readFileSync(new URL(`./fixtures/netto-hz51-page${pageNumber}-2026-12-15.json`, import.meta.url), 'utf8'));
    const options = {
      sourceUrl: fixture.sourceUrl, validFrom: '2026-12-14', validUntil: '2026-12-19',
      pdfSha256: fixture.pdfSha256, storeId: '4371'
    };
    const [card] = extractNettoOfficialIssuePageCards(fixture.page, options);
    const [id, product, description, pack, price, previousPrice, validDate] = expected[pageNumber];
    assert.deepEqual([
      card.cardId, card.product, card.productDescription, card.packSize, card.price,
      card.priceDetails?.previousPrice, card.validFrom, card.validUntil
    ], [id, product, description, pack, price, previousPrice, validDate, validDate]);
    assert.equal(card.bindingStatus, 'verified');

    const wrongHash = extractNettoOfficialIssuePageCards(fixture.page, { ...options, pdfSha256: 'wrong-hash' });
    assert.ok(wrongHash.every((candidate) => candidate.bindingStatus === 'needs-review'));
    const wrongHeaderPage = {
      ...fixture.page,
      items: fixture.page.items.map((item) => item.text === (pageNumber === 6 ? 'Dienstag, 15.12.2026' : 'Mittwoch, 16.12.2026')
        ? { ...item, text: 'Tagesangebot' } : item)
    };
    assert.ok(extractNettoOfficialIssuePageCards(wrongHeaderPage, options)
      .every((candidate) => candidate.bindingStatus === 'needs-review'));

    const assessment = assessOffer({ ...card, sourceUrl: card.sourcePage, imageProductStatus: 'not-required' }, market, config, '2026-12-15T10:00:00Z');
    if (pageNumber === 6) {
      assert.equal(assessment.offer?.planningStatus, 'ready');
    } else {
      assert.notEqual(assessment.offer?.planningStatus, 'ready');
      assert.equal(assessment.offer?.validFrom, '2026-12-16');
    }
  }
});

test('Netto verifies only the exact independently audited cards for the matching official PDF hash', () => {
  const rows = [
    [79, 'Beilagensalat', '1 kg', 2.29], [79, 'Dressing', '250 ml', 0.79], [79, 'Salatschale', '300 g', 2.29],
    [80, 'Quarkiger Genuss', '500 g', 1.49], [80, 'Brotaufstrich', '150 g', 1.19],
    [80, 'Flammkuchenteig', '280 g', 0.99], [80, 'Hummus', '200 g', 0.79],
    [80, 'Delikatess Fleischsalat', '400 g', 1.49], [80, 'Frische Tortelloni', '400 g', 1.69],
    [80, 'Gnocchi', '600 g', 1.49], [80, 'Doppel Sandwich', '185 g', 1.79], [81, 'XOX Pommes', '125 g', 1.79]
  ];
  const cards = rows.map(([sourcePageNumber, product, packSize, price]) => ({
    sourcePageNumber, name: product, product, packSizeText: packSize, packSize, price,
    source: 'netto-official-prospect-pdf',
    sourceUrl: 'https://wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371',
    validFrom: '2026-11-30',
    validUntil: '2026-12-05',
    bindingStatus: 'needs-review'
  }));
  const pdfHash = '0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c';
  const viewerUrl = 'https://wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371';

  const verified = applyNettoVerifiedPageAudit(cards, { pdfSha256: pdfHash, viewerUrl, storeId: '4371' });
  assert.ok(verified.every((card) => card.bindingStatus === 'verified'));
  assert.ok(cards.every((card) => card.bindingStatus === 'needs-review'));
  assert.ok(applyNettoVerifiedPageAudit(cards, { pdfSha256: 'different-pdf', viewerUrl, storeId: '4371' }).every((card) => card.bindingStatus === 'needs-review'));
  assert.ok(applyNettoVerifiedPageAudit(cards, { pdfSha256: pdfHash, viewerUrl, storeId: 'other' }).every((card) => card.bindingStatus === 'needs-review'));
  assert.ok(applyNettoVerifiedPageAudit(cards, { pdfSha256: pdfHash, viewerUrl: 'https://wochenprospekt.netto-online.de/another_issue/page/3?storeid=4371', storeId: '4371' }).every((card) => card.bindingStatus === 'needs-review'));
  assert.ok(applyNettoVerifiedPageAudit(cards.slice(1), { pdfSha256: pdfHash, viewerUrl, storeId: '4371' }).every((card) => card.bindingStatus === 'needs-review'));
  const wrongPrice = cards.map((card, index) => index === 0 ? { ...card, price: 99 } : card);
  assert.ok(applyNettoVerifiedPageAudit(wrongPrice, { pdfSha256: pdfHash, viewerUrl, storeId: '4371' }).every((card) => card.bindingStatus === 'needs-review'));

  const market = {
    key: 'Netto-Thuengersheim',
    label: 'Netto Thüngersheim',
    store: 'Netto Marken-Discount',
    requirePackForPlanning: true,
    requireFoodConfidenceForPlanning: true
  };
  const config = mergeConfig({ categoryScopeActive: false, targetDate: '2026-12-04' });
  const assessments = verified.map((raw) => assessOffer({ ...raw, imageProductStatus: 'not-required' }, market, config, '2026-12-04T10:00:00.000Z'));
  assert.ok(assessments.every((assessment) => assessment.recognized));
  assert.ok(assessments.every((assessment) => assessment.offer?.classification.label === 'food'));
  assert.ok(assessments.every((assessment) => assessment.offer?.planningStatus === 'ready'));

  const unverifiedDressing = assessOffer({ ...cards[1], imageProductStatus: 'not-required' }, market, config, '2026-12-04T10:00:00.000Z');
  assert.equal(unverifiedDressing.classification.label, 'uncertain');
  assert.equal(unverifiedDressing.offer, undefined);
});



test('Netto HZ50 page 4 binds the lemon net offer only for the exact official PDF', () => {
  const page = observedPage(4, [{
    nameLines: ['Zitronen', 'Italien/Spanien, Kl. I'],
    nameX: 382.6772,
    nameTop: 349.5447,
    pack: '500 g Netz',
    packTop: 370.8793,
    price: '1.11',
    priceX: 498.8933,
    priceTop: 342.6409
  }]);
  const add = (text, x, top, width = 32, height = 9) => page.items.push({
    text, x, y: page.height - top - height, width, height
  });
  add('UVP', 514, 378, 20, 7);
  add('1.49', 530, 378, 25, 9);
  add('(2.22 / kg)', 382, 381, 42, 7.5);

  const pdfSha256 = '419c356ad8038c7016f317c86e1af51b1ada747c0e11e82f7775bec42010236a';
  const viewerUrl = 'https://wochenprospekt.netto-online.de/hz50_kisa_grp66c5ff1088d6943c381e/page/1?storeid=4371&_crRouted=1';
  const extracted = extractNettoOfficialIssuePageCards(page, {
    sourceUrl: viewerUrl, validFrom: '2026-12-07', validUntil: '2026-12-12', pdfSha256, storeId: '4371'
  });
  assert.equal(extracted.length, 1);
  assert.equal(extracted[0].product, 'Zitronen');
  assert.equal(extracted[0].productDescription, 'Italien/Spanien, Kl. I');
  assert.equal(extracted[0].packSize, '500 g Netz');
  assert.equal(extracted[0].price, 1.11);
  assert.equal(extracted[0].unitPriceText, '(2.22 / kg)');
  assert.equal(extracted[0].priceDetails.previousPrice, 1.49);

  const verified = applyNettoVerifiedPageAudit(extracted, { pdfSha256, viewerUrl, storeId: '4371' });
  assert.equal(verified[0].bindingStatus, 'verified');
  const unverified = { ...extracted[0], bindingStatus: 'needs-review' };
  assert.equal(applyNettoVerifiedPageAudit([unverified], { pdfSha256: 'different-pdf', viewerUrl, storeId: '4371' })[0].bindingStatus, 'needs-review');
  assert.equal(applyNettoVerifiedPageAudit([{ ...unverified, price: 9.99 }], { pdfSha256, viewerUrl, storeId: '4371' })[0].bindingStatus, 'needs-review');

  const market = {
    key: 'Netto-Thuengersheim',
    label: 'Netto Thüngersheim',
    store: 'Netto Marken-Discount',
    url: viewerUrl,
    collectionMode: 'prospect',
    requireCompleteValidityForPlanning: true,
    requireFoodConfidenceForPlanning: true
  };
  const config = mergeConfig({
    targetDate: '2026-12-09',
    imageOcr: { enabled: true, required: true, blockPlanning: false }
  });
  const assessment = assessOffer({ ...verified[0], sourceUrl: verified[0].sourcePage, imageProductStatus: 'not-required' }, market, config, '2026-12-09T08:00:00Z');
  assert.equal(assessment.offer.classification.label, 'food');
  assert.equal(assessment.offer.packSize, '500 g');
  assert.equal(assessment.offer.planningStatus, 'ready');
  assert.equal(assessment.offer.status, 'verified');
});
