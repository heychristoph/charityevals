# Audit: mercy-for-animals-charityevals-plant-based, round 14 (re-verification of rule reform-speedup)

Result: 2.040e-4 years of healthy life per $1,000 (check.ts; r13 2.034e-4, +0.3%: the land-use weight now uses 4 years, not 5).
Verdict: pass
Model-sha: 0b1b7082284b6c7badc9cd0fca976f2e6d934d8dcb99fdea45fe39acefb51017
Rules: 0.14.3
Scope: Re-verification of r13: `git diff 8014f440..HEAD` on the model and beneficiary-countries.ts (write-up unchanged). `mix_meal_years` now reads @reform_speedup.institutional_food (formula, same figure the meal branches read; a typed {2,4,8} copy was not needed) and both explainers say so; the invariants accept a fact read there (audit-model 0 findings). No 'slider' text on the years left (the one 'reads no slider' phrase concerns the conversion rows). Write-up composition (health 6%, species 7%) unaffected. Preflight passes.
Previous round: r13 (fail: medium stale); resolved.

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | none | | | r13 medium 1 resolved (value 4 years, wording fixed); no new finding. | |
