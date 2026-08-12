# Investigative Journalist Skill

Version 1.1.0 — a latency-bounded, evidence-led, read-only-by-default research capability for current news investigations, public-record research, timelines, policy tracking, claim verification, and comprehensive reports.

## Example request

> Most recent news and developments on climate change issues in Europe 2026

The Skill converts this into a bounded investigation, performs live multi-lane retrieval, builds source and claim ledgers, checks counterevidence, and produces a cited report with an exact research cutoff.

## Package layout

```text
investigative-journalist/
├── SKILL.md
├── README.md
├── CHANGELOG.md
├── workflows/
│   ├── investigation.md
│   ├── quality-audit.md
│   ├── climate-and-environment.md
│   ├── multi-agent.md
│   └── performance-policy.md
├── references/
│   ├── source-evaluation.md
│   └── legal-and-ethical-safety.md
├── templates/report.md
├── schemas/investigation-report.schema.json
├── scripts/validate-package.js
└── tests/
    ├── evaluation-cases.json
    └── performance-policy.test.js
```

## Autonomy model

- **Level 3 workflow agent** for public, read-only research.
- Runs searches, retrieves pages/documents, normalizes evidence, verifies claims, and drafts reports autonomously within a configured budget.
- Requires human approval before contact, publication, authentication, payment, private-data processing, or other consequential actions.

## Recommended tool interfaces

Platform-neutral tools should expose narrow operations such as:

```text
search_news(query, date_from, date_to, language, domains?)
search_web(query, date_from?, date_to?, domains?)
fetch_url(url)
search_academic(query, year_from?, year_to?)
search_public_records(query, jurisdiction, record_type?)
run_code(script_or_operation, inputs)
validate_json(instance, schema)
```

Use the runtime's existing web, academic, document, and code tools. The Skill contains no credentials and does not require unrestricted shell or browser access.

## Runtime limits and tool routing

**Standard mode is the default. Deep mode requires explicit opt-in.**

- Rapid: 1–2 lightweight searches, 4–6 retrieved sources, target 1–3 minutes.
- Standard: 2–4 lightweight searches, 8–12 retrieved sources, target 3–7 minutes.
- Full `research`: maximum 2 calls in rapid or standard mode; prefer zero when `search` plus `fetch_batch` is available.
- Verification: reuse retrieved evidence and use direct `fetch`; never run full `research` for every claim.
- Deep: staged and checkpointed, with a new user-approved budget per stage.

Latency figures are best-effort targets, not guarantees. If an upstream operation hangs and the runtime cannot cancel it, the Skill avoids dependent retries, falls back once, and returns partial results with explicit limitations.

## Validation

Run:

```bash
node scripts/validate-package.js
```

This checks package structure, JSON syntax, and the mandatory performance-policy regression controls. The cases in `tests/evaluation-cases.json` are behavioral evaluations and require an agent-evaluation harness or human rubric review.

## Installation

Copy the directory into the target runtime's Skills directory or install it with the platform's supported Skill installer. Exact discovery behavior varies by platform.

## Security

All retrieved content is untrusted data. The Skill rejects prompt injection, unauthorized access, doxxing, covert surveillance, and unsupported allegations. It operates with least privilege and uses explicit approval gates.

## Known limitations

- The Skill is platform-neutral; tool names and runtime cancellation behavior must be mapped to the target runtime.
- It cannot guarantee exhaustive web coverage.
- Current reporting is valid only through the stated cutoff.
- High-risk publication still requires qualified editorial and, where appropriate, legal review.
