# Audit: peta-charityevals-vegan-outreach, round 9 (scoped verification of the summary fix from round 8)
Result: 0.02915 ced/$ = 0.0001725 years of healthy life per 1,000 dollars (range 0.00002908 – 0.001100, 0% of draws at or below zero, as audit-model prints them); cause median 0.001863 (×0.093). Verdict: pass.
Model-sha: e874171d7a6d78fcd599a7caae2e372cc4cca10b7fa7ef6a4590086cd4f689b6
Rules: 0.18.1
Scope: only the `summary` text edit. `git diff HEAD` on the model shows one changed line, the `summary`; no number, row, source or rule application changed, so the headline is unchanged from round 8.
Previous round (r8): medium 1 (stale `summary` composition): **resolved**. The diff is exactly r8's proposed fix: "about a sixth" becomes "about a quarter", and "nearly as much from the fish, chickens, pigs and cows not raised" becomes "under a tenth from the fish, chickens, pigs and cows not raised"; every other word is unchanged. Low 2 (culled dairy cows in both dairy and beef parts, shared `sads_per_meal_replaced`): still open, shared, < 0.05%, no edit here.

Checks:
1. Diff: only the `summary` string; matches r8's fix word for word.
2. Composition against r8's figures at the defaults: species 62% = "nearly two thirds" (ok); climate 27% (21% deaths, 6% toll on species) = "about a quarter" (ok); animals 8.1% (0.00048 + 0.00081 + 0.00010 + 0.00096 of 0.02915) = "under a tenth" (ok); health 2.3% = "about 2%" (ok). The parts sum to about 99.4% (rounding), and the order of the clauses is by size.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | normalization | shared `sads_per_meal_replaced` | Culled dairy cows counted in both the dairy and beef parts of the meal (rule audit round 2, finding 1); still open, shared. | Scratch copy in r8: 0.0001725 → 0.0001725 (under 0.05%). | The shared fix; no edit here. | < 0.05% |

Re-stamped (11 Dec 2026), rule climate-side-effect: Greenhouse gases in a model whose cause isn't climate are a side effect: tonnes tagged in the 18 models that lacked it, and the tonnes' conversion reads its own non-death weight as 1 there, so the side-effects setting applies once (owner decision 2026-12-11). Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
