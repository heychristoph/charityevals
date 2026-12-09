# Audit: lever-foundation-charityevals, round 3 (scoped verification of rules sads-v2 and broiler-breeders)
Result: 4.112 ced/$ = 0.02433 years of healthy life per 1,000 dollars (range 0.004108 – 0.1335, 0% of draws at or below zero, as audit-model prints them: the page's). Composition: cage-free pledges and producers' shifts, hens only (battery 7.841 / enriched 3.716 SADs a hen-year), less the cage-free hens' extra emissions. Headline 0.02382 -> 0.02433 (+2.2%).
Verdict: pass
Model-sha: fb762d3288d1f7c1997747c43378286acdea0f62525b1c124beb786a9af1ea7d
Rules: 0.11.1
Scope: The two rules (sads-v2, broiler-breeders; docs/normalization.md 2.4) against this model: the model JSON and its write-up are byte-identical to main 6ca6ece6 (`git diff 6ca6ece6..HEAD` empty), so only shared facts moved. Checked that the headline moved by the rules' factor and direction, that no model-own judgment is anchored on a restated figure, and that no text types a figure or composition the rules changed. Engine run in a clean export of 6ca6ece6 and at HEAD. Headline before -> now: 0.02382 -> 0.02433 (+2.1%). The move is the rules' and the direction they give for a cage-free hen branch: the hen figures fall x0.448 (battery) and x1.22 (enriched) while the slider rises x2.23, so the branch barely moves; the climate harm is in healthy years and does not scale with the slider. Previous round r2 (0.02385) is on the same figure. No row types a restated figure: the explainers say '2024 SADs' / '2025 SADs' for the stored basis, which still holds.
Preflight: pass (no blocking problem). Known low: generated/distributions.json out of date.

Findings: none.

## Sources checked
| (all rows) | engine at 6ca6ece6 and at HEAD | verified | sads_per_animal_year, sads_2024, sads_2025, ced_chicken(_2025), outcome_total compared |
| facts/sad_factors.json (cage_to_aviary, enriched_to_aviary) | (shared) | read | 7.841 and 3.716 as the rules' diff shows |

## Drivers
- `mobiliser_share`, `win_years_counted`, `daly_per_sad`, `egg_hens_per_pledge`: unchanged judgments.
- `chicken_vs_person` (#6) and `@sad_factors.sads_per_hen_year_cage_to_aviary` (#8, range 4.748 to 13.69): the two shared inputs the rules moved, in opposite directions.

Sanity check: 0.024 is 16x the ranked animal-welfare median, as on main (14.9x, the far-above lint is pre-existing), carried by pledge counts that are Lever's own. The rules' move is small and in the stated direction.
