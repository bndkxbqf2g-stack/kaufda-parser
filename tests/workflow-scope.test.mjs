import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveWorkflowScope, DAILY_LOCAL_RUN_SCHEDULES } from '../scripts/select-workflow-scope.mjs';

test('daily local 08:15 run reviews and publishes all markets in winter', () => {
  const result = resolveWorkflowScope({ eventName: 'schedule', eventSchedule: '15 7 * * *', now: new Date('2026-12-16T07:15:30Z') });
  assert.deepEqual(result.marketKeys, [
    'Lidl-Zellingen', 'Aldi-Sued-Zellingen', 'Edeka-Zellingen', 'Netto-Thuengersheim', 'Kaufland-Wuerzburg'
  ]);
  assert.equal(result.assembleFeed, true);
  assert.equal(result.publish, true);
  assert.equal(result.runScope, 'all');
  assert.equal(result.runPurpose, 'daily-review-and-publish');
  assert.equal(result.runEnabled, true);
});

test('daily local 08:15 run reviews and publishes all markets in summer', () => {
  const result = resolveWorkflowScope({ eventName: 'schedule', eventSchedule: '15 6 * * *', now: new Date('2026-07-16T06:15:30Z') });
  assert.equal(result.marketKeys.length, 5);
  assert.equal(result.publish, true);
  assert.equal(result.runScope, 'all');
  assert.equal(result.runPurpose, 'daily-review-and-publish');
});

test('the alternate UTC trigger is a no-op outside Berlin 08:15, including DST', () => {
  const summerWinterTrigger = resolveWorkflowScope({ eventName: 'schedule', eventSchedule: '15 7 * * *', now: new Date('2026-07-16T07:15:30Z') });
  const winterSummerTrigger = resolveWorkflowScope({ eventName: 'schedule', eventSchedule: '15 6 * * *', now: new Date('2026-12-16T06:15:30Z') });
  for (const result of [summerWinterTrigger, winterSummerTrigger]) {
    assert.equal(result.runEnabled, false);
    assert.equal(result.marketKeys.length, 0);
    assert.equal(result.publish, false);
  }
  assert.deepEqual(DAILY_LOCAL_RUN_SCHEDULES, ['15 6 * * *', '15 7 * * *']);
});

test('a delayed GitHub runner still selects the single UTC trigger for the current Berlin offset', () => {
  const winter = resolveWorkflowScope({ eventName: 'schedule', eventSchedule: '15 7 * * *', now: new Date('2026-12-16T08:03:00Z') });
  const summer = resolveWorkflowScope({ eventName: 'schedule', eventSchedule: '15 6 * * *', now: new Date('2026-07-16T07:03:00Z') });
  assert.equal(winter.runEnabled, true);
  assert.equal(summer.runEnabled, true);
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
  assert.throws(() => resolveWorkflowScope({ eventName: 'schedule', eventSchedule: '15 5 * * *' }), /Unbekannter Zeitplan/);
});

test('push-trigger is rejected instead of starting a feed run', () => {
  assert.throws(
    () => resolveWorkflowScope({ eventName: 'push', refName: 'main', now: new Date('2026-12-16T07:15:30Z') }),
    /Push-Trigger sind/
  );
});

test('planning date rejects invalid calendar days and defaults in Berlin time', () => {
  assert.throws(() => resolveWorkflowScope({ eventName: 'workflow_dispatch', inputScope: 'all-check', targetDate: '2026-02-30', refName: 'main' }), /gültiger Kalendertag/);
  assert.equal(resolveWorkflowScope({ eventName: 'schedule', eventSchedule: '15 7 * * *', now: new Date('2026-12-09T23:30:00Z') }).planningDate, '2026-12-10');
});
