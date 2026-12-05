#!/usr/bin/env node
import { dispatchWithApp } from '../src/github-app-dispatcher.mjs';

const args = Object.fromEntries(process.argv.slice(2).flatMap((arg, index, values) => {
  if (!arg.startsWith('--')) return [];
  const [key, inlineValue] = arg.slice(2).split('=', 2);
  return [[key, inlineValue ?? values[index + 1]]];
}));

try {
  const result = await dispatchWithApp({
    appId: process.env.GITHUB_APP_ID,
    installationId: process.env.GITHUB_APP_INSTALLATION_ID,
    privateKey: process.env.GITHUB_APP_PRIVATE_KEY,
    ref: args.ref || 'codex/offer-feed-unified',
    scope: args.scope || 'all-check',
    targetDate: args['target-date'] || '',
    captureLidlPdf: args['capture-lidl-pdf'] === 'true',
    checkName: args['check-name'] || (args['capture-lidl-pdf'] === 'true' ? 'KaufDA Lidl PDF audit' : 'KaufDA all-check'),
  });
  console.log(JSON.stringify(result));
} catch (error) {
  console.error(error instanceof Error ? error.message : 'Workflow-Dispatcher fehlgeschlagen.');
  process.exitCode = 1;
}
