# Audit: mercy-for-animals-charityevals-plant-based, round 14 (re-verification of rule reform-speedup)

Result: 2.040e-4 years of healthy life per $1,000 (check.ts; r13 2.034e-4, +0.3%: the land-use weight now uses 4 years, not 5).
Verdict: pass
Model-sha: 40597a7de2432dc132260119518ba9f2ce974cb855388d747987a4373ed20da2
Rules: 0.15.1
Scope: Re-verification of r13: `git diff 8014f440..HEAD` on the model and beneficiary-countries.ts (write-up unchanged). `mix_meal_years` now reads @reform_speedup.institutional_food (formula, same figure the meal branches read; a typed {2,4,8} copy was not needed) and both explainers say so; the invariants accept a fact read there (audit-model 0 findings). No 'slider' text on the years left (the one 'reads no slider' phrase concerns the conversion rows). Write-up composition (health 6%, species 7%) unaffected. Preflight passes.
Previous round: r13 (fail: medium stale); resolved.

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | none | | | r13 medium 1 resolved (value 4 years, wording fixed); no new finding. | |

Re-stamped (10 Dec 2026), rule cattle-transport: Cattle get their own suffering figures and welfare range, and live transport is counted: the replaced meal, its species shares (a new cattle, sheep and goats share at Ambitious Impact's 2024 cattle weight), the alternative-protein meal, the dairy serving and the person-year are rebuilt on the shared dairy, calf, veal and beef figures and the per-journey transport figures (facts built by scripts/_cattle-transport-facts.py); welfare_ranges.cattle_vs_chicken becomes cattle's own judgment (the pig's range times Ambitious Impact's cattle-to-pig sentience ratio); every model that counted cattle in its pig row gets sads_cattle and ced_cattle; Compassion in World Farming's other campaigns get a live-export branch (Stena Line's end of calf shipments from Ireland to France) in place of part of their catch-all. Mechanical: headline 0.0009265 → 0.0009187 (−0.84%), 30 rows changed, against the tree before the rule.

Re-stamped (11 Dec 2026), rule climate-side-effect: Greenhouse gases in a model whose cause isn't climate are a side effect: tonnes tagged in the 18 models that lacked it, and the tonnes' conversion reads its own non-death weight as 1 there, so the side-effects setting applies once (owner decision 2026-12-11). Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
