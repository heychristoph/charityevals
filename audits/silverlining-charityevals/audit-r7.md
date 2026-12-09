# Audit: silverlining-charityevals, round 7 (scoped verification of rule ecosystem-earth-systems)

Result: 0.06849 years of healthy life per $1,000 (0.357 t CO₂e per dollar given; range -2.303e-5 – 0.9568, 70% of draws at or below zero, as audit-model prints them). Main (844622f8) was 0.05186 (+32%). Composition at the defaults: the heat channel about 80% (net of the 1.6% tail share taken out and the new −5% termination-shock share), the climate-catastrophe channel 18% (0.0560 with `$climate_catastrophe_chance` at 0), AMOC and sea-level deaths about 2%, the farmed animals of the kept future −0.02%.
Verdict: fail
Model-sha: 7e4982477d4a358e775945c818f466361ccde92e02a211b525ba8af4bdd2b9b8
Rules: 0.10.0
Scope: only what rule ecosystem-earth-systems changed in this model (`git diff 844622f8..HEAD`, 33 rows): `heat_tail_excluded` in `tco2e_equiv_if_used`; the tail channels (`tail_value_per_death`, `tail_discount`, `amoc_deaths_averted_if_used`, `slr_years_to_2100`, `slr_share_held`, `slr_deaths_averted_if_used`, `tail_uov_if_used`); the catastrophe tier (`catastrophe_discount`, `catastrophe_cut_vs_warming_share`, `extinction_cut_if_used`, `extinction_value_per_death`, `extinction_uov_if_used`, `future_dalys_averted`, `future_animal_harm`); `use_share_credited`; `termination_shock_share`; the bridges `uov_bridged`, `dalys_bridged`, `tco2e_from_uov`, `tco2e_from_daly` and `outcome_total`; the summary, story step and the write-up. Branches, cost and the heat-channel judgments as in round 6, not re-audited.
Preflight: 1 blocking line (gaps), pre-existing on main, out of scope. No new blocking line. audit-model's outlier and far-above mediums are pre-existing.

Checks (all pass unless a finding says otherwise):
- Counted once: `heat_tail_excluded` = (1 + 0.10 − 0.016)/(1 + 0.10) = 0.9855 on the cooling's tonnes; AMOC (0.10 × 17.1M × 0.40 = 684,000 deaths) and sea level (0.6 °C × 0.13 m × 2.9M × 0.833 held = 188,500) only in the tail channels; no ecosystem P or R here; the catastrophe chance × 0.6/2.7 = 22% × 1, no survivable-catastrophe ratio.
- Credit: `use_share_credited` divides the branches' adjusted tonnes by `tco2e_equiv_if_used × timing_adj`, so the tail and catastrophe channels take the same chance of use, field share, branch adjustments and missing-data discount as the heat deaths, without the heat channel's timing correction; the side-effect shares (including the new termination shock) apply to every channel; the next-dollar factor applies to all through `tco2e_per_donor_dollar`. `years_until_avoided` is 0, so no wait is discounted twice.
- Future lives: `future_dalys_averted` is `never_started` (0 at the default weight); the farmed-animal harm counts, as 2.25 says.
- Summary: "nearly a fifth of it the catastrophe channel" (18.3%) and {{row:tco2e_per_donor_dollar}} hold.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | presentation | writeups/silverlining-charityevals.md | The write-up was not updated for the rule. "What isn't modelled" says cooling's effects on "tipping points such as melting ice sheets ... are not counted"; the model now counts AMOC-collapse and sea-level deaths and, at the reader's chance, a climate catastrophe that ends the future (about a fifth of the result together). "The sign" says the harm counted is 8%; the side effects are now −8% premature use, −3% moral hazard and the new −5% termination shock. Nothing mentions the three channels. | Add to "How the model works": "Three smaller channels count deaths a tonne's heat deaths leave out, from shared facts, credited like the heat deaths: an AMOC collapse made less likely, less sea-level rise, and, at your chance of it, a climate catastrophe that ends the future (nearly a fifth of the result); the tonnes' own share for those tipping deaths is taken out." In "What isn't modelled": "Cooling's effects on crops and on ice-sheet tipping beyond the century's sea-level rise ...". In "The sign": "We count an early, ungoverned use at −8% and a sudden halt at −5%". | text only |
| 2 | low | missing-adjustment | catastrophe_discount | The chance by 2100 is spread evenly from now (2024-2100), but cooling can only cut it once used (about 2040, `field_years_to_decision`): the years before count undiscounted-ish and no cut is possible in them. Spreading over 2040-2100 from now gives 0.21 at 4%, not 0.32. | `pv_annuity_due(1, $discount_rate, 2100 - 2040) / 60 * (1 + $discount_rate) ^ -(2040 - 2024)`, with the start read from `field_years_to_decision`. | about −6% |
| 3 | low | presentation | writeup "What drives the result" | "After all its steps the model comes to about $1 a tonne": it is 1/0.357 = about $2.8 a tonne (about $3.3 on main, so pre-existing). | "about $3 a tonne". | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| @earth_systems.* (AMOC chance, deaths, SRM cut, sea level, warming by 2100) | facts/earth_systems.json | not re-fetched | shared facts audited with the rule; the model reads them unchanged |
| @climate.tipping_tail_deaths_vs_heat_deaths | facts/climate.json | arithmetic checked | 1.6% per docs/normalization.md 2.28 |

## Drivers
Unchanged at the top: the mobiliser's share, the discount rate, `decision_value_share`, the missing-data discount. New: `$climate_catastrophe_chance` (0 removes 18%), `catastrophe_cut_vs_warming_share` (0.3-2), `termination_shock_share` (−20% to 0).
