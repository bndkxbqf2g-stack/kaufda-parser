import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {
  DISPATCH_REPOSITORY,
  DISPATCH_WORKFLOW,
  createAppJwt,
  findDispatchWorkflow,
  requestInstallationToken,
  dispatchWorkflow,
} from '../src/github-app-dispatcher.mjs';

function response(body, status = 200) {
  return { ok: status >= 200 && status < 300, status, async json() { return body; } };
}

test('createAppJwt erzeugt ein kurzlebiges RS256-JWT', () => {
  const { privateKey, publicKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
  const pem = privateKey.export({ type: 'pkcs8', format: 'pem' });
  const jwt = createAppJwt({ appId: '5982987', privateKey: pem, nowSeconds: 1_700_000_000 });
  const [header, payload, signature] = jwt.split('.');
  const claims = JSON.parse(Buffer.from(payload, 'base64url').toString());
  assert.deepEqual(JSON.parse(Buffer.from(header, 'base64url').toString()), { alg: 'RS256', typ: 'JWT' });
  assert.equal(claims.iss, '5982987');
  assert.equal(claims.iat, 1_699_999_940);
  assert.equal(claims.exp, 1_700_000_540);
  assert.equal(crypto.verify('RSA-SHA256', Buffer.from(`${header}.${payload}`), publicKey, Buffer.from(signature, 'base64url')), true);
});

test('requestInstallationToken nutzt die Installation', async () => {
  const calls = [];
  const token = await requestInstallationToken({
    jwt: 'jwt-value', installationId: '187263900', apiBase: 'https://api.test',
    fetchImpl: async (url, init) => { calls.push({ url, init }); return response({ token: 'installation-token' }); },
  });
  assert.equal(token, 'installation-token');
  assert.equal(calls[0].url, 'https://api.test/app/installations/187263900/access_tokens');
  assert.equal(calls[0].init.headers.Authorization, 'Bearer jwt-value');
});

test('requestInstallationToken gibt bei HTTP-Fehlern keine Tokenwerte aus', async () => {
  await assert.rejects(
    () => requestInstallationToken({ jwt: 'secret-jwt', installationId: '187263900', fetchImpl: async () => response({ message: 'Bad credentials' }, 401) }),
    error => error.message === 'Installationstoken fehlgeschlagen: Bad credentials' && !error.message.includes('secret-jwt'),
  );
});

test('findDispatchWorkflow prüft den festgelegten workflow_dispatch-Workflow', async () => {
  const calls = [];
  const workflow = await findDispatchWorkflow({
    token: 'token', apiBase: 'https://api.test',
    fetchImpl: async (url, init) => {
      calls.push({ url, init });
      if (url.includes('/actions/workflows?')) return response({ workflows: [{ id: 42, name: 'KaufDA', path: DISPATCH_WORKFLOW }] });
      return response({ content: Buffer.from('on:\n  workflow_dispatch:\n').toString('base64') });
    },
  });
  assert.deepEqual(workflow, { id: 42, path: DISPATCH_WORKFLOW, name: 'KaufDA' });
  assert.equal(calls.length, 2);
  await assert.rejects(() => findDispatchWorkflow({ token: 'token', repository: 'other/repo', fetchImpl: async () => response({}) }), /Nur/);
});

test('findDispatchWorkflow lehnt einen Workflow ohne workflow_dispatch ab', async () => {
  await assert.rejects(() => findDispatchWorkflow({
    token: 'token', apiBase: 'https://api.test',
    fetchImpl: async url => url.includes('/actions/workflows?')
      ? response({ workflows: [{ id: 42, path: DISPATCH_WORKFLOW }] })
      : response({ content: Buffer.from('on:\n  push:\n').toString('base64') }),
  }), /kein workflow_dispatch/);
});

test('dispatchWorkflow übergibt Eingaben und liefert Run-ID/URL', async () => {
  const calls = [];
  let clock = 1_700_000_000_000;
  const result = await dispatchWorkflow({
    token: 'token', workflow: { id: 42, path: DISPATCH_WORKFLOW }, ref: 'codex/offer-feed-unified',
    scope: 'all-check', targetDate: '2026-11-30', apiBase: 'https://api.test', pollIntervalMs: 0,
    now: () => clock, sleep: async () => { clock += 1; },
    fetchImpl: async (url, init) => {
      calls.push({ url, init });
      if (init?.method === 'POST') return response(null, 204);
      return response({ workflow_runs: [{ id: 123, head_branch: 'codex/offer-feed-unified', created_at: new Date(clock).toISOString(), html_url: 'https://github.com/run/123' }] });
    },
  });
  assert.deepEqual(result, { workflowId: 42, runId: 123, runUrl: 'https://github.com/run/123' });
  assert.deepEqual(JSON.parse(calls[0].init.body), { ref: 'codex/offer-feed-unified', inputs: { scope: 'all-check', target_date: '2026-11-30', capture_lidl_pdf: false } });
});

test('dispatchWorkflow verweigert nicht erlaubte Scopes und Workflows', async () => {
  await assert.rejects(() => dispatchWorkflow({ token: 'token', workflow: { id: 42, path: DISPATCH_WORKFLOW }, ref: 'main', scope: 'all' }), /scope=all-check/);
  await assert.rejects(() => dispatchWorkflow({ token: 'token', workflow: { id: 42, path: DISPATCH_WORKFLOW }, ref: 'main', scope: 'lidl' }), /scope=all-check/);
  await assert.rejects(() => dispatchWorkflow({ token: 'token', workflow: { id: 42, path: DISPATCH_WORKFLOW }, ref: 'main', scope: 'all-check', captureLidlPdf: true }), /scope=all-check/);
  await assert.rejects(() => dispatchWorkflow({ token: 'token', workflow: { id: 42, path: '.github/workflows/other.yml' }, ref: 'main' }), /Nicht erlaubter Workflow/);
});

test('dispatchWorkflow erlaubt ausschließlich den Lidl-Snapshot als nicht veröffentlichenden Einmarkt-Lauf', async () => {
  const calls = [];
  let clock = 1_700_000_000_000;
  await dispatchWorkflow({
    token: 'token', workflow: { id: 42, path: DISPATCH_WORKFLOW }, ref: 'codex/offer-feed-unified',
    scope: 'lidl', targetDate: '2026-12-05', captureLidlPdf: true,
    apiBase: 'https://api.test', pollIntervalMs: 0,
    now: () => clock, sleep: async () => { clock += 1; },
    fetchImpl: async (url, init) => {
      calls.push({ url, init });
      if (init?.method === 'POST') return response(null, 204);
      return response({ workflow_runs: [{ id: 124, head_branch: 'codex/offer-feed-unified', created_at: new Date(clock).toISOString(), html_url: 'https://github.com/run/124' }] });
    },
  });
  assert.deepEqual(JSON.parse(calls[0].init.body), {
    ref: 'codex/offer-feed-unified',
    inputs: { scope: 'lidl', target_date: '2026-12-05', capture_lidl_pdf: true },
  });
});

test('dispatchWorkflow meldet einen fehlgeschlagenen Dispatch ohne Geheimnisse', async () => {
  await assert.rejects(() => dispatchWorkflow({
    token: 'secret-installation-token', workflow: { id: 42, path: DISPATCH_WORKFLOW }, ref: 'main', apiBase: 'https://api.test',
    fetchImpl: async () => response({ message: 'Resource not accessible by integration' }, 403),
  }), error => error.message.includes('Workflow-Start fehlgeschlagen') && !error.message.includes('secret-installation-token'));
});

assert.equal(DISPATCH_REPOSITORY, 'bndkxbqf2g-stack/kaufda-parser');


test('dispatchWorkflow legt bei aktiviertem Reporter einen Check-Run an', async () => {
  let clock = 1_700_000_000_000;
  const result = await dispatchWorkflow({
    token: 'token',
    workflow: { id: 42, path: DISPATCH_WORKFLOW },
    ref: 'codex/offer-feed-unified',
    scope: 'all-check',
    targetDate: '2026-11-30',
    checkName: 'KaufDA all-check',
    apiBase: 'https://api.test',
    pollIntervalMs: 0,
    now: () => clock,
    sleep: async () => { clock += 1; },
    fetchImpl: async (url, init) => {
      if (url.endsWith('/dispatches')) return response(null, 204);
      if (url.includes('/runs?')) {
        return response({
          workflow_runs: [{
            id: 123,
            head_branch: 'codex/offer-feed-unified',
            head_sha: 'abc123',
            created_at: new Date(clock).toISOString(),
            html_url: 'https://github.com/run/123',
          }],
        });
      }
      if (url.includes('/check-runs?')) return response({ check_runs: [] });
      if (url.endsWith('/check-runs')) return response({ id: 77, status: 'in_progress' });
      throw new Error('unerwarteter Testaufruf: ' + url);
    },
  });
  assert.deepEqual(result, {
    workflowId: 42,
    runId: 123,
    runUrl: 'https://github.com/run/123',
    checkRunId: 77,
  });
});
