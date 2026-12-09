# Audit: animal-policy-international-charityevals, round 4 (scoped verification of rules sads-v2 and broiler-breeders)

Result: 7.182e-4 years of healthy life per $1,000 (0.1214 ced/$; range -0.003795 to 0.03048, 61% of draws at or below zero, as audit-model prints them); main before the rules 5.202e-4 (+38%, sads-v2). Composition: gain 0.158 ced (EU hens, mostly out of battery cages, about 94%; UK and NZ sows and NZ hens the rest) less the shoppers' cost 0.0367 ced; EU branch about 94% of outcomes.
Verdict: fail
Model-sha: 568b907f7f7039207dd9de43b2a08e7c7ee0c78df09c71156f73af6513b00c17
Rules: 0.11.1
Scope: Rules sads-v2 (shared suffering facts restated on Ambitious Impact's 2026 v2 days, stored on their old basis; chicken slider $chicken_vs_person 0.0023237 to 0.0051832; replaced meal rebuilt) and broiler-breeders (rules 0.11.1). Main before the rules: 6ca6ece6. `git diff 6ca6ece6..HEAD` on the model file and its write-up is empty: facts moved, not the model.
Preflight: one blocking line, pre-existing and unchanged (the file is unchanged since main): high gaps, no gaps list (Convention 14). Lows: eu_battery_cost_ratio has no range; distributions.json out of date. No new blocking line.
Previous round: round 3 (income-wellbeing-anchor) had no open high or medium.

## Checks

- Diff against main: empty.
- Headline: inventory 0.0005202 to 0.0007182; audit-model 7.182e-4. Matches.
- Direction: the hen branch moves up with the enriched figure (3.05 to 3.716 and the slider x2.23); the battery hen and the sow stay level (16.71 to 7.65 on the sow's stored figure x the 2.23 slider); the people's compliance cost does not move (it is divided by the slider and multiplied back). So the net gain rises, as the rules say.
- Row `sads_per_hen_year`, `sads_per_sow_year` and `sads_per_hen_year_enriched` read the restated facts; the species step is unchanged.
- The old shared figures survive in text and one judgment (finding 2) and the sign of the summary is stale (finding 1).

## Findings

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | summary, write-up, story | The summary and the write-up's first paragraph call the result a net harm ('the shoppers' cost ... outweighs the hens' and sows' gain, so the result is a net harm ... it turns positive only with chickens weighed about two hundred times higher'). The result has been a net gain since before the rules (main: +0.0005202; now +0.0007182; it was -0.0001888 at round 3, then the pain-weight and later rules flipped it), and sads-v2 raises the animals' side again: the gain in chicken pain days is 0.158 per donor dollar (ced_chicken 0.0951 + ced_chicken_2025 0.0575 + ced_pig 0.0054), the shoppers' cost 0.0367 (ced_from_uov). Stale text, not stale arithmetic, but it tells a reader the opposite sign. | audit-model: Bottom line 0.1214 ced/$ = 7.182e-4; rows ced_chicken, ced_chicken_2025, ced_pig, ced_from_uov | In models/animal-welfare/animal-policy-international-charityevals.json `summary`, replace 'outweighs the hens\' and sows\' gain, so the result is a net harm, about {{result}} years of healthy life per $1,000; it turns positive only with chickens weighed about two hundred times higher.' with 'is smaller than the hens\' and sows\' gain, so the result is a small net gain, about {{result}} years of healthy life per $1,000; it turns into a net harm only with chickens weighed about four times lower.' In writeups/animal-policy-international-charityevals.md line 3 replace ', a net harm. The hens and sows spared are outweighed by what shoppers would pay for dearer eggs and pork. The result turns positive only with chickens weighed about two hundred times higher.' with ', a net gain. The hens and sows spared outweigh what shoppers would pay for dearer eggs and pork. The result turns into a net harm only with chickens weighed about four times lower.' Check the story sentence ('but making food cost more') still reads true (it does) and run npm run check. | text only |
| 2 | low | normalization | nz_colony_gain_share | The row's explainer and value are anchored on the old shared figures: 'an enriched-cage hen's gain from an aviary at about a sixth of a battery-caged hen's (3.05 against 17.49 SADs, on different SAD versions), so most of the gain is the move out of battery cages: 75%'. The restated facts are 10.7 days (enriched, stored 3.716) against 16.9 days (battery, stored 7.841), on the same v2 basis: the enriched-cage hen's gain is 63% of a battery-caged hen's, so the move from battery to colony cages is 1 - 10.7/16.9 = 37% of the battery-to-aviary gain. | facts/sad_factors.json notes of sads_per_hen_year_cage_to_aviary (29.5 - 12.6 = 16.9) and sads_per_hen_year_enriched_to_aviary (23.3 - 12.6 = 10.7) | Set nz_colony_gain_share to low 0.2, best 0.37, high 0.6 and its explainer to: 'New Zealand's standard is colony (enriched) cages, not cage-free. On Ambitious Impact's 2026 days the shared figures put an enriched-cage hen's gain from an aviary at 10.7 days a year against 16.9 for a battery-caged hen, so the move from battery to colony cages is about 37% of the battery-to-aviary gain: 37%, from 20% to 60%.' | NZ hen term is about 4% of outcomes at most (nz_outcome 833 of 22,767); halving it moves the result under 1% |


## Sources checked

No source fetched: the model file and write-up are unchanged since main, so its sources are as the earlier rounds checked them; this round checked the shared facts the model reads (facts/sad_factors.json notes) against the rules' notes.

## Drivers

1. daly_per_sad; 2. mobiliser_share; 3. eu_attribution_share_shared; 4. win_years_counted; 5. missing_data_discount. The hen and sow SADs facts are 11th and below; the rule's move (+38%) comes through them and the slider.
