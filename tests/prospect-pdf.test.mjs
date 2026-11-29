import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fetchProspectPdf } from '../src/prospect-pdf.mjs';

test('official prospect PDF cache reuses only byte-verified files for the same source URL', async () => {
  const cacheDir = await mkdtemp(path.join(os.tmpdir(), 'prospect-pdf-'));
  const url = 'https://assets.leaflets.schwarz/issue/123/file.pdf';
  const bytes = new TextEncoder().encode('%PDF-1.7\nfixture');
  let fetchCount = 0;
  const fetchImpl = async () => {
    fetchCount += 1;
    return new Response(bytes, { status: 200, headers: { 'content-type': 'application/pdf' } });
  };
  try {
    const first = await fetchProspectPdf(url, { cacheDir, fetchImpl, allowUrl: (value) => value.startsWith('https://assets.leaflets.schwarz/') });
    const second = await fetchProspectPdf(url, { cacheDir, fetchImpl, allowUrl: (value) => value.startsWith('https://assets.leaflets.schwarz/') });
    assert.equal(first.cacheHit, false);
    assert.equal(second.cacheHit, true);
    assert.equal(first.sha256, second.sha256);
    assert.equal(fetchCount, 1);
  } finally {
    await rm(cacheDir, { recursive: true, force: true });
  }
});

test('prospect PDF cache rejects unapproved redirects and malformed PDF bytes', async () => {
  const url = 'https://assets.leaflets.schwarz/issue/123/file.pdf';
  await assert.rejects(fetchProspectPdf(url, {
    fetchImpl: async () => ({ ok: true, status: 200, url: 'https://evil.test/file.pdf', arrayBuffer: async () => new TextEncoder().encode('%PDF-1.7').buffer }),
    allowUrl: (value) => value === url
  }), /nicht freigegebene Quelle/);
  await assert.rejects(fetchProspectPdf(url, {
    fetchImpl: async () => ({ ok: true, status: 200, url, arrayBuffer: async () => new TextEncoder().encode('not a PDF').buffer }),
    allowUrl: (value) => value === url
  }), /PDF-Kopf/);
});
