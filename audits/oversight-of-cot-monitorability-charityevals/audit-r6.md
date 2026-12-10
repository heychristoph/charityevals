# Audit: oversight-of-cot-monitorability-charityevals, round 6 (scoped verification)
Result: 0.01200 (unchanged; range 0.000 - 0.1274, 21% at or below zero, pre-existing); cause median 0.3010 (x0.040, pre-existing far-below, 0.031 before the route). Verdict: pass.
Model-sha: 3226501bf47a497ab7d19a51bde0a4c0fe967de7fc2ea9ad9de919bb2e05d511
Rules: 0.10.1
Scope: verification of the fixes to round 5's findings (the staff-alumni family rule, 9 December 2026). Not a source or scope re-audit.
Preflight: Passes (no blocking problem); low: generated/distributions.json out of date. (Earlier round's blocker compute_per_year no longer appears.)
Previous round: r5 'fix needed' with one medium (typed results or shares stale after the route) and lows; all mediums are fixed (below); nothing carried over.

Checks done: fixes read in the write-up and model (the fix commits are merged into this branch from fix-a3); every typed figure recomputed with the engine (audit-model tornado and scratch runs with the Long-run value set: discount_rate 0.001, never_started_weight 1); result and range unchanged by the text-only fixes (same Model-sha as the rows' content, the write-up is outside the fingerprint where only prose changed); route shares and notes agree with the new values; no new typed number left stale; story check (scripts/story.ts) still runs and the story's last step is the residual; staff-alumni rows untouched, so the rule stays intact (staff only, own mix, cap once).

Finding 1 (medium) fixed: route notes now read '0.0061 of 0.0120' and '0.0120 against 0.0061 without it' (scratch: ai_misuse_cost_share 0 -> 0.006136; result 0.011997); the 49% holds. Finding 3 (low) fixed: the write-up uses {{row:fb_staff_years_per_person}}. Finding 4 (low) fixed in the fact. Finding 2 (low, alumni_adj also takes fb_evidence_adj and leverage_funging_adj) not changed by the fixer: still low, no effect at the best guess because the cap binds and both are 1.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| - | low | pre-existing / open | - | alumni_adj takes evidence and funging as well as the rule's missing-data and mobiliser steps (earlier low 2, not fixed): drop fb_evidence_adj and leverage_funging_adj, or write the three steps into the rule's idea-model note; no effect at the best guess (both 1, cap binds) | - | outside this change or cosmetic (recorded, not blocking) | none |
| - | low | pre-existing / open | - | result below a tenth of the cause median (x0.040): pre-existing far-below, 0.031 before the route | - | outside this change or cosmetic (recorded, not blocking) | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| staff_share_working | https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf | verified | the fact's note now cites the 60% to pp. 11-12 and the third to the 2024 Form 990 Part III |

## Drivers
Unchanged from round 5: see audit-r5.md. No open high or medium finding.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline unchanged, 1 row changed, against 61efceb0.
