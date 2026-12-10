# Audit: project-slingshot-charityevals, round 14 (re-verification of rules coalition-credit and pledge-cost)
Result: 5.401e-4 years of healthy life per $1,000 (0.09127 ced/$; range 0.000 to 0.003736, 19% of draws at or below zero), unchanged from round 13; the broiler pledges' cost -10.52 units of value (1.6% of the result's size).
Verdict: pass
Model-sha: 9f959a8b636a8cc7577e41f79f6cfbf014937779119ecb0ad9c6a912f1ee8b58
Rules: 0.14.0
Scope: `git diff aa76aa5b..HEAD -- models/animal-welfare/project-slingshot-charityevals.json writeups/project-slingshot-charityevals.md facts/next_dollar.json scripts/beneficiary-countries.ts`: the `gaps` list, the routes (cost-of-pledges route now modelled, `overlap` on the ban's route), row labels and explainers, the write-up's routes table and 'What isn't modelled'. The facts/next_dollar.json and scripts/beneficiary-countries.ts changes are other models' (Mercy For Animals, THL), not read by this one.
Previous round: round 13: medium 1 (page said the pledges' cost is left out) resolved; low 2 (labels, `* (1) *`) resolved.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up line 33 | The ban's cost row says "counted for every rule" next to the pledges' row; fine, noted only. | none | none |

## Checks
- `gaps`: the 'Companies' and buyers' cost of the chicken pledges' entry is deleted (11 entries remain, none about it). Write-up: the table row now reads modelled, -2% (rows give 1.6%; the route's share 0.016), citing 2.21, and the 'What isn't modelled' bullet is gone; no other text says the cost is left out (grep for pledge cost, won rules only: none).
- Routes: the pledges' route is modelled with rows brl_compliance_uov, compliance_uov, ced_from_uov and an `overlap` note on both cost routes saying compliance_uov is their sum, counted once; the formula of `compliance_uov` = the ban's row + `brl_compliance_uov`, so no double count.
- Labels: `payer_consumption` and its explainer now cover chicken buyers and the UK stand-in; the two per-dollar rows are relabelled for the ban and pledges; `* (1) *` is gone from `brl_compliance_uov` with the value unchanged.
- audit-model result unchanged (5.401e-4); preflight passes with no blocking line.

## Sources checked
None re-fetched: no source or sourced value changed by the fix.

## Drivers
Unchanged from round 13.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
Re-stamped (10 Dec 2026), rule ecosystem-earth-systems: Species value default 400 → 20,000 healthy years (owner, 10 Dec 2026; rules 0.16.0): summary and write-up composition recomputed; no row or value of the model changed. Mechanical: headline 0.0005668 → 0.002158 (+2.8e+2%), 5 rows changed, against 95314ddc.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main (#130-#132) into the reform-speedup branch: both sides' changes combined. Mechanical: headline unchanged, against 6ef3a9a8.
