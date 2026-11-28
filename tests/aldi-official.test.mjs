import test from 'node:test';
import assert from 'node:assert/strict';
import { isAldiOfficialUrl, selectNextWeekLink, readViewerMetadata, readViewerMetadataFromPage, extractProductHotspots, extractProductHotspotsFromPage, extractProductPopup, aldiViewerPageRoute, buildAldiViewerPageUrl } from '../src/aldi-official.mjs';

test('begrenzt offizielle URLs auf HTTPS-ALDI-Domains', () => {
  assert.equal(isAldiOfficialUrl('https://www.aldi-sued.de/prospekte'), true);
  assert.equal(isAldiOfficialUrl('https://prospekt.aldi-sued.de/kw49-26-op'), true);
  assert.equal(isAldiOfficialUrl('https://evil.example/product/1'), false);
  assert.equal(isAldiOfficialUrl('http://prospekt.aldi-sued.de/x'), false);
});
test('wählt sichtbaren Link der nächsten Woche und verwirft fremde Ziele', () => {
  const result = selectNextWeekLink([{ textContent: 'Prospekt der nächsten Woche', href: 'https://prospekt.aldi-sued.de/kw49-26-op' }, { textContent: 'Prospekt der nächsten Woche', href: 'https://evil.test/x' }]);
  assert.equal(result.url, 'https://prospekt.aldi-sued.de/kw49-26-op');
  assert.equal(selectNextWeekLink([{ textContent: 'Aktueller Prospekt', href: 'https://prospekt.aldi-sued.de/x' }]), null);
});
test('liest Viewer-Seitenzahl und Gültigkeit', () => {
  assert.deepEqual(readViewerMetadata('Die aktuelle Seitenposition ist 2-3 von 34\nGültig von Mo. 30.11. – Sa 5.12.'), { pageCount: 34, validity: 'Mo. 30.11. – Sa 5.12.' });
  assert.equal(readViewerMetadata('2-3 von 34').pageCount, 34);
});
test('liest Viewer-Belege aus sichtbarer Seite und Alttext', async () => {
  const page = { locator: (selector) => selector.includes('img')
    ? { async getAttribute(name) { return name === 'alt' ? 'Gültig von Mo. 30.11. – Sa 5.12.' : null; } }
    : { async textContent() { return 'Die aktuelle Seitenposition ist 2-3 von 34'; } } };
  assert.deepEqual(await readViewerMetadataFromPage(page), { pageCount: 34, validity: 'Mo. 30.11. – Sa 5.12.' });
});
test('extrahiert nur echte Produkt-Hotspots', () => {
  assert.deepEqual(extractProductHotspots([{ href: '/product/79410880', textContent: 'Produkt' }, { href: '/page/2-3' }]), [{ href: '/product/79410880', text: 'Produkt', productId: '79410880' }]);
});
test('extrahiert Produkt-Hotspots aus einer Viewer-Seite', async () => {
  const page = { locator: () => ({ async evaluateAll() { return [{ href: 'https://prospekt.aldi-sued.de/product/79410880', textContent: 'Produkt' }]; } }) };
  assert.equal((await extractProductHotspotsFromPage(page))[0].productId, '79410880');
});
test('bildet ALDI-Viewer-Routen ohne Seitenüberschreitung', () => {
  assert.equal(aldiViewerPageRoute(1, 34), '1');
  assert.equal(aldiViewerPageRoute(2, 34), '2-3');
  assert.equal(aldiViewerPageRoute(34, 34), '34');
  assert.equal(aldiViewerPageRoute(35, 34), null);
  assert.equal(buildAldiViewerPageUrl('https://prospekt.aldi-sued.de/kw49-26-op-mp', 2, 34), 'https://prospekt.aldi-sued.de/kw49-26-op-mp/page/2-3');
  assert.equal(buildAldiViewerPageUrl('https://evil.test/kw49-26-op', 2, 34), null);
});
test('Popup übernimmt DOM-Preise und meldet fehlenden Detailbeleg', async () => {
  const values = {'#popup_title':'Äpfel', '#product-details-panel .old-price':'€2,29', '#product-details-panel .current-price':'€1,99', '#product-details-panel .description .body':'Herkunft Deutschland'};
  const page = { locator: (s) => ({ first() { return this; }, async textContent() { return values[s] ?? ''; } }) };
  assert.deepEqual(await extractProductPopup(page), { found: true, product: 'Äpfel', oldPrice: '€2,29', currentPrice: '€1,99', description: 'Herkunft Deutschland' });
  assert.deepEqual(await extractProductPopup({ locator: () => ({ first() { return this; }, async textContent() { return ''; } }) }), { found: false, reason: 'detail-evidence-missing' });
});
