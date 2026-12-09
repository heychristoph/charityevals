# Audit: clean-air-task-force-charityevals, round 14 (verification of rule reform-speedup)

Result: 0.00321 years of healthy life per $1,000 (main 0.00394, -19%: the move is the rule's, climate_policy (5 -> 4 years)). Verdict: fail
Model-sha: fad69e98b866daa2f6fe1e4ffc9fcae7129536b343ea4b35e9abf232c3d9465f
Rules: 0.15.1
Scope: Scoped verification of rule reform-speedup (rules 0.15.0/0.15.1, docs/normalization.md 2.9). `git diff 95314ddc..HEAD` on the model and write-up: `years_of_impact` reads `@reform_speedup.climate_policy`, explainer reworded; nothing else; write-up not changed. The kind fits: methane, power-plant and carbon-capture rules, nuclear and fusion enabling laws are climate and energy policy. Not an import, so the evaluator-view check does not apply; `scripts/check.ts` passes (model valid). Preflight: the only blocking line is the `gaps` one (no gaps list), which main (95314ddc) shows too (the model has no `gaps` key there either); nothing new.
Previous round: r13 (pass); no open high or medium to re-check, so this round checks the rule's change only.

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | medium | text (stale) | write-up line 27 ("the years a won reform counts (the shared 5 years, ...") | Names 5 years; the model now reads climate policy's 4 (1 to 10). | Write "the years a won climate policy comes earlier (4, 1 to 10, @reform_speedup.climate_policy)". |
| 2 | low | text | summary: "about 0.015 tonnes ... about $68 a tonne" | Rows give 0.0093 tonnes (about $108 a tonne) per dollar, 0.0114 on main: already off before the rule. | Restate from `tco2e_per_dollar`. |
