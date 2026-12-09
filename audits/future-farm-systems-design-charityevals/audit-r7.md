# Audit: future-farm-systems-design-charityevals, round 7 (verification of rule reform-speedup)

Result: 0.00024 years of healthy life per $1,000 (check.ts, our view); the evaluator view is not touched (own model, no imports). Verdict: fail.
Verdict: fail
Model-sha: da1214e43988c9b8721d6ceb6dc9d0c2a726cfe395b1bb7a192ceb1eef883a69
Rules: 0.14.3
Scope: `git diff 95314ddc..HEAD` on the model and write-up (only years_of_impact (and two notes reworded) now read @reform_speedup.pledges; explainers reworded), kind fit, text quoting the years or the slider, preflight.
Previous round: round 6; its open findings are not re-opened (scoped).

## Checks
- Diff: only the rule's change; nothing else changed. Kind: makers' voluntary default commitments are pledges: pledges fits.
- Preflight: no blocking line beyond those the untouched model rows already gave on main (gaps/routes lists, shared-fact lines, out-of-date simulation); none is from this rule.

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | medium | stale text | text | writeups/future-farm-systems-design-charityevals.md line 70 names 'the slider's high end (twenty years)'; the pledges fact is 5 best, 12 high, and the model note already says 12. | Line 70: 'The model counts the site's figure for a won pledge (5 years, 2 to 12); the idea's case that designs last for decades lies above even its high end.' Also model explainer on years_of_impact still says 'this slider's high end': say 'the high end of that range'. |
