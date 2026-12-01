# Audit: march-of-dimes-charityevals, round 2
Result: 3.947e-7 daly/$ = 3.947e-4 years of healthy life per 1,000 dollars (range 1.436e-4–0.001321, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.9356 (×4.22e-4). Verdict: pass.
Model-sha: 0f79de79c3f5ecac5e1edbc26c20e4da83c584b5e5e6b9778d2b3b40ee98a48f
Rules: 0.5.1
Scope: unchanged from round 1. Calendar year 2025: community services ($43.966m) plus the medical-support share of research and medical support (1 − `@march_of_dimes.research_share_of_rms`, 50% of $15.800m), overhead 1.33. The community line is now modelled from the 2025 return's own counts. Branch shares at the defaults, from scratch variants: NICU Family Support 62%, goods 31% (nearly all the goods' cash worth; cuffs about 1%), grant-funded partners 4%, mobile clinics 3%, in-person education 1%.
Preflight: pass (preflight-r2.txt: two lows, generated/ out of date; run `npx tsx scripts/summaries.ts`). audit-model: one medium lint, far-below (×4.2e-4 the cause median), traced in round 1 and still explained by the evidence (below). `scripts/story.ts march-of-dimes-charityevals --check`: the story holds.
Previous round:
- High 1 (`nicu_counterfactual_adj` counted care as usual twice): **resolved**. Now 0.85 (0.7–1), one question (a comparable parent-support programme from another provider: Hand to Hold, Graham's Foundation peer support, the few units with their own family-integrated care). The explainer says the trials' effect is already net of social workers and family-centred policies. +22% on its own (3.23e-4 → 3.95e-4 at 0.6 vs 0.85).
- High 2 (community reach from the wrong year; goods recipients in no branch): **resolved**. `goods_people` 22,000 and `cedu_people` 7,900 are observed, from the 2025 Form 990 (both quotes verified, Schedule O). The goods are valued at a judged $50 retail value (anchored on retail prices) × `@aid_value.inkind_goods_vs_cash` on the shared log scale. The cuffs act on the maternal burden (`goods_cuff_share` × `goods_cuff_rrr`, anchored on postpartum remote-monitoring studies). Vitamins are 0, with the reason (fortification; no rich-country effect). The educated are on the shared aspirin chain (`@united_states.aspirin_covered_burden_share`, `aspirin_preterm_maternal_rrr`, `aspirin_perinatal_death_rrr`). `comm_people` = `@march_of_dimes.community_grants_2025` ÷ a judged $500 a client (Medicaid doula rates as the anchor), with the overlap stated. Every new branch is thin at `$missing_data_discount`, and the "only count" sentence is gone.
- No mediums in round 1. The lows are the builder's; checked in passing: `nicu_implementation_adj` with an outcome-weighted canonical row, the template's `cost_per_person` plus `cost_per_household`, the `leverage_funging_adj` explainer, the research-share fact widened to 40–75% with the line's history, and stillbirths through `@givewell_shared.uov_per_stillbirth` × `$life_value_multiplier`. All done.

New issues from the changes: none high or medium. The preterm illness in the clinic, partner and education branches now reads `preterm_yld_pv_usa`, the same age-profile discount as the research model, which is consistent. The new facts are verified (below). `goods_attribution_share` puts in-kind donations in the attribution share (Convention 2), which is correct.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| — | — | — | — | No open high or medium. | — | — | — |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| goods_people | marchofdimes.org MOD_2025_Form_990_Public_Final.pdf | verified | "ADDITIONALLY, MORE THAN 22,000 INDIVIDUALS RECEIVED A DIRECT GOOD OR SERVICE …" (Schedule O, 4a) |
| cedu_people | same | verified | "… INCLUDING DIRECTLY EDUCATING 7,900 AND DISTRIBUTING MATERIALS TO OVER 9,300, THROUGH COLLECTIVE IMPACT (CI)" |
| @united_states.stillbirths_2023 | sdmx.data.unicef.org CME USA | verified | "USA,CME_SB,…,2023,9830,,9122,10583"; 2.68 per 1,000 |
| @death_ages.preterm_yld_share_*_usa | WHO GHE API, cause 500, USA, 2023 | verified | YLD 464,573. The builder's bands sum the right age groups (under 5 = Y0T1 + Y1T4 = 35,034, with no double counting of D0T27/M1T11). The PV is 0.371 against 0.378 on five-year bands (<1% on the result). |
| goods_cuff_rrr (source) | Europe PMC 34329800 (Janssen et al. 2021) | verified | The quote is in the abstract; a measurement outcome, which the explainer states |
| cedu_uptake_gain (source) | Europe PMC 42161289 (Muoser et al. 2026) | verified | The quote is in the abstract |
| @united_states.aspirin_preterm_maternal_rrr, aspirin_perinatal_death_rrr | USPSTF 2021 | verified in round 1 (the research audit) | RR 0.80 preterm; 0.79 perinatal mortality |

## Drivers
1. `$missing_data_discount` (shared slider): every branch correctly thin.
2. `nicu_sd_gain` (judgment, 0.05 SD, 0.01–0.15), anchored on family-integrated care trials.
3. `$daly_per_wellby` (shared).
4. `ls_effect_years` (judgment, 3 months).
5. `goods_value_per_household` (judgment, $50, $20–150), anchored on retail prices. It now carries most of the goods branch (31% of the result). A published value or mix of the goods given (from March of Dimes or its corporate in-kind sponsors) would turn it into a measured number.

Peers: ×4.2e-4 the global-health median and below its domestic-services peers. The gap comes from small counted reach for the spending (about $790 per family reached), light-touch support against care as usual, and thin data on every branch. It is supported by the evidence, as traced in round 1; the summary gives reasons without comparing.
