import crypto from 'node:crypto';
import { createOrUpdateCheckRun } from './github-check-reporter.mjs';

export const DISPATCH_REPOSITORY = 'bndkxbqf2g-stack/kaufda-parser';
export const DISPATCH_WORKFLOW = '.github/workflows/kaufda-offers.yml';
export const GITHUB_API = 'https://api.github.com';

function requireValue(value, name) {
  if (!value) throw new Error(`${name} fehlt.`);
  return value;
}

function apiHeaders(authorization) {
  return {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'kaufda-parser-github-app-dispatcher',
    ...(authorization ? { Authorization: authorization } : {}),
  };
}

async function readJson(response, context) {
  let body = null;
  try { body = await response.json(); } catch { /* Do not expose response bodies. */ }
  if (!response.ok) {
    const message = body && typeof body.message === 'string' ? body.message : `HTTP ${response.status}`;
    throw new Error(`${context} fehlgeschlagen: ${message}`);
  }
  return body;
}

export function createAppJwt({ appId, privateKey, nowSeconds = Math.floor(Date.now() / 1000) }) {
  requireValue(appId, 'GITHUB_APP_ID');
  requireValue(privateKey, 'GITHUB_APP_PRIVATE_KEY');
  const header = { alg: 'RS256', typ: 'JWT' };
  const payload = { iat: nowSeconds - 60, exp: nowSeconds + 540, iss: String(appId) };
  const encode = value => Buffer.from(JSON.stringify(value)).toString('base64url');
  const unsigned = `${encode(header)}.${encode(payload)}`;
  const signer = crypto.createSign('RSA-SHA256');
  signer.update(unsigned);
  signer.end();
  const pem = String(privateKey).replace(/\\n/g, '\n');
  return `${unsigned}.${signer.sign(pem, 'base64url')}`;
}

export async function requestInstallationToken({ jwt, installationId, fetchImpl = globalThis.fetch, apiBase = GITHUB_API }) {
  requireValue(jwt, 'App-JWT');
  requireValue(installationId, 'GITHUB_APP_INSTALLATION_ID');
  const response = await fetchImpl(
    `${apiBase}/app/installations/${encodeURIComponent(installationId)}/access_tokens`,
    { method: 'POST', headers: apiHeaders(`Bearer ${jwt}`) },
  );
  const body = await readJson(response, 'Installationstoken');
  return requireValue(body?.token, 'Installationstoken');
}

function repositoryParts(repository) {
  const [owner, repo, ...rest] = repository.split('/');
  if (!owner || !repo || rest.length || repository !== DISPATCH_REPOSITORY) {
    throw new Error(`Nur ${DISPATCH_REPOSITORY} ist für diesen Dispatcher erlaubt.`);
  }
  return { owner, repo };
}

export async function findDispatchWorkflow({
  token,
  repository = DISPATCH_REPOSITORY,
  workflowPath = DISPATCH_WORKFLOW,
  fetchImpl = globalThis.fetch,
  apiBase = GITHUB_API,
}) {
  const { owner, repo } = repositoryParts(repository);
  if (workflowPath !== DISPATCH_WORKFLOW) throw new Error('Nicht erlaubter Workflow.');
  const workflowsResponse = await fetchImpl(
    `${apiBase}/repos/${owner}/${repo}/actions/workflows?per_page=100`,
    { headers: apiHeaders(`Bearer ${requireValue(token, 'Installationstoken')}`) },
  );
  const workflows = await readJson(workflowsResponse, 'Workflow-Ermittlung');
  const workflow = workflows?.workflows?.find(item => item.path === workflowPath);
  if (!workflow) throw new Error(`Workflow ${workflowPath} nicht gefunden.`);

  const contentResponse = await fetchImpl(
    `${apiBase}/repos/${owner}/${repo}/contents/${workflowPath}`,
    { headers: apiHeaders(`Bearer ${token}`) },
  );
  const content = await readJson(contentResponse, 'Workflow-Prüfung');
  const source = Buffer.from(content?.content || '', 'base64').toString('utf8');
  if (!/^\s*workflow_dispatch\s*:/m.test(source)) {
    throw new Error(`Workflow ${workflowPath} unterstützt kein workflow_dispatch.`);
  }
  return { id: workflow.id, path: workflow.path, name: workflow.name };
}

