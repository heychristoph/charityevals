# Audit: lever-foundation-charityevals-plant-based, round 6 (verification of rule reform-speedup)

Result: 0.0085 years of healthy life per $1,000 (check.ts, our view); the evaluator view is not touched (own model, no imports). Verdict: fail.
Verdict: fail
Model-sha: ef0dc2d34b82ea4d17096b11285227f6e00d6c6d8338769d6daf3061ea43dfd9
Rules: 0.14.3
Scope: `git diff 95314ddc..HEAD` on the model and write-up (only years_of_impact now read @reform_speedup.institutional_food; explainers reworded), kind fit, text quoting the years or the slider, preflight.
Previous round: round 5; its open findings are not re-opened (scoped).

## Checks
- Diff: only the rule's change; nothing else changed. Kind: menu and procurement policies: institutional_food fits.
- Preflight: no blocking line beyond those the untouched model rows already gave on main (gaps/routes lists, shared-fact lines, out-of-date simulation); none is from this rule.

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | medium | stale text | text | writeups/lever-foundation-charityevals-plant-based.md line 27 lists 'the years a won reform counts' among 'the site-wide sliders'; it is now the per-kind fact @reform_speedup.institutional_food (4 years, 2 to 8), not a slider. | Line 27: 'The site-wide sliders: the mobiliser's share and how much an unmeasured result counts; and the shared years a won menu change counts (4, 2 to 8).' |
