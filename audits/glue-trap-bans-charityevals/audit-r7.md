# Audit: glue-trap-bans-charityevals, round 7 (verification of rule reform-speedup)

Result: 0.00016 years of healthy life per $1,000 (check.ts, our view); the evaluator view is not touched (own model, no imports). Verdict: pass.
Verdict: pass
Model-sha: cc2c8f007aaa810a519f45cf280ef663488076b232e3d346f3515e9e2ba8a6e4
Rules: 0.14.3
Scope: `git diff 95314ddc..HEAD` on the model and write-up (only years_of_impact now read @reform_speedup.animal_laws; explainers reworded), kind fit, text quoting the years or the slider, preflight.
Previous round: round 6; its open findings are not re-opened (scoped).

## Checks
- Diff: only the rule's change; nothing else changed. Kind: a state ban plus business switches: animal_laws fits.
- Preflight: no blocking line beyond those the untouched model rows already gave on main (gaps/routes lists, shared-fact lines, out-of-date simulation); none is from this rule.

No findings.
