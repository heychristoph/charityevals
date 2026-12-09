# Audit: the-humane-league-charityevals-corporate-campaigns, round 7 (scoped verification of rules sads-v2 and broiler-breeders)
Result: 0.4509 ced/$ = 0.002668 years of healthy life per 1,000 dollars (range 7.523e-4 – 0.008873, 0% of draws at or below zero, as audit-model prints them: the page's). Composition: US and global cage-free accountability, hens only (battery 7.841 / enriched 3.716 SADs a hen-year by `battery_share`). Headline 0.002557 -> 0.002668 (+4.3%).
Verdict: pass
Model-sha: 342400da44f34b3418cc7706cabcdb6311303a0a066b62bb0f84c61790692102
Rules: 0.11.1
Scope: The two rules (sads-v2, broiler-breeders; docs/normalization.md 2.4) against this model: the model JSON and its write-up are byte-identical to main 6ca6ece6 (`git diff 6ca6ece6..HEAD` empty), so only shared facts moved. Checked that the headline moved by the rules' factor and direction, that no model-own judgment is anchored on a restated figure, and that no text types a figure or composition the rules changed. Engine run in a clean export of 6ca6ece6 and at HEAD. Headline before -> now: 0.002557 -> 0.002668 (+4.3%). The move is the rules' and the direction they give for a cage-free hen branch: hen figures down (battery x0.448, enriched x1.22, mixed by `battery_share`), slider x2.23, net +4.3%. The 'pressed pledges kept at 92% against 77%' text is pledge data, not SADs, so unaffected. The model still reads The Humane League's own rows (the owner decision moved FarmKind and ACE to read this model, not the reverse).
Preflight: one blocking line, `gaps` list missing: pre-existing, identical on a clean export of main 6ca6ece6. No new line.

Findings: none.

## Sources checked
| (all rows) | engine at 6ca6ece6 and at HEAD | verified | sads_2024, sads_2025, ced_chicken(_2025), outcome_total compared |

## Drivers
- `mobiliser_share`, `win_years_counted`, `daly_per_sad`, `missing_data_discount`, `acc_counterfactual_share`: unchanged judgments.
- `chicken_vs_person` (#6) and `@sad_factors.sads_per_hen_year_cage_to_aviary` (#7): the two shared inputs the rules moved, in opposite directions.

Sanity check: 0.0027, 1.8x the ranked animal-welfare median (0.00149), 0% of draws at or below zero; plausible for the largest cage-free accountability campaigner, and the write-up types no restated figure.
