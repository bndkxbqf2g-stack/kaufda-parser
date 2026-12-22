import test from 'node:test';
import assert from 'node:assert/strict';
import { assertFeedPublishable, getFeedPublicationBlockers } from '../scripts/feed-publication-guard.mjs';

const marketKeys = ['Lidl', 'Aldi', 'Edeka', 'Netto', 'Kaufland'];

function completeFeed() {
  return {
    summary: {
      completenessStatus: 'complete',
      expectedMarketCount: marketKeys.length,
      marketCount: marketKeys.length,
      missingMarketCount: 0,
      incompleteMarketCount: 0,
      errorCount: 0,
      reviewItemCount: 0,
      planningReviewOfferCount: 0,
      uncertainCount: 0,
      unrecognizedCount: 0,
      reviewItemsTruncated: false,
      foodOfferCount: marketKeys.length
    },
    markets: marketKeys.map((marketKey) => ({
      marketKey,
      completenessStatus: 'complete',
      locationStatus: 'matched',
      sourceStatus: 'available',
      errors: [],
      reviewItemCount: 0,
      reviewItemsTruncated: false
    })),
    offers: marketKeys.map((marketKey) => ({
      marketKey,
      marketLocationStatus: 'matched',
      status: 'verified',
      reviewStatus: 'ready',
      planningStatus: 'ready',
      classification: { label: 'food', confidence: 'high' }
    })),
    reviewItems: []
  };
}

test('publication gate permits only a complete, fully matched feed with no review cases', () => {
  const result = assertFeedPublishable(completeFeed(), { expectedMarketKeys: marketKeys });
  assert.equal(result.completenessStatus, 'complete');
  assert.equal(result.marketCount, 5);
});

test('publication gate blocks the current incomplete feed and names its blockers', () => {
  const document = completeFeed();
  document.summary.completenessStatus = 'incomplete';
  document.summary.incompleteMarketCount = 5;
  document.summary.reviewItemCount = 1427;
  document.summary.planningReviewOfferCount = 272;
  document.summary.uncertainCount = 793;
  document.summary.unrecognizedCount = 502;
  document.reviewItems = [{ marketKey: 'Netto', state: 'uncertain' }];
  document.markets[3].completenessStatus = 'incomplete';
  document.markets[3].locationStatus = 'unknown';
  document.markets[3].sourceStatus = 'incomplete';
  document.markets[3].reviewItemCount = 438;

  const blockers = getFeedPublicationBlockers(document, { expectedMarketKeys: marketKeys });
  assert.ok(blockers.some((item) => item.includes('nicht complete')));
  assert.ok(blockers.some((item) => item.includes('incompleteMarketCount')));
  assert.ok(blockers.some((item) => item.includes('Reviewfälle')));
  assert.throws(() => assertFeedPublishable(document, { expectedMarketKeys: marketKeys }), /Veröffentlichung gesperrt/);
});

test('publication gate blocks missing markets and ambiguous offer statuses', () => {
  const document = completeFeed();
  document.markets = document.markets.slice(0, 4);
  document.summary.marketCount = 4;
  document.summary.missingMarketCount = 1;
  document.offers[0].planningStatus = 'needs-review';
  const blockers = getFeedPublicationBlockers(document, { expectedMarketKeys: marketKeys });
  assert.ok(blockers.some((item) => item.includes('Marktliste stimmt nicht')));
  assert.ok(blockers.some((item) => item.includes('Angebot trägt planningStatus=needs-review')));
});
