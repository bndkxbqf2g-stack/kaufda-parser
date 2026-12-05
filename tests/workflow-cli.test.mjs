import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { runStatus, runDoctor, runDocsVerify, runAppendStatus, runAllCheck, runCiDiagnose, runAuditPage } from '../src/workflow-cli.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
async function cli(fn, options = {}) {
  const lines = [];
  const original = console.log;
  console.log = value => lines.push(value);
  try { await fn({ _: [], ...options }); } finally { console.log = original; }
  return JSON.parse(lines.join('\n'));
}

test('status und doctor liefern reproduzierbare JSON-Diagnosen', async () => {
  const status = await cli(runStatus);
  assert.equal(status.command, 'status');
  assert.ok(status.commit);
  assert.equal(status.config.marketCount, 5);
  const doctor = await cli(runDoctor);
  assert.equal(doctor.command, 'doctor');
  assert.equal(doctor.valid, true);
});

test('docs verify prüft vollständige lokale Lesbarkeit und Hash', async () => {
  const result = await cli(runDocsVerify, { file: 'WORK_IMPORT_STATUS.md' });
  assert.equal(result.valid, true);
  assert.equal(result.files[0].finalNewline, true);
  assert.match(result.files[0].sha256, /^[0-9a-f]{64}$/);
});

test('audit page filtert gezielt Seitenbelege ohne Parserdaten zu verändern', async () => {
  const file = path.join(root, '.tmp-audit-page.md');
  await fs.writeFile(file, 'Seite 18: Nachbar\nSeite 19: acht Karten\nsourcePage: 19\n');
  try {
    const result = await cli(runAuditPage, { file, page: '19' });
    assert.equal(result.matchCount, 2);
    assert.match(result.matches[0].text, /acht Karten/);
  } finally {
    await fs.rm(file, { force: true });
  }
});

test('append-status ist standardmäßig dry-run und idempotent', async () => {
  const temp = await fs.mkdtemp(path.join(root, '.tmp-workflow-'));
  try {
    const dry = await cli(runAppendStatus, { message: 'test event', 'events-dir': path.relative(root, temp), timestamp: '2026-11-30T00:00:00Z' });
    assert.equal(dry.dryRun, true);
    assert.equal((await fs.readdir(temp)).length, 0);
    const written = await cli(runAppendStatus, { message: 'test event', 'events-dir': path.relative(root, temp), timestamp: '2026-11-30T00:00:00Z', write: true });
    assert.equal(written.dryRun, false);
    assert.equal((await fs.readdir(temp)).length, 1);
    const repeated = await cli(runAppendStatus, { message: 'test event', 'events-dir': path.relative(root, temp), timestamp: '2026-11-30T00:00:00Z', write: true });
    assert.equal(repeated.idempotent, true);
    assert.equal((await fs.readdir(temp)).length, 1);
  } finally {
    await fs.rm(temp, { recursive: true, force: true });
  }
});

test('all-check bleibt ohne --dispatch ein sicherer Dry-run', async () => {
  const result = await cli(runAllCheck, { ref: 'codex/offer-feed-unified', 'target-date': '2026-11-30' });
  assert.equal(result.dryRun, true);
  assert.equal(result.scope, 'all-check');
  assert.equal(result.dispatcher, 'scripts/dispatch-github-app.mjs');
});

test('ci diagnose verarbeitet nur einen lokalen Snapshot', async () => {
  const file = path.join(await fs.mkdtemp(path.join(os.tmpdir(), 'kaufda-ci-')), 'run.json');
  await fs.writeFile(file, JSON.stringify({ id: 99, html_url: 'https://github.com/run/99', status: 'completed', conclusion: 'failure', head_sha: 'abc', artifacts: [{ name: 'diagnostics', expired: false }] }));
  const result = await cli(runCiDiagnose, { input: file });
  assert.equal(result.available, true);
  assert.equal(result.diagnosis, 'failed-or-cancelled');
  assert.equal(result.artifacts[0].name, 'diagnostics');
  await fs.rm(path.dirname(file), { recursive: true, force: true });
});
