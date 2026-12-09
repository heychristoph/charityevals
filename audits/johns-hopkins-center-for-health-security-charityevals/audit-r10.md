# Audit: johns-hopkins-center-for-health-security-charityevals, round 10 (scoped verification)
Result: 3.171 (unchanged; range 0.3350 - 25.17, 0% at or below zero); cause median 0.2477 (x12.8). Verdict: pass.
Model-sha: c9ab8e1168bff8615c4dcb810efa86c2d6408c89bef9a129bc439021cf98479f
Rules: 0.10.1
Scope: verification of the fixes to round 9's findings (the staff-alumni family rule, 9 December 2026). Not a source or scope re-audit.
Preflight: 1 blocking, pre-existing: no gaps list; lows: lint ranges, generated/distributions.json out of date. No line from this change.
Previous round: r9 'fix needed' with one medium (typed results or shares stale after the route) and lows; all mediums are fixed (below); nothing carried over.

Checks done: fixes read in the write-up and model (the fix commits are merged into this branch from fix-a3); every typed figure recomputed with the engine (audit-model tornado and scratch runs with the Long-run value set: discount_rate 0.001, never_started_weight 1); result and range unchanged by the text-only fixes (same Model-sha as the rows' content, the write-up is outside the fingerprint where only prose changed); route shares and notes agree with the new values; no new typed number left stale; story check (scripts/story.ts) still runs and the story's last step is the residual; staff-alumni rows untouched, so the rule stays intact (staff only, own mix, cap once).

Finding 1 (medium) fixed: write-up types 1.7 to 18 (bio_catastrophe_cut 1.725 - 17.63, extinction 1.763 - 17.25), 0.68 to 9.7 (win_years_counted 0.6849 - 9.681), Long-run about 57 (scratch run 57.26); the shares sentence now says they are before the staff alumni route, which adds {{row:alumni_share}}. Finding 2 (low) fixed in the fact.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| - | low | pre-existing / open | - | no gaps list | - | outside this change or cosmetic (recorded, not blocking) | none |
| - | low | pre-existing / open | - | result 12.8x the ranked cause median: row found earlier, no new defect | - | outside this change or cosmetic (recorded, not blocking) | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| staff_share_working | https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf | verified | the fact's note now cites the 60% to pp. 11-12 and the third to the 2024 Form 990 Part III |

## Drivers
Unchanged from round 9: see audit-r9.md. No open high or medium finding.
