import test from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const batchScript = new URL('../scripts/parse-market-batch.mjs', import.meta.url);

async function batchFixture(t, { failParseMarket = null, failVerifyMarket = null, seedArtifact = null, timeoutMs = 30_000, slowParseMs = 1000, slowVerifyMarket = null, slowVerifyMs = 1000 } = {}) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'kaufda-market-batch-'));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  await fs.mkdir(path.join(root, 'scripts'), { recursive: true });
  await fs.mkdir(path.join(root, 'src'), { recursive: true });
  await fs.copyFile(batchScript, path.join(root, 'scripts/parse-market-batch.mjs'));
  const cli = `
import fs from 'node:fs';
import path from 'node:path';
const args = process.argv.slice(2);
const command = args[0];
const value = (name) => args[args.indexOf(name) + 1];
const key = command === 'verify' ? path.basename(value('--input'), '.json') : value('--market');
const eventsPath = process.env.BATCH_EVENTS;
const event = (type) => fs.appendFileSync(eventsPath, JSON.stringify({ type, key, time: Date.now() }) + '\\n');
if (command === 'parse') {
  event('start');
  await new Promise((resolve) => setTimeout(resolve, key === 'Market-C' ? Number(process.env.SLOW_PARSE_MS) : 100));
  if (key === process.env.FAIL_PARSE_MARKET) { event('parse-failed'); process.exit(7); }
  fs.mkdirSync(path.dirname(value('--output')), { recursive: true });
  fs.writeFileSync(value('--output'), JSON.stringify({ marketKey: key, offers: [] }));
  event('end');
} else if (command === 'verify') {
  event('verify-start');
  await new Promise((resolve) => setTimeout(resolve, key === process.env.SLOW_VERIFY_MARKET ? Number(process.env.SLOW_VERIFY_MS) : 60));
  if (path.basename(value('--input'), '.json') === process.env.FAIL_VERIFY_MARKET) process.exit(9);
  event('verify-end');
} else process.exit(2);
`;
  await fs.writeFile(path.join(root, 'src/cli.mjs'), cli);
  const env = {
    ...process.env,
    MARKET_KEYS: JSON.stringify(['Market-A', 'Market-B', 'Market-C']),
    TARGET_DATE: '2026-12-22',
    MARKET_BATCH_TIMEOUT_MS: String(timeoutMs),
    SLOW_PARSE_MS: String(slowParseMs),
    SLOW_VERIFY_MARKET: slowVerifyMarket ?? '',
    SLOW_VERIFY_MS: String(slowVerifyMs),
    PROSPECT_PDF_CACHE_DIR: path.join(root, 'pdf-cache'),
    BATCH_EVENTS: path.join(root, 'events.jsonl'),
    GITHUB_OUTPUT: path.join(root, 'github-output'),
    GITHUB_STEP_SUMMARY: path.join(root, 'summary.md'),
    FAIL_PARSE_MARKET: failParseMarket ?? '',
    FAIL_VERIFY_MARKET: failVerifyMarket ?? ''
  };
  if (seedArtifact) {
    const seededPath = path.join(root, seedArtifact.path);
    await fs.mkdir(path.dirname(seededPath), { recursive: true });
    await fs.writeFile(seededPath, seedArtifact.content);
  }
  const result = spawnSync(process.execPath, [path.join(root, 'scripts/parse-market-batch.mjs')], { cwd: root, env, encoding: 'utf8' });
  return { root, result };
}

test('Market-Batch startet alle Quellen parallel und schreibt die geprüften Artefakte', async (t) => {
  const { root, result } = await batchFixture(t);
  assert.equal(result.status, 0, result.stderr);
  const events = (await fs.readFile(path.join(root, 'events.jsonl'), 'utf8')).trim().split('\n').map((line) => JSON.parse(line));
  const starts = events.filter((event) => event.type === 'start');
  const firstEnd = Math.min(...events.filter((event) => event.type === 'end').map((event) => event.time));
  assert.equal(starts.length, 3);
  assert.ok(starts.every((event) => event.time < firstEnd), 'alle Parserprozesse starten, bevor der erste endet');
  for (const market of ['Market-A', 'Market-B', 'Market-C']) {
    await fs.access(path.join(root, 'generated/verified-parts', `${market}.json`));
    const diagnostic = JSON.parse(await fs.readFile(path.join(root, 'generated/diagnostics', `${market}.json`), 'utf8'));
    assert.equal(diagnostic.exitCode, 0);
    assert.equal(diagnostic.verifyExitCode, 0);
  }
  const summary = JSON.parse(await fs.readFile(path.join(root, 'generated/diagnostics/market-batch-summary.json'), 'utf8'));
  assert.equal(summary.results.length, 3);
});

