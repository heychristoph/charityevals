# Audit: automated-violation-reporting-charityevals, round 7
Result: -0.001795 ced/$ = -2.049e-7 years of healthy life per 1,000 dollars (range -9.853e-5 – 7.275e-5, 59% of draws at or below zero, as audit-model prints them: the page's); cause median 1.937e-4 (×-0.001). Verdict: fix needed.
Model-sha: c5c4911c507fe9a14ec71eb9ff648be5a72511488df2d8ff9861fe19486f12ff
Rules: 0.7.1
Scope: a scoped verification round on the strongest model, because the fixes touch a top-3 driver and the sign. It covers round 6's medium, its lows, the changes made for them (uncommitted on top of commit 7e87a7cb, model-sha 0ff649b5… → c5c4911c…), and any new high or medium those changes introduced. Changed since round 6:
- new row env_nh3_emission_ratio_solid (1.45, 0.9–2.3, judgment), with env_ammonia_damage_change_solid; env_air_deaths_moved_per_fixed split into env_air_deaths_moved_liquid and env_air_deaths_moved_solid, each × its own change in env_air_deaths_added;
- env_large_farms, env_large_dairy_farms and env_large_hog_farms (GAO 2002) replaced by env_cafos_2003, env_cafos_dairy_2003 and env_cafos_hog_2003 (2003 CAFO rule, Table 8.1), feeding env_cafos_dairy, env_cafos_swine and env_cafos_solid;
- env_nh3_beef_t 656,648 → 300,385 (feedlots only); env_land_share_solid 0.272 → 0.373; the quotes of the solid and swine land shares;
- env_liquid_share_fixed's and env_dairy_share_liquid_fixed's explainers (59% and 39% from the 2003 count);
- summary, story question, route shares and notes, write-up.

The slaughter branch, success step, budget, nitrate, water, cost and methane-timing rows are unchanged and not re-audited.
Preflight: pass (no blocking line). Output, run on the current model:
```
low simulation env_nh3_damage_ratio: alone at 0.400..0.950 it moves the result ×-241 / ×203: a calendar year drawn, a remainder of large figures or a net near zero?
low simulation env_nh3_emission_ratio_solid: alone at 0.900..2.30 it moves the result ×-90.8 / ×143: a calendar year drawn, a remainder of large figures or a net near zero?
low simulation env_nh3_emission_ratio: alone at 0.900..1.80 it moves the result ×-89.6 / ×143: a calendar year drawn, a remainder of large figures or a net near zero?
low simulation env_ch4_winter_hold: alone at 0.0250..0.200 it moves the result ×-49.8 / ×148: a calendar year drawn, a remainder of large figures or a net near zero?
low simulation env_causal_share: alone at 0.0300..0.600 it moves the result ×36.5 / ×-82.4: a calendar year drawn, a remainder of large figures or a net near zero?
low generated generated/distributions.json: automated-violation-reporting-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
low generated generated/usage.json: out of date for @death_ages.cancer_share_80plus_of_70plus_usa, @moral_weights.givewell_age_70_74, @moral_weights.givewell_age_75_79, …: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
The simulation lows are real: the result is a net near zero of large gains and harms. audit-model simulates afresh, so the range and draw share above are current despite the stale generated file.

Previous round:
- 1 (medium, a slurry-only emission ratio applied to the solid-manure operations): **resolved as asked in structure; its new best guess carries an error (finding 1)**. The solid operations now have their own ranged judgment, env_nh3_emission_ratio_solid, and the air term is split as round 6 asked: liquid × (env_nh3_emission_ratio × env_nh3_damage_ratio − 1) and solid × (env_nh3_emission_ratio_solid × env_nh3_damage_ratio − 1). The row names ALFAM2's solid-manure passage (verified below) and builds on two parts: a field part and a storage part from Table E-2. Its range (0.9–2.3) is wider than the slurry row's. The summary and write-up name the solid operations among what sets the sign. The arithmetic follows from its stated parts:
  - poultry: 36% × ¼ × 3.5/12 = 2.6% of N, against 15% at land application → +0.175;
  - beef: 10% × ½ × 3.5/12 = 1.46% of N, against 3% → +0.486;
  - weighted by land-application tons (195,364 and 164,162): +0.317; 1.15 + 0.32 = 1.47, stated as ≈ 1.45.

  But the beef part reads Table E-2's beef row, whose "housing" is mostly the pasture cattle's (finding 1). Its closing sentence ("this leans low") also states one side of a two-sided judgment (finding 2).
- Round 6 low 2 (2002 farm mix): **fixed**. The split now uses EPA's own count by sector for its 2003 rule, Large and Medium CAFOs, which matches the 2024 count's scope better than GAO's large farms. The figures are verified, and the unsourced "shares roughly where they were" sentence is gone. Dairies and hog farms are now 8,808 of 14,978 (58.8%; was 62.6%). That gives 4,829 dairy, 7,684 swine and 8,766 solid CAFOs in the 2024 count. The veal and wet-layer operations kept in the solid group (649, 4.3%) are said in env_cafos_solid's explainer.
- Round 6 low 3 (beef pasture tons, quotes): **fixed**. env_nh3_beef_t is 300,385 (Table 4-1 feedlots). env_land_share_solid = (664,238 × 15/51 + 656,648 × 3/12) ÷ 964,623 = 0.3727 → 0.373. The product env_air_deaths_per_solid × env_land_share_solid is unchanged by this, as round 6 said: scratch run with 0.272, −6.4e-9 against −2.05e-7. The solid quote is "Poultry3 31% 5% 15% 51%" with beef's row in the note. The swine quote is "Swine4 29% 24% 10% 63%".

At the defaults, in ced/$ (scratch runs, each term zeroed):

| Term | Total | Dairy | Swine | Poultry and beef |
|---|---|---|---|---|
| Air (less ammonia harm) | +0.077 | +0.072 | +0.011 | −0.006 |
| Methane | −0.142 | −0.109 | −0.033 | none |
| Net of air and methane, by kind | | −0.037 | −0.022 | −0.006 |

The other terms:
- nitrate deaths +0.075;
- EPA's other water benefits +0.090;
- farms' costs −0.101;
- slaughter about +0.0001.

The net is −0.0018. The route shares (air 0.16, methane 0.29, nitrate 0.15, water 0.19, costs 0.21) match these gross terms to the point (0.158, 0.293, 0.155, 0.186, 0.209).

Summary and write-up checks:
- "about 0.70 … (best guess 0.7)": right, the zero is at 0.699.
- "about 1.44 times (best guess 1.45)": right, the zero is at 1.444. Runs: 1.40 gives +1.5e-6 and 1.50 gives −1.9e-6.
- "about three in five of the draws": right, 59%.
- "methane … larger than the air gain": right, 0.142 against 0.077.
- The poultry and beef operations' "about offsets": right, −0.006.
- The methane and air route notes' per-kind figures hold: 5,300 and 2,400 t CO2e; 0.27, 0.13 and 0.25 deaths; 12.5% and 1.5%.
- So do the explainers' "about twice the methane … and about twice its ammonia" (×2.2, ×2.1).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | source | env_nh3_emission_ratio_solid (tornado rank 2, sets the sign): its storage part for beef | The beef half of the storage part divides Table E-2's beef "housing" loss (10%) by its land-application loss (3%), a ratio of 3.3. That row covers all beef cattle. Most of its housing loss is the pasture cattle's outdoor confinement (356,263 of 656,648 t). Those are the cattle round 6 low 3 removed from env_nh3_beef_t, and they spread no manure. For the feedlots alone, the model's own rows give 300,385 t in all and 164,162 t at land application (env_land_share_solid's numerator). That leaves 136,223 t in pens and storage, a ratio of 0.83, not 3.3. So the feedlot increment is ½ × 0.83 × 3.5/12 = +0.12 of land-application loss, not +0.49. Weighted with poultry's +0.175, the storage part is about +0.15, not +0.32. The best guess becomes 1.15 + 0.15 = 1.30, not 1.45. Rounding in Table E-2's 3% and 12% leaves the feedlot ratio between about 0.5 and 1.3 and the solid ratio between about 1.27 and 1.34. That is still well below 1.45. | EPA 2004 draft, Table E-2 footnote 2 ("Includes beef cattle, bulls, and calves"); Table 4-1 ("Feedlot 300,385 … Outdoor Confinement 356,263 … Total Beef 656,648"); section 4, manure systems ("Beef Feedlot: Drylot, Settling Basin*, Storage Pond*, Solid Storage, and Land Application"; "Outdoor Confinement Area: Outdoor Confinement Area"), so only feedlots have land application. Scratch run at 1.30 (range 0.9–2.1): +4.927e-6, 54% of draws ≤ 0. | Set the beef pen loss from the feedlots' own tons: (env_nh3_beef_t − 656,648 × 3/12) ÷ (656,648 × 3/12) = 0.83, citing Table 4-1 and E-2. Redo the explainer's arithmetic: beef +0.12, weighted storage part ≈ +0.15, best guess 1.30. Shift the range with it, for example 0.9–2.1. Then rerun the zero points and update the summary, the write-up (the "1.44 … 1.45" sentence, "slightly negative", "three in five") and the air route note. | −2.05e-7 → +4.93e-6 (sign flips; ×−24). Each 0.1 on the ratio moves the result 3.4e-6. |
| 2 | medium | sensitivity | env_nh3_emission_ratio_solid (its last sentence) | The explainer ends "The storage part comes off in late winter and early spring, at more harm per ton than the damage ratio gives it, so this leans low". A best guess that says it leans is not a best guess. And the lean it names is only half of the picture. The extra storage ammonia comes out of the same ammoniacal nitrogen that would otherwise be lost at spreading, so the field loss after the fix falls by part of what storage adds (mass balance). This matters for feedlot manure, whose land-application loss is small. Sizes, after finding 1's fix: valuing the +0.15 storage part at winter harm instead of 0.7 adds up to +0.06 (less if the storage runs into spring). The depletion of the field part takes off roughly −0.05 to −0.1. The two about cancel, so 1.30 (finding 1) is a fair best guess, and the sentence should not say it leans. | The row's own explainer; Table E-2 (storage losses precede land application on the same manure nitrogen). Slope 3.4e-6 per 0.1 on the ratio. | Replace the last sentence with both effects and their sizes, and say they about cancel: "storage ammonia comes off nearer winter, at more harm per ton (about +0.06), but it leaves less ammoniacal nitrogen to lose in the field (about −0.05 to −0.1)". Or, if the builder thinks the winter-harm effect is larger, put it in the formula: (field part × env_nh3_damage_ratio + storage part × a storage-season damage ratio of about 0.9) − 1, with the parts as their own rows. Either way, no lean is stated. | ±2e-6 around finding 1's fix (the honest net is about zero) |
| 3 | medium | presentation | write-up, "Whether the fixes add or cut air pollution" | The write-up says "so the air is a small gain at the best guesses … and a damage ratio a few hundredths higher makes the result negative". The result is already negative at the best guesses (−2.05e-7), and the damage ratio's zero is at 0.699. The sentence was written for round 5's positive result. It contradicts the write-up's own summary ("slightly negative at the best guesses"). After finding 1 the sign changes again. | Write-up line 69; scratch zero points above | Tie the sentence to the result rather than a fixed sign. For example: "… so the air is a small gain at the best guesses, and the result sits at about zero: a damage ratio a few hundredths either side of the best guess, or the solid manure's emission ratio a few hundredths either side of its own, changes its sign." Recheck it after finding 1's fix. | None (text) |
| 4 | low | presentation | env_ammonia_damage_change_solid | Its format is "number" while the slurry row's is "percent". The write-up's "their ammonia does {{row:env_ammonia_damage_change_solid}} more harm" renders as "0.015 more harm" beside "-12.5%" for slurry. | Row formats | Set format "percent". | None |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| env_cafos_2003, env_cafos_dairy_2003, env_cafos_hog_2003 (env_liquid_share_fixed's 59%, env_dairy_share_liquid_fixed's 39%) | https://www.govinfo.gov/content/pkg/FR-2003-02-12/html/03-3074.htm | verified | Table 8.1, "No. operations", Large and Medium CAFOs: "Dairy … 1,450 1,949"; "Hogs … 3,924 1,485"; "Total … 10,526 4,452". Also fed cattle 1,766/174, veal 12/230, heifer 242/7, broilers 1,632/520, layers dry 729/26, wet 383/24, turkeys 388/37, all as in the rows' notes. "Number of operations do not include designated facilities." (3,399 + 5,409) ÷ 14,978 = 58.8%; 3,399 ÷ 8,808 = 38.6%. |
| env_nh3_beef_t | https://www.epa.gov/sites/default/files/2020-10/documents/nh3inventorydraft_jan2004.pdf | verified | Table 4-1: "Feedlot 300,385 332,923 352,763 372,602 412,281"; "Outdoor Confinement 356,263 …"; "Total Beef 656,648 …". |
| env_land_share_solid, env_land_share_swine (quotes, 0.373) | same | verified | Table E-2: "Poultry3 31% 5% 15% 51%", "Beef 2 10% 0% 3% 12%", "Swine4 29% 24% 10% 63%". 0.3727 recomputed. Footnote 2: "Includes beef cattle, bulls, and calves" (finding 1). |
| env_nh3_emission_ratio_solid (storage part) | same | mismatch (beef part) | Beef's 10%-to-3% ratio includes pasture cattle; for the feedlots, Table 4-1 and the model's own land share give 0.83 (finding 1). Poultry's 36% against 15% holds. |
| env_nh3_emission_ratio_solid (quote) | https://pure.au.dk/ws/files/419924137/1-s2.0-S1352231024005855-main.pdf | verified | Discussion: "Available emission measurements from solid manure are so variable they cannot confirm this response; they range from values similar to predicted emission in Fig. 4 up to (and even above) 100% of applied TAN (Pedersen et al., 2023; Sommer and Hansen, 2022; Sommer and Hutchings, 2001; Webb et al., 2012)." |
| Pedersen, Hafner and Adamsen (2023), named in the note | (DCA report) | not re-tried | The builder reports 403. It is named only as context; no number rests on it. |

## Routes
My list from rounds 3 to 6, re-checked against the changes. No route was added or dropped. The air route now carries the solid operations on their own ratio.

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Buyers and certifiers act on flagged FSIS humane handling records | 0.03% | modelled | holds |
| EPA records and satellite detection → enforcement → less nitrate in drinking water | 15% of the gross | modelled | holds |
| Cleaner rivers and lakes (EPA's other benefits) | 19% | modelled | holds |
| Harm: farms' compliance costs | 21% | modelled | holds |
| Ammonia air pollution from changed spreading (either sign) | 16% net: slurry +0.083, solids −0.006 ced/$ | modelled (signed, slurry and solids apart) | modelled; finding 1 on the solid ratio |
| Harm: methane from longer liquid storage | 29%, on liquid-manure operations only | modelled | holds |
| Nitrous oxide from storage and from moved spreading | under 2% of the methane term, either sign | left out, in env_ch4_winter_hold's explainer | holds |
| Compliance costs → slightly less production; journalists; escalating penalties; funders | ≤0.1% each | left-out, sized | holds |
| APHIS AWA records: dog breeders, research facilities | 0.3%, 0.1% | left-out, sized | holds |
| Platforms, filters, on-farm cameras; tool reused abroad | ≤0.5% each | left-out, sized | holds |
| Harms: records pulled, wrong flags, longer trucking | tiny | left-out, sized | holds |
| Versions: large plants, sheep and goats | smaller | ruled out | holds |

Counted twice: no. The storage part of the solid ratio adds storage ammonia only for the manure moved. It does not count the operations' routine housing losses. Its overlap with the field part is finding 2's mass balance, which is not a double count of a route. Steelman inflation: none. The 1.45 errs toward harm (finding 1). The fixes for round 6 lowered the result from 6.1e-6 to −2.05e-7. Most of that came from the solid ratio. The 2003 mix and the per-kind figures moved little.

## Drivers
1. env_nh3_damage_ratio (judgment on a verified range; season mapping stated as a judgment; zero at 0.699).
2. env_nh3_emission_ratio_solid (judgment; zero at 1.444; best guess overstated by about 0.15, finding 1).
3. env_nh3_emission_ratio (judgment on ALFAM2 for slurry).
4. env_ch4_winter_hold (judgment, physically reasoned).
5. $deaths_per_tco2e (shared).

Then env_causal_share, env_leaching_cut, @climate.ozone_deaths_per_tco2e_methane, $discount_rate and env_manure_share_nitrate.

The gap to the cause's median (×−0.001) is traced: the result is a remainder. About 0.25 ced/$ of gains (air 0.077, nitrate 0.075, water 0.090) stand against 0.24 of harms (methane 0.142, costs 0.101). At the best guesses every kind of operation now nets slightly negative on air against methane. That holds only because of the solid ratio's overstated storage part. With finding 1's fix, the solids net about +0.038 and the result is about +4.9e-6, still about zero against the gross terms.

What would most improve the model, in order:
- the feedlots' own pen-to-field ratio in the solid row (finding 1), and the solid row's two effects stated without a lean (finding 2);
- a measured temperature or season response for spread poultry litter (Pedersen et al. 2023 or Sommer and Hansen 2022, through another copy), which would anchor the field part;
- EASIUR's or Heo et al.'s per-season NH3 costs, for env_nh3_damage_ratio.
