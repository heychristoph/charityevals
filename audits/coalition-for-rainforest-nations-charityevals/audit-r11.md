# Audit: coalition-for-rainforest-nations-charityevals, round 11 (verification of rule reform-speedup)

Result: 0.0000458 years of healthy life per $1,000 (main 0.00005316, -14%: the move is the rule's, climate_policy (5 -> 4 years), finance-goal branch only). Verdict: pass
Model-sha: 8f126b6d163f3ddc584de1ca54a9af181720703b2b691784b9009b39010cf747
Rules: 0.15.1
Scope: Scoped verification of rule reform-speedup (rules 0.15.0/0.15.1, docs/normalization.md 2.9). `git diff 95314ddc..HEAD` on the model and write-up: `fin_years` formula and explainer read `@reform_speedup.climate_policy`; nothing else; write-up not changed. The kind fits: the COP29 climate-finance goal is climate policy; the forest branches read no reform years. Not an import, so the evaluator-view check does not apply; `scripts/check.ts` passes (model valid). Preflight: the only blocking line is the `gaps` one (no gaps list), which main (95314ddc) shows too (the model has no `gaps` key there either); nothing new.
Previous round: r10 (pass); no open high or medium to re-check, so this round checks the rule's change only.

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| | | | | No finding. | |

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main (#130-#132) into the reform-speedup branch: both sides' changes combined. Mechanical: headline 0.0000458 → 0.008613 (+1.9e+4%), 17 rows changed, against 8b6a06ab.

Re-stamped (18 Dec 2026), rule aid-budget-fixed-share: Shared figure for how fixed donors' aid budgets are (@aid_value.aid_budget_fixed_share, docs/normalization.md 2.20) replaces this model's own typed share, so every model valuing aid taken from or returned to donors' other aid reads one figure. Mechanical: headline unchanged, against HEAD.
