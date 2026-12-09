import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

function sha256(bytes) {
  return createHash('sha256').update(bytes).digest('hex');
}

function isOfficialPdfUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:'
      && url.hostname === 'assets.leaflets.schwarz'
      && url.pathname.startsWith('/leaflets/pdfs/')
      && url.pathname.toLowerCase().endsWith('.pdf');
  } catch {
    return false;
  }
}

function isOfficialIssueUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:'
      && url.hostname === 'www.lidl.de'
      && url.pathname.startsWith('/l/prospekte/');
  } catch {
    return false;
  }
}

export async function captureLidlSourceSnapshot({ reportPath, cacheDir, outputDir, env = process.env }) {
  if (!reportPath || !cacheDir || !outputDir) throw new Error('Report, PDF-Cache und Ausgabeordner sind erforderlich.');
  const report = JSON.parse(await readFile(reportPath, 'utf8'));
  const markets = (report.markets ?? []).filter((market) => market.marketKey === 'Lidl-Zellingen');
  if (markets.length !== 1) throw new Error('Der Marktbericht enthält Lidl-Zellingen nicht genau einmal.');

  const market = markets[0];
  const expectedHash = market.timings?.pdfSha256;
  if (market.sourceMode !== 'lidl-official-prospect' || market.sourceStatus !== 'available'
      || !/^[a-f0-9]{64}$/i.test(expectedHash ?? '')
      || !Number.isInteger(market.expectedPageCount) || market.expectedPageCount < 1
      || market.loadedPageCount !== market.expectedPageCount
      || !isOfficialIssueUrl(market.officialIssueUrl)) {
    throw new Error('Lidl-Quelle, PDF-Hash, Seitenabdeckung oder offizieller Prospektbeleg ist unvollständig.');
  }

  const matches = [];
  for (const file of await readdir(cacheDir)) {
    if (!file.endsWith('.json')) continue;
    const metadataPath = path.join(cacheDir, file);
    let metadata;
    try { metadata = JSON.parse(await readFile(metadataPath, 'utf8')); } catch { continue; }
    if (metadata.sha256 !== expectedHash || !isOfficialPdfUrl(metadata.url)) continue;
    const pdfPath = path.join(cacheDir, `${file.slice(0, -5)}.pdf`);
    try {
      const bytes = await readFile(pdfPath);
      if (sha256(bytes) === expectedHash && bytes.subarray(0, 5).toString('ascii') === '%PDF-') {
        matches.push({ metadata, pdfPath, byteLength: bytes.length });
      }
    } catch { /* ignore incomplete cache entries */ }
  }
  if (!matches.length) throw new Error('Keine offizielle Lidl-PDF im Cache stimmt mit dem SHA-256 des Parserberichts überein.');

  const sourceUrls = [...new Set(matches.map(({ metadata }) => metadata.url))];

  try {
    await mkdir(outputDir, { recursive: false });
  } catch (error) {
    if (error.code === 'EEXIST') throw new Error('Der Snapshot-Ausgabeordner existiert bereits; vorhandene Dateien bleiben unangetastet.');
    throw error;
  }

  const selected = matches[0];
  const pdfPath = path.join(outputDir, 'official-lidl-prospect.pdf');
  await copyFile(selected.pdfPath, pdfPath);
  const pdfStats = await stat(pdfPath);
  const manifest = {
    marketKey: market.marketKey,
    targetDate: env.TARGET_DATE ?? null,
    officialIssueUrl: market.officialIssueUrl,
    pdfUrls: sourceUrls,
    pdfSha256: expectedHash,
    pdfByteLength: pdfStats.size,
    expectedPageCount: market.expectedPageCount,
    loadedPageCount: market.loadedPageCount,
    runId: env.GITHUB_RUN_ID ?? null,
    sourceCommit: env.GITHUB_SHA ?? null,
    capturedAt: new Date().toISOString(),
    retentionNotice: 'Intended for a short-lived source audit; do not commit this PDF.'
  };
  await writeFile(path.join(outputDir, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`, { flag: 'wx' });
  return manifest;
}

function readOption(args, name) {
  const index = args.indexOf(name);
  if (index < 0 || !args[index + 1] || args[index + 1].startsWith('--')) throw new Error(`Option ${name} fehlt.`);
  return args[index + 1];
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  try {
    const manifest = await captureLidlSourceSnapshot({
      reportPath: readOption(process.argv.slice(2), '--report'),
      cacheDir: readOption(process.argv.slice(2), '--cache-dir'),
      outputDir: readOption(process.argv.slice(2), '--output-dir')
    });
    console.log(JSON.stringify({ pdfSha256: manifest.pdfSha256, pdfByteLength: manifest.pdfByteLength, loadedPageCount: manifest.loadedPageCount }));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
