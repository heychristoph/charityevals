# Audit: insect-farming-lmics-charityevals, round 16 (verification of rule reform-speedup)

Result: 0.039 years of healthy life per $1,000 (check.ts, our view); the evaluator view is not touched (own model, no imports). Verdict: pass.
Verdict: pass
Model-sha: e146467edf5a16ac69695651a1b9702772b137a35b053201a0168b8ae7445684
Rules: 0.14.3
Scope: `git diff 95314ddc..HEAD` on the model and write-up (only years_of_impact now read @reform_speedup.animal_laws; explainers reworded), kind fit, text quoting the years or the slider, preflight.
Previous round: round 15; its open findings are not re-opened (scoped).

## Checks
- Diff: only the rule's change; nothing else changed. Kind: subsidies and donor programmes not started: animal_laws is the nearest kind (a low: no kind covers farm-sector subsidy; the fix would be a new kind, not a change here).
- Preflight: no blocking line beyond those the untouched model rows already gave on main (gaps/routes lists, shared-fact lines, out-of-date simulation); none is from this rule.

No findings.
