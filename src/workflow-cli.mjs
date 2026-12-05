import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';

const REQUIRED_DOCS = ['AGENTS.md', 'README.md', 'HANDOFF.md', 'WORK_IMPORT_STATUS.md'];
const ACCEPTANCE_DOC = 'manual-audit/acceptance-2026-11-30.md';

function git(args, cwd = process.cwd()) {
  try {
    return execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return null;
  }
}

function output(value) {
  console.log(JSON.stringify(value, null, 2));
}

async function fileInfo(root, relative) {
  const file = path.resolve(root, relative);
  try {
    const data = await fs.readFile(file);
    const text = data.toString('utf8');
    return {
      path: relative,
      exists: true,
      bytes: data.byteLength,
      lines: text === '' ? 0 : text.split('\n').length - (text.endsWith('\n') ? 1 : 0),
      finalNewline: text.endsWith('\n'),
      sha256: crypto.createHash('sha256').update(data).digest('hex'),
    };
  } catch (error) {
    return { path: relative, exists: false, error: error.code || 'read-failed' };
  }
}

async function repositoryStatus(options = {}) {
  const root = git(['rev-parse', '--show-toplevel']) || process.cwd();
  const configPath = options.config || 'kaufda-parser.config.json';
  const configInfo = await fileInfo(root, configPath);
  let marketCount = null;
  if (configInfo.exists) {
    try { marketCount = JSON.parse(await fs.readFile(path.join(root, configPath), 'utf8')).markets?.length ?? null; } catch { /* doctor reports invalid JSON */ }
  }
  const documents = await Promise.all([...REQUIRED_DOCS, ACCEPTANCE_DOC].map(file => fileInfo(root, file)));
  const feed = await fileInfo(root, 'generated/offers.json');
  return {
    command: 'status',
    repository: root,
    branch: git(['branch', '--show-current'], root),
    commit: git(['rev-parse', 'HEAD'], root),
    dirty: Boolean(git(['status', '--porcelain'], root)),
    config: { path: configPath, ...configInfo, marketCount },
    documents,
    historicalFeed: feed,
  };
}

export async function runStatus(options = {}) {
  output(await repositoryStatus(options));
}

export async function runDoctor(options = {}) {
  const status = await repositoryStatus(options);
  const errors = [];
  const warnings = [];
  if (!status.commit) errors.push('Kein Git-Repository oder kein Commit gefunden.');
  if (!status.config.exists) errors.push(`Konfiguration fehlt: ${status.config.path}`);
  if (status.config.exists && status.config.marketCount == null) errors.push('Konfiguration ist kein gültiges JSON mit markets-Liste.');
  for (const doc of status.documents.filter(item => REQUIRED_DOCS.includes(item.path))) {
    if (!doc.exists) errors.push(`Dokument fehlt: ${doc.path}`);
    else if (!doc.finalNewline) warnings.push(`Dokument endet ohne Zeilenumbruch: ${doc.path}`);
  }
  if (!status.historicalFeed.exists) warnings.push('Historischer Feed fehlt; es wird nichts veröffentlicht.');
  if (!git(['ls-files', '*.pem', '.env'], status.repository)) warnings.push('Keine geprüften Secret-Dateien im Git-Index gefunden.');
  output({ command: 'doctor', valid: errors.length === 0, errors, warnings, status });
}

export async function runDocsVerify(options = {}) {
  const files = options.file ? [options.file] : [...REQUIRED_DOCS, ACCEPTANCE_DOC];
  const root = process.cwd();
  const results = await Promise.all(files.map(file => fileInfo(root, file)));
  const errors = results.filter(item => !item.exists).map(item => `${item.path}: ${item.error}`);
  output({ command: 'docs verify', valid: errors.length === 0, files: results, errors });
}

