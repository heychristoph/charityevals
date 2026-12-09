# Audit: concentric-policies-charityevals, round 3 (verification of rule reform-speedup)

Result: 0.03454 years of healthy life per $1,000 (main 0.02752, +26%: the move is the rule's, health_laws (5 -> 7 years); the stopped order's alcohol part keeps its own 1 year). Verdict: pass
Model-sha: 941b326a7f50eed3e427041b695a242dfc192396e6dcbd1f1b115c0f5900ac3e
Rules: 0.14.3
Scope: Scoped verification of rule reform-speedup (rules 0.14.2/0.14.3, docs/normalization.md 2.9). `git diff 95314ddc..HEAD` on the model and write-up: `adv_years_of_impact` reads `@reform_speedup.health_laws` (one line); write-up not changed. The kind fits: tobacco and alcohol taxes are health taxes. Not an import, so the evaluator-view check does not apply; `scripts/check.ts` passes (model valid). Preflight: the only blocking line is the `gaps` one (no gaps list), which main (95314ddc) shows too (the model has no `gaps` key there either); nothing new.
Previous round: r2 (pass); no open high or medium to re-check, so this round checks the rule's change only.

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | low | text | `adv_years_of_impact` explainer | "The site's one figure for how long a won policy counts" describes the old slider. | Reword as for CTFK: health-law years, @reform_speedup.health_laws. |
