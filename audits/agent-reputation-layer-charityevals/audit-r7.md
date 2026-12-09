# Audit: agent-reputation-layer-charityevals, round 7 (scoped verification)
Result: 1.431e-5 daly/$ = 0.01431 years of healthy life per 1,000 dollars (range 0.000-0.1725, 21% of draws at or below zero, as audit-model prints them). Verdict: pass.
Verdict: pass (0 high, 0 medium)
Model-sha: 8234d8c0211ad6fda798199156166f259528be19c7b7caa5ef1bac932a02a433
Rules: 0.12.3
Scope: unchanged; only the changes since the last passing audit (git log since 2026-12-09T14:00 and the fixer's notes).
Preflight: pass (no blocking line); low: stale generated/distributions.json.
Previous round: r6 low 1 (route-table 'about half'): resolved; the write-up now says 'about nine tenths by our build-up, once the host's in-kind work is charged', matching the sibling's $3.35M against this model's $3.69M. Row hosting_per_year renamed hosting_data_per_year (id and the one formula that reads it updated; no other reference; value unchanged). New problems: none. Result 0.01428 to 0.01431 is simulation noise (no formula changed).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated | Stale simulation. | preflight | Run npx tsx scripts/summaries.ts. | none |
