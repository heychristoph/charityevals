# Audit: animal-policy-international-charityevals, round 8 (re-verification of rules coalition-credit and pledge-cost)
Result: 6.605e-4 years of healthy life per $1,000 (0.1116 ced/$; range -0.001437 to 0.01038, 65% of draws at or below zero), as in round 7: the fix touched text only.
Verdict: pass
Model-sha: 151ea845b169406a7e9db6a0b8cab0448869d4b91e0912a3e1be61cb82fa0fb2
Rules: 0.13.0
Scope: `git diff aa76aa5b..HEAD -- models/animal-welfare/animal-policy-international-charityevals.json writeups/animal-policy-international-charityevals.md facts/next_dollar.json scripts/beneficiary-countries.ts`: the write-up's Adjustments bullet (line 27) only; the model is unchanged. The facts/next_dollar.json and scripts/beneficiary-countries.ts changes are other models' (Mercy For Animals, THL), not read by this one.
Previous round: round 7 medium 1 (stale leakage text) resolved; its low 2 was a note.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | structure | `gaps` | Preflight's one blocking line (no gaps list) is the same on main; not new. | Add a `gaps` list (`[]` or the left-out items). | none |

## Checks
- Line 27 now names the two leakage figures (eggs -9%, pork -26%, weighted by their shares of the gain, with `{{row:se_leakage_share}}` together) and the substitution (-5% of the hens' gain, `{{row:se_substitution_share}}` of the whole). Rows match: `se_leakage_share` = egg_gain_share x egg -9% + (1 - egg_gain_share) x pork -26%; `se_substitution_share` = egg_gain_share x -5%; the typed percentages are the shared facts'. No other leakage text in the write-up. The rendered summary still reads right (net gain; harm only with chickens weighed about four times lower).
- audit-model result unchanged (6.605e-4); preflight: only the `gaps` line, as on main; model-sha equals round 7's.

## Sources checked
None re-fetched: no source or sourced value changed by the fix.

## Drivers
Unchanged from round 7.
