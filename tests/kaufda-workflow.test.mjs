import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';

const workflow = await fs.readFile(new URL('../.github/workflows/kaufda-offers.yml', import.meta.url), 'utf8');

function jobBlock(name, nextName = null) {
  const start = workflow.indexOf(`  ${name}:`);
  assert.notEqual(start, -1, `workflow job ${name} exists`);
  const end = nextName == null ? workflow.length : workflow.indexOf(`  ${nextName}:`, start + 1);
  if (nextName != null) assert.notEqual(end, -1, `workflow job ${nextName} follows ${name}`);
  return workflow.slice(start, end);
}

test('Paralleler Markt-Batch läuft parallel zur Prüfung und Publish bleibt durch Tests gesperrt', () => {
  const market = jobBlock('parse-market', 'parser-review-report');
  const publish = jobBlock('publish');
  assert.match(market, /needs:\s*\[select-markets\]/);
  assert.doesNotMatch(market, /matrix:/);
  assert.match(market, /MARKET_KEYS:\s*\$\{\{ needs\.select-markets\.outputs\.market_keys \}\}/);
  assert.match(market, /run: node scripts\/parse-market-batch\.mjs/);
  assert.match(publish, /needs:\s*\[verify-feed, parser-review-report, test-and-validate, select-markets\]/);
  assert.match(publish, /assertFeedPublishable/);
  const gateIndex = publish.indexOf('assertFeedPublishable');
  const replaceIndex = publish.indexOf('mv generated/offers.next.json generated/offers.json');
  const pushIndex = publish.indexOf('git push');
  assert.ok(gateIndex >= 0 && gateIndex < replaceIndex, 'publication guard runs before the feed file is replaced');
  assert.ok(replaceIndex < pushIndex, 'the repository push follows the guarded file replacement');
});

test('Marktjobs unterstützen reproduzierbare Warm- und Kaltläufe ohne Cache-Löschung', () => {
  const market = jobBlock('parse-market', 'parser-review-report');
  assert.match(workflow, /cache_mode:\s*\n\s*description:.*Warm.*cold.*\n\s*type: choice/);
  assert.match(workflow, /default: warm/);
  assert.match(market, /cache:\s*\$\{\{ inputs\.cache_mode != 'cold' && 'npm' \|\| '' \}\}/);
  assert.match(market, /path:\s*~\/\.cache\/ms-playwright/);
  assert.equal((market.match(/if: inputs\.cache_mode != 'cold'/g) ?? []).length, 2);
  assert.match(market, /hashFiles\('package-lock\.json'\)/);
  assert.match(market, /key: prospect-pdf-batch-v1-/);
  assert.match(market, /actions\/cache\/restore@/);
  assert.match(market, /PDF-Cache nach dem Batch speichern[\s\S]*?if: always\(\) && inputs\.cache_mode != 'cold'[\s\S]*?actions\/cache\/save@/);
  assert.doesNotMatch(market, /restore-keys:\s*\n\s*prospect-pdf-v1-/);
});
