# Performance and Tool-Budget Policy

This policy is mandatory. Evidence quality does not justify unbounded execution.

## Default mode

**Standard mode is the default.** Use rapid mode if the user asks for a quick answer. Enter deep mode only when the user explicitly requests deep/exhaustive investigation or approves an expansion after receiving the standard report.

| Mode | Wall-clock latency target* | Discovery searches | Full `research` calls | Retrieved sources | Targeted follow-ups |
|---|---:|---:|---:|---:|---:|
| Rapid | 1–3 minutes | 1–2 | 0–1 | 4–6 | 1 |
| Standard | 3–7 minutes | 2–4 | 0–2 | 8–12 | 2 |
| Deep, opt-in | staged/checkpointed | configured per stage | maximum 2 per stage | 15–25 per stage | configured |

*Targets are best effort because the runtime or upstream services may not expose cancellation and can be slower. They are budgets for agent behavior, not guarantees.

## Tool routing

1. Use lightweight `search` for discovery, candidate URLs, official-record location, and counterevidence.
2. Deduplicate and rank candidates before retrieval.
3. Use `fetch_batch` once for selected URLs when multiple pages are needed.
4. Use single `fetch` for exact verification of one record, quotation, number, or date.
5. A full `research` operation searches and fetches multiple pages; use it only for one-shot broad synthesis when that saves calls.
6. **Maximum 2 full `research` calls in rapid or standard mode.** Prefer zero when search plus batch fetch is available.
7. **Do not use or call `research` to verify each individual or per-claim assertion.** Reuse evidence, fetch the primary URL directly, or perform one targeted lightweight search.
8. Do not use browser automation if ordinary search/fetch succeeds.

## Concurrency

- Run independent lightweight searches in one parallel batch when supported.
- Batch selected page retrieval rather than launching separate full-research operations.
- Do not launch a second wave until the first wave has been deduplicated and assessed.
- Never leave an unnecessary background operation running after sufficient evidence exists.

## Circuit breaker

Treat a tool call as a **stalled call or hanging call** when the runtime reports no completion well beyond its normal duration or exposes a timeout/error. The Skill cannot guarantee cancellation if the runtime lacks that control, but it must not schedule dependent repetitions.

On stall, timeout, or repeated failure:

1. Cancel the call if the runtime supports cancellation.
2. Do not retry the same or identical query with the same tool.
3. Switch once to a cheaper approved operation: `research` → `search`; batch retrieval → direct fetch of the highest-priority source.
4. Record the failed lane and continue with completed evidence.
5. When the time/call budget is reached or exhausted, produce a partial report or partial results with explicit coverage limitations.
6. Ask for approval before starting a new deep-research stage.

Retries are allowed only for clearly transient failures, with a simplified query or different tool, and count against the follow-up budget.

## Evidence-yield stopping rule

Stop before the numeric cap when:

- the central question is answered by adequate material evidence;
- new results are duplicate or derivative;
- primary and independent perspectives have been checked;
- remaining uncertainty can be stated honestly.

Do not search every thematic lane equally. Prioritize the 3–5 developments that materially answer the query; summarize secondary lanes as limitations or follow-up leads.

## Context budget

- Initially load only `SKILL.md`, `workflows/investigation.md`, and this policy.
- Load specialist modules only when triggered by the topic or risk.
- Defer the report template until drafting.
- Defer the quality audit until finalization.
- Retain compact evidence records, not full page bodies, after extraction.
