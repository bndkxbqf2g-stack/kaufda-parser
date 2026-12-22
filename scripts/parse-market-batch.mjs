import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const marketKeys = JSON.parse(process.env.MARKET_KEYS ?? '[]');
const targetDate = process.env.TARGET_DATE ?? '';
const cacheDir = process.env.PROSPECT_PDF_CACHE_DIR;
if (!Array.isArray(marketKeys) || marketKeys.length === 0 || marketKeys.some((key) => typeof key !== 'string')) {
  throw new Error('MARKET_KEYS muss ein nichtleeres JSON-Array von Marktschlüsseln sein.');
}
if (!cacheDir) throw new Error('PROSPECT_PDF_CACHE_DIR fehlt.');

const batchArtifacts = [
  ...marketKeys.flatMap((marketKey) => [
    `generated/parts/${marketKey}.json`,
    `generated/verified-parts/${marketKey}.json`,
    `generated/diagnostics/${marketKey}.json`,
    `generated/diagnostics/${marketKey}.log`,
    `generated/diagnostics/${marketKey}.exit-code`
  ]),
  'generated/diagnostics/market-batch-summary.json'
];
const existingArtifacts = batchArtifacts.filter((filePath) => fs.existsSync(filePath));
if (existingArtifacts.length > 0) {
  throw new Error(`Vorhandene Batch-Artefakte werden nicht überschrieben; starte in einem leeren Ausgabeverzeichnis: ${existingArtifacts.join(', ')}`);
}

const directories = ['generated/parts', 'generated/verified-parts', 'generated/diagnostics'];
for (const directory of directories) fs.mkdirSync(directory, { recursive: true });

function runNode(args, { logPath, append = false, env = process.env } = {}) {
  return new Promise((resolve) => {
    const fd = fs.openSync(logPath, append ? 'a' : 'w');
    const child = spawn(process.execPath, args, { env, stdio: ['ignore', fd, fd] });
    fs.closeSync(fd);
    let settled = false;
    const finish = (code, signal, error = null) => {
      if (settled) return;
      settled = true;
      resolve({ code: Number.isInteger(code) ? code : 1, signal, error: error?.message ?? null });
    };
    child.once('error', (error) => finish(1, null, error));
    child.once('close', (code, signal) => finish(code, signal));
  });
}

function dateArgs() {
  return targetDate ? ['--date', targetDate] : [];
}

function timestamp() {
  return new Date().toISOString();
}

const runStartedAt = timestamp();
const startedMs = performance.now();
console.log(`MARKET_BATCH_START ${runStartedAt} markets=${marketKeys.length}`);

const checks = await Promise.all(marketKeys.map(async (marketKey) => {
  const logPath = `generated/diagnostics/${marketKey}.log`;
  const marketStartedAt = timestamp();
  console.log(`MARKET_PARSE_START ${marketStartedAt} market=${marketKey}`);
  const result = await runNode([
    'src/cli.mjs', 'parse', '--config', 'kaufda-parser.config.json', '--market', marketKey,
    '--review-limit', '5000', ...dateArgs(), '--output', `generated/parts/${marketKey}.json`
  ], {
    logPath,
    env: { ...process.env, PROSPECT_PDF_CACHE_DIR: cacheDir }
  });
  const finishedAt = timestamp();
  fs.writeFileSync(`generated/diagnostics/${marketKey}.exit-code`, `${result.code}\n`);
  console.log(`MARKET_PARSE_END ${finishedAt} market=${marketKey} exit=${result.code}`);
  const parsed = { marketKey, logPath, startedAt: marketStartedAt, finishedAt, ...result };
  let verify = { code: 1, signal: null, error: 'Parser hat keine Ergebnisdatei erzeugt.' };
  const outputPath = `generated/parts/${marketKey}.json`;
  if (parsed.code === 0 && fs.existsSync(outputPath)) {
    verify = await runNode([
      'src/cli.mjs', 'verify', '--config', 'kaufda-parser.config.json', ...dateArgs(),
      '--allow-empty', '--input', outputPath
    ], { logPath: parsed.logPath, append: true });
  }
  const hasResult = fs.existsSync(outputPath);
  const diagnostic = hasResult
    ? {
        type: 'market-diagnostic', marketKey: parsed.marketKey, targetDate, exitCode: parsed.code,
        verifyExitCode: verify.code, verifyError: verify.error,
        result: JSON.parse(fs.readFileSync(outputPath, 'utf8'))
      }
    : {
        type: 'market-diagnostic', marketKey: parsed.marketKey, targetDate, exitCode: parsed.code,
        verifyExitCode: verify.code, verifyError: verify.error, status: 'failed',
        errorLog: fs.existsSync(parsed.logPath) ? fs.readFileSync(parsed.logPath, 'utf8') : ''
      };
  const diagnosticPath = `generated/diagnostics/${marketKey}.json`;
  fs.writeFileSync(diagnosticPath, `${JSON.stringify(diagnostic, null, 2)}\n`);
  if (parsed.code === 0 && verify.code === 0 && hasResult) {
    fs.copyFileSync(outputPath, `generated/verified-parts/${marketKey}.json`);
  }
  return { ...parsed, verifyExitCode: verify.code, verifyError: verify.error, hasResult };
}));

const endedAt = timestamp();
const durationMs = Math.round(performance.now() - startedMs);
const summary = { type: 'market-batch-summary', runStartedAt, endedAt, durationMs, results: checks.map(({ marketKey, startedAt, finishedAt, code, verifyExitCode, hasResult }) => ({ marketKey, startedAt, finishedAt, parseExitCode: code, verifyExitCode, hasResult })) };
fs.writeFileSync('generated/diagnostics/market-batch-summary.json', `${JSON.stringify(summary, null, 2)}\n`);
console.log(`MARKET_BATCH_END ${endedAt} durationMs=${durationMs} parseOk=${checks.filter((item) => item.code === 0).length}/${marketKeys.length} verifyOk=${checks.filter((item) => item.verifyExitCode === 0).length}/${marketKeys.length}`);

const lidl = checks.find((item) => item.marketKey === 'Lidl-Zellingen');
if (process.env.GITHUB_OUTPUT && lidl) {
  fs.appendFileSync(process.env.GITHUB_OUTPUT, `lidl_parse_success=${lidl.code === 0 && lidl.verifyExitCode === 0}\n`);
}
if (process.env.GITHUB_STEP_SUMMARY) {
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## Markt-Batch\n\n- Marktphase ab erster Parser-Startmarke: ${durationMs} ms\n- Parser erfolgreich: ${checks.filter((item) => item.code === 0).length}/${marketKeys.length}\n- Marktverträge erfolgreich: ${checks.filter((item) => item.verifyExitCode === 0).length}/${marketKeys.length}\n\n| Markt | Parse | Verify |\n| --- | ---: | ---: |\n${checks.map((item) => `| ${item.marketKey} | ${item.code} | ${item.verifyExitCode} |`).join('\n')}\n`);
}

if (checks.some((item) => item.code !== 0 || item.verifyExitCode !== 0)) process.exitCode = 1;

