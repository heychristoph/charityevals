# Audit: peta-charityevals-vegan-outreach, round 3
Result: 0.3085 ced/$ = 3.522e-5 years of healthy life per 1,000 dollars (range 6.349e-6–1.668e-4, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 1.234e-4 (×0.29). Verdict: pass.
Model-sha: dc03a35817fe7b016683415bc2c61536411b33a1eec75998a12ead4ba9d9dda8
Rules: 0.5.1
Scope: unchanged from round 2 (PETA, Inc., year to 31 July 2025, the food share of outreach, campaigns, merchandise and the non-companion part of research, investigations and rescue; $17.05m cash). Shares of the result at the defaults (scratch runs zeroing each bridge): climate 81%, eaters' health 16%, animals about 3%; the summary's order (greenhouse gases, then eaters' health, then the animals) holds.
Preflight: pass (lows only: generated/ out of date). audit-model: lint 0 findings; no invariant, peer or median finding. Joint low–high of the model's own ranges 8.567e-7–5.424e-4 (633×), so the summary's "several hundredfold" is right.
Previous round (r2):
- r2-1 (high, dairy on the global emissions basis for US drinkers): **resolved**. `dairy_kg_co2e_per_meal` reads the new shared `@diet_effects.us_dairy_kg_co2e_per_serving`: (2.05 − 0.80) × 0.258 = 0.32 ≈ 0.3 kg, range 0.2–0.42. Thoma's 90% limits give (1.77 − 0.8) × 0.258 = 0.25 and (2.4 − 0.8) × 0.258 = 0.41. It is kind estimate, sourced to Thoma et al. 2013, and its abstract quote was verified in r2. The US meat figure moved to the shared `@diet_effects.us_kg_co2e_per_kg_meat`, 10 (6–25). Its arithmetic holds: 0.45 × 4.5 + 0.3 × 21 + 0.25 × 7 ≈ 10.0, or 9.1 without losses. The model's `kg_co2e_per_meal` is now that × the shared meat per meal for meat meals, plus a ranged judgment (0.4, 0.2–0.9) for egg, dairy and fish meals, about 1.1 kg. GFI still reads the global dairy figure for its worldwide meals, which is right. Effect: 5.618e-5 → 3.522e-5. That is −37%, against r2's estimate of −32%; the rest comes from the meal figure (1.4 → 1.1).

The r2 lows are fixed and not re-opened: the summary span and full stop, the milk quote ("One Pound of Milk 0.56 lbs"), the pork and chicken figures stated "without supply-chain losses too", and the omega-3 loss (`fish_share_other_meals` 0.3 × the shared `seafood_per_meal_kg` × `seafood_health_dalys_per_kg`, the same figures GFI reads). No new high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | `@diet_effects.us_dairy_kg_co2e_per_serving` | Soy milk's 0.80 is per kg at retail on Poore and Nemecek's basis, while Thoma's 2.05 is per kg consumed after 32% retail and consumer loss. The two sides use different loss bases. | Fact explainer; Thoma abstract. | Gross soy milk up for the same consumer loss (0.80 ÷ 0.8 ≈ 1.0), giving about 0.27 kg a serving, or say in the explainer why soy milk's loss is left out. | about −4% |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@diet_effects.us_dairy_kg_co2e_per_serving` | https://doi.org/10.1016/j.idairyj.2012.08.013 (Europe PMC abstract, r2) | verified | "2.05 (90% confidence limits: 1.77-2.4) kg CO2e per kg milk consumed"; the arithmetic is reproduced above |
| `@diet_effects.us_kg_co2e_per_kg_meat` | OWID food-emissions-supply-chain (r2) | consistent | pig meat 12.31 total, 2.24 land-use change; poultry 9.87, 3.51 (gives 10.1 and 6.4 retail without land-use change, as stated) |
| `@diet_effects.seafood_health_dalys_per_kg`, `seafood_per_meal_kg` | GFI's rows, moved unchanged | verified (identical to cc92dda5) | GFI's headline is unchanged (4.617e-4) |

## Drivers
Top five (tornado): `$missing_data_discount`, `$deaths_per_tco2e`, `$mobiliser_share` (shared); `mlk_drinks_per_store_day` (a judgment, with no data, its search stated); `$win_years_counted` (shared). Next come `@next_dollar.peta` (sourced) and `mlk_partner_share` (a judgment). What would most improve the model: any published count of plant-milk orders after the upcharges ended.
