#!/usr/bin/env node
import {
  checkConclusionFromWorkflow,
  checkStatusFromWorkflow,
  createOrUpdateCheckRun,
} from '../src/github-check-reporter.mjs';

function required(name) {
  const value = process.env[name];
  if (!value) throw new Error(name + ' fehlt.');
  return value;
}

const workflowRunId = required('WORKFLOW_RUN_ID');
const workflowStatus = required('WORKFLOW_RUN_STATUS');
const conclusion = process.env.WORKFLOW_RUN_CONCLUSION || '';
const checkStatus = checkStatusFromWorkflow(workflowStatus);
const checkConclusion = checkStatus === 'completed'
  ? checkConclusionFromWorkflow(conclusion)
  : undefined;

const result = await createOrUpdateCheckRun({
  token: required('GITHUB_TOKEN'),
  repository: required('GITHUB_REPOSITORY'),
  headSha: required('WORKFLOW_RUN_HEAD_SHA'),
  name: process.env.CHECK_NAME || 'KaufDA all-check',
  externalId: workflowRunId,
  status: checkStatus,
  conclusion: checkConclusion,
  detailsUrl: required('WORKFLOW_RUN_URL'),
  output: {
    title: checkStatus === 'completed'
      ? 'All-check ' + (checkConclusion || 'beendet')
      : 'All-check läuft',
    summary: 'Workflow-Run #' + workflowRunId + ': ' + workflowStatus
      + (conclusion ? ' / ' + conclusion : '') + '.',
  },
});

console.log(JSON.stringify({
  checkRunId: result.id,
  status: result.status,
  conclusion: result.conclusion || null,
}));
