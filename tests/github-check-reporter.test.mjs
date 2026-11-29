import test from 'node:test';
import assert from 'node:assert/strict';
import {
  checkConclusionFromWorkflow,
  checkStatusFromWorkflow,
  createOrUpdateCheckRun,
} from '../src/github-check-reporter.mjs';

function response(body, status = 200) {
  return {
    ok: status >= 200 && status < 300,
    status,
    async json() { return body; },
  };
}

test('übersetzt Workflowstatus und Conclusions sicher', () => {
  assert.equal(checkStatusFromWorkflow('queued'), 'in_progress');
  assert.equal(checkStatusFromWorkflow('in_progress'), 'in_progress');
  assert.equal(checkStatusFromWorkflow('completed'), 'completed');
  assert.equal(checkConclusionFromWorkflow('success'), 'success');
  assert.equal(checkConclusionFromWorkflow('timed_out'), 'timed_out');
  assert.equal(checkConclusionFromWorkflow('unbekannt'), 'failure');
  assert.equal(checkConclusionFromWorkflow(''), undefined);
});

test('erstellt einen Check-Run mit externer Run-ID', async () => {
  const calls = [];
  const result = await createOrUpdateCheckRun({
    token: 'token',
    repository: 'bndkxbqf2g-stack/kaufda-parser',
    headSha: 'abc123',
    name: 'KaufDA all-check',
    externalId: '123',
    status: 'in_progress',
    detailsUrl: 'https://github.com/run/123',
    output: { title: 'läuft', summary: 'gestartet' },
    apiBase: 'https://api.test',
    fetchImpl: async (url, init) => {
      calls.push({ url, init });
      if (init?.method === 'POST') return response({ id: 55, status: 'in_progress' });
      return response({ check_runs: [] });
    },
  });
  assert.equal(result.id, 55);
  assert.equal(calls.length, 2);
  assert.match(calls[0].url, /check-runs/);
  assert.equal(JSON.parse(calls[1].init.body).external_id, '123');
  assert.equal(JSON.parse(calls[1].init.body).status, 'in_progress');
});

test('aktualisiert einen vorhandenen Check-Run statt einen zweiten anzulegen', async () => {
  const calls = [];
  const result = await createOrUpdateCheckRun({
    token: 'token',
    repository: 'bndkxbqf2g-stack/kaufda-parser',
    headSha: 'abc123',
    name: 'KaufDA all-check',
    externalId: '123',
    status: 'completed',
    conclusion: 'failure',
    detailsUrl: 'https://github.com/run/123',
    output: { title: 'fehlgeschlagen', summary: 'fertig' },
    apiBase: 'https://api.test',
    fetchImpl: async (url, init) => {
      calls.push({ url, init });
      if (init?.method === 'PATCH') return response({ id: 55, status: 'completed', conclusion: 'failure' });
      return response({ check_runs: [{ id: 55, external_id: '123' }] });
    },
  });
  assert.equal(result.conclusion, 'failure');
  assert.equal(calls.length, 2);
  assert.match(calls[1].url, /check-runs\/55$/);
  assert.equal(JSON.parse(calls[1].init.body).conclusion, 'failure');
});

test('gibt Geheimnisse nicht in APIfehlern aus', async () => {
  await assert.rejects(
    () => createOrUpdateCheckRun({
      token: 'secret-token',
      repository: 'bndkxbqf2g-stack/kaufda-parser',
      headSha: 'abc123',
      name: 'KaufDA all-check',
      status: 'in_progress',
      apiBase: 'https://api.test',
      fetchImpl: async () => response({ message: 'Checks: write fehlt' }, 403),
    }),
    error => error.message.includes('Checks: write fehlt') && !error.message.includes('secret-token'),
  );
});
