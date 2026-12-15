# Audit: fair-tax-foundation-charityevals, round 11 (re-verification of coverage gap)

Result: 0.001764 years of healthy life per $1,000 (was 0.001552). Verdict: pass.
Model-sha: 174ef367e0750c865b8f5af55f7494333eb96e9dce408bd27a2a6eb73430dce2
Rules: 0.19.7
Scope: Coverage re-audit, Dec 2026: the share of spending whose work the model credits, and the cost cut to the modelled work. Changed: Councils for Fair Tax, Fair Tax Week, the reporting hub and investor research (no effect counted): left-out gap of 12% of spending (our estimate, 8% to 20%) and `program_spend` times `modelled_work_share` (0.88, 0.8 to 0.92), once. `git diff 31c33716` on the model and write-up. `scripts/check.ts fair-tax-foundation-charityevals` passes. The headline moves by the factor the cost cut implies (1 / the modelled share).
Previous round: r10 (pass).

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | none | | | Gap entry is left-out, of spending, with share equal to the cost cut at the defaults; the cost is cut once; the branches' effects and dollars are not cut with it; no prose still says the left-out work counts nothing with its cost counted. | |
