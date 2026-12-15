# Audit: drug-policy-alliance-charityevals, round 11 (re-verification of coverage gap)

Result: -0.003222 years of healthy life per $1,000 (was -0.001933). Verdict: pass.
Model-sha: 4fd0ce7f0213e4708d4bed887bc4de68c321496c0d5f104fdd2cb41ddb1872c0
Rules: 0.19.7
Scope: Coverage re-audit, Dec 2026: the share of spending whose work the model credits, and the cost cut to the modelled work. Changed: other state and federal work with no branch: left-out gap of 40% of spending (our estimate, 30% to 50%) and `program_spend` times `modelled_work_share` (0.6, 0.5 to 0.7), once. `git diff 31c33716` on the model and write-up. `scripts/check.ts drug-policy-alliance-charityevals` passes. The headline moves by the factor the cost cut implies (1 / the modelled share).
Previous round: r10 (pass).

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | none | | | Gap entry is left-out, of spending, with share equal to the cost cut at the defaults; the cost is cut once; the branches' effects and dollars are not cut with it; no prose still says the left-out work counts nothing with its cost counted. | |
