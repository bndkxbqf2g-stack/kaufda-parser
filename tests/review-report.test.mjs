import test from 'node:test';
import assert from 'node:assert/strict';
import { buildParserReviewReport } from '../scripts/build-review-report.mjs';

const markets = ['Netto-Thuengersheim', 'Kaufland-Wuerzburg'];

test('Reviewbericht enthält Fehler, Review-Kandidaten, Marktquelle und Deduplizierung', () => {
  const report = buildParserReviewReport({
    expectedMarketKeys: markets,
    generatedAt: '2026-12-09T08:00:00.000Z',
    targetDate: '2026-12-09',
    parserVersion: '0.2.0',
    parserCommit: 'abc123',
    workflowRunId: '77',
    workflowRunUrl: 'https://github.com/example/repo/actions/runs/77',
    workflowEvent: 'schedule',
    workflowSchedule: '15 7 * * *',
    runScope: 'all-check',
    runPurpose: 'daily-nonpublishing-review',
    publishEnabled: false,
    marketDocuments: {
      'Netto-Thuengersheim': {
        summary: { reviewItemsTruncated: false },
        markets: [{
          marketKey: 'Netto-Thuengersheim', sourceMode: 'netto-official-prospect', sourceStatus: 'available',
          completenessStatus: 'incomplete', sourceUrl: 'https://wochenprospekt.netto-online.de/current',
          officialIssueUrl: 'https://wochenprospekt.netto-online.de/current?page=3', locationStatus: 'matched',
          prospectVersion: 'HZ50-KISA', sourcePdfSha256: 'a'.repeat(64), validFrom: '2026-12-03', validUntil: '2026-12-09',
          loadedPageCount: 76, expectedPageCount: 76, loadedCardCount: 12, recognizedOfferCount: 2,
          uncertainCount: 1, unrecognizedCount: 1, reviewItemCount: 1, reviewItemsTruncated: false,
          warnings: ['1 Karte hat eine unbestätigte Preisbindung.'], errors: []
        }],
        reviewItems: [{ id: 'netto-1', marketKey: 'Netto-Thuengersheim', name: 'Zitronen', price: 1.11, sourcePage: 'https://wochenprospekt.netto-online.de/current#page=3', reasons: ['Preisanker ist in der Kartenregion nicht eindeutig.'] }],
        offers: [{ id: 'netto-1', marketKey: 'Netto-Thuengersheim', product: 'Zitronen', price: 1.11, planningStatus: 'needs-review', sourcePage: 'https://wochenprospekt.netto-online.de/current#page=3' }]
      },
      'Kaufland-Wuerzburg': {
        summary: { reviewItemsTruncated: false },
        markets: [{ marketKey: 'Kaufland-Wuerzburg', sourceMode: 'kaufland-official-index', sourceStatus: 'available', completenessStatus: 'complete', reviewItemCount: 0, reviewItemsTruncated: false, warnings: [], errors: [] }],
        reviewItems: [], offers: []
      }
    }
  });

  assert.equal(report.reviewDataComplete, true);
  assert.equal(report.missingMarketKeys.length, 0);
  assert.equal(report.candidateCount, 1);
  assert.equal(report.parserVersion, '0.2.0');
  assert.equal(report.parserCommit, 'abc123');
  assert.deepEqual(report.workflow, {
    event: 'schedule',
    schedule: '15 7 * * *',
    scope: 'all-check',
    purpose: 'daily-nonpublishing-review',
    publishEnabled: false
  });
  assert.equal(report.markets[0].candidates[0].product, 'Zitronen');
  assert.deepEqual(report.markets[0].candidates[0].reasons, ['Preisanker ist in der Kartenregion nicht eindeutig.']);
  assert.equal(report.markets[0].candidates[0].fingerprint.length, 64);
  assert.equal(report.markets[0].loadedPageCount, 76);
  assert.equal(report.markets[0].prospectVersion.prospectVersion, 'HZ50-KISA');
  assert.equal(report.markets[0].prospectVersion.sourcePdfSha256, 'a'.repeat(64));
  assert.equal(report.markets[0].candidates[0].sourceReference.pageNumber, 3);
});