test('Marktverträge starten direkt nach dem jeweiligen Parse parallel zu langsameren Märkten', async (t) => {
  const { root, result } = await batchFixture(t);
  assert.equal(result.status, 0, result.stderr);
  const events = (await fs.readFile(path.join(root, 'events.jsonl'), 'utf8')).trim().split('\n').map((line) => JSON.parse(line));
  const marketCEnd = events.find((event) => event.type === 'end' && event.key === 'Market-C').time;
  const earlyVerify = events.find((event) => event.type === 'verify-start' && event.key === 'Market-A').time;
  assert.ok(earlyVerify < marketCEnd, 'Market-A wird geprüft, während Market-C noch läuft');
});

test('fehlgeschlagene Parse- und Verify-Läufe bleiben aus dem verifizierten Feed ausgeschlossen', async (t) => {
  const { root, result } = await batchFixture(t, { failParseMarket: 'Market-A', failVerifyMarket: 'Market-B' });
  assert.equal(result.status, 1);
  await assert.rejects(fs.access(path.join(root, 'generated/verified-parts/Market-A.json')));
  await assert.rejects(fs.access(path.join(root, 'generated/verified-parts/Market-B.json')));
  await fs.access(path.join(root, 'generated/verified-parts/Market-C.json'));
  const a = JSON.parse(await fs.readFile(path.join(root, 'generated/diagnostics/Market-A.json'), 'utf8'));
  const b = JSON.parse(await fs.readFile(path.join(root, 'generated/diagnostics/Market-B.json'), 'utf8'));
  assert.equal(a.exitCode, 7);
  assert.equal(b.verifyExitCode, 9);
});

test('vorhandene Batch-Artefakte werden vor dem ersten Parserstart geschützt', async (t) => {
  const sentinel = '{"previous":"keep"}\\n';
  const { root, result } = await batchFixture(t, {
    seedArtifact: { path: 'generated/verified-parts/Market-Old.json', content: sentinel }
  });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Vorhandene Batch-Artefakte werden nicht überschrieben/);
  assert.equal(await fs.readFile(path.join(root, 'generated/verified-parts/Market-Old.json'), 'utf8'), sentinel);
  await assert.rejects(fs.access(path.join(root, 'events.jsonl')));
});

test('gemeinsames Zeitbudget beendet einen hängenden Markt und lässt ihn ungeprüft', async (t) => {
  const { root, result } = await batchFixture(t, { timeoutMs: 500 });
  assert.equal(result.status, 1);
  const summary = JSON.parse(await fs.readFile(path.join(root, 'generated/diagnostics/market-batch-summary.json'), 'utf8'));
  const slowMarket = summary.results.find((item) => item.marketKey === 'Market-C');
  assert.equal(summary.timeoutMs, 500);
  assert.equal(summary.timedOut, true);
  assert.equal(slowMarket.parseTimedOut, true);
  assert.notEqual(slowMarket.verifyExitCode, 0);
  await assert.rejects(fs.access(path.join(root, 'generated/verified-parts/Market-C.json')));
  assert.ok(summary.durationMs < 1200, `batch exceeded bounded cleanup time: ${summary.durationMs} ms`);
});

test('gemeinsame Frist beendet auch eine verspätete Einzelverifikation', async (t) => {
  const { root, result } = await batchFixture(t, {
    timeoutMs: 1000, slowParseMs: 150, slowVerifyMarket: 'Market-A', slowVerifyMs: 2000
  });
  assert.equal(result.status, 1);
  const summary = JSON.parse(await fs.readFile(path.join(root, 'generated/diagnostics/market-batch-summary.json'), 'utf8'));
  const slowMarket = summary.results.find((item) => item.marketKey === 'Market-A');
  assert.equal(slowMarket.parseTimedOut, false);
  assert.equal(slowMarket.verifyTimedOut, true);
  assert.equal(slowMarket.verifyExitCode, 1);
  await assert.rejects(fs.access(path.join(root, 'generated/verified-parts/Market-A.json')));
  assert.ok(summary.durationMs < 1700, `batch exceeded bounded cleanup time: ${summary.durationMs} ms`);
});
