# Audit: california-yimby-education-fund-charityevals, round 9 (re-verification of coverage gap)

Result: 0.005471 years of healthy life per $1,000 (was 0.003556). Verdict: pass.
Model-sha: e052461c6ef2ef29d6f85097be5d996b6c354c01e848887575e699112151f620
Rules: 0.19.7
Scope: Coverage re-audit, Dec 2026: the share of spending whose work the model credits, and the cost cut to the modelled work. Changed: work with no effect counted (other bills, the Alliance for Housing and Climate Solutions): left-out gap of 35% of spending and `program_spend` times `modelled_work_share` (= `adu_family_spend_share` + `oth_family_spend_share`, 65% at the defaults), once; the credit rows use the spending shares, not `program_spend`, so the branches' dollars are unchanged. `git diff 31c33716` on the model and write-up. `scripts/check.ts california-yimby-education-fund-charityevals` passes. The headline moves by the factor the cost cut implies (1 / the modelled share).
Previous round: r8 (pass).

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | none | | | Gap entry is left-out, of spending, with share equal to the cost cut at the defaults; the cost is cut once; the branches' effects and dollars are not cut with it; no prose still says the left-out work counts nothing with its cost counted. | |
