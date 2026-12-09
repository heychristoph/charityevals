# Audit: govai-charityevals, round 13 (verification of rule reform-speedup)

Result: 1.4 years of healthy life per $1,000 (check.ts, our view); the evaluator view is not touched (own model, no imports). Verdict: pass.
Verdict: pass
Model-sha: 24a263047aafa85a46b2eb2c9694e9c1549631e3b4fb85fc72c319ef20bafc32
Rules: 0.14.3
Scope: `git diff 95314ddc..HEAD` on the model and write-up (only years_of_impact now read @reform_speedup.catastrophic_policy; explainers reworded), kind fit, text quoting the years or the slider, preflight.
Previous round: round 12; its open findings are not re-opened (scoped).

## Checks
- Diff: only the rule's change; nothing else changed. Kind: AI governance policy: catastrophic_policy fits.
- Preflight: no blocking line beyond those the untouched model rows already gave on main (gaps/routes lists, shared-fact lines, out-of-date simulation); none is from this rule.

No findings.
