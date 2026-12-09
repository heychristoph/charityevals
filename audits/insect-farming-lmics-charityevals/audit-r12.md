# Audit: insect-farming-lmics-charityevals, round 12 (re-verification of rules sads-v2 and broiler-breeders)
Result: 3.943 ced/$ = 0.02333 years of healthy life per 1,000 dollars (range 0.000 - 0.3872, 22% of draws at zero or below); unchanged from round 11 (text only).
Verdict: pass
Model-sha: 4f3f97e95c68b5c886f316bf140f419cbcffac94cd846c5fd19df1031bdb29f9
Rules: 0.11.1
Scope: the fix commit edead416 (`git diff 32d7ca47..edead416`: summary, the people-effect row's explainer, write-up lines 3 and 59); each typed figure checked against facts/welfare_ranges.json and the round-11 rows.
Previous round: round 11 finding 1 (medium, the people-effect explainer said the people terms decide the sign): resolved. It now says they are under 1% of the larvae's term (0.0133 against 3.953 ced/$, 0.3%) and that the sign holds unless a black soldier fly weighs under about 0.01% of a chicken, as the round-11 fix asked; it agrees with the summary and write-up. Finding 2 (low, "a hundredfold"): resolved; summary and write-up line 3 now say "several hundredfold (0.15% to 59% of a chicken's)", the shared range is 0.0015 to 0.59 (about 390-fold). Finding 3 (low, history read as present): resolved ("weights of that round"). Finding 4 (low, `routes`): still open, see below.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | mechanical | routes | Preflight's blocking `routes` line (no routes list), identical on main (6ca6ece6 has no routes list either) and untouched by the fix, so not counted against this round. | Add the routes list as in round 10's note (build-cea references/impact-routes.md). | none |

## Checks
- Preflight: one blocking line, `routes`, the same as main; low: simulation out of date. audit-model: no new finding.
- Value changes: none.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| @welfare_ranges.black_soldier_fly_vs_chicken | facts/welfare_ranges.json | read | low 0.0015, high 0.59 |

## Drivers
Unchanged: `@welfare_ranges.black_soldier_fly_vs_chicken`, `sads_per_farmed_bsf_larva`, `mobiliser_share`, `win_years_counted`, `share_production_slowed`.

Re-stamped (9 Dec 2026): routes list added (impact-routes.md), as audit rounds 10 and 12 asked; no row or value changed. Mechanical: headline unchanged, against 9fde95c3.
