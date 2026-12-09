# Audit: ibbis-charityevals, round 9 (scoped verification)
Result: 2.711 (unchanged; range 0.2680 - 20.28, 0% at or below zero); cause median 0.2477 (x10.9). Verdict: pass.
Model-sha: 08f411992e47f5d0e5b56410d425eaa3e28e4008d24bcc8a2da9142dcd55aa0b
Rules: 0.10.1
Scope: verification of the fixes to round 8's findings (the staff-alumni family rule, 9 December 2026). Not a source or scope re-audit.
Preflight: 1 blocking, pre-existing: no gaps list; lows: lint ranges, generated/distributions.json out of date. No line from this change.
Previous round: r8 'fix needed' with one medium (typed results or shares stale after the route) and lows; all mediums are fixed (below); nothing carried over.

Checks done: fixes read in the write-up and model (the fix commits are merged into this branch from fix-a3); every typed figure recomputed with the engine (audit-model tornado and scratch runs with the Long-run value set: discount_rate 0.001, never_started_weight 1); result and range unchanged by the text-only fixes (same Model-sha as the rows' content, the write-up is outside the fingerprint where only prose changed); route shares and notes agree with the new values; no new typed number left stale; story check (scripts/story.ts) still runs and the story's last step is the residual; staff-alumni rows untouched, so the rule stays intact (staff only, own mix, cap once).

Finding 1 (medium) fixed: write-up types 0.59 to 8.3 (tornado 0.5856 - 8.277), about 1.5 to 15 (bio_catastrophe_cut 1.475 - 15.08, extinction 1.508 - 14.75), 1.2 to 4.3 (@next_dollar.ibbis 1.175 - 4.293), Long-run about 47 (scratch run 47.11); 'What drives' now says its shares are of the result before the staff alumni route, which adds {{row:alumni_share}}. Finding 2 (low) fixed in the fact.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| - | low | pre-existing / open | - | no gaps list | - | outside this change or cosmetic (recorded, not blocking) | none |
| - | low | pre-existing / open | - | result 10.9x the ranked cause median (the lint's far-above line is 10x): row found in the earlier round, family bio cuts and the +30% cap step, no new defect | - | outside this change or cosmetic (recorded, not blocking) | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| staff_share_working | https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf | verified | the fact's note now cites the 60% to pp. 11-12 and the third to the 2024 Form 990 Part III |

## Drivers
Unchanged from round 8: see audit-r8.md. No open high or medium finding.
