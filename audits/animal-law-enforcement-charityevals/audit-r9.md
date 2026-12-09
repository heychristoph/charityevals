# Audit: animal-law-enforcement-charityevals, round 9 (re-verification of rules coalition-credit and pledge-cost)
Result: -2.649e-5 years of healthy life per $1,000 (-0.004476 ced/$; range -0.003670 to 0.002260, 93% of draws at or below zero), unchanged from round 8.
Verdict: pass
Model-sha: 482e1d5d79c500cce27b33b4c58e141e5d3d2de6c5a63081d5e5283ab88b0486
Rules: 0.13.0
Scope: `git diff aa76aa5b..HEAD -- models/animal-welfare/animal-law-enforcement-charityevals.json writeups/animal-law-enforcement-charityevals.md facts/next_dollar.json scripts/beneficiary-countries.ts`: the model's `summary` and the write-up's summary and 'What drives the result' paragraph. The facts/next_dollar.json and scripts/beneficiary-countries.ts changes are other models' (Mercy For Animals, THL), not read by this one.
Previous round: round 8: no open high or medium; its low 1 (1.02 times, 91%) resolved: both texts now say 1.03 times and 93%.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | structure | `routes` | Preflight's one blocking line (no routes list) is the same on main. | Add a `routes` list. | none |

## Checks
- Typed numbers match the model: cost 0.1710 over gain 0.1665 ced = 1.027, so "1.03 times" (summary and write-up line 3); 93% of draws at or below zero as audit-model prints; write-up's "0.20 ... and 0.21 within 2%" still true; "a fifth because the charity closes" unchanged.
- The model's `summary` in generated/browser-models.json carries 1.03. No other text changed.

## Sources checked
None re-fetched: no source or sourced value changed by the fix.

## Drivers
Unchanged from round 8.