export async function runAppendStatus(options = {}) {
  const message = String(options.message || '').trim();
  if (!message) throw new Error('docs append-status benötigt --message.');
  const root = process.cwd();
  const branch = git(['branch', '--show-current'], root) || 'unknown';
  const commit = git(['rev-parse', 'HEAD'], root) || 'unknown';
  const event = String(options.event || 'status');
  const id = crypto.createHash('sha256').update(JSON.stringify({ branch, commit, event, message })).digest('hex').slice(0, 16);
  const directory = path.resolve(root, options['events-dir'] || 'manual-audit/events');
  const relative = path.relative(root, directory);
  if (relative.startsWith('..') || path.isAbsolute(relative)) throw new Error('events-dir muss innerhalb des Repositorys liegen.');
  const file = path.join(directory, `${id}.json`);
  const record = { version: 1, id, event, message, branch, commit, recordedAt: options.timestamp || new Date().toISOString() };
  let existing = false;
  try { await fs.access(file); existing = true; } catch { /* new event */ }
  const write = options.write === true || options.write === 'true';
  if (write && !existing) {
    await fs.mkdir(directory, { recursive: true });
    try { await fs.writeFile(file, `${JSON.stringify(record, null, 2)}\n`, { encoding: 'utf8', flag: 'wx' }); } catch (error) {
      if (error.code !== 'EEXIST') throw error;
      existing = true;
    }
  }
  output({ command: 'docs append-status', dryRun: !write, id, file: path.relative(root, file), idempotent: existing, record });
}

export async function runAuditPage(options = {}) {
  const file = options.file || ACCEPTANCE_DOC;
  const page = Number(options.page);
  if (!Number.isInteger(page) || page < 1) throw new Error('audit page benötigt eine positive --page.');
  const text = await fs.readFile(file, 'utf8');
  const lines = text.split('\n').map((line, index) => ({ line: index + 1, text: line })).filter(item =>
    new RegExp(`(?:page|seite|pdfPage|sourcePage)\\s*[^0-9]{0,24}${page}(?:\\D|$)`, 'i').test(item.text));
  output({ command: 'audit page', file, page, matches: lines, matchCount: lines.length });
}

export async function runCiDiagnose(options = {}) {
  const input = options.input;
  if (!input) {
    output({ command: 'ci diagnose', available: false, reason: 'Keine lokale Run-Snapshot-Datei angegeben; es wird kein Netzwerkabruf und kein Neustart ausgeführt.' });
    return;
  }
  const snapshot = JSON.parse(await fs.readFile(input, 'utf8'));
  output({
    command: 'ci diagnose',
    available: true,
    run: { id: snapshot.id ?? null, url: snapshot.html_url ?? snapshot.url ?? null, status: snapshot.status ?? null, conclusion: snapshot.conclusion ?? null, headSha: snapshot.head_sha ?? null },
    artifacts: Array.isArray(snapshot.artifacts) ? snapshot.artifacts.map(item => ({ name: item.name, expired: item.expired, url: item.archive_download_url ?? item.url ?? null })) : [],
    diagnosis: snapshot.conclusion === 'success' ? 'success' : snapshot.conclusion ? 'failed-or-cancelled' : 'in-progress-or-unknown',
  });
}

export async function runAllCheck(options = {}) {
  const ref = options.ref || 'codex/offer-feed-unified';
  const targetDate = options['target-date'] || '';
  const request = { command: 'all-check', dispatcher: 'scripts/dispatch-github-app.mjs', ref, scope: 'all-check', targetDate };
  if (!options.dispatch) { output({ ...request, dryRun: true }); return; }
  const { dispatchWithApp } = await import('./github-app-dispatcher.mjs');
  const result = await dispatchWithApp({
    appId: process.env.GITHUB_APP_ID,
    installationId: process.env.GITHUB_APP_INSTALLATION_ID,
    privateKey: process.env.GITHUB_APP_PRIVATE_KEY,
    ref, scope: 'all-check', targetDate, checkName: options['check-name'] || 'KaufDA all-check',
  });
  output({ ...request, dryRun: false, result });
}

export async function runWorkflowCommand(command, options = {}) {
  if (command === 'status') { await runStatus(options); return true; }
  if (command === 'doctor') { await runDoctor(options); return true; }
  if (command === 'ci' && options._[1] === 'diagnose') { await runCiDiagnose(options); return true; }
  if (command === 'audit' && options._[1] === 'page') { await runAuditPage(options); return true; }
  if (command === 'docs' && options._[1] === 'verify') { await runDocsVerify(options); return true; }
  if (command === 'docs' && options._[1] === 'append-status') { await runAppendStatus(options); return true; }
  if (command === 'all-check') { await runAllCheck(options); return true; }
  return false;
}
