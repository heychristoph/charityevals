# Audit: ican-charityevals, round 8 (scoped verification)
Result: 2.870 (unchanged; range 0.1031 - 26.75, 0% at or below zero); cause median 0.2477 (x11.6). Verdict: pass.
Model-sha: a68f152844feef1b89cb46c71a959153a45aa38b1cba9a8a6984dfff0ff219a7
Rules: 0.10.1
Scope: verification of the fixes to round 7's findings (the staff-alumni family rule, 9 December 2026). Not a source or scope re-audit.
Preflight: 1 blocking, pre-existing: no gaps list; low: generated/distributions.json out of date. No line from this change.
Previous round: r7 'fix needed' with one medium (typed results or shares stale after the route) and lows; all mediums are fixed (below); nothing carried over.

Checks done: fixes read in the write-up and model (the fix commits are merged into this branch from fix-a3); every typed figure recomputed with the engine (audit-model tornado and scratch runs with the Long-run value set: discount_rate 0.001, never_started_weight 1); result and range unchanged by the text-only fixes (same Model-sha as the rows' content, the write-up is outside the fingerprint where only prose changed); route shares and notes agree with the new values; no new typed number left stale; story check (scripts/story.ts) still runs and the story's last step is the residual; staff-alumni rows untouched, so the rule stays intact (staff only, own mix, cap once).

Finding 1 (medium) fixed: write-up types about 0.51 to 27 (nuclear_catastrophe_cut 0.5070 - 26.50), about 1.9 to 12 (tpnw_vs_typical 1.936 - 12.21), about 1.3 to 7.1 (campaign evidence 1.343 - 7.145), Long-run about 11 (scratch run 11.16); the shares sentence says they are before the staff alumni route. Finding 2 (low) fixed in the fact.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| - | low | pre-existing / open | - | no gaps list | - | outside this change or cosmetic (recorded, not blocking) | none |
| - | low | pre-existing / open | - | result 11.6x the ranked cause median: row found earlier, no new defect | - | outside this change or cosmetic (recorded, not blocking) | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| staff_share_working | https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf | verified | the fact's note now cites the 60% to pp. 11-12 and the third to the 2024 Form 990 Part III |

## Drivers
Unchanged from round 7: see audit-r7.md. No open high or medium finding.
