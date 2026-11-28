import test from 'node:test';
import assert from 'node:assert/strict';
import { scoreKaufdaMarketResult } from '../src/market-selection.mjs';
import { selectNettoMarketResult } from '../src/index.mjs';

test('KaufDA wählt den aktuellen NEU-Prospekt statt einer Online-Nebenbroschüre', () => {
  const online = 'Netto Marken-Discount\n1 Woche gültig';
  const current = 'Netto Marken-Discount\n6 Tage gültig\n• NEU';
  const upcoming = 'Netto Marken-Discount\n1 Woche gültig\n• DEMNÄCHST GÜLTIG';
  assert.ok(scoreKaufdaMarketResult(current) > scoreKaufdaMarketResult(online));
  assert.ok(scoreKaufdaMarketResult(online) > scoreKaufdaMarketResult(upcoming));
});

test('KaufDA-Marktquellenauswahl berücksichtigt am Wochenende den nächsten Einkaufstag', () => {
  const options = { referenceDate: '2026-11-28T18:00:00Z' };
  const endedSaturday = 'Gültig bis 28.11.2026';
  const startsMonday = 'Gültig ab 30.11.2026 bis 06.12.2026';
  const startsInTwoDays = 'In 2 Tagen gültig · DEMNÄCHST GÜLTIG';
  assert.equal(scoreKaufdaMarketResult(endedSaturday, options), Number.NEGATIVE_INFINITY);
  assert.ok(scoreKaufdaMarketResult(startsMonday, options) > Number.NEGATIVE_INFINITY);
  assert.ok(scoreKaufdaMarketResult(startsInTwoDays, options) > Number.NEGATIVE_INFINITY);
});

test('Netto-Auswahl priorisiert gültige aktuelle Kachel und lehnt Online- und Nebenprospekte ab', () => {
  const candidates = [
    { text: 'Netto Marken-Discount\nFolgen\n\n3 Tage gültig\n\n• ENDET BALD', imageLabels: [{ alt: 'netto-online.de - Exklusive Angebote', title: 'netto-online.de - Exklusive Angebote' }] },
    { text: 'Netto Marken-Discount\nFolgen\n\nIn 2 Tagen gültig\n\n• DEMNÄCHST GÜLTIG', imageLabels: [{ alt: 'Aktuelle Angebote', title: 'Aktuelle Angebote' }] },
    { text: 'Netto Marken-Discount\nFolgen\n\nNur noch heute gültig\n\n• ENDET BALD', imageLabels: [{ alt: 'Aktuelle Angebote', title: 'Aktuelle Angebote' }] }
  ];
  const selected = selectNettoMarketResult(candidates, { referenceDate: '2026-11-28T08:44:50Z' });
  assert.equal(selected.index, 1);
  assert.equal(selected.candidates[0].onlineExclusive, true);
  assert.equal(selected.candidates[0].currentOffersLabel, false);
  assert.equal(selected.candidates[2].currentOffersLabel, true);
  assert.equal(selected.candidates[0].validity, 'active');
  assert.equal(selected.candidates[0].textPreview.startsWith('Netto Marken-Discount'), true);
  assert.equal(selected.candidates[1].validity, 'active');
  assert.equal(selected.candidates[2].validity, 'expired');
});

test('Netto-Auswahl lehnt Gleichstand und fehlende Angebotsbelege ab', () => {
  const options = { referenceDate: '2026-11-28T08:44:50Z' };
  const tie = selectNettoMarketResult([
    { text: 'Netto Marken-Discount\n1 Woche gültig', imageLabels: [{ alt: 'Aktuelle Angebote', title: 'Aktuelle Angebote' }] },
    { text: 'Netto Marken-Discount\n1 Woche gültig', imageLabels: [{ alt: 'Aktuelle Angebote', title: 'Aktuelle Angebote' }] }
  ], options);
  assert.equal(tie.index, null);
  assert.equal(tie.reason, 'ambiguous-current-offer-evidence');
  const noEvidence = selectNettoMarketResult([
    { text: 'Netto Marken-Discount\n3 Tage gültig', imageLabels: [{ alt: 'netto-online.de - Exklusive Angebote', title: 'netto-online.de - Exklusive Angebote' }] },
    { text: 'Netto Marken-Discount\nDemnächst gültig', imageLabels: [{ alt: 'Aktuelle Angebote', title: 'Aktuelle Angebote' }] }
  ], options);
  assert.equal(noEvidence.index, null);
  assert.equal(noEvidence.reason, 'no-current-offer-evidence');
  assert.equal(noEvidence.candidates[0].labels.includes('netto-online.de - Exklusive Angebote'), true);
  assert.match(noEvidence.candidates[0].textPreview, /Netto Marken-Discount/);
});

test('Netto-Auswahl erkennt Gültig ab trotz weiterer Datumsangabe', () => {
  const result = selectNettoMarketResult([
    { text: 'Netto Marken-Discount\nGültig ab 30.11.\nZusätzliche Aktion gültig bis 06.12.2026', imageLabels: [{ alt: 'Aktuelle Angebote', title: 'Aktuelle Angebote' }] },
    { text: 'Netto Marken-Discount\nNur noch heute gültig', imageLabels: [{ alt: 'Aktuelle Angebote', title: 'Aktuelle Angebote' }] }
  ], { referenceDate: '2026-11-28T08:44:50Z' });
  assert.equal(result.index, 0);
  assert.equal(result.candidates[0].validity, 'active');
  assert.equal(result.candidates[1].validity, 'expired');
});

test('Netto-Auswahl nimmt am Wochenende den lokalen Prospekt ab Montag und verwirft bis Sonntag endende Treffer', () => {
  const selected = selectNettoMarketResult([
    { text: 'Netto Marken-Discount\nBis morgen gültig\n• ENDET BALD', imageLabels: [{ alt: 'Aktuelle Angebote' }] },
    { text: 'Netto Marken-Discount\nIn 2 Tagen gültig\n• DEMNÄCHST GÜLTIG', imageLabels: [{ alt: 'Aktuelle Angebote' }] }
  ], { referenceDate: '2026-11-28T18:00:00Z' });
  assert.equal(selected.index, 1);
  assert.equal(selected.candidates[0].validity, 'expired');
  assert.equal(selected.candidates[1].validity, 'active');
});

