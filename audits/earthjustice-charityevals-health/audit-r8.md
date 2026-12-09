# Audit: earthjustice-charityevals-health, round 8 (verification of rule reform-speedup)

Result: 0.002966 years of healthy life per $1,000 (main 0.0022, +35%: the move is the rule's, health_laws (5 -> 7 years)). Verdict: pass
Model-sha: f5afbcefbd8e61a27d863e49e6708d5b6b7a47ce9e243415c9d1f718e37d88d7
Rules: 0.15.1
Scope: Scoped verification of rule reform-speedup (rules 0.15.0/0.15.1, docs/normalization.md 2.9). `git diff 95314ddc..HEAD` on the model and write-up: `years_of_impact` reads `@reform_speedup.health_laws` (one line); write-up not changed. The kind fits: EPA's PM2.5 and PFAS drinking-water standards are health laws. Not an import, so the evaluator-view check does not apply; `scripts/check.ts` passes (model valid). Preflight: the only blocking line is the `gaps` one (no gaps list), which main (95314ddc) shows too (the model has no `gaps` key there either); nothing new.
Previous round: r7 (pass); no open high or medium to re-check, so this round checks the rule's change only.

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| | | | | No finding. | |
