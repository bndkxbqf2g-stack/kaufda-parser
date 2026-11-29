import { GITHUB_API } from './github-app-dispatcher.mjs';

const VALID_CONCLUSIONS = new Set([
  'action_required', 'cancelled', 'failure', 'neutral',
  'success', 'skipped', 'stale', 'timed_out',
]);

function requireValue(value, name) {
  if (!value) throw new Error(name + ' fehlt.');
  return value;
}

function repositoryParts(repository) {
  const parts = String(repository).split('/');
  if (parts.length !== 2 || !parts[0] || !parts[1]) {
    throw new Error('repository muss owner/name entsprechen.');
  }
  return { owner: parts[0], repo: parts[1] };
}

function headers(token) {
  return {
    Accept: 'application/vnd.github+json',
    Authorization: 'Bearer ' + requireValue(token, 'GitHub-Token'),
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'kaufda-parser-check-reporter',
  };
}

async function readJson(response, context) {
  let body = null;
  try { body = await response.json(); } catch { /* 204 responses may be empty. */ }
  if (!response.ok) {
    const message = body && typeof body.message === 'string' ? body.message : 'HTTP ' + response.status;
    throw new Error(context + ' fehlgeschlagen: ' + message);
  }
  return body;
}

export function checkStatusFromWorkflow(status) {
  return status === 'completed' ? 'completed' : 'in_progress';
}

export function checkConclusionFromWorkflow(conclusion) {
  if (!conclusion) return undefined;
  return VALID_CONCLUSIONS.has(conclusion) ? conclusion : 'failure';
}

export async function createOrUpdateCheckRun({
  token,
  repository,
  headSha,
  name,
  externalId,
  status,
  conclusion,
  detailsUrl,
  output,
  fetchImpl = globalThis.fetch,
  apiBase = GITHUB_API,
}) {
  const { owner, repo } = repositoryParts(repository);
  requireValue(headSha, 'headSha');
  requireValue(name, 'Check-Name');
  if (!['queued', 'in_progress', 'completed'].includes(status)) {
    throw new Error('Ungültiger Check-Status.');
  }
  const normalizedConclusion = status === 'completed'
    ? checkConclusionFromWorkflow(conclusion)
    : undefined;
  if (status === 'completed' && !normalizedConclusion) {
    throw new Error('Ein abgeschlossener Check benötigt eine Conclusion.');
  }

  const baseUrl = apiBase + '/repos/' + owner + '/' + repo;
  const listUrl = baseUrl + '/commits/' + encodeURIComponent(headSha)
    + '/check-runs?check_name=' + encodeURIComponent(name) + '&per_page=100';
  const existingRuns = await readJson(
    await fetchImpl(listUrl, { headers: headers(token) }),
    'Check-Ermittlung',
  );
  const existing = (existingRuns && existingRuns.check_runs || []).find(run =>
    (externalId && String(run.external_id) === String(externalId))
    || (detailsUrl && run.details_url === detailsUrl)
  );

  const payload = {
    name,
    head_sha: headSha,
    status,
    ...(normalizedConclusion ? { conclusion: normalizedConclusion } : {}),
    ...(externalId ? { external_id: String(externalId) } : {}),
    ...(detailsUrl ? { details_url: detailsUrl } : {}),
    ...(output ? { output } : {}),
  };
  const url = existing
    ? baseUrl + '/check-runs/' + existing.id
    : baseUrl + '/check-runs';
  const method = existing ? 'PATCH' : 'POST';
  return readJson(await fetchImpl(url, {
    method,
    headers: { ...headers(token), 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }), existing ? 'Check-Aktualisierung' : 'Check-Erstellung');
}
