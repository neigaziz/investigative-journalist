# Changelog

## 1.1.0 — 2026-08-12

### Fixed

- Replaced unbounded source-count behavior with hard latency and call budgets.
- Capped full `research` operations at two in rapid and standard modes.
- Prevented full-research calls from being used for per-claim verification.
- Added lightweight search → deduplication → batch fetch → targeted fetch routing.
- Added stalled-call circuit breaker, no-identical-retry rule, and partial-delivery behavior.
- Made standard mode the default and deep mode explicit opt-in.
- Deferred report-template and quality-audit loading to reduce initial context.

### Added

- Mandatory performance policy module.
- Automated 12-control performance regression test.
- Behavioral cases for hanging calls, duplicate expensive calls, and exhausted budgets.

## 1.0.0 — 2026-08-12

### Added

- Autonomous read-only investigation workflow
- Current-news freshness and research-cutoff requirements
- Source and claim ledgers
- Independent corroboration and counterevidence loops
- Climate and environment module focused on European investigations
- Optional multi-agent topology and handoff contract
- Privacy, allegation, prompt-injection, and approval safeguards
- Markdown report template and JSON output schema
- Fifteen behavioral evaluation cases
- Deterministic package validator

### Status

Initial implementation. Superseded by v1.1.0 for performance-sensitive use.
