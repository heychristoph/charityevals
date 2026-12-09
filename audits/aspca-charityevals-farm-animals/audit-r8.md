# Audit: aspca-charityevals-farm-animals, round 8 (re-verification of rules coalition-credit and pledge-cost)
Result: 2.537e-4 years of healthy life per $1,000 (0.04288 ced/$; range 2.596e-6 to 0.004151, 0% of draws at or below zero), as in round 7: the fix touched text only.
Verdict: pass
Model-sha: 0db33ada13dc40b78f2afd398a7e8ae76872e09ca4cc3ac7591d2201ae39dab5
Rules: 0.14.0
Scope: `git diff aa76aa5b..HEAD -- models/animal-welfare/aspca-charityevals-farm-animals.json writeups/aspca-charityevals-farm-animals.md facts/next_dollar.json scripts/beneficiary-countries.ts`: the model's `summary`, story step 4 and the label of `compliance_uov_per_donor_dollar`; the write-up is unchanged. The facts/next_dollar.json and scripts/beneficiary-countries.ts changes are other models' (Mercy For Animals, THL), not read by this one.
Previous round: round 7: medium 1 (summary said below zero, -0.0004) resolved; low 2 (labels) resolved; low 3 was a note.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | presentation | `summary` | The new `{{range}}` clause renders as "the plausible range is <0.1 – <0.1" (the site's format for values under 0.1; 15 summaries show the same), which says nothing. | Replace "the plausible range is {{range}}, and both branches" with "the result is mostly uncertainty, and both branches" or give the range in 1e-4 words. | none |
| 2 | low | structure | `gaps` | Preflight's one blocking line (no gaps list) is the same on main. | Add a `gaps` list. | none |

## Checks
- Summary: now says the costs (Proposition 12 plus the shared cost of a cage-free hen-year) are a small part of the animals' gain and the result a small gain; matches the rows (costs 0.003043 ced against chickens +0.04808, pigs +0.00051; 6% of the gain) and the sign (0% of draws at or below zero). "-0.0004" and "below zero" are gone from the model, the write-up (quotes {{result}} only) and generated/browser-models.json.
- Story step 4 and the `compliance_uov_per_donor_dollar` label now name cage-free purchases, as the sum `compliance_uov` does (defence + market branch).
- audit-model result unchanged (2.537e-4); preflight: only `gaps`, as on main; no new blocking line.

## Sources checked
None re-fetched: no source or sourced value changed by the fix.

## Drivers
Unchanged from round 7.
