# Audit: ai-pledge-accountability-charityevals, round 7 (scoped verification of rules sads-v2 and broiler-breeders)

Result: 9.313e-4 years of healthy life per $1,000 (0.1574 ced/$; range 0.000 to 0.008101, 20% of draws at or below zero, as audit-model prints them); before the rules 8.926e-4 (+4.3%, all sads-v2; broiler-breeders did not move it). Composition: all hens, a cage-free pledge's move out of a battery cage (2024 basis, now 7.841 stored = 16.9 v2 days) and out of an enriched cage (2025 basis, now 3.716 stored = 10.7 v2 days) to cage-free, times pledges kept.
Verdict: pass
Model-sha: ff29e48279a8a0ebb6a70abb4d01b9d192a514eebc0969fa9e29c500f79428ca
Rules: 0.11.1
Scope: Rules sads-v2 (shared suffering facts restated on Ambitious Impact's 2026 v2 days, stored on their old basis; chicken slider $chicken_vs_person 0.0023237 to 0.0051832; replaced meal rebuilt) and broiler-breeders (rules 0.11.1). Main before the rules: 6ca6ece6. `git diff 6ca6ece6..HEAD` on the model file and its write-up is empty: facts moved, not the model.
Preflight: pass, no blocking line (lows: one route has no share; distributions.json out of date; both pre-existing)
Previous round: round 6 had no open high or medium.

## Checks

- Diff against main: empty.
- Headline: inventory 0.0008926 to 0.0009313 (+4.3%); audit-model 9.313e-4. Matches.
- Direction: a hen branch stays about level (battery to aviary 17.49 old SADs x 0.00232 vs 7.841 x 0.00518: 0.0406 vs 0.0406 of a person-year-equivalent per hen-year at the old and new anchors, before the species step), the enriched branch rises (3.05 to 3.716 and the slider x2.23). That is what the rules say for cage-free hen figures.
- Both branch explainers say '2024 SADs' and '2025 SADs' and the species step divides by the 2024 and 2025 hen weights: still the stored basis, formulas unchanged.
- Text: the write-up and summary type no SADs figure, meal or composition the rules changed (the 92% and 77% are pledge fulfilment rates, not SADs).

## Findings

none

## Sources checked

No source fetched: the model file and write-up are unchanged since main, so its sources are as the earlier rounds checked them; this round checked the shared facts the model reads (facts/sad_factors.json notes) against the rules' notes.

## Drivers

1. mobiliser_share; 2. win_years_counted; 3. daly_per_sad; 4. missing_data_discount; 5. pressure_share_not_yet. Unchanged by the rules; the hen figures are not in the top five.
