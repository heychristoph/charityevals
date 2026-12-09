# Audit: animal-policy-international-charityevals, round 5 (re-verification of rules sads-v2 and broiler-breeders)

Result: 7.054e-4 years of healthy life per $1,000 (0.1192 ced/$; range -0.002016 to 0.02157, 62% of draws at or below zero, as audit-model prints them); round 4 7.182e-4 (-1.8%, from the corrected `nz_colony_gain_share`). Composition at the defaults: gain 0.1559 ced (ced_chicken 0.0930 + ced_chicken_2025 0.0575 + ced_pig 0.0054) less the shoppers' cost 0.0367 (ced_from_uov): a small net gain.
Verdict: fail
Model-sha: c422042cab84d020e12bdccbee557a004737a0adc47345fc06e12e1cb47e8af1
Rules: 0.11.1
Scope: the findings of round 4 and the changes made for them (`git diff 38123601..df130819` on the model and write-up: the summary sentence, `nz_colony_gain_share` value and explainer, the write-up's first paragraph), plus a search of the model, write-up and `beneficiaries_note` for the old sign.
Preflight: `npx tsx scripts/preflight.ts animal-policy-international-charityevals`: one blocking line, `gaps` (no gaps list), which main (6ca6ece6) shows too; lows: eu_battery_cost_ratio has no range, simulation out of date. audit-model: one low (the same range finding).

Previous round:
- Finding 1 (medium, summary and write-up call the result a net harm): PARTLY RESOLVED. The summary and the write-up's first paragraph now say "a small net gain ... turns into a net harm only with chickens weighed about four times lower"; checked: scaling `chicken_vs_person` to 0.24 of its default gives +1.6e-6, 0.23 gives -7.7e-6, so the break-even is about 0.238 (4.2 times lower), and gain 0.1559 vs cost 0.0367 gives 0.235. But `beneficiaries_note` (and the field it explains) still says "a net harm at the defaults ... the compliance costs of the import rules on shoppers" (new finding 1).
- Finding 2 (low, `nz_colony_gain_share` anchored on the old figures): RESOLVED. 0.37 (0.2 to 0.6) = 1 - 10.7/16.9, the facts' 2026 days (a furnished-cage hen 23.3, battery-caged 29.5, cage-free 12.6; `sads_per_hen_year_enriched_to_aviary` and `sads_per_hen_year_cage_to_aviary` notes). The model uses `sads_per_hen_year` (battery to aviary) times the share, so a day ratio is the right quantity even though the two facts are stored on different hen weights. The explainer is sound; the effect is -1.8% on the result (NZ hens about 4% of the outcomes).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | presentation | `beneficiaries_note` and `beneficiaries` | The note opens "Our build: a net harm at the defaults, so by where its result falls: the compliance costs of the import rules on shoppers, by branch (EU 51%, UK 39%, New Zealand 10%) ...". The result is a net gain whose animal side (0.156) is over four times the shoppers' cost (0.037), so the field, built on the compliance costs as the net's side, is on the wrong side: normalization.md ("Animals count where the animals are"), and the note itself says the animals are abroad. A reader's country weight (`distanceNode`) then gives the UK, Germany, France, Italy, Spain, Poland and New Zealand the benefit, which in the model is the shoppers' loss, while the hens are in Ukraine, Türkiye, North Macedonia, Argentina and China (over 95% of the caged-hen imports, per the model's `eu_caged_hens` explainer) and the sows in the pork exporters (Spain, Germany, Poland, Canada, Finland, the US). | Rewrite `beneficiaries_note` to "Our build: a net gain at the defaults, so by where the animals spared are: the EU branch's laying hens in the egg exporters (Ukraine, Türkiye, North Macedonia, Argentina and China, over 95% of the caged-hen imports, about 94% of the outcomes), the sows behind UK and New Zealand pork imports in the pork exporters (Spain, Germany, Poland, Canada, Finland, the US); the shoppers' compliance cost is the smaller opposing part (about a fifth of the gain)." and set `beneficiaries` to {"UKR": 0.188, "TUR": 0.188, "MKD": 0.188, "ARG": 0.188, "CHN": 0.188, "ESP": 0.01, "DEU": 0.01, "POL": 0.01, "CAN": 0.01, "FIN": 0.01, "USA": 0.01} (shares sum to 1; codes in facts/countries.json), regenerating with scripts/beneficiary-countries.ts if the owner prefers; check INV-20. | none at the defaults; changes the reader-country weight only |

## Sources checked

No source fetched: no source or sourced value changed. Checked the shared facts the changed row reads (facts/sad_factors.json notes of the two hen-to-aviary figures) and the break-even of the new sentence by re-running the model at scaled `chicken_vs_person`.

## Drivers

daly_per_sad, mobiliser_share, eu_attribution_share_shared, win_years_counted, missing_data_discount, as in round 4. Round fails on finding 1 (medium, a text-and-field fix).
