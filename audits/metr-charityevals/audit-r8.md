# Audit: metr-charityevals, round 8 (scoped verification)
Result: 0.03024 (unchanged by the text fixes; range 0.001811 - 0.2047, 0% at or below zero); cause median 0.3010 (x0.100). Verdict: pass.
Model-sha: fed64728e4f240621dbbf3a9e11c5bb5d2b4e8c93ef580e199b4b7db4c46d76d
Rules: 0.10.1
Scope: verification of the fixes to round 7's findings (the staff-alumni family rule, 9 December 2026). Not a source or scope re-audit.
Preflight: 1 blocking, pre-existing: no gaps list (templates.md Convention 14); lows: lint ranges, generated/distributions.json out of date. No line from this change.
Previous round: r7 'fix needed' with one medium (typed results or shares stale after the route) and lows; all mediums are fixed (below); nothing carried over.

Checks done: fixes read in the write-up and model (the fix commits are merged into this branch from fix-a3); every typed figure recomputed with the engine (audit-model tornado and scratch runs with the Long-run value set: discount_rate 0.001, never_started_weight 1); result and range unchanged by the text-only fixes (same Model-sha as the rows' content, the write-up is outside the fingerprint where only prose changed); route shares and notes agree with the new values; no new typed number left stale; story check (scripts/story.ts) still runs and the story's last step is the residual; staff-alumni rows untouched, so the rule stays intact (staff only, own mix, cap once).

Finding 1 (medium, typed results after the route) fixed: write-up now types 0.0023 to 0.30 (tornado 0.002298 - 0.3024), 0.0088 to 0.25 (0.008758 - 0.2450), 0.32 (ai_misuse_cost_share 0.1: 0.3190), Long-run about 0.84 (scratch run with discount_rate 0.001 and never_started_weight 1: 0.8400). Status line says the typed ranges were recomputed. Finding 2 (low) fixed in the fact.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| - | low | pre-existing / open | - | no gaps list (templates.md Convention 14) | - | outside this change or cosmetic (recorded, not blocking) | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| staff_share_working | https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf | verified | the fact's note now cites the 60% to pp. 11-12 and the third to the 2024 Form 990 Part III |

## Drivers
Unchanged from round 7: see audit-r7.md. No open high or medium finding.
