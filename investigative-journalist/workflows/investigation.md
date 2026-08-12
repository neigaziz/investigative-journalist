# Primary Investigation Workflow

Follow `performance-policy.md` throughout. Standard mode is the default; deep mode requires explicit opt-in.

## Stage 0 — Interpret and bound

Convert the request into an investigation brief:

- Central question
- Subquestions
- Geography/jurisdiction
- Event time window
- Research cutoff timestamp
- Audience and format
- Depth and resource budget
- Terms requiring definition
- Potential safety or defamation risk

Distinguish **publication date** from **event date**. If the user asks for “Europe 2026,” define whether this means EU institutions, EEA, wider geographic Europe, or all relevant European states; state the chosen boundary.

## Stage 1 — Build a hypothesis-neutral plan

Create 4–8 subquestions without presuming wrongdoing or a preferred conclusion. Typical lanes:

1. What materially changed?
2. What documentary or quantitative evidence exists?
3. Who made which claims?
4. What policies, litigation, finance, technology, or social impacts are involved?
5. Who benefits, bears costs, or contests the account?
6. What counterevidence or alternative explanations exist?
7. What is unknown?

Create a query matrix combining:

- Core topic and synonyms
- Geography and institutions
- Dates and event verbs
- Document types (`report`, `law`, `filing`, `dataset`, `assessment`, `judgment`)
- Major claims and counterclaims
- Relevant local-language terms when feasible

## Stage 2 — Bounded discovery

Use 2–4 lightweight `search` calls in standard mode, preferably in one parallel batch. Do not start with many full `research` operations. Seek source diversity:

- Official/primary records
- Scientific or technical sources
- Reputable local and international journalism
- Civil-society and industry perspectives
- Data and public records
- Direct responses from named actors where publicly available

Do not cite search snippets as evidence. Deduplicate results, identify common-source reporting, rank by relevance and source value, and select 8–12 documents for standard retrieval. Use `fetch_batch` for selected URLs. A full `research` call is capped at maximum 2 and is reserved for broad one-shot synthesis, not individual claims.

## Stage 3 — Retrieve and log evidence

Read candidate sources and create one evidence record per useful source:

```json
{
  "source_id": "S001",
  "title": "...",
  "publisher": "...",
  "author": "...",
  "source_type": "primary|official|news|academic|ngo|industry|data|other",
  "url": "...",
  "published_at": "ISO date or unknown",
  "event_dates": ["ISO date"],
  "accessed_at": "ISO timestamp",
  "relevant_evidence": ["paraphrase or exact short quotation"],
  "claims_supported": ["C001"],
  "claims_challenged": [],
  "independence_notes": "...",
  "limitations": "...",
  "reliability": "high|medium|low"
}
```

For every quotation, preserve exact wording and location when available. Prefer paraphrase unless wording itself matters.

## Stage 4 — Build the claim ledger

Track every material claim:

| Claim ID | Claim | Type | Support | Challenge | Status | Confidence |
|---|---|---|---|---|---|---|
| C001 | … | V/A/I/U | S001, S004 | S007 | verified/disputed/open | high/medium/low |

Rules:

- One outlet repeating another is not independent corroboration.
- A press release establishes what its issuer said, not necessarily that the underlying assertion is true.
- A dataset may establish a measurement but still require methodological context.
- Absence of evidence is not evidence of absence unless the expected record and search coverage justify it.

## Stage 5 — Targeted verification loop

Prioritize only claims that are central, surprising, reputationally damaging, quantitative, or causally important. Reuse retrieved evidence. Use a single `fetch` for exact verification of a primary record, quotation, number, or date. Do not use or call `research` to verify each individual or per-claim assertion.

For each priority claim:

1. Locate the earliest or primary source.
2. Check document authenticity and metadata where possible.
3. Compare with an independent source.
4. Seek contradiction or correction explicitly.
5. Check whether later developments supersede the claim.
6. Assign confidence and qualifying language.

If verification fails, mark the claim attributed, disputed, or unresolved and narrow the prose.

## Stage 6 — Analyze

Produce:

- Chronology sorted by event date
- Stakeholder/interest map
- Policy and institutional map
- Quantitative trend summary where justified
- Competing explanations
- Distributional impacts
- Evidence gaps and next leads

Avoid causal claims based only on chronology. Distinguish forecasts/scenarios from observations.

## Stage 7 — Bounded adversarial review

Use no more than the configured targeted follow-up budget. Search for:

- Retractions, corrections, and updated numbers
- Contrary data
- Methodological criticism
- Responses from subjects
- Local reporting that changes the picture
- Missing affected communities
- Common-source dependence among apparently separate reports

Revise the claim ledger after this review.

## Stage 8 — Draft

Defer the report template until drafting, then load and use it. Lead with findings, not the search process. Every section must preserve attribution and uncertainty. Include the strongest counterevidence rather than hiding it.

Citations should be adjacent to material claims and include stable URLs/identifiers. Use a numbered bibliography unless the user requests another style.

## Stage 9 — Audit and release

Defer the quality audit until finalization, then load and apply `quality-audit.md`. If critical failures remain:

- conduct targeted retrieval,
- remove unsupported claims,
- downgrade confidence,
- or state that the conclusion cannot be established.

Return the report and a concise note on limitations and potential follow-up investigations.

## Circuit breaker and partial delivery

If a stalled call or hanging call occurs, cancel it if supported and do not retry the same or identical query with the same tool. Switch once to a cheaper operation. If the wall-clock or call budget is reached or exhausted, stop new research and provide a partial report or partial results with explicit coverage gaps. Never allow one unresolved tool call to trigger repeated dependent calls.
