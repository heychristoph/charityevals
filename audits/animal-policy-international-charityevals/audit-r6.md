# Audit: animal-policy-international-charityevals, round 6 (re-verification of rules sads-v2 and broiler-breeders)
Result: 7.057e-4 years of healthy life per $1,000 (0.1193 ced/$; range -0.002008 to 0.02153, 62% of draws at or below zero); unchanged from round 5 (the fix sets the beneficiary fields only). Composition: gain 0.1559 ced (ced_chicken 0.0930 + ced_chicken_2025 0.0575 + ced_pig 0.0054) less the shoppers' cost 0.0367 (ced_from_uov).
Verdict: pass
Model-sha: c422042cab84d020e12bdccbee557a004737a0adc47345fc06e12e1cb47e8af1
Rules: 0.11.1
Scope: the fix commit edead416 (`git diff 32d7ca47..edead416`: `beneficiaries` and `beneficiaries_note` in the model, the OURS entry in scripts/beneficiary-countries.ts); the split checked against the model's rows and explainers (`eu_caged_hens`, `uk_pigs`, `nz_pigs`, `nz_hens`), the outcome rows, facts/countries.json and the script's `--check`.
Previous round: round 5 finding 1 (medium, `beneficiaries_note` and the field on the wrong side of the net): resolved in kind. The note now says a net gain, by where the animals spared are; the field puts 0.188 on each of Ukraine, Türkiye, North Macedonia, Argentina and China and 0.01 on each of Spain, Germany, Poland, Canada, Finland and the US; sum 1.000, all eleven codes in facts/countries.json; the model file and the script's entry agree (`--check` does not list this model; it lists two other models of the same name's grants). The EU hens are 95.1% of the outcomes (eu_outcome 21,326 of 22,421 days: uk 608, nz 487), hens in all (EU and NZ) 96.6%, matching the chickens' 96.5% of the gain (0.1505 of 0.1559). The sows are 3.4% (ced_pig 0.0054, 3.5%). Finding 1 below (low): the pork exporters named are New Zealand's only.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | data | `beneficiaries_note` and `beneficiaries` (script line 132) | (a) The sows' countries: the note names "the pork exporters (Spain, Germany, Poland, Canada, Finland, the US)", which `nz_pigs` gives for New Zealand (0.7% of the outcomes: 151 of 22,421 days); the UK's sows (2.7%) are in the Netherlands, Denmark, Germany, Ireland, France and Belgium per `uk_pigs`. (b) New Zealand's hens (1.5%: 336 days) are in Italy (egg powder), China and Australia per `nz_hens`, not the five exporters. (c) "about 94% of the outcomes" is 95.1% (the five exporters' share of the days); "about a fifth of the gain" is the shoppers' cost 0.0367 over the gain 0.1559 = 24%, about a quarter. Together under 5% of the weights in the wrong places. | Note: "... the sows behind the UK's pork imports in the Netherlands, Denmark, Germany, Ireland, France and Belgium and New Zealand's in Spain, Germany, Poland, Canada, Finland and the US, New Zealand's hens in Italy, China and Australia; ... about 95% of the outcomes ... (about a quarter of the gain)". Field, e.g. UKR 0.19, TUR 0.19, MKD 0.19, ARG 0.19, CHN 0.191, ITA 0.01, AUS 0.005, NLD 0.005, DNK 0.005, DEU 0.006, IRL 0.005, FRA 0.003, BEL 0.003, ESP 0.002, POL 0.002, CAN 0.001, FIN 0.001, USA 0.001 (sum 1.000; codes in facts/countries.json); the equal split of the five hen exporters is itself a judgment (the model gives only their combined 95%), say so in the note. Set in OURS in the script, then `npx tsx scripts/beneficiary-countries.ts animal-policy-international-charityevals`. | none at the default view; reader-country weight only |

## Checks
- Value change `nz_colony_gain_share` (0.37): round 5 found it sound; unchanged here.
- Preflight: one blocking line, `gaps` (no gaps list), the same as main; lows: eu_battery_cost_ratio no range, simulation out of date. audit-model: the same low.
- INV-20 (beneficiaries sum to 1): holds, 1.000.

## Sources checked
No source fetched: no source or sourced value changed. Rows and explainers read: `eu_caged_hens`, `uk_pigs`, `nz_pigs`, `nz_hens`.

## Drivers
daly_per_sad, mobiliser_share, eu_attribution_share_shared, win_years_counted, missing_data_discount (unchanged).
