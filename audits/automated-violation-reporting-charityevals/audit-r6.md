# Audit: automated-violation-reporting-charityevals, round 6
Result: 0.05338 ced/$ = 6.093e-6 years of healthy life per 1,000 dollars (range -1.702e-4 – 2.670e-4, 54% of draws at or below zero, as audit-model prints them: the page's); cause median 1.676e-4 (×0.036). Verdict: fix needed.
Model-sha: 0ff649b5349287ff65947bd43c68b6e5e9e34ed54485cb829fb418cc92edf158
Rules: 0.7.1
Scope: a scoped verification round on the strongest model, because the fixes touch the top drivers and the sign. It covers round 5's high and two mediums, the changes made for them (commit 7e87a7cb), and any new high or medium those changes introduced. Changed since round 5 (model-sha 89b45914…):
- new sector rows: env_large_farms, env_large_dairy_farms and env_large_hog_farms (GAO-08-944 Table 1); env_cafos_dairy, env_cafos_swine and env_cafos_solid; env_nh3_livestock_t and env_nh3_dairy/swine/beef/poultry_t (EPA 2004 Table E-1); env_land_share_dairy/swine/solid (Table E-2); env_ch4_dairy_t and env_ch4_swine_t (GHG Inventory Table 5-7);
- per-kind rows: env_air_deaths_per_dairy/swine/solid and env_ch4_tco2e_per_dairy/swine;
- the mix of operations fixed: env_liquid_share_fixed and env_dairy_share_liquid_fixed, feeding env_air_deaths_moved_per_fixed and env_ch4_tco2e_per_fixed;
- env_manure_moved_share, now one row shared by the air and methane branches;
- env_ch4_winter_hold, with env_ch4_change_share now a formula;
- env_nh3_damage_ratio 0.65 → 0.7;
- methane_share's label restored, with a waiver;
- summary, story, routes and write-up.

The slaughter branch, success step, budget, nitrate, water and cost rows are unchanged and not re-audited.
Preflight: pass (no blocking line). Output, run on the current model:
```
low simulation env_nh3_damage_ratio: alone at 0.400..0.950 it moves the result ×10.5 / ×-6.90: a calendar year drawn, a remainder of large figures or a net near zero?
low simulation env_nh3_emission_ratio: alone at 0.900..1.80 it moves the result ×7.19 / ×-8.73: a calendar year drawn, a remainder of large figures or a net near zero?
low simulation env_ch4_winter_hold: alone at 0.0250..0.200 it moves the result ×3.15 / ×-5.22: a calendar year drawn, a remainder of large figures or a net near zero?
low simulation env_causal_share: alone at 0.0300..0.600 it moves the result ×-0.192 / ×3.81: a calendar year drawn, a remainder of large figures or a net near zero?
low simulation env_leaching_cut: alone at 0.0500..0.500 it moves the result ×-0.0522 / ×3.10: a calendar year drawn, a remainder of large figures or a net near zero?
low generated generated/distributions.json: automated-violation-reporting-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
low generated generated/usage.json: out of date for @death_ages.cancer_share_80plus_of_70plus_usa, @moral_weights.givewell_age_70_74, @moral_weights.givewell_age_75_79, …: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
The simulation lows are real: the result is a net near zero of large gains and harms.

Previous round:
- 1 (high, methane and air rows on different operations): **resolved**. Both branches now take one mix of the operations fixed: env_liquid_share_fixed 0.7 (liquid-manure dairies and hog farms) and env_dairy_share_liquid_fixed 0.6. Each kind gets its own methane, ammonia and land-application share from EPA's tables.
  - The methane row gives poultry and beef operations no methane. That is right: they store solids, which make 262 of 2,312 kt of manure methane (Table 5-7).
  - The air row counts them at their own ammonia.
  - env_manure_moved_share is one row read by both branches, so the moved manure and its methane rise and fall together in the simulation.
  - env_ch4_winter_hold (0.07, 0.025–0.2) restates the old 0.01 as 0.15 × 0.07. It drops the "mostly solid manure" low end, as asked.
  - The sector figures reproduce from the sources (below).
  - Per kind at the defaults: a dairy CAFO has 7,491 t CO2e of manure methane and 0.374 ammonia deaths a year; a swine CAFO 1,860 t and 0.100 deaths. The "about four times" in env_dairy_share_liquid_fixed's explainer holds: ×4.0 for methane, ×3.7 for ammonia.

  Because each kind's air and methane terms share one count (env_cafos_dairy, env_cafos_swine), the air-to-methane ratio for a liquid operation does not depend on the count split. It comes straight from EPA's tables. This removes round 5's problem. It also exposes a new one: the solid operations now carry the sign (finding 1).
- 2 (medium, env_nh3_damage_ratio's season mapping): **resolved** by the fix's second option. No per-season figure could be cited: EASIUR's site reset the connection again, and Heo's CMU thesis returned 403. So the best guess moved to about the middle of the verified range (0.7, within 0.35–1), and the explainer opens by saying the season mapping is a judgment. One more step now has a source: Adams's 2017 EPA webinar, slide 2, citing Heo et al. 2016, says "Seasonal cycle: wintertime emissions worse (per ton)". That supports the explainer's and the write-up's "winter has … the highest cost per tonne". The result is zero at 0.732 (scratch run: 3.2e-7 at 0.73). The summary says "more than about 0.73 … (best guess 0.7)", which is correct.
- 3 (medium, methane_share relabelled to pass the check): **resolved**. The label is the site's again ("Share of these tonnes that are methane"). src/engine/normalization-waivers.json "shared-fact" now holds "automated-violation-reporting-charityevals methane_share = @diet_effects.methane_share" with its reason: the tonnes are only stored-manure methane, so the share is 1. Preflight passes with the label restored.
- Round 5 lows: 4 (story "spring or autumn", air in the sentence) and 5 (Picetti "per 10 mg/L" dropped) are fixed.

At the defaults, in ced/$:

| Term | Total | Dairy | Swine | Poultry and beef |
|---|---|---|---|---|
| Air (less ammonia harm) | +0.169 | +0.102 | +0.008 | +0.059 |
| Methane | −0.179 | −0.153 | −0.025 | none |
| Net of air and methane, by kind | | −0.052 | −0.017 | +0.059 |

The other terms:
- nitrate deaths +0.075;
- EPA's other water benefits +0.090;
- farms' costs −0.101;
- slaughter about +0.0001.

The net is 0.053. The route shares (air 0.27, methane 0.29, nitrate 0.12, water 0.15, costs 0.17) match these gross terms to the point. Summary checks:
- The summary's "turns negative … if more than about nine in ten of the farms fixed are liquid-manure dairies and hog farms" is right: the zero is at 0.88, and 0.9 gives −6.4e-7.
- Its "slightly more than half of the draws" is right: 54%.
- The emission ratio's zero is at 1.31.

No parameter was inflated. Every change in this round lowered the result (1.74e-5 → 6.1e-6): the damage ratio moved toward harm, and the methane base rose to the liquid-manure operations.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | source | env_nh3_emission_ratio (tornado rank 2) as applied to the poultry and beef operations in env_air_deaths_moved_per_fixed | The fix makes the solid-manure operations (30% of those fixed) carry 35% of the air term. They are the only kind whose air gain is not offset by methane: dairy nets −0.052 ced/$, swine −0.017, poultry and beef +0.059, and the whole result is +0.053. Without their air term the model is negative (−6.3e-7). Their ammonia change uses env_nh3_emission_ratio, whose anchor is ALFAM2, a model of field-applied **slurry**. It says nothing about poultry litter or feedlot manure. The fix moves the manure out of winter, so for solids it also adds months of litter left in houses, stockpiles or feedlot pens, where EPA's inventory puts most of these groups' ammonia loss. So the ratio applied to the term that sets the sign has no source for that term. A solid-manure ratio of 1.41 instead of 1.25 makes the result zero. | Hafner et al. 2025 (ALFAM2 parameter set 3), title and abstract: "Ammonia volatilization from animal slurry applied to agricultural fields"; on solids: "Available emission measurements from solid manure are so variable they cannot confirm this response; they range from values similar to predicted emission … up to (and even above) 100% of applied TAN (Pedersen et al., 2023; Sommer and Hansen, 2022; Sommer and Hutchings, 2001; Webb et al., 2012)". EPA 2004 Table E-2: poultry housing 31%, production 5%, land 15% of 51%; beef housing 10% of 12%. Scratch runs below. | Add `env_nh3_emission_ratio_solid`, a ranged judgment for poultry litter and feedlot manure spread in spring or autumn instead of winter. Anchor it on the solid-manure field studies ALFAM2 cites (Sommer and Hansen 2022, Pedersen et al. 2023, Webb et al. 2012), plus the extra months of litter and pen storage (Table E-2's housing and production losses for poultry and beef), with a range at least as wide as the slurry row's. Then split env_air_deaths_added into a liquid term × (env_nh3_emission_ratio × env_nh3_damage_ratio − 1) and a solid term × (env_nh3_emission_ratio_solid × env_nh3_damage_ratio − 1). Name the solid operations in the summary's list of what sets the sign. If no solid-manure anchor can be found, keep one ratio but say in its explainer that solids lie outside ALFAM2's fit and why the same 1.25 applies, and widen the high end. | Solid ratio 1.41: 7.1e-8 (×0.01, zero). 1.5: −3.3e-6. Solid air term removed: −6.3e-7. Scratch runs. |
| 2 | low | source | env_cafos_dairy, env_cafos_swine, env_cafos_solid | EPA's 2024 count of 21,279 CAFOs, which includes medium ones, is split by GAO's 2002 mix of large farms. The explainer's "dairies and hog farms have grown larger and fewer since, which leaves the shares roughly where they were" has no source. GAO's own table shows broiler farms growing fastest (1,331 → 2,227 in 1997–2002, against +34% for dairies and hogs). Because each kind's air and methane terms share one count, the mix does not change the sign of a liquid operation's net, but it scales every term. A 50% solid share among CAFOs (env_large_farms 15,020) gives 2.4e-6 (×0.40). A rough 2022 mix I would expect (dairies about 2,600, hog farms about 8,000, solids about 7,300) is nearer 41% solid. | GAO-08-944 Table 1 (verified); scratch run | Split by the USDA Census of Agriculture 2022's herd-size tables at the nearest classes to EPA's thresholds (Tables 17, 21 and the poultry sales tables), or by the 2003 CAFO rule's own count of Large CAFOs by sector. If kept, drop the unsourced sentence and say the mix is 2002's. | ×0.4 to ×1.1 across plausible mixes |
| 3 | low | source, presentation | env_air_deaths_per_solid, env_land_share_solid, write-up | env_nh3_beef_t (656,648 t) includes 356,263 t from beef cows, bulls, calves and stockers in "Outdoor Confinement Area" (pasture-based, Table 3-2's "Other cattle"). Those are not CAFOs and spread no manure. The feedlots are 300,385 t (Table 4-1). The product env_air_deaths_per_solid × env_land_share_solid is unaffected, because pasture has no land application: 6.085e-6 with feedlots only. But the row shows 0.383 deaths per poultry or beef CAFO, and the write-up repeats it, where feedlots alone give about 0.28. env_land_share_solid's quote is the dairy row ("Dairy1 11% 14% 13% 38%"), not poultry's or beef's. env_land_share_swine's quote leaves out the footnote mark ("Swine4"). | EPA 2004 draft, Table 4-1 ("Feedlot 300,385 … Outdoor Confinement 356,263 … Total Beef 656,648"); Table 3-2; Table E-2 | Set env_nh3_beef_t to the feedlots' 300,385 t (Table 4-1) and env_land_share_solid to 0.372 ((664,238 × 15/51 + 164,162) ÷ 964,623). Quote "Poultry3 31% 5% 15% 51%" and "Beef 2 10% 0% 3% 12%" for the solid row and "Swine4 29% 24% 10% 63%" for swine. | None (−0.1%) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| env_large_farms, env_large_dairy_farms, env_large_hog_farms (and env_liquid_share_fixed's 63%) | https://www.gao.gov/assets/a280238.html | verified (read through WebFetch; direct download 403) | Table 1, 2002: "Dairy cow … 1,939"; "Hog … 5,571"; "Total of all animal types … 11,995"; also beef cattle 982, layer 706, broiler 2,227, turkey 570. Note: "The criteria for a large farm varied by animal type, consistent with EPA's CAFO thresholds"; total "may include some farms multiple times". (1,939 + 5,571) ÷ 11,995 = 62.6%. |
| env_nh3_livestock_t, env_nh3_dairy_t, env_nh3_swine_t, env_nh3_beef_t, env_nh3_poultry_t | https://www.epa.gov/sites/default/files/2020-10/documents/nh3inventoryfactsheet_jan2004.pdf | verified | "Dairy1 558,094 …", "Beef 2 656,648 …", "Poultry3 664,238 …", "Swine4 429,468 …", "Total 2,418,595 …" (tons, 2002). Beef includes pasture cattle (low 3). |
| env_land_share_dairy, _swine, _solid | https://www.epa.gov/sites/default/files/2020-10/documents/nh3inventorydraft_jan2004.pdf | verified | Table E-2: "Dairy1 11% 14% 13% 38%" → 0.342; "Swine4 29% 24% 10% 63%" → 0.159; poultry 15/51, beef 3/12 weighted by tons → 0.272. Table 4-1: beef feedlot 300,385, outdoor confinement 356,263 (low 3). |
| env_ch4_dairy_t, env_ch4_swine_t | https://www.epa.gov/system/files/documents/2024-04/us-ghg-inventory-2024-chapter-5-agriculture.pdf | verified | Table 5-7 (kt): "Dairy Cattle 572 943 1,274 1,227 1,238 1,226 1,193"; "Swine 621 812 882 890 888 877 851"; poultry 108, beef 154 in 2022. |
| env_nh3_damage_ratio (season) | https://19january2021snapshot.epa.gov/sites/static/files/2017-06/documents/4_adams_epa_2017_webinar_farm_emissions_modeling_ammonia.pdf | verified (direction only) | Slide 2, on Heo et al. 2016: "Seasonal cycle: wintertime emissions worse (per ton)". No per-season values. |
| env_nh3_damage_ratio (per-season values) | https://barney.ce.cmu.edu/~jinhyok/easiur/; Heo thesis (kilthub.cmu.edu) | unreachable | Connection reset and 403. The explainer now says the mapping is a judgment (round 5's fix, second option). |
| env_nh3_emission_ratio (scope) | https://pure.au.dk/ws/files/419924137/1-s2.0-S1352231024005855-main.pdf | verified (scope) | Slurry only; solid manure measurements "so variable they cannot confirm this response" (finding 1). |
| methane_share waiver | src/engine/normalization-waivers.json | verified | Entry present with its reason; preflight passes on the site's label. |

## Routes
My list from rounds 3 to 5, made from the source page and the lenses before reading `routes`, re-checked against the changes. No route was added or dropped by the fix. The air and methane routes now describe the same operations.

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Buyers and certifiers act on flagged FSIS humane handling records | 0.03% | modelled | holds |
| EPA records and satellite detection → enforcement → less nitrate in drinking water | 12% of the gross | modelled | holds |
| Cleaner rivers and lakes (EPA's other benefits) | 15% | modelled | holds |
| Harm: farms' compliance costs | 17% | modelled | holds |
| Ammonia air pollution from changed spreading (either sign) | 27%: dairies 60% of it, swine 5%, poultry and beef 35% | modelled (signed) | modelled; finding 1 on the solid operations' ratio |
| Harm: methane from longer liquid storage | 29%, on liquid-manure operations only | modelled | holds (round 5 finding 1 resolved) |
| Nitrous oxide from storage and from moved spreading | under 2% of the methane term, either sign | left out, in env_ch4_winter_hold's explainer | holds |
| Compliance costs → slightly less production; journalists; escalating penalties; funders | ≤0.1% each | left-out, sized | holds |
| APHIS AWA records: dog breeders, research facilities | 0.3%, 0.1% | left-out, sized | holds |
| Platforms, filters, on-farm cameras; tool reused abroad | ≤0.5% each | left-out, sized | holds |
| Harms: records pulled, wrong flags, longer trucking | tiny | left-out, sized | holds |
| Versions: large plants, sheep and goats | smaller | ruled out | holds |

Counted twice: no. env_manure_moved_share is read by both the air and methane branches. That is one physical change with two outcomes, correlated as it should be. The methane bridge's air_pollution_weight and extra_deaths_per_tco2e stay 0. Steelman inflation: none; both changes lowered the result. The harms got the same search: methane is now sized on the operations the mechanism describes.

## Drivers
1. env_nh3_damage_ratio (judgment on a verified range; season mapping stated as a judgment; zero at 0.732).
2. env_nh3_emission_ratio (judgment on ALFAM2 for slurry; zero at 1.31; its use for solid manure is finding 1).
3. env_ch4_winter_hold (judgment, physically reasoned).
4. $deaths_per_tco2e (shared).
5. env_causal_share (judgment, re-anchored in round 5).

Then @climate.ozone_deaths_per_tco2e_methane, $discount_rate, env_leaching_cut, env_liquid_share_fixed (judgment; zero at 0.88) and env_manure_share_nh3.

The gap to the cause's median (×0.036) is traced: the result is a remainder. About 0.33 ced/$ of gains (air 0.17, nitrate 0.075, water 0.090) stand against 0.28 of harms (methane 0.18, costs 0.10). Among air and methane, the liquid-manure operations net negative and the solid operations positive. That is real and the summary says it; it is not a finding beyond 1.

What would most improve the model, in order:
- a solid-manure anchor for the ammonia change (finding 1);
- EASIUR's or Heo et al.'s per-season NH3 costs, which would turn env_nh3_damage_ratio from a midpoint into a sourced figure;
- a 2022 count of CAFOs by kind (low 2).
