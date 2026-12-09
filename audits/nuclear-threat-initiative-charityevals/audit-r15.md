# Audit: nuclear-threat-initiative-charityevals, round 15 (scoped verification)
Result: 8.203 (unchanged; range 0.9113 - 56.47, 0% at or below zero); cause median 0.2477 (x33.1). Verdict: pass.
Model-sha: d97d0bb5e9314b40ca54ae545a121d278706f0681e25a30b8b33be3714eb96eb
Rules: 0.10.1
Scope: verification of the fixes to round 14's findings (the staff-alumni family rule, 9 December 2026). Not a source or scope re-audit.
Preflight: 2 blocking, both pre-existing: INV-4 hazard_harm_share vs @forecasting_org.forecast_hazard_share and no gaps list; low: generated/distributions.json out of date. No line from this change.
Previous round: r14 'fix needed' with one medium (typed results or shares stale after the route) and lows; all mediums are fixed (below); nothing carried over.

Checks done: fixes read in the write-up and model (the fix commits are merged into this branch from fix-a3); every typed figure recomputed with the engine (audit-model tornado and scratch runs with the Long-run value set: discount_rate 0.001, never_started_weight 1); result and range unchanged by the text-only fixes (same Model-sha as the rows' content, the write-up is outside the fingerprint where only prose changed); route shares and notes agree with the new values; no new typed number left stale; story check (scripts/story.ts) still runs and the story's last step is the residual; staff-alumni rows untouched, so the rule stays intact (staff only, own mix, cap once).

Finding 1 (medium) fixed: write-up types 2.1 to 69 (nuclear_catastrophe_cut 2.120 - 69.04) and Long-run about 41 (scratch run 40.94). Finding 2 (low) fixed in the fact.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| - | low | pre-existing / open | - | INV-4 hazard_harm_share is a literal copy of @forecasting_org.forecast_hazard_share (fix: read the shared fact) | - | outside this change or cosmetic (recorded, not blocking) | none |
| - | low | pre-existing / open | - | no gaps list | - | outside this change or cosmetic (recorded, not blocking) | none |
| - | low | pre-existing / open | - | result 33x the ranked cause median: row found earlier (nuclear cut per $1M, three areas), no new defect | - | outside this change or cosmetic (recorded, not blocking) | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| staff_share_working | https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf | verified | the fact's note now cites the 60% to pp. 11-12 and the third to the 2024 Form 990 Part III |

## Drivers
Unchanged from round 14: see audit-r14.md. No open high or medium finding.
