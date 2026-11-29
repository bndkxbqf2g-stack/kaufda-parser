import test from 'node:test';
import assert from 'node:assert/strict';
import {
  collectLidlOfficialProspect,
  extractLidlProspectLinks,
  readLidlStoreAddress,
  selectLidlOverviewProspect,
  selectLidlProspectForDate
} from '../src/lidl-official.mjs';
import { loadConfig, validateConfig } from '../src/index.mjs';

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

function response(url, body, contentType = 'text/plain') {
  const bytes = typeof body === 'string' ? new TextEncoder().encode(body) : body;
  return { ok: true, status: 200, url, headers: { get: () => contentType }, arrayBuffer: async () => bytes.slice().buffer };
}

function fetchSequence({ index = overview, api = { success: true, flyer }, pdf = new Uint8Array([1, 2, 3]) } = {}) {
  const calls = [];
  const fetchImpl = async (url) => {
    calls.push(url);
    if (url === indexUrl) return response(url, JSON.stringify(index), 'application/json');
    if (url.startsWith('https://endpoints.leaflets.schwarz/v4/flyer?')) return response(url, JSON.stringify(api), 'application/json');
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
      assert.deepEqual([...bytes], [1, 2, 3]);
      return [{ pageNumber: 1, items: [{ text: 'Käse', x: 20, y: 50 }] }, { pageNumber: 2, items: [{ text: '2,99 €', x: 300, y: 80 }] }];
    }
  });
  assert.equal(result.status, 'available');
  assert.equal(result.visibleAddress, null);
  assert.equal(result.locationStatus, 'unknown');
  assert.equal(result.metadata.flyerId, flyerId);
  assert.equal(result.metadata.validFrom, '2026-11-30');
  assert.equal(result.pagesExpected, 2);
  assert.equal(result.pagesRead, 2);
  assert.equal(result.textPageCount, 2);
  assert.equal(result.textItemCount, 2);
  assert.equal(typeof result.pdfDownloadMs, 'number');
  assert.equal(typeof result.sourceMetadataMs, 'number');
  assert.equal(typeof result.pdfExtractionMs, 'number');
  assert.equal(result.retrievalMs, result.sourceMetadataMs + result.pdfDownloadMs);
  assert.equal(calls.length, 3);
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

test('enables the official Lidl source only for the configured Zellingen branch', async () => {
  const config = await loadConfig('kaufda-parser.config.json');
  const validation = validateConfig(config);
  assert.equal(validation.valid, true, validation.errors.join('\n'));
  const market = validation.config.markets.find((item) => item.key === 'Lidl-Zellingen');
  assert.equal(market.sourceMode, 'lidl-official-prospect');
  assert.equal(market.officialAddress, 'Am Güßgraben 2, 97225 Zellingen');
});
