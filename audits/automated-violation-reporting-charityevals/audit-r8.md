# Audit: automated-violation-reporting-charityevals, round 8
Result: 0.04316 ced/$ = 4.927e-6 years of healthy life per 1,000 dollars (range -1.852e-4 – 2.273e-4, 54% of draws at or below zero, as audit-model prints them: the page's); cause median 1.937e-4 (×0.025). Verdict: pass.
Model-sha: 95bbde307b7e3cd518922f191161a10c696e5eb8d88276834e3f728d655b9f54
Rules: 0.7.1
Scope: a scoped verification round on the strongest model, because the fix moved a top-3 driver and the sign. It covers round 7's high, its two mediums, its low and the changes made for them (model-sha c5c4911c… → 8bdfe53f…), and checks that the summary, write-up, route shares and story match the model. Changed since round 7:
- env_nh3_emission_ratio_solid: 1.45 (0.9–2.3) → 1.3 (0.9–2.1), with its explainer rebuilt on the feedlots' own tons and the "leans low" sentence replaced;
- env_ammonia_damage_change_solid: format percent, explainer;
- the summary, the route shares and the air route's note;
- the write-up: its summary, air bullet, route table, uncertainties and history.

Nothing else in the model changed.
Preflight: pass (no blocking line). Output, run on the current model:
```
low simulation env_nh3_damage_ratio: alone at 0.400..0.950 it moves the result ×10.6 / ×-7.03: a calendar year drawn, a remainder of large figures or a net near zero?
low simulation env_nh3_emission_ratio: alone at 0.900..1.80 it moves the result ×4.77 / ×-4.92: a calendar year drawn, a remainder of large figures or a net near zero?
low simulation env_nh3_emission_ratio_solid: alone at 0.900..2.10 it moves the result ×3.78 / ×-4.56: a calendar year drawn, a remainder of large figures or a net near zero?
low simulation env_ch4_winter_hold: alone at 0.0250..0.200 it moves the result ×3.11 / ×-5.11: a calendar year drawn, a remainder of large figures or a net near zero?
low simulation env_causal_share: alone at 0.0300..0.600 it moves the result ×-0.475 / ×4.47: a calendar year drawn, a remainder of large figures or a net near zero?
low generated generated/distributions.json: automated-violation-reporting-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
low generated generated/usage.json: out of date for @death_ages.cancer_share_80plus_of_70plus_usa, @moral_weights.givewell_age_70_74, @moral_weights.givewell_age_75_79, …: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
The simulation lows are real: the result is a net near zero of large gains and harms. Run `npx tsx scripts/summaries.ts` before publishing, so the page's stored simulation is current. audit-model's "far-below" line (×0.025 of the cause's median) is traced, not a finding: the result is a remainder (below).

Previous round:
- 1 (high, the beef storage part read from a row mostly of pasture cattle): **resolved**. The explainer now takes the feedlots' own tons: of 300,385 t, 164,162 are lost at land application and 136,223 in pens and storage, a ratio of 0.83. The parts recompute:
  - poultry: 0.36/0.15 × ¼ × 3.5/12 = 0.175;
  - feedlots: 0.83 × ½ × 3.5/12 = 0.121;
  - weighted by land-application tons (195,364 and 164,162): 0.150;
  - 1.15 + 0.15 = 1.30.

  The range moved to 0.9–2.1, as round 7 suggested. The result is +4.927e-6, as round 7's scratch run gave.
- 2 (medium, "this leans low"): **resolved**. The sentence now names both smaller effects with sizes: about +0.06 for harm per ton nearer winter, and about −0.05 to −0.1 for less nitrogen left to lose in the field. It says they about cancel and adds neither. No lean is stated.
- 3 (medium, stale sign sentence in the write-up): **resolved**. The uncertainties paragraph now says the result sits at about zero and gives the zero points: about 0.73, 1.44 and 1.34. A small wording slip remains (low 2).
- 4 (low, percent format): **fixed**. The row is now a percent, so the write-up reads "-9% more harm, a small cut".

At the defaults, in ced/$ (round 7's scratch runs; only the solid row changed since):

| Term | Total | Dairy | Swine | Poultry and beef |
|---|---|---|---|---|
| Air (less ammonia harm) | +0.121 | +0.072 | +0.011 | +0.038 |
| Methane | −0.142 | −0.109 | −0.033 | none |
| Net of air and methane, by kind | | −0.037 | −0.022 | +0.038 |

The other terms:
- nitrate deaths +0.075;
- EPA's other water benefits +0.090;
- farms' costs −0.101;
- slaughter about +0.0001.

The net is +0.043.

Route shares: air 0.23, methane 0.27, nitrate 0.14, water 0.17, costs 0.19. The gross terms give 0.229, 0.268, 0.141, 0.170 and 0.191, so they match.

Zero points, from the tornado's linear ends:
- damage ratio 0.731 (summary "about 0.73");
- solid ratio 1.444 ("about 1.44");
- slurry ratio 1.343 ("about 1.34").

Other checks against the model:
- "slightly positive at the best guesses" and "slightly more than half of the draws" (54%) are right.
- "the methane … larger than the air gain" holds: 0.142 against 0.121.
- The air route's "a 12.5% cut … and a 9% cut … a net gain somewhat smaller than the methane harm" is right.
- env_ammonia_damage_change_solid's explainer is right: −9% at the best guesses, −64% to +100% across the ranges.
- The write-up's route table ("a cut for both") and its history paragraph match.
- The story is unchanged, and its solid-manure question still fits the row.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | summary; write-up summary | Both say the solids' small air gain "tips the total". It doesn't: without the solids' air term the result is still positive, +5.282e-7 (scratch run with env_ammonia_damage_change_solid = 0). The solids' +0.038 ced/$ is most of the +0.043 net (about 89%), but the dairies' and hog farms' net with the water and cost terms is itself slightly positive (+0.004). | Scratch run; term table above | Replace "that small gain tips the total" with "that small gain is most of the small positive total". | None (text) |
| 2 | low | presentation | write-up, "Whether the fixes add or cut air pollution" | "a damage ratio a few hundredths either side of the best guess (zero at about 0.73) … changes its sign": only a higher ratio changes the sign. A lower one makes the result more positive. | Tornado: 0.4 → +5.24e-5, 0.95 → −3.46e-5 | Write "a damage ratio a few hundredths higher than the best guess (zero at about 0.73)". | None (text) |

## Sources checked
No new source in this round. The solid row's figures were verified in round 7 and recompute from the model's rows:
- Table 4-1's feedlot 300,385 t;
- Table E-2's beef 3% of 12% and poultry 31/5/15 of 51;
- ALFAM2's solid-manure passage.

| Row | URL | Status | Note |
|---|---|---|---|
| env_nh3_emission_ratio_solid (feedlot pens 136,223 t, land 164,162 t) | https://www.epa.gov/sites/default/files/2020-10/documents/nh3inventorydraft_jan2004.pdf | verified (round 7) | 300,385 − 656,648 × 3/12 = 136,223; ÷ 164,162 = 0.830. |

## Routes
My list from rounds 3 to 7. No route was added or dropped. The air route's solid half changed sign at the best guess: it is now a gain, as the write-up's table says.

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Buyers and certifiers act on flagged FSIS humane handling records | 0.03% | modelled | holds |
| EPA records and satellite detection → less nitrate in drinking water | 14% of the gross | modelled | holds |
| Cleaner rivers and lakes (EPA's other benefits) | 17% | modelled | holds |
| Harm: farms' compliance costs | 19% | modelled | holds |
| Ammonia air pollution from changed spreading (either sign) | 23%: slurry +0.083, solids +0.038 ced/$ | modelled (signed, slurry and solids apart) | holds |
| Harm: methane from longer liquid storage | 27% | modelled | holds |
| Nitrous oxide; production response; journalists; penalties; funders; AWA records; platforms, cameras, reuse; records pulled, wrong flags | ≤2% each | left-out, sized | holds |
| Versions: large plants, sheep and goats | smaller | ruled out | holds |

Counted twice: no. Steelman inflation: none. The fix follows the source, it moved the result in the direction round 7 predicted, and the explainer states the offsetting effects without adding either.

## Drivers
1. env_nh3_damage_ratio (judgment on a verified range; zero at 0.731).
2. env_nh3_emission_ratio (judgment on ALFAM2 for slurry; zero at 1.343).
3. env_nh3_emission_ratio_solid (judgment built from ALFAM2's warmth effect and EPA's inventory by stage; zero at 1.444).
4. env_ch4_winter_hold (judgment, physically reasoned).
5. $deaths_per_tco2e (shared).

Then env_causal_share, env_leaching_cut, @climate.ozone_deaths_per_tco2e_methane, env_manure_share_nitrate and env_nitrate_cancers.

The gap to the cause's median (×0.025) is traced: the result is a remainder of about 0.29 ced/$ of gains (air 0.121, nitrate 0.075, water 0.090) against 0.24 of harms (methane 0.142, costs 0.101). The summary and write-up say it should be read as about zero, which is right.

What would most improve the model:
- EASIUR's or Heo et al.'s per-season NH3 costs, for env_nh3_damage_ratio;
- a measured season response for spread poultry litter (Pedersen et al. 2023 or Sommer and Hansen 2022, through another copy), for the field part of the solid ratio;
- a later count of CAFOs by sector than 2003's.

Re-stamped (3 Dec 2026): Value-preserving lows of the passing round fixed (summary and write-up wording); headline as the round printed it (4.927e-6). Mechanical: headline unchanged, against HEAD.
