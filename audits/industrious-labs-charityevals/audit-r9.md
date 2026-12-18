# Audit: industrious-labs-charityevals, round 9 (re-verification of coverage gap)

Result: 0.002293 years of healthy life per $1,000 (was 0.001491). Verdict: pass.
Model-sha: 30670e0d1dfe849abf9b5697c685392d76571f804c7943942cbc90e7b808e000
Rules: 0.19.7
Scope: Coverage re-audit, Dec 2026: the share of spending whose work the model credits, and the cost cut to the modelled work. Changed: aluminium, cement and landfill campaigns (no win counted): left-out gap of 35% of spending (our estimate) and `program_spend` = `program_expenses * modelled_work_share` (0.65, 0.5 to 0.8), once. `git diff 31c33716` on the model and write-up. `scripts/check.ts industrious-labs-charityevals` passes. The headline moves by the factor the cost cut implies (1 / the modelled share).
Previous round: r8 (pass).

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | none | | | Gap entry is left-out, of spending, with share equal to the cost cut at the defaults; the cost is cut once; the branches' effects and dollars are not cut with it; no prose still says the left-out work counts nothing with its cost counted. | |

Re-stamped (15 Dec 2026): source.url moved to the model's own page: with its coverage at 65% (under 90%) Giving Green's figure leads the charity by owner order (docs/normalization.md 2.17). Mechanical: headline unchanged.

Re-stamped (17 Dec 2026): source.url moved to the charity's page: this model now leads it, Giving Green's model being held; no number changed. Mechanical: headline unchanged, against 320bfe57.
