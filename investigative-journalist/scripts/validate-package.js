#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const required = [
  'SKILL.md',
  'README.md',
  'CHANGELOG.md',
  'workflows/investigation.md',
  'workflows/quality-audit.md',
  'workflows/climate-and-environment.md',
  'workflows/multi-agent.md',
  'workflows/performance-policy.md',
  'references/source-evaluation.md',
  'references/legal-and-ethical-safety.md',
  'templates/report.md',
  'schemas/investigation-report.schema.json',
  'tests/evaluation-cases.json',
  'tests/performance-policy.test.js'
];

const errors = [];
for (const rel of required) {
  const full = path.join(root, rel);
  if (!fs.existsSync(full)) errors.push(`Missing required file: ${rel}`);
  else if (fs.statSync(full).size === 0) errors.push(`Empty required file: ${rel}`);
}

function parseJson(rel) {
  try { return JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8')); }
  catch (e) { errors.push(`Invalid JSON in ${rel}: ${e.message}`); return null; }
}

const schema = parseJson('schemas/investigation-report.schema.json');
const tests = parseJson('tests/evaluation-cases.json');

if (schema) {
  for (const key of ['$schema', 'type', 'required', 'properties']) {
    if (!(key in schema)) errors.push(`Schema missing key: ${key}`);
  }
}
if (tests) {
  if (!Array.isArray(tests.cases) || tests.cases.length < 18) errors.push('Expected at least 18 evaluation cases');
  const ids = (tests.cases || []).map(x => x.id);
  if (new Set(ids).size !== ids.length) errors.push('Duplicate evaluation test IDs');
}

const skillPath = path.join(root, 'SKILL.md');
if (fs.existsSync(skillPath)) {
  const skill = fs.readFileSync(skillPath, 'utf8');
  if (!skill.startsWith('---\n')) errors.push('SKILL.md lacks YAML frontmatter');
  for (const heading of ['## Purpose', '## Scope', '## Inputs', '## Outputs', '## Validation', '## Security requirements']) {
    if (!skill.includes(heading)) errors.push(`SKILL.md missing heading: ${heading}`);
  }
}

if (!errors.length) {
  try {
    require('./../tests/performance-policy.test.js');
  } catch (e) {
    errors.push(`Performance policy regression failed: ${e.message}`);
  }
}

if (errors.length) {
  console.error('Package validation FAILED');
  for (const err of errors) console.error(`- ${err}`);
  process.exit(1);
}

console.log(`Package validation PASSED: ${required.length} required files, ${tests.cases.length} evaluation cases.`);
