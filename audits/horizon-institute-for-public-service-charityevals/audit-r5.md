# Audit: horizon-institute-for-public-service-charityevals, round 5 (scoped verification)
Result: 1.174 (unchanged; range 0.09530 - 8.808, 0% at or below zero); cause median 0.2477 (x4.7). Verdict: pass.
Model-sha: 13f68f410991807d6776f4d8b4a23a32fa2ef27ab6f84076ef8a3ea0d16a38e9
Rules: 0.10.1
Scope: verification of the fixes to round 4's findings (the staff-alumni family rule, 9 December 2026). Not a source or scope re-audit.
Preflight: 1 blocking, pre-existing: INV-4 hazard_harm_share vs @forecasting_org.forecast_hazard_share; lows: generated/distributions.json out of date; prose: the routes table types the staff route's 3.9% (equals alumni_share by construction).
Previous round: r4 'fix needed' with one medium (typed results or shares stale after the route) and lows; all mediums are fixed (below); nothing carried over.

Checks done: fixes read in the write-up and model (the fix commits are merged into this branch from fix-a3); every typed figure recomputed with the engine (audit-model tornado and scratch runs with the Long-run value set: discount_rate 0.001, never_started_weight 1); result and range unchanged by the text-only fixes (same Model-sha as the rows' content, the write-up is outside the fingerprint where only prose changed); route shares and notes agree with the new values; no new typed number left stale; story check (scripts/story.ts) still runs and the story's last step is the residual; staff-alumni rows untouched, so the rule stays intact (staff only, own mix, cap once).

Finding 1 (medium) fixed: staff route share 0.039 and the others times 0.961 (0.327, 0.135, 0.106, 0.043, 0.058, 0.029, 0.029, 0.043, 0.0096, 0.0144, 0.0144; model routes match the audit's list); the write-up table reads 33%, 13%, 11%, 4.3%, 5.8%, 2.9%, 4.3%, 2.9%, staff 3.9%, left-out 1.4% and 0.96%; the route shares sum to 0.98 with the left-out rows, no preflight line. Finding 2: the typed scratch-run pair is gone from the model and write-up. Finding 3: 'to check against the page' removed from fb_stipend_spend. Finding 4 fixed in the fact.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| - | low | pre-existing / open | - | INV-4 hazard_harm_share copy of @forecasting_org.forecast_hazard_share (fix: read the shared fact) | - | outside this change or cosmetic (recorded, not blocking) | none |
| - | low | pre-existing / open | - | preflight prose low: the routes table types the staff route's 3.9% where {{row:alumni_share}} renders it (the route's share equals alumni_share; a typed share is the table's convention) | - | outside this change or cosmetic (recorded, not blocking) | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| staff_share_working | https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf | verified | the fact's note now cites the 60% to pp. 11-12 and the third to the 2024 Form 990 Part III |

## Drivers
Unchanged from round 4: see audit-r4.md. No open high or medium finding.
