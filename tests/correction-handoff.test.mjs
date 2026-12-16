import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCorrectionHandoff } from '../scripts/build-correction-handoff.mjs';

test('correction handoff preserves source-bound parser findings without guessing fixes', () => {
  const handoff = buildCorrectionHandoff({
    reportSchemaVersion: 'kaufda-parser-review/v1',
    generatedAt: '2026-12-16T07:15:00.000Z',
    targetDate: '2026-12-16',
    parserCommit: 'abc123',
    workflowRunId: '1234',
    workflowRunUrl: 'https://github.com/org/repo/actions/runs/1234',
    markets: [{
      marketKey: 'Lidl-Zellingen',
      errors: ['HTTP 503 https://example.test/offers?api_key=private-value'],
      blockers: ['Marktzuordnung ist nicht bestätigt.'],
      reviewBlockers: [{
        type: 'unknown-layout',
        detail: 'Unbekanntes Layout: Prospektseite 12',
        candidateFingerprint: 'a'.repeat(64),
        sourceReference: { url: 'https://shop.example/prospect?issue=kw50&token=private-value', pageNumber: 12 }
      }]
    }]
  });

  assert.equal(handoff.automaticCorrectionCount, 0);
  assert.equal(handoff.manualReviewCount, 3);
  assert.equal(handoff.policy.focusedRegressionRequired, true);
  assert.deepEqual(handoff.items.map((item) => item.kind), ['parser-error', 'source-or-market-blocker', 'unknown-layout']);
  assert.doesNotMatch(JSON.stringify(handoff), /private-value/);
  assert.match(handoff.items[2].sourceReference.url, /issue=kw50/);
  assert.equal(handoff.items[2].sourceReference.pageNumber, 12);
  assert.ok(handoff.items.every((item) => item.disposition === 'manual-source-review' && item.automaticCorrection === null));
});

test('correction handoff rejects an unknown review schema', () => {
  assert.throws(() => buildCorrectionHandoff({ markets: [] }), /unbekanntes Schema/);
});
