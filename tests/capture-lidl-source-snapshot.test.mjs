import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { captureLidlSourceSnapshot } from '../scripts/capture-lidl-source-snapshot.mjs';

async function fixture(t) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'lidl-source-snapshot-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const cacheDir = path.join(root, 'cache');
  const outputDir = path.join(root, 'output');
  await mkdir(cacheDir);
  const bytes = Buffer.from('%PDF-1.7\ncurrent-lidl-prospect');
  const hash = createHash('sha256').update(bytes).digest('hex');
  const cacheKey = createHash('sha256').update('https://assets.leaflets.schwarz/leaflets/pdfs/flyer-id/prospect.pdf').digest('hex');
  await writeFile(path.join(cacheDir, `${cacheKey}.pdf`), bytes);
  await writeFile(path.join(cacheDir, `${cacheKey}.json`), JSON.stringify({
    url: 'https://assets.leaflets.schwarz/leaflets/pdfs/flyer-id/prospect.pdf',
    sha256: hash,
    byteLength: bytes.length
  }));
  const reportPath = path.join(root, 'report.json');
  await writeFile(reportPath, JSON.stringify({
    markets: [{
      marketKey: 'Lidl-Zellingen',
      sourceMode: 'lidl-official-prospect',
      sourceStatus: 'available',
      officialIssueUrl: 'https://www.lidl.de/l/prospekte/test/ar/0',
      fetchedAt: '2026-12-05T00:00:00.000Z',
      expectedPageCount: 79,
      loadedPageCount: 79,
      timings: { pdfSha256: hash }
    }]
  }));
  return { root, cacheDir, outputDir, reportPath, bytes, hash };
}

test('sichert exakt die offizielle PDF mit dem SHA-256 aus dem Lidl-Marktbericht', async (t) => {
  const f = await fixture(t);
  const manifest = await captureLidlSourceSnapshot({
    reportPath: f.reportPath,
    cacheDir: f.cacheDir,
    outputDir: f.outputDir,
    env: { GITHUB_RUN_ID: '123', GITHUB_SHA: 'abc', TARGET_DATE: '2026-12-05' }
  });
  const saved = await readFile(path.join(f.outputDir, 'official-lidl-prospect.pdf'));
  assert.deepEqual(saved, f.bytes);
  assert.equal(manifest.pdfSha256, f.hash);
  assert.equal(manifest.loadedPageCount, 79);
  assert.equal(manifest.targetDate, '2026-12-05');
  assert.equal(manifest.runId, '123');
});

test('verwirft Cache-Dateien, die nicht exakt zum Hash des aktuellen Berichts passen', async (t) => {
  const f = await fixture(t);
  const files = await readdir(f.cacheDir);
  const cacheJson = path.join(f.cacheDir, files.find((name) => name.endsWith('.json')));
  await writeFile(cacheJson, JSON.stringify({ url: 'https://assets.leaflets.schwarz/leaflets/pdfs/flyer-id/prospect.pdf', sha256: '0'.repeat(64) }));
  await assert.rejects(
    captureLidlSourceSnapshot({ reportPath: f.reportPath, cacheDir: f.cacheDir, outputDir: f.outputDir }),
    /stimmt mit dem SHA-256/
  );
});

test('verwirft Cache-Einträge von nicht freigegebenen PDF-Hosts', async (t) => {
  const f = await fixture(t);
  const files = await readdir(f.cacheDir);
  const cacheJson = path.join(f.cacheDir, files.find((name) => name.endsWith('.json')));
  const metadata = JSON.parse(await readFile(cacheJson, 'utf8'));
  metadata.url = 'https://example.invalid/leaflets/pdfs/flyer-id/prospect.pdf';
  await writeFile(cacheJson, JSON.stringify(metadata));
  await assert.rejects(
    captureLidlSourceSnapshot({ reportPath: f.reportPath, cacheDir: f.cacheDir, outputDir: f.outputDir }),
    /Keine offizielle Lidl-PDF/
  );
});

test('lässt vorhandene Snapshot-Dateien unangetastet', async (t) => {
  const f = await fixture(t);
  await mkdir(f.outputDir);
  await writeFile(path.join(f.outputDir, 'keep.txt'), 'preserve');
  await assert.rejects(
    captureLidlSourceSnapshot({ reportPath: f.reportPath, cacheDir: f.cacheDir, outputDir: f.outputDir }),
    /existiert bereits/
  );
  assert.equal(await readFile(path.join(f.outputDir, 'keep.txt'), 'utf8'), 'preserve');
});
