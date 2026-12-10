# Audit: earthjustice-charityevals-biodiversity, round 8 (verification of rule reform-speedup)

Result: 6.266e-7 years of healthy life per $1,000 (main 7.685e-7, -18%: the move is the rule's, climate_policy (5 -> 4 years)). Verdict: pass
Model-sha: c7fcd2cee22a8b91012c0168b13a96e0b32c27df6039a2a9b60bcf49cf3c0944
Rules: 0.15.1
Scope: Scoped verification of rule reform-speedup (rules 0.15.0/0.15.1, docs/normalization.md 2.9). `git diff 95314ddc..HEAD` on the model and write-up: `years_protected` reads `@reform_speedup.climate_policy` (one line); write-up not changed. The kind fits: a restored forest-protection rule counted mostly for its carbon (71% of the result); no kind is closer, see low 1. Not an import, so the evaluator-view check does not apply; `scripts/check.ts` passes (model valid). Preflight: the only blocking line is the `gaps` one (no gaps list), which main (95314ddc) shows too (the model has no `gaps` key there either); nothing new.
Previous round: r7 (pass); no open high or medium to re-check, so this round checks the rule's change only.

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | low | kind | `years_protected` | Tongass roadless protection restored by a lawsuit; none of the eight kinds is a conservation rule. `climate_policy` is defensible (the carbon is 71% of the result) and the move is the rule's; the kind could instead be `other` (5, 1 to 12), which would raise the result about 25%. | Keep `climate_policy`; if the owner wants a conservation kind, add it to facts/reform_speedup.json. |

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main (#130-#132) into the reform-speedup branch: both sides' changes combined. Mechanical: headline 6.266e-7 → 0.000004771 (+6.6e+2%), 6 rows changed, against 8b6a06ab.
