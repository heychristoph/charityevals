# Audit: wwf-charityevals, round 11 (re-verification of coverage gap)

Result: 0.001752 years of healthy life per $1,000 (was 0.001538). Verdict: pass (after the fix in finding 1).
Model-sha: 4ff3b2fe180c5d018bf599dc4c2e831be79464ebd873dcd8d7367aae8c4fb6f6
Rules: 0.19.7
Scope: Coverage re-audit, Dec 2026: the share of spending whose work the model credits, and the cost cut to the modelled work. Changed: rest of public education (the magazine, Earth Hour, Wild Classroom, PSAs) valued at 0: left-out gap of 12% of spending; `program_spend` = `program_expenses - public_education * (1 - edu_modelled_share)` (5%, 2% to 10%), once. Review fix: `edu_unmodelled_benefits_adj` (was -0.5, 0, +3: a signed share adding value for the rest of public education) is now fixed at 0, because that work's money is out of the cost and it must get no value; the explainers of `public_education` and the write-up line were reworded to match. `git diff 31c33716` on the model and write-up. `scripts/check.ts wwf-charityevals` passes. The headline moves by the factor the cost cut implies (1 / the modelled share).
Previous round: r10 (pass).

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | medium (fixed) | stale value | `edu_unmodelled_benefits_adj` | The row still added value (-50% to +300% of the schools' branch) for the rest of public education, whose money is now out of the cost. | Fixed at 0 (low = best = high), explainers and write-up reworded. |
| 2 | none | | | Gap entry is left-out, of spending, with share equal to the cost cut at the defaults; the cost is cut once; the branches' effects and dollars are not cut with it; no prose still says the left-out work counts nothing with its cost counted. | |
