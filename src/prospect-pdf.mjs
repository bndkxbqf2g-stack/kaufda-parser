import { createHash } from 'node:crypto';
import { mkdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';

function cachePaths(cacheDir, url) {
  const key = createHash('sha256').update(url).digest('hex');
  return { dataPath: path.join(cacheDir, `${key}.pdf`), metadataPath: path.join(cacheDir, `${key}.json`) };
}

/** Fetch an already-verified official PDF, optionally reusing a content-verified local copy. */
export async function fetchProspectPdf(url, {
  fetchImpl = globalThis.fetch,
  maxBytes = 120 * 1024 * 1024,
  allowUrl = () => false,
  cacheDir = process.env.PROSPECT_PDF_CACHE_DIR || null
} = {}) {
  if (typeof fetchImpl !== 'function' || !allowUrl(url)) throw new Error('Prospekt-PDF-Quelle ist nicht freigegeben.');
  const startedAt = Date.now();
  if (cacheDir) {
    const paths = cachePaths(cacheDir, url);
    try {
      const [bytes, metadataText] = await Promise.all([readFile(paths.dataPath), readFile(paths.metadataPath, 'utf8')]);
      const metadata = JSON.parse(metadataText);
      const hash = createHash('sha256').update(bytes).digest('hex');
      if (metadata.url === url && metadata.sha256 === hash && bytes.length <= maxBytes
          && new TextDecoder().decode(bytes.subarray(0, 5)) === '%PDF-') {
        return { bytes: new Uint8Array(bytes), cacheHit: true, sha256: hash, elapsedMs: Date.now() - startedAt };
      }
    } catch { /* stale or absent cache; fetch the verified source again */ }
  }
  const response = await fetchImpl(url, { signal: AbortSignal.timeout(90000), headers: { 'user-agent': 'Vorratskompass/1.0 (public prospect reader)' } });
  const resolvedUrl = response.url || url;
  if (!response.ok || !allowUrl(resolvedUrl)) throw new Error(`Prospekt-PDF antwortete mit HTTP ${response.status} oder leitete auf eine nicht freigegebene Quelle um.`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes.length < 5 || bytes.length > maxBytes || new TextDecoder().decode(bytes.subarray(0, 5)) !== '%PDF-') {
    throw new Error('Prospekt-PDF ist leer, überschreitet die erlaubte Größe oder besitzt keinen PDF-Kopf.');
  }
  const sha256 = createHash('sha256').update(bytes).digest('hex');
  if (cacheDir) {
    const paths = cachePaths(cacheDir, url);
    await mkdir(cacheDir, { recursive: true });
    const suffix = `${process.pid}-${Date.now()}`;
    const dataTemp = `${paths.dataPath}.${suffix}.tmp`;
    const metadataTemp = `${paths.metadataPath}.${suffix}.tmp`;
    try {
      await Promise.all([
        writeFile(dataTemp, bytes),
        writeFile(metadataTemp, JSON.stringify({ url, sha256, byteLength: bytes.length }))
      ]);
      await Promise.all([rename(dataTemp, paths.dataPath), rename(metadataTemp, paths.metadataPath)]);
    } finally {
      await Promise.all([rm(dataTemp, { force: true }), rm(metadataTemp, { force: true })]);
    }
  }
  return { bytes, cacheHit: false, sha256, elapsedMs: Date.now() - startedAt };
}

/** Shared PDF text extraction used by official prospect adapters. */
export async function readProspectPdfTextPages(pdfBytes, { maxBytes = 120 * 1024 * 1024 } = {}) {
  if (!(pdfBytes instanceof Uint8Array) || pdfBytes.length === 0 || pdfBytes.length > maxBytes) {
    throw new Error('Prospekt-PDF ist leer, ungültig oder überschreitet die erlaubte Größe.');
  }
  const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const document = await getDocument({ data: pdfBytes, verbosity: 0 }).promise;
  const pages = [];
  try {
    for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber += 1) {
      const page = await document.getPage(pageNumber);
      const viewport = page.getViewport({ scale: 1 });
      const content = await page.getTextContent();
      const items = content.items.filter((item) => typeof item.str === 'string' && item.str.trim())
        .map((item) => ({
          text: item.str.trim().replace(/\s+/g, ' '),
          x: Number(item.transform?.[4] ?? 0),
          y: Number(item.transform?.[5] ?? 0),
          width: Number(item.width ?? 0),
          height: Number(item.height ?? item.transform?.[3] ?? 0)
        }));
      pages.push({ pageNumber, width: viewport.width, height: viewport.height, items });
      page.cleanup();
    }
    return pages;
  } finally {
    await document.destroy();
  }
}
