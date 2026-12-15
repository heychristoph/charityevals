# Audit: earthjustice-charityevals-biodiversity, round 9 (re-verification of coverage gap)

Result: 9.541e-6 years of healthy life per $1,000 (was 4.771e-6). Verdict: pass.
Model-sha: 5dd1b722970a6bac25964c0f756fe30d29df89139c2bd643dae924b7d4b5cf67
Rules: 0.19.7
Scope: Coverage re-audit, Dec 2026: the share of spending whose work the model credits, and the cost cut to the modelled work. Changed: the species, ocean and marine-monument wins are valued at 0; a left-out gap of 15% of spending (half the 30% biodiversity slice, our estimate) added and the cost cut by `modelled_work_share` (0.5, 0.33 to 0.67) in `program_spend`, once. Also the main Earthjustice write-up line on the cost. `git diff 31c33716` on the model and write-up. `scripts/check.ts earthjustice-charityevals-biodiversity` passes. The headline moves by the factor the cost cut implies (1 / the modelled share).
Previous round: r8 (pass).

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | none | | | Gap entry is left-out, of spending, with share equal to the cost cut at the defaults; the cost is cut once; the branches' effects and dollars are not cut with it; no prose still says the left-out work counts nothing with its cost counted. | |
