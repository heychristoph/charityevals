# Audit: carbon180-charityevals, round 9 (verification of rule reform-speedup)

Result: 0.0000556 years of healthy life per $1,000 (main 0.00006878, -19%: the move is the rule's, climate_policy (5 -> 4 years)). Verdict: fail
Model-sha: eca72f6a24acae83b25a5f7c87ab5256e79d034337f567876e50be78a8d24878
Rules: 0.14.3
Scope: Scoped verification of rule reform-speedup (rules 0.14.2/0.14.3, docs/normalization.md 2.9). `git diff 95314ddc..HEAD` on the model and write-up: `years_of_impact` reads `@reform_speedup.climate_policy`, explainer reworded; nothing else; write-up not changed. The kind fits: carbon-removal programmes and credits (45Q, hubs) are climate policy. Not an import, so the evaluator-view check does not apply; `scripts/check.ts` passes (model valid). Preflight: the only blocking line is the `gaps` one (no gaps list), which main (95314ddc) shows too (the model has no `gaps` key there either); nothing new.
Previous round: r8 (pass); no open high or medium to re-check, so this round checks the rule's change only.

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | medium | text (stale) | write-up line 28 ("the years a won reform counts (the shared 5 years, discounted ...") | Names 5 years; the model now reads climate policy's 4 (1 to 10), a 20% cut of every branch it multiplies. | Write "the years a won climate policy comes earlier (4, 1 to 10: {{row:years_of_impact}}, @reform_speedup.climate_policy), discounted ...". |
| 2 | low | text | summary: "about 0.001 tonnes ... about $1,000 a tonne" | Rows give 5.7e-4 tonnes (about $1,800 a tonne) per dollar, 6.9e-4 on main: already off before the rule. | Restate from `tco2e_per_dollar` or use {{row:...}} tokens. |