test('unbekannte Layouts und mehrdeutige Produkt-/Preisbindungen werden als konkrete Review-Blocker ausgewiesen', () => {
  const report = buildParserReviewReport({
    expectedMarketKeys: ['Lidl-Zellingen'],
    marketDocuments: {
      'Lidl-Zellingen': {
        markets: [{
          marketKey: 'Lidl-Zellingen',
          sourceMode: 'lidl-official-prospect',
          sourceStatus: 'available',
          officialIssueUrl: 'https://www.lidl.de/l/prospekte/test/ar/0',
          warnings: ['Unbekannte Lidl-Layouts: S. 9 (ambiguous-column-alignment), S. 15 (overlapping-column-spacing).'],
          reviewItemCount: 1,
          reviewItemsTruncated: false
        }],
        reviewItems: [{
          id: 'lidl-ambiguous-1',
          name: 'Zitronen',
          price: 1.11,
          sourcePage: 'https://www.lidl.de/l/prospekte/test/ar/0#page=17',
          sourcePageNumber: 17,
          reasons: ['Produkt-, Preis- und Kartenbindung bleibt wegen räumlich nicht vollständig bestätigter PDF-Karte prüfpflichtig.']
        }],
        offers: []
      }
    }
  });

  const blockers = report.markets[0].reviewBlockers;
  assert.equal(blockers.length, 3);
  assert.equal(report.reviewBlockerCount, 3);
  assert.equal(report.blockerCount, 3);
  assert.deepEqual(blockers.map((item) => item.type), [
    'ambiguous-product-price-binding',
    'unknown-layout',
    'unknown-layout'
  ]);
  assert.equal(blockers[0].sourceReference.pageNumber, 17);
  assert.equal(blockers[0].candidateFingerprint, report.markets[0].candidates[0].fingerprint);
  assert.deepEqual(blockers.slice(1).map((item) => item.sourceReference.pageNumber), [9, 15]);
  assert.match(blockers[1].sourceReference.url, /#page=9$/);
  assert.ok(blockers.every((item) => item.id.length === 64));
});

test('klassifiziert jeden Review-Grund und markiert needs-review-Kandidaten ohne Grund', () => {
  const report = buildParserReviewReport({
    expectedMarketKeys: ['Edeka-Zellingen'],
    marketDocuments: {
      'Edeka-Zellingen': {
        markets: [{ marketKey: 'Edeka-Zellingen', sourceStatus: 'available', officialIssueUrl: 'https://www.edeka.de/maerkte/023738/angebote/', reviewItemsTruncated: false }],
        reviewItems: [
          {
            id: 'edeka-unclear-product',
            product: null,
            sourcePage: 'https://www.edeka.de/maerkte/023738/angebote/#angebot-unclear',
            reasons: ['Unklare Produktbezeichnung: versch. sorten']
          },
          {
            id: 'edeka-missing-price',
            product: 'Beispielartikel',
            sourcePage: 'https://www.edeka.de/maerkte/023738/angebote/#angebot-price',
            reasons: ['Angebotspreis fehlt oder ist ungültig.']
          },
          {
            id: 'edeka-weighted-price',
            sourcePage: 'https://www.edeka.de/maerkte/023738/angebote/#angebot-weighted',
            reasons: ['Gewichtsabhängiger Thekenpreis ohne erkennbare Bezugsmenge.']
          },
          {
            id: 'edeka-new-reason',
            sourcePage: 'https://www.edeka.de/maerkte/023738/angebote/#angebot-new',
            reasons: ['Neue Prüfregel ohne bestehende Zuordnung']
          },
          {
            id: 'edeka-no-reason',
            planningStatus: 'needs-review',
            sourcePage: 'https://www.edeka.de/maerkte/023738/angebote/#angebot-no-reason'
          },
          {
            id: 'edeka-ready',
            planningStatus: 'ready',
            product: 'Bestätigter Artikel',
            sourcePage: 'https://www.edeka.de/maerkte/023738/angebote/#angebot-ready'
          }
        ],
        offers: []
      }
    }
  });

  const blockers = report.markets[0].reviewBlockers;
  assert.deepEqual(blockers.map((item) => item.type), [
    'missing-or-ambiguous-product-name',
    'missing-or-invalid-offer-price',
    'missing-reference-quantity',
    'unclassified-review-reason',
    'review-candidate-without-reason'
  ]);
  assert.ok(blockers.every((item) => item.candidateFingerprint && item.sourceReference?.url));
  assert.equal(blockers[4].sourceReference.url.endsWith('#angebot-no-reason'), true);
  assert.equal(report.reviewBlockerCount, 5);
  assert.equal(report.blockerCount, 5);
});

test('fehlende Märkte und abgeschnittene Review-Liste markieren den Bericht unvollständig', () => {
  const report = buildParserReviewReport({
    expectedMarketKeys: ['Lidl-Zellingen', 'Aldi-Sued-Zellingen'],
    marketDocuments: {
      'Lidl-Zellingen': {
        markets: [{ marketKey: 'Lidl-Zellingen', sourceStatus: 'available', reviewItemCount: 51, reviewItemsTruncated: true }],
        reviewItems: [{ id: 'lidl-1', name: 'Test' }], offers: []
      }
    }
  });

  assert.equal(report.reviewDataComplete, false);
  assert.deepEqual(report.missingMarketKeys, ['Aldi-Sued-Zellingen']);
  assert.equal(report.reviewItemsTruncated, true);
  assert.ok(report.markets[0].blockers.length > 0);
  assert.ok(report.blockerCount > 0);
});

test('Reviewbericht leitet konkrete Gründe aus strukturierten Feldstatus ab', () => {
  const report = buildParserReviewReport({
    expectedMarketKeys: ['Aldi-Sued-Zellingen'],
    marketDocuments: {
      'Aldi-Sued-Zellingen': {
        markets: [{ marketKey: 'Aldi-Sued-Zellingen', sourceStatus: 'available', reviewItemCount: 1 }],
        reviewItems: [],
        offers: [{
          id: 'aldi-incomplete-fields',
          marketKey: 'Aldi-Sued-Zellingen',
          planningStatus: 'needs-review',
          sourcePage: 'https://prospekt.aldi-sued.de/current/product/1',
          fieldStatus: {
            product: 'missing',
            price: 'missing',
            packSize: 'missing',
            validity: 'partial',
            imageProduct: 'unverified'
          }
        }]
      }
    }
  });

  assert.deepEqual(report.markets[0].reviewBlockers.map((item) => item.type), [
    'missing-or-ambiguous-product-name',
    'missing-or-invalid-offer-price',
    'missing-pack-size',
    'incomplete-offer-validity',
    'unverified-product-image'
  ]);
  assert.equal(report.reviewBlockerCount, 5);
});

test('preserves distinct anonymous same-page price anchors and deduplicates only exact evidence', () => {
  const anchor = (visibleText) => ({
    market: 'Lidl Zellingen',
    sourceUrl: 'https://www.lidl.de/prospect#page=1',
    sourcePageNumber: 1,
    source: 'lidl-official-prospect',
    evidence: { price: { visibleText, currentPrice: null } },
    state: 'needs-review',
    reasons: ['Preisanker liegt außerhalb aller dokumentierten Angebotskartenfelder.']
  });
  const first = anchor('2.79*');
  const second = anchor('2.99*');
  const report = buildParserReviewReport({
    expectedMarketKeys: ['Lidl-Zellingen'],
    marketDocuments: {
      'Lidl-Zellingen': {
        markets: [{ marketKey: 'Lidl-Zellingen', sourceStatus: 'available', reviewItemCount: 3, reviewItemsTruncated: false }],
        reviewItems: [first, second, { ...first, evidence: { price: { currentPrice: null, visibleText: '2.79*' } } }],
        offers: []
      }
    }
  });

  assert.equal(report.reviewDataComplete, true);
  assert.equal(report.markets[0].reviewItemCount, 3);
  assert.equal(report.markets[0].reviewItemsIncluded, 2);
  assert.equal(report.markets[0].reviewItemsDeduplicatedCount, 1);
  assert.equal(report.markets[0].candidates.length, 2);
  assert.notEqual(report.markets[0].candidates[0].fingerprint, report.markets[0].candidates[1].fingerprint);
  assert.deepEqual(report.markets[0].candidates.map((candidate) => candidate.evidence.price.visibleText).sort(), ['2.79*', '2.99*']);
});

test('reports an exact offer-page snapshot for EDEKA and edition identity for prospect sources', () => {
  const report = buildParserReviewReport({
    expectedMarketKeys: ['Edeka-Zellingen', 'Netto-Thuengersheim', 'Kaufland-Wuerzburg'],
    marketDocuments: {
      'Edeka-Zellingen': { markets: [{
        marketKey: 'Edeka-Zellingen', sourceMode: 'edeka-official-offers', sourceStatus: 'available',
        sourceVersion: { kind: 'official-market-offers-snapshot', sha256: 'a'.repeat(64), validFrom: '2026-12-07', validUntil: '2026-12-12' },
        issueValidityDates: ['2026-12-07', '2026-12-12'], reviewItemCount: 0, reviewItemsTruncated: false
      }], reviewItems: [], offers: [] },
      'Netto-Thuengersheim': { markets: [{
        marketKey: 'Netto-Thuengersheim', sourceMode: 'netto-official-prospect', sourceStatus: 'available',
        prospectVersion: 'hz50_kisa_grp66c5ff1088d6943c381e', issueValidityDates: ['2026-12-07', '2026-12-12'],
        pdfSha256: 'b'.repeat(64), reviewItemCount: 0, reviewItemsTruncated: false
      }], reviewItems: [], offers: [] },
      'Kaufland-Wuerzburg': { markets: [{
        marketKey: 'Kaufland-Wuerzburg', sourceMode: 'kaufland-official-index', sourceStatus: 'available',
        prospectId: '7c8f1af0-e682-42f3-a120-5eb6a708dfe0', prospectVersion: 'DE_de_KDZ1_5103_D50',
        prospectTitle: 'Wochenangebote', issueValidityDates: ['2026-12-07', '2026-12-13'],
        pdfSha256: 'c'.repeat(64), reviewItemCount: 0, reviewItemsTruncated: false
      }], reviewItems: [], offers: [] }
    }
  });

  assert.equal(report.markets[0].sourceVersion.kind, 'official-market-offers-snapshot');
  assert.equal(report.markets[0].sourceVersion.sha256, 'a'.repeat(64));
  assert.deepEqual(report.markets[0].prospectVersion.issueValidityDates, ['2026-12-07', '2026-12-12']);
  assert.equal(report.markets[1].prospectVersion.prospectVersion, 'hz50_kisa_grp66c5ff1088d6943c381e');
  assert.equal(report.markets[1].prospectVersion.pdfSha256, 'b'.repeat(64));
  assert.equal(report.markets[2].prospectVersion.prospectVersion, 'DE_de_KDZ1_5103_D50');
  assert.equal(report.markets[2].prospectVersion.prospectId, '7c8f1af0-e682-42f3-a120-5eb6a708dfe0');
  assert.deepEqual(report.markets[2].prospectVersion.issueValidityDates, ['2026-12-07', '2026-12-13']);
});

test('Fehlerausgaben und URLs werden vor dem Speichern redigiert', () => {
  const report = buildParserReviewReport({
    expectedMarketKeys: ['Aldi-Sued-Zellingen'],
    marketDiagnostics: {
      'Aldi-Sued-Zellingen': {
        status: 'failed',
        errorLog: 'request failed https://example.test/path?access_token=secret-value\nauthorization: bearer-secret'
      }
    }
  });
  const serialized = JSON.stringify(report);
  assert.equal(serialized.includes('secret-value'), false);
  assert.equal(serialized.includes('bearer-secret'), false);
  assert.match(serialized, /redacted/);
});

test('Review-Kandidaten bleiben vollständig und Quellen-URLs behalten nur freigegebene Parameter', () => {
  const longName = 'Produktkarte '.repeat(200);
  const report = buildParserReviewReport({
    expectedMarketKeys: ['Lidl-Zellingen'],
    marketDocuments: {
      'Lidl-Zellingen': {
        markets: [{ marketKey: 'Lidl-Zellingen', sourceStatus: 'available', reviewItemCount: 1, reviewItemsTruncated: false }],
        reviewItems: [{ id: 'lidl-1', name: longName, sourcePage: 'https://example.test/prospect?storeid=4371&authToken=topsecret#page=12', sourcePageNumber: 12 }],
        offers: []
      }
    }
  });

  const candidate = report.markets[0].candidates[0];
  assert.equal(candidate.name, longName);
  assert.equal(candidate.sourceReference.pageNumber, 12);
  assert.match(candidate.sourceReference.url, /storeid=4371/);
  assert.equal(JSON.stringify(report).includes('topsecret'), false);
});
