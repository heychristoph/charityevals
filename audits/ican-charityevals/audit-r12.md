# Audit: ican-charityevals, round 12 (scoped verification of the merge of rules no-staff-alumni/talent-to-labs with reform-speedup)
Result: 1.379 years of healthy life per $1,000 (receipt basis 2.213; moved by reform-speedup's 3 years for catastrophic policy against the old 5); long-run 5.18.
Verdict: pass
Model-sha: c9440f4a1dc5dfa3bc1a4c3f13f26d83ca0e4a7293c4cf15a7d9a237a791fb3c
Rules: 0.17.0
Scope: text only (summary, story, gaps, write-up) against the merged model, after the builder's write-up fixes (/tmp/merge-fix/ican-charityevals.md).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| - | - | - | - | No open high or medium | - | - |

## Checks
- Preflight: passes (only the low "simulation out of date" line).
- audit-model tornado against the write-up: nuclear cut 0.2438 to 12.73 (text 0.24 to 13), tpnw_vs_typical 0.9305 to 5.867 (0.93 to 5.9), nuclear_campaign_evidence_adj 0.6454 to 3.434 (0.65 to 3.4), years range 1 to 10 (text 1 to 10); the nuclear cut is still the largest swing.
- lr.ts: long-run 5.18 (text "about 5.2"); years a cut counts "3 by default" = @reform_speedup.catastrophic_policy 3.
- Model text (summary, gaps) carries no stale typed result or win-years slider; only 0.3, 0.1 and CHF figures, unchanged by the merge.
- Rules: staff alumni stated as not counted (write-up, gap); no counted route, no cap, no stale alumni percentage.
