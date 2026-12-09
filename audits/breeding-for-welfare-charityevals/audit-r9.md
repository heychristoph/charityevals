# Audit: breeding-for-welfare-charityevals, round 9
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 7 on main, renumbered.)
Result: 5.332 ced/$ = 0.01414 years of healthy life per 1,000 dollars (range 0.000-0.3954, 90% of draws at or below zero, as audit-model prints them: the page's). Verdict: pass.
Model-sha: 9fedf80b78fbb59d3ebf253a90739a6a9f4ccdc5d4b2ef3bdca4a61c6fe594fc
Rules: 0.9.1
Scope: round 7, a scoped verification of round 6's one open high (finding 6) and the text change made for it, in writeups/breeding-for-welfare-charityevals.md, "How this model was checked". The model is unchanged (same Model-sha and result as round 6).
Preflight: pass (no blocking line); lows: generated/distributions.json out of date (run `npx tsx scripts/summaries.ts`) and the prose hit on implementation_adj (a history sentence, a false positive, as in round 6).
Previous round: finding 6 (median comparison in the write-up): resolved. The passage now states only the two shared changes: the chicken weight against a person's from 1/10,000 to about 1/430 (about 23-fold on years of healthy life) and the lower shared broiler fulfilment rate cutting the chicken pain days a dollar by a third. A search of the write-up for median, peer, "times the" and average finds no comparison with other models or charities. Both figures match round 6's trace (x23.2, rules 0.8.0; x0.667, rules 0.9.1). Findings 7 and 8 (lows) remain the builder's.

New high or medium from the change: none. The passage is accurate against the model, names no other charity, median or peer, and gives no stale result figure (the result is the live {{result}}).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| (none open) | | | | | | | |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| none | | | No number, source or value changed since round 6; one text passage changed. |

## Drivers
Unchanged: `mobiliser_share`, `win_years_counted`, `sads_per_broiler_welfare_selection_per_generation`, `daly_per_sad`, `missing_data_discount` (all judgments).
