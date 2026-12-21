#!/usr/bin/env node
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

export const DAILY_LOCAL_RUN_SCHEDULES = ['15 6 * * *', '15 7 * * *'];

const ALL_MARKETS = [
  'Lidl-Zellingen',
  'Aldi-Sued-Zellingen',
  'Edeka-Zellingen',
  'Netto-Thuengersheim',
  'Kaufland-Wuerzburg'
];

const SINGLE_MARKETS = {
  lidl: 'Lidl-Zellingen',
  'aldi-sued': 'Aldi-Sued-Zellingen',
  edeka: 'Edeka-Zellingen',
  netto: 'Netto-Thuengersheim',
  kaufland: 'Kaufland-Wuerzburg'
};

function planningDateForBerlin(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Berlin',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(now);
  const fields = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${fields.year}-${fields.month}-${fields.day}`;
}

function berlinUtcOffsetHours(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  }).formatToParts(now);
  const fields = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  const berlinAsUtc = Date.UTC(Number(fields.year), Number(fields.month) - 1, Number(fields.day), Number(fields.hour), Number(fields.minute));
  return Math.round((berlinAsUtc - now.getTime()) / 3_600_000);
}

function validateTargetDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new Error('target_date muss das Format YYYY-MM-DD haben.');
  }
  const parsed = new Date(`${value}T00:00:00.000Z`);
  if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value) {
    throw new Error('target_date muss ein gültiger Kalendertag sein.');
  }
  return value;
}

export function resolveWorkflowScope({
  eventName,
  eventSchedule = '',
  inputScope = '',
  refName = '',
  targetDate = '',
  now = new Date()
} = {}) {
  if (eventName === 'push') {
    throw new Error('Push-Trigger sind für KaufDA-Angebotsläufe deaktiviert; nur schedule oder workflow_dispatch sind zulässig.');
  }
  let scope = inputScope || 'netto';
  let purpose = 'manual-single-market';
  let runEnabled = true;

  if (eventName === 'schedule') {
    if (DAILY_LOCAL_RUN_SCHEDULES.includes(eventSchedule)) {
      const scheduledHourUtc = Number(eventSchedule.split(' ')[1]);
      if (scheduledHourUtc + berlinUtcOffsetHours(now) !== 8) {
        return {
          marketKeys: [], assembleFeed: false, publish: false,
          planningDate: targetDate ? validateTargetDate(targetDate) : planningDateForBerlin(now),
          runScope: 'skip', runPurpose: 'outside-daily-0815-berlin-window', runEnabled: false
        };
      }
      scope = 'all';
      purpose = 'daily-review-and-publish';
    } else {
      throw new Error(`Unbekannter Zeitplan für den Parserlauf: ${eventSchedule || '(leer)'}`);
    }
  } else if (eventName === 'workflow_dispatch') {
    purpose = scope === 'all-check' ? 'manual-all-check' : scope === 'all' ? 'manual-publish' : 'manual-single-market';
    if (refName !== 'codex/offer-feed-unified' && scope !== 'all-check') {
      throw new Error(`Manueller Dispatch auf ${refName || '(unbekannter Ref)'} ist nur mit scope=all-check zulässig.`);
    }
  }

  const planningDate = targetDate ? validateTargetDate(targetDate) : planningDateForBerlin(now);
  const allMarkets = scope === 'all' || scope === 'all-check';
  let marketKeys;
  if (allMarkets) marketKeys = ALL_MARKETS;
  else if (SINGLE_MARKETS[scope]) marketKeys = [SINGLE_MARKETS[scope]];
  else throw new Error(`Unbekannter Marktumfang: ${scope}`);

  return {
    marketKeys,
    assembleFeed: allMarkets,
    publish: scope === 'all',
    planningDate,
    runScope: scope,
    runPurpose: purpose,
    runEnabled
  };
}

function main() {
  const output = process.env.GITHUB_OUTPUT;
  if (!output) throw new Error('GITHUB_OUTPUT fehlt; Auswahl kann nicht an GitHub Actions übergeben werden.');
  const result = resolveWorkflowScope({
    eventName: process.env.GITHUB_EVENT_NAME,
    eventSchedule: process.env.GITHUB_EVENT_SCHEDULE,
    inputScope: process.env.INPUT_SCOPE,
    refName: process.env.GITHUB_REF_NAME,
    targetDate: process.env.TARGET_DATE
  });
  fs.appendFileSync(output, [
    `market_keys=${JSON.stringify(result.marketKeys)}`,
    `assemble_feed=${result.assembleFeed}`,
    `publish=${result.publish}`,
    `planning_date=${result.planningDate}`,
    `run_scope=${result.runScope}`,
    `run_purpose=${result.runPurpose}`,
    `run_enabled=${result.runEnabled}`
  ].join('\n') + '\n');
  console.log(JSON.stringify(result, null, 2));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    main();
  } catch (error) {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
}
