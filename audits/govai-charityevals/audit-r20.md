# Audit: govai-charityevals, round 20 (scoped verification of the merge of rules no-staff-alumni/talent-to-labs with reform-speedup)
Result: 1.867 years of healthy life per $1,000 (merged model; receipt basis 2.995, moved by reform-speedup's per-kind years, 3 for catastrophic policy).
Verdict: pass
Model-sha: feb8e1ed462905ce9beafd975f64fca8b12394a03bd509f72a3e1a13ed5768fa
Rules: 0.17.0
Scope: text only (summary, story, gaps, write-up) against the merged model, after the builder's text fixes (/tmp/merge-fix/govai-charityevals.md).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| - | - | - | - | No open high or medium | - | - |

## Checks
- Preflight: passes (only the low "simulation out of date" line).
- Branch shares recomputed from w_* x evidence x counterfactual x credit (rowvals): training 80.3%, research 14.1%, Code 5.6%; summary and write-up say 80% / 14% / 6% (three places each, consistent).
- Typed numbers against rowvals: 17% working (fb_share_working), 5 years stay (field_work_years 5), adjustments 0.8 / 0.6 / 0.5 / 0.9 / 0.75 / 0.95, Code credit 0.034 ("about 3%"), next dollar 42%, other benefits +15%, threat-model harm -3%, capabilities 0.3 via placeholder: all match.
- "The years move the result several-fold": reform_speedup.catastrophic_policy is 3 (range 1 to 10), not a slider; the text says "years a cut counts" without a slider and without a stale default.
- Rules: no staff-alumni route counted (gap, write-up paragraph and routes say left out); no win-years slider named; the participants' alumni mentions are the training branch's own.
