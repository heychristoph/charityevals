# Audit: ai-plant-based-menus-charityevals, round 9 (re-verification of rules sads-v2 and broiler-breeders)
Result: 0.08006 ced/$ = 4.737e-4 years of healthy life per $1,000 (range 0.000 - 0.004423, 21% of draws at zero or below); round 8 was 5.293e-4 (-10.5%, the `meal_mix_vs_reference` change, exactly the -10.5% round 8 predicted). Composition from the rows at the defaults: tonnes 72.6%, species on freed land 16.4%, pupils' health 7.0%, animals 4.1% (fish 3.0, pig 1.7, chicken -0.5).
Verdict: fail
Model-sha: aae9bcd3265a523641733809a71a2b09f49c918a29562ba485ace61cbb4a79a1
Rules: 0.11.1
Scope: the fix commit df130819 (`git diff 38123601..df130819`: summary, `sads_per_meal` and `meal_mix_vs_reference` rows, the gap note, five route shares and notes, write-up route table, 'Animals' bullet, 'Stand-ins' and 'Species split' bullets); the changed value `meal_mix_vs_reference`; the rest of the write-up and model for the old basis.
Previous round: round 8 finding 1 (medium, composition typed from the old figures): numbers resolved: route shares and notes 0.041 / 0.73 / 0.07 / 0.16 and write-up table and 'Animals' bullet 73 / 4 / 7 / 16 match the rows (72.6, 4.1, 7.0, 16.4); the summary's words are slightly off (finding 2, low). Finding 2 (medium, `meal_mix_vs_reference` anchored on the old canteen meal): resolved. The value is 0.45 (0.25 to 1), the arithmetic holds (0.344 chickens + 0.101 mammals = 0.445 of the 2026 meal, 56% fish), the explainer states the reason (no fish in Brazilian school menus, Lacouth 2024) and the range; `sads_per_meal` explainer now says the 2026 average-diet meal. The species split of the animals still shows the shared fish share (fish positive, chicken negative); the total is right and the gap says so, the owner's question as before. Finding 3 (medium, gap note and write-up lines 83 and 103): resolved for those places (gap note, 'Stand-ins' bullet, 'Species split' bullet marked history). One place was missed: finding 1 below.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | text | writeups/ai-plant-based-menus-charityevals.md line 11 ('Why Brazil's municipal schools') | Still gives the old rationale that the value change removed: 'the site's shared figure for a replaced meal is itself a Latin American canteen meal, so the site's rule takes it as it is, with the site's shared split by species. Brazilian school menus serve almost no fish, which that split does not reflect; that is a question for the shared figure'. The shared figure is now a meal of the average diet (2026 SADs), the model does not take it as it is (meal mix 0.45), and the page contradicts the 'Stand-ins' bullet. | Replace with: 'and the site's shared figure for a replaced meal is a meal of the average diet on Ambitious Impact's 2026 SADs, with the site's shared split by species. Brazilian school menus serve almost no fish, so the model takes the chickens' and mammals' 44% of that meal (the meal-mix row); whether a Brazilian meal should be its own shared figure is a question for the owner, listed below.' | none (text) |
| 2 | low | text | summary | Composition words do not match the rows: 'about two thirds' for the climate effect (72.6%, nearly three quarters), 'about a seventh' for the species (16.4%, about a sixth); 'about a twentieth' for the animals (4.1%, between a twentieth and a twenty-fifth, fine). | 'nearly three quarters', 'about a sixth'. | none (text) |

## Checks
- Fixer's typed numbers against the engine: ced rows ced_fish 0.002379, ced_chicken -0.000402, ced_pig 0.001329, ced_from_tco2e 0.058099, ced_from_daly 0.005563, ced_from_existence 0.013093 over 0.08006.
- Value changes: `meal_mix_vs_reference` sound (finding 2 of round 8 resolved as above).
- Preflight: passes (lows only); same as main. audit-model: no high; the spread medium (312,582x, pre-existing).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| sads_per_meal_replaced split | facts/sad_factors.json, docs/normalization.md 2.4 | read, arithmetic repeated | fish 0.555 / chicken 0.344 / mammals 0.101 |
| Lacouth 2024 | https://repositorio.ufpb.br/jspui/bitstream/123456789/30180/1/TCCGCWL2204.pdf | not re-fetched | cited by the existing gap |

## Drivers
species_existence_value, share_adopting, mobiliser_share, win_years_counted (unchanged from round 8).
