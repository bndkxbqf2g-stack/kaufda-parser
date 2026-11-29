import test from 'node:test';
import assert from 'node:assert/strict';
import { extractAldiProspectLinks, isAldiOfficialUrl, readAldiViewerMetadata, selectAldiProspectForDate } from '../src/aldi-official.mjs';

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

test('reads official viewer page count, PDF link and target validity from embedded metadata', () => {
  const html = '<meta name="description" content="Angebote: Montag 30.11.2026 | Donnerstag 03.12.2026">'
    + '<title>ALDI Prospekt</title>'
    + '<script>var data = {"numPages":34,"config":{"downloadPdfUrl":"https://view.publitas.com/73714/123/pdfs/catalog.pdf"}};</script>';
  const metadata = readAldiViewerMetadata(html, 'https://prospekt.aldi-sued.de/kw49-26-op', '2026-11-30');
  assert.equal(metadata.status, 'available');
  assert.equal(metadata.validityStatus, 'covers-target-date');
  assert.equal(metadata.pageCount, 34);
  assert.equal(metadata.pdfUrl, 'https://view.publitas.com/73714/123/pdfs/catalog.pdf');
  const oldIssue = readAldiViewerMetadata(html, 'https://prospekt.aldi-sued.de/kw49-26-op', '2026-11-29');
  assert.equal(oldIssue.validityStatus, 'target-date-not-listed');
  assert.equal(oldIssue.status, 'target-date-not-listed');
  assert.equal(readAldiViewerMetadata(html, 'https://evil.example/x').status, 'invalid-source');
});
