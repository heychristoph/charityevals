# Audit: earthjustice-charityevals, round 9 (verification of rule reform-speedup)

Result: 0.001026 years of healthy life per $1,000 (main 0.001258, -18%: the move is the rule's, climate_policy (5 -> 4 years)). Verdict: fail
Model-sha: 94a5ff8e60c384778e31ada37051ac15764b8c176bd493323ec2daaf1c546770
Rules: 0.14.3
Scope: Scoped verification of rule reform-speedup (rules 0.14.2/0.14.3, docs/normalization.md 2.9). `git diff 95314ddc..HEAD` on the model and write-up: `years_of_impact` reads `@reform_speedup.climate_policy` (one line); write-up not changed. The kind fits: EPA methane and power-plant rules and coal closings are climate policy. Not an import, so the evaluator-view check does not apply; `scripts/check.ts` passes (model valid). Preflight: the only blocking line is the `gaps` one (no gaps list), which main (95314ddc) shows too (the model has no `gaps` key there either); nothing new.
Previous round: r8 (pass); no open high or medium to re-check, so this round checks the rule's change only.

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | medium | text (stale) | write-up line 33 ("the shared 5 years a won reform counts") | Names 5 years; the climate model now reads 4 (climate policy) and the health model 7 (health laws), so one number is wrong for both and the line covers both. | Write "the years a won reform of its kind comes earlier (@reform_speedup: 4 for climate policy, 7 for health rules)". |
| 2 | low | text | summary: "about 0.0055 tonnes ... about $180 a tonne" | Rows give 0.0038 tonnes (about $260 a tonne) per dollar, 0.0047 on main: already off before the rule. | Restate from `tco2e_per_dollar`. |
