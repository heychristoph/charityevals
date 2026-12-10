# Audit: coalition-for-rainforest-nations-charityevals, round 11 (verification of rule reform-speedup)

Result: 0.0000458 years of healthy life per $1,000 (main 0.00005316, -14%: the move is the rule's, climate_policy (5 -> 4 years), finance-goal branch only). Verdict: pass
Model-sha: a01587015a9c50167ad384f6513f2047525ea6cd856f7cc5f8f1b3d506cabdc5
Rules: 0.15.1
Scope: Scoped verification of rule reform-speedup (rules 0.15.0/0.15.1, docs/normalization.md 2.9). `git diff 95314ddc..HEAD` on the model and write-up: `fin_years` formula and explainer read `@reform_speedup.climate_policy`; nothing else; write-up not changed. The kind fits: the COP29 climate-finance goal is climate policy; the forest branches read no reform years. Not an import, so the evaluator-view check does not apply; `scripts/check.ts` passes (model valid). Preflight: the only blocking line is the `gaps` one (no gaps list), which main (95314ddc) shows too (the model has no `gaps` key there either); nothing new.
Previous round: r10 (pass); no open high or medium to re-check, so this round checks the rule's change only.

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| | | | | No finding. | |

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main (#130-#132) into the reform-speedup branch: both sides' changes combined. Mechanical: headline 0.0000458 → 0.008613 (+1.9e+4%), 17 rows changed, against 8b6a06ab.
