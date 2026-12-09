# Audit: silverlining-charityevals, round 9 (verification of rule reform-speedup)
Result: 0.1084 years of healthy life per 1,000 dollars (main 0.1125, -3.6%; range -2.649e-5 - 1.756, 68% at or below zero).
Verdict: fail
Model-sha: f5b52908bbc15faf0db6b7bc6679681bfd16d133a42c4c84983ee0079cfc7d6d
Rules: 0.14.3
Scope: `git diff 95314ddc..HEAD` on the model and write-up (rule reform-speedup, rules 0.14.2 and 0.14.3): `years_of_impact` -> `@reform_speedup.climate_policy`; one explainer reworded. The kind each row reads against what it credits, text quoting the years or the result composition, the result against the rule-change list; no import, so no evaluator view.
Previous round (r8): pass; no open high or medium.

Checks:
- Only the rule changed: rows reading `$win_years_counted` now read the fact; nothing else in the model differs from 95314ddc.
- Kind: the federal NOAA research line won through policy work: climate_policy acceptable. Only the policy branch reads it (x0.815), the other three branches do not, so the shares in the write-up moved: federal line 20% -> about 17%, research about 28% -> 29%, engagement 23% -> 24%, directed money 30% -> 31%. Preflight against main (95314ddc): identical (no blocking line main does not show; the same pre-existing lines, plus the low simulation out of date).

## Findings
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | stale | write-up, "How the impact happens" list | The branch shares (research 28%, engagement 23%, directed money 30%, federal line 20%) are those before the rule; the federal line is now about 17% and the others 29%, 24% and 31%. | pol_downstream 6.565e7 -> 5.353e7, the others unchanged, result -3.6% | Restate the four shares as about 29%, 24%, 31% and 17% (recompute from the rows: each branch's tonnes x its adjustments / outcome_total). | none |

## Sources checked
No sourced number changed. `facts/reform_speedup.json` rows read for the kind each model uses.
