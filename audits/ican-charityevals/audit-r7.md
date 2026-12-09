# Audit: ican-charityevals, round 7 (verification of rule reform-speedup)

Result: 1.4 years of healthy life per $1,000 (check.ts, our view); the evaluator view is not touched (own model, no imports). Verdict: fail.
Verdict: fail
Model-sha: 603ec9914d0c1bd8447e7358a448d8b5ff1d4f36d229d111ecafb182828a1734
Rules: 0.14.3
Scope: `git diff 95314ddc..HEAD` on the model and write-up (only years_of_impact now read @reform_speedup.catastrophic_policy; explainers reworded), kind fit, text quoting the years or the slider, preflight.
Previous round: round 6; its open findings are not re-opened (scoped).

## Checks
- Diff: only the rule's change; nothing else changed. Kind: a nuclear-weapons treaty and norms, a catastrophic-risk policy: catastrophic_policy fits.
- Preflight: no blocking line beyond those the untouched model rows already gave on main (gaps/routes lists, shared-fact lines, out-of-date simulation); none is from this rule.

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | medium | stale text | text | writeups/ican-charityevals.md line 49 says 'The shared slider runs from 1 to 20 years'; the slider is gone and @reform_speedup.catastrophic_policy is 3 (1 to 10). | Line 49: 'The shared figure for a catastrophic-risk policy is 3 years, 1 to 10.' |
