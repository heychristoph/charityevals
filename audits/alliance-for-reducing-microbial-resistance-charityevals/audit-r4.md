# Audit: alliance-for-reducing-microbial-resistance-charityevals, round 4 (re-verification of coverage gap)

Result: 0.09689 years of healthy life per $1,000 (was 0.05813). Verdict: pass.
Model-sha: b7a1e17311214a38237ff4f2dda5d9e938d32ba2955e30a8a9f69440e5443fb6
Rules: 0.19.7
Scope: Coverage re-audit, Dec 2026: the share of spending whose work the model credits, and the cost cut to the modelled work. Changed: national advocacy, commissioned research and G7 work (no change won): left-out gap of 40% of spending (our estimate, 30% to 50%) and `program_spend` = `total_expenses * modelled_work_share` (0.6, 0.5 to 0.7), once. `git diff 31c33716` on the model and write-up. `scripts/check.ts alliance-for-reducing-microbial-resistance-charityevals` passes. The headline moves by the factor the cost cut implies (1 / the modelled share).
Previous round: r3 (pass).

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | none | | | Gap entry is left-out, of spending, with share equal to the cost cut at the defaults; the cost is cut once; the branches' effects and dollars are not cut with it; no prose still says the left-out work counts nothing with its cost counted. | |
