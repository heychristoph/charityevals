# Audit: lead-exposure-elimination-project-charityevals, round 12 (re-verification of coverage gap)

Result: 0.95 years of healthy life per $1,000 (was 0.87). Verdict: pass.
Model-sha: 655a88e598b0684d6de30b93c58cd33b7fc00a1d4138872ee88e5d80dc2d7fc9
Rules: 0.19.7
Scope: Coverage re-audit, December 2026 (docs/normalization.md 2.17: the share of spending whose work the model credits; cost cut to the modelled work). Gap added: research and pilots on non-paint sources (spices, eyeliner, plastic foodware: no win yet) are 8% (5-12%, our estimate) of the spending counted, left out of the cost by a new row paint_work_share in cost_total. Wins and effects are untouched, so the headline rises by about 1/0.92.
Previous round: round 11: pass.

| Severity | Finding | Fix |
|---|---|---|
| Medium | Model summary still said the non-paint work "counts as cost only", contradicting the cost cut. | Reworded: it counts nothing and its cost is left out (a gap). |
| Low | Writeup bullet already says so after the thread's edit; the charity line source records it. | None needed. |

No open high or medium.