function validateInputs({ ref, scope, targetDate, captureLidlPdf = false }) {
  requireValue(ref, 'Branch');
  const allCheck = scope === 'all-check' && captureLidlPdf === false;
  const lidlSourceAudit = scope === 'lidl' && captureLidlPdf === true;
  if (!allCheck && !lidlSourceAudit) {
    throw new Error('Erlaubt sind nur scope=all-check ohne PDF-Snapshot oder scope=lidl mit aktiviertem PDF-Audit.');
  }
  if (targetDate !== undefined && targetDate !== '' && !/^\d{4}-\d{2}-\d{2}$/.test(targetDate)) {
    throw new Error('target_date muss YYYY-MM-DD entsprechen.');
  }
}

export async function dispatchWorkflow({
  token,
  workflow,
  ref,
  scope = 'all-check',
  targetDate = '',
  captureLidlPdf = false,
  checkName = '',
  repository = DISPATCH_REPOSITORY,
  fetchImpl = globalThis.fetch,
  apiBase = GITHUB_API,
  pollTimeoutMs = 30000,
  pollIntervalMs = 1000,
  sleep = ms => new Promise(resolve => setTimeout(resolve, ms)),
  now = () => Date.now(),
}) {
  validateInputs({ ref, scope, targetDate, captureLidlPdf });
  const { owner, repo } = repositoryParts(repository);
  if (!workflow || workflow.path !== DISPATCH_WORKFLOW || !workflow.id) throw new Error('Nicht erlaubter Workflow.');
  const startedAt = now();
  const dispatchResponse = await fetchImpl(
    `${apiBase}/repos/${owner}/${repo}/actions/workflows/${workflow.id}/dispatches`,
    {
      method: 'POST',
      headers: { ...apiHeaders(`Bearer ${requireValue(token, 'Installationstoken')}`), 'Content-Type': 'application/json' },
      body: JSON.stringify({ ref, inputs: { scope, target_date: targetDate, capture_lidl_pdf: captureLidlPdf } }),
    },
  );
  if (!dispatchResponse.ok) await readJson(dispatchResponse, 'Workflow-Start');

  const deadline = startedAt + pollTimeoutMs;
  while (now() <= deadline) {
    const runsResponse = await fetchImpl(
      `${apiBase}/repos/${owner}/${repo}/actions/workflows/${workflow.id}/runs?event=workflow_dispatch&branch=${encodeURIComponent(ref)}&per_page=20`,
      { headers: apiHeaders(`Bearer ${token}`) },
    );
    const runs = await readJson(runsResponse, 'Run-Ermittlung');
    const run = runs?.workflow_runs?.find(item => item.head_branch === ref && Date.parse(item.created_at || '') >= startedAt - 5000);
    if (run) {
      const result = { workflowId: workflow.id, runId: run.id, runUrl: run.html_url };
      if (checkName) {
        const check = await createOrUpdateCheckRun({
          token,
          repository,
          headSha: requireValue(run.head_sha, 'Run-Commit'),
          name: checkName,
          externalId: String(run.id),
          status: 'in_progress',
          detailsUrl: run.html_url,
          output: {
            title: 'All-check gestartet',
            summary: 'Workflow-Run #' + run.id + ' wurde über die GitHub-App gestartet.',
          },
          fetchImpl,
          apiBase,
        });
        result.checkRunId = check.id;
      }
      return result;
    }
    await sleep(pollIntervalMs);
  }
  throw new Error('Workflow wurde akzeptiert, aber innerhalb des Zeitlimits keine Run-ID gefunden.');
}

export async function dispatchWithApp({ appId, installationId, privateKey, ref, scope = 'all-check', targetDate = '', captureLidlPdf = false, fetchImpl = globalThis.fetch, ...options }) {
  const jwt = createAppJwt({ appId, privateKey });
  const token = await requestInstallationToken({ jwt, installationId, fetchImpl, apiBase: options.apiBase });
  const workflow = await findDispatchWorkflow({ token, fetchImpl, apiBase: options.apiBase });
  return dispatchWorkflow({ token, workflow, ref, scope, targetDate, captureLidlPdf, checkName, fetchImpl, ...options });
}
