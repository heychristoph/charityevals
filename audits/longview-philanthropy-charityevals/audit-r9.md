# Audit: longview-philanthropy-charityevals, round 9 (verification of rule reform-speedup)
Result: 0.3252 years of healthy life per 1,000 dollars (main 0.3365, -3.3%; range 0.1114 - 1.020).
Verdict: pass
Model-sha: 3495b73fffcbc5b675d5e888292a290a29892bdec7d0f9ac0d2490c6c6c5e647
Rules: 0.14.3
Scope: `git diff 95314ddc..HEAD` on the model and write-up (rule reform-speedup, rules 0.14.2 and 0.14.3): `years_of_impact` only (`$win_years_counted` -> `@reform_speedup.other`); no write-up change. The kind each row reads against what it credits, text quoting the years or the result composition, the result against the rule-change list; no import, so no evaluator view.
Previous round (r8): pass; no open high or medium.

Checks:
- Only the rule changed: rows reading `$win_years_counted` now read the fact; nothing else in the model differs from 95314ddc.
- Kind: the policy branch is 0 (`units_affected_per_year` 0), so the row discounts nothing; `other` is right for a model with no won reform. The move in the headline is not this row: the money-moved branches read live sibling models (value of a dollar to the AI, nuclear and biosecurity charities), which the rule moved. Text quotes no years. Preflight against main (95314ddc): identical (no blocking line main does not show; the same pre-existing lines, plus the low simulation out of date).

## Findings
No open high or medium.

## Sources checked
No sourced number changed. `facts/reform_speedup.json` rows read for the kind each model uses.
