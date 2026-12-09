# Audit: humane-society-of-the-united-states-charityevals-plant-based, round 7 (re-verification of rules sads-v2 and broiler-breeders)

Result: 0.002425 years of healthy life per $1,000 (0.4098 ced/$; range 3.659e-4 - 0.01360 as the page shows it, 0% of draws at or below zero), unchanged by the fix (text only). Composition at the defaults, recomputed from the rows (ced_* over ced_per_donor_dollar 0.40983): animals 27.8% (ced_fish 0.0352 + ced_chicken 0.0589 + ced_pig 0.0197), eaters' health 32.2%, tonnes 30.0%, species on freed land 10.0%.
Verdict: pass
Model-sha: 0efb3a36b8a7cfc8d7d64fbe7ee0ff4284f48c3b116f8407f09fdc1534c9d764
Rules: 0.11.1
Scope: the finding of round 6 and the change made for it (`git diff 38123601..df130819`: the one composition clause of the summary; the write-up did not change). The model has no routes list or typed shares, and the write-up types no composition.
Preflight: `npx tsx scripts/preflight.ts humane-society-of-the-united-states-charityevals-plant-based`: five blocking lines (four `shared-fact` lines on meat_per_meal_kg, net_kg_co2e_per_kg_meat, health_dalys_per_kg_meat and methane_share, and `gaps`), the same five as round 6 reports for main (6ca6ece6); the fix touched only the summary text, so none is new. Low: simulation out of date. audit-model: result as in round 6 (its one medium line, the span of the model's own ranges, is stated by the summary: "so the range spans orders of magnitude").

Previous round:
- Finding 1 (medium, summary composition typed from the old meal): RESOLVED. The summary now says "about three tenths each from the animals, the eaters' health and the tonnes avoided, and about a tenth from the species on the freed land": computed 27.8%, 32.2%, 30.0% and 10.0%.
- Finding 2 (low, nothing to change): n/a.

No new high or medium introduced by the fix: no row value or formula changed.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| (none) | | | | No open finding in this round's scope. | | |

## Sources checked
No source changed in the model; the shared meal figure's source was checked by the rules' own round.

## Drivers
As in round 6: mobiliser_share, species_existence_value, win_years_counted, missing_data_discount, `@next_dollar.humane_society_of_the_united_states`, us_new_share.
