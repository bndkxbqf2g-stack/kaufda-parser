import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveWorkflowScope, DAILY_FEED_SCHEDULE, DAILY_REVIEW_SCHEDULE } from '../scripts/select-workflow-scope.mjs';

test('daily report schedule selects all markets and never enables publication', () => {
  const result = resolveWorkflowScope({ eventName: 'schedule', eventSchedule: DAILY_REVIEW_SCHEDULE });
  assert.deepEqual(result.marketKeys, [
    'Lidl-Zellingen', 'Aldi-Sued-Zellingen', 'Edeka-Zellingen', 'Netto-Thuengersheim', 'Kaufland-Wuerzburg'
  ]);
  assert.equal(result.assembleFeed, true);
  assert.equal(result.publish, false);
  assert.equal(result.runScope, 'all-check');
  assert.equal(result.runPurpose, 'daily-nonpublishing-review');
});

test('existing daily feed schedule keeps its existing all-market publication route', () => {
  const result = resolveWorkflowScope({ eventName: 'schedule', eventSchedule: DAILY_FEED_SCHEDULE });
  assert.equal(result.marketKeys.length, 5);
  assert.equal(result.publish, true);
  assert.equal(result.runScope, 'all');
  assert.equal(result.runPurpose, 'daily-feed');
});

test('manual all-check is nonpublishing and allowed on a review branch', () => {
  const result = resolveWorkflowScope({ eventName: 'workflow_dispatch', inputScope: 'all-check', refName: 'main' });
  assert.equal(result.marketKeys.length, 5);
  assert.equal(result.publish, false);
  assert.equal(result.runPurpose, 'manual-all-check');
});

test('manual publishing dispatch remains restricted to the approved branch', () => {
  assert.throws(
    () => resolveWorkflowScope({ eventName: 'workflow_dispatch', inputScope: 'all', refName: 'main' }),
    /nur mit scope=all-check zulässig/
  );
  assert.equal(resolveWorkflowScope({ eventName: 'workflow_dispatch', inputScope: 'all', refName: 'codex/offer-feed-unified' }).publish, true);
});

test('unknown scheduled cron fails closed', () => {
  assert.throws(() => resolveWorkflowScope({ eventName: 'schedule', eventSchedule: '0 0 * * *' }), /Unbekannter Zeitplan/);
});

test('planning date rejects invalid calendar days and defaults in Berlin time', () => {
  assert.throws(() => resolveWorkflowScope({ eventName: 'workflow_dispatch', inputScope: 'all-check', targetDate: '2026-02-30', refName: 'main' }), /gültiger Kalendertag/);
  assert.equal(resolveWorkflowScope({ eventName: 'schedule', eventSchedule: DAILY_REVIEW_SCHEDULE, now: new Date('2026-12-09T23:30:00Z') }).planningDate, '2026-12-10');
});
