# Audit: humane-society-of-the-united-states-charityevals, round 8 (verification of rule reform-speedup)

Result: 0.00035 years of healthy life per $1,000 (check.ts, our view); the evaluator view is not touched (own model, no imports). Verdict: fail.
Verdict: fail
Model-sha: 8b2387c93f7a32d607d9f67edbf97c2f380173e5b320ce92e3d29d25f0039d88
Rules: 0.15.1
Scope: `git diff 95314ddc..HEAD` on the model and write-up (only the six *_discounted_years rows now read @reform_speedup.animal_laws; explainers reworded), kind fit, text quoting the years or the slider, preflight.
Previous round: round 7; its open findings are not re-opened (scoped).

## Checks
- Diff: only the rule's change; nothing else changed. Kind: puppy-mill, dog-meat, fur, wildlife, testing and declawing laws: animal_laws fits.
- Preflight: no blocking line beyond those the untouched model rows already gave on main (gaps/routes lists, shared-fact lines, out-of-date simulation); none is from this rule.

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | medium | stale text | text | Rows fur_counterfactual-type share (model line 2353) and the declawing share (line 2791) justify their value 'over the 5 years counted'; @reform_speedup.animal_laws is 7, so the text is stale and the fur 45% (decline 14% a year, farms at 4 years' wait, mean over the years counted) is about 36% over 7 years (0.86^(4+t) averaged t=0..6). | Fur share: 'over the 7 years counted', best 0.36 (0.25 to 0.7 stays); declawing text: 'over the 7 years counted' (value judged, keep 75% or re-judge). Result moves about -7% on the fur branch only. |
