# Audit: council-on-strategic-risks-charityevals, round 13 (scoped verification)
Result: 8.827 (unchanged; range 1.217 - 58.31, 0% at or below zero); cause median 0.2477 (x35.6). Verdict: pass.
Model-sha: d7c1e95359d17403fc802f13a579f7d6f2b37bdb39147838eb2adde29f6a8854
Rules: 0.10.1
Scope: verification of the fixes to round 12's findings (the staff-alumni family rule, 9 December 2026). Not a source or scope re-audit.
Preflight: 2 blocking, both pre-existing: INV-4 hazard_harm_share vs @forecasting_org.forecast_hazard_share and no gaps list; low: generated/distributions.json out of date. No line from this change.
Previous round: r12 'fix needed' with one medium (typed results or shares stale after the route) and lows; all mediums are fixed (below); nothing carried over.

Checks done: fixes read in the write-up and model (the fix commits are merged into this branch from fix-a3); every typed figure recomputed with the engine (audit-model tornado and scratch runs with the Long-run value set: discount_rate 0.001, never_started_weight 1); result and range unchanged by the text-only fixes (same Model-sha as the rows' content, the write-up is outside the fingerprint where only prose changed); route shares and notes agree with the new values; no new typed number left stale; story check (scripts/story.ts) still runs and the story's last step is the residual; staff-alumni rows untouched, so the rule stays intact (staff only, own mix, cap once).

Finding 1 (medium) fixed: the summary now says the 68%/24%/8% are 'before the staff alumni route, which adds {{row:alumni_share}} of the result'; the write-up says the same. Finding 2 (low) fixed: 4.2 to 55 (tornado 4.230 - 54.79), 9.5 to 7.9 (scratch run csw_bio_share 0.45 -> 9.526, 0.8 -> 7.895), 5.1 to 16.9 (fb_share_working 5.052 - 16.92). Finding 4 (low) fixed in the fact. Finding 3 (low, story rewritten from one line to a block) not fixed; scripts/story.ts still reads the model.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| - | low | pre-existing / open | - | INV-4 hazard_harm_share copy of @forecasting_org.forecast_hazard_share (fix: read the shared fact) | - | outside this change or cosmetic (recorded, not blocking) | none |
| - | low | pre-existing / open | - | no gaps list | - | outside this change or cosmetic (recorded, not blocking) | none |
| - | low | pre-existing / open | - | story block is pretty-printed (r12 low 3, not fixed): restore the one-line form | - | outside this change or cosmetic (recorded, not blocking) | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| staff_share_working | https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf | verified | the fact's note now cites the 60% to pp. 11-12 and the third to the 2024 Form 990 Part III |

## Drivers
Unchanged from round 12: see audit-r12.md. No open high or medium finding.
