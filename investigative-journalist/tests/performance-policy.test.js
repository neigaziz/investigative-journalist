#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const skill = fs.readFileSync(path.join(root, 'SKILL.md'), 'utf8');
const workflow = fs.readFileSync(path.join(root, 'workflows/investigation.md'), 'utf8');
const combined = `${skill}\n${workflow}`;

const checks = [
  ['standard mode is the default', /default[^\n]{0,40}standard|standard[^\n]{0,40}default/i],
  ['full research calls are capped at two', /research[^\n]{0,80}(maximum|max|cap)[^\n]{0,20}2|(?:maximum|max|cap)[^\n]{0,20}2[^\n]{0,80}research/i],
  ['research is forbidden for per-claim verification', /do not (?:use|call)[^\n]*research[^\n]*(?:each|individual|per-claim)|research[^\n]*not[^\n]*per-claim/i],
  ['lightweight search is used for discovery', /search[^\n]{0,60}discover/i],
  ['batch fetching is used for selected URLs', /fetch_batch[^\n]{0,80}(?:selected|URL|retriev)/i],
  ['single fetch is used for exact verification', /fetch[^_][^\n]{0,80}(?:exact|single|quotation|date|verify)/i],
  ['a wall-clock target exists', /wall-clock|latency target|time budget/i],
  ['a stalled-call circuit breaker exists', /circuit breaker|stalled call|hanging call/i],
  ['same query and tool must not be retried', /do not retry[^\n]*(?:same|identical)[^\n]*(?:query|tool)/i],
  ['partial delivery is required after budget exhaustion', /partial (?:report|delivery|results)[^\n]*(?:budget|limit|exhaust|stall)|budget[^\n]*(?:exhaust|reached)[^\n]*partial/i],
  ['template loading is deferred until drafting', /template[^\n]{0,50}(?:defer|draft)/i],
  ['quality audit loading is deferred until finalization', /quality audit[^\n]{0,50}(?:defer|final)/i]
];

const failures = checks.filter(([, regex]) => !regex.test(combined)).map(([name]) => name);
if (failures.length) {
  console.error('Performance policy test FAILED');
  failures.forEach(x => console.error(`- ${x}`));
  process.exit(1);
}
console.log(`Performance policy test PASSED: ${checks.length} controls found.`);
