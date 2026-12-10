# conservation (tco2e, uov, WELLBYs, DALYs, ced → daly; unit_cost, past_average for campaigns)

Land and water protection, restoration, species and habitat work, ocean and fisheries campaigns. A
hectare protected counts for what it does for people and animals and for its species (the Nature slider,
2.28). Each branch the evidence supports is counted in its own unit and bridged into healthy years
(normalization.md 2.6); a branch without evidence stays at 0 with the reason.

## The chain

```
hectares_protected (new in the year) × protection_years (pv of years_protected, after years_until_avoided)
climate        × tco2e_per_hectare_year                         → tco2e_bridged → dalys_from_tco2e
health         health_people × dalys_per_person_year × years    → dalys_direct
livelihoods    livelihood_people × ln_gain_per_person_year × years × $uov_per_ln_consumption
catastrophe    catastrophe_deaths × annual_risk_reduction × years × catastrophe_value_per_death
future         annual_risk_reduction × years × future_share_lost × @catastrophe.world_population_long_run
               × future_years_per_person                         (DALYs, counted directly)
ecosystems     eco_intact_ha_kept = hectares kept from conversion × eco_intactness_lost (@ecosystem, GLOBIO)
               × S  eco_service_dalys_per_intact_ha (pollination)              → ecosystem_dalys → dalys_direct
               × κ × (P collapse of services + R Amazon dieback × eco_amazon_share)  → ecosystem_uov
species        species_kept = eco_intact_ha_kept × eco_species_per_intact_ha (@nature × eco_species_richness_weight)
               × $species_existence_value (the Nature slider)                  → existence_dalys → dalys_direct
                                                                → uov_bridged → dalys_from_uov
wellbeing      nature_people × ls_gain_per_person_year × years  → wellbys_bridged → dalys_from_wellby
wild animals   wild_animal_years × wild_pain_days_per_animal_year × years × @welfare_ranges.<s>_vs_chicken
                                                                → ced_bridged → dalys_from_ced
(sum) × total_adj × (1 + unmodelled_benefits_adj) ÷ cost_total
```

The climate branch uses the climate skeleton's rows (`years_until_avoided`, `air_pollution_weight`,
`extra_deaths_per_tco2e`, `methane_share`, 2.5): land carbon carries no smoke, so `fuel_share` is 0, and the tonnes'
bridge applies the shared deaths per tonne, heat-death delay and value of a death.

## Shared figures it reads

- The `tco2e` conversion's rates through the bridge (`$deaths_per_tco2e`, `$climate_heat_share`,
  `$climate_heat_death_delay`, `@death_ages.heat_share_*`, `@climate.nondeath_damages_vs_deaths`).
- `@moral_weights.*` by age band × `$life_value_multiplier` for catastrophe deaths: valued like every
  death, with no premium for their number. Future generations: the years a catastrophe would take
  from people not yet born (`future_share_lost`, 0 unless it shrinks or ends the future), discounted at
  `$discount_rate` (`future_years_per_person`, the catastrophic-risk family's row) and, as lives that
  never start (`future_dalys_averted` is marked `never_started`), counted times `$never_started_weight`
  (2.25).
- `$uov_per_ln_consumption`, `@wellby_factors.wellbys_per_sd_year`, `@gbd_disability_weights.*`,
  `@welfare_ranges.*` (only in `ced_<s>`), `$discount_rate` on every year.
- `@ecosystem.*` (intactness lost by land use, pollination, the collapse and dieback chances and harms, the
  fragility multiplier, 1), `@nature.*` (species per hectare, richness by biome) and `$species_existence_value` in the
  fixed ecosystem and species rows.

## Ecosystem breakdown and species (normalization.md 2.28)

Copy the fixed ecosystem and species rows from an existing forest model. The model sets only:

- `eco_intact_ha_kept`: hectares that would have been converted (× each branch's credit) × `eco_intactness_lost`
  (the `@ecosystem.intactness_lost_*` fact for the would-be use); 0 for water or unchanged land use.
- `eco_amazon_share`: the hectares' Amazon share, else `@ecosystem.amazon_share_of_tropical_forest`.
- `eco_service_weight`: the remote-forest fact, up to 3 in farmland, **0 where a local service is counted**.
- `eco_species_richness_weight`: the biome's `@nature.richness_*` fact, or a mix.

Take biodiversity, ecosystem services and counted water out of `unmodelled_benefits_adj`. Never add disease
risk, a dieback's carbon or wild animals' welfare (0) here. Diet models' land spared: 2.28.

## Evidence to look for

- **Hectares**: newly protected or restored in the year (acquisitions, easements, designations won,
  restoration completed), not the estate under management; the protected-area database (WDPA) and
  downgrading records (PADDD) for how long protection lasts.
- **Counterfactual loss**: matched comparisons of protected and similar unprotected land (avoided
  deforestation studies); this is `counterfactual_adj`, and leakage (clearing moved elsewhere) is a
  negative share in `unmodelled_benefits_adj`.
- **Carbon**: remote-sensing or verified-carbon estimates for comparable sites; ocean and fisheries
  work usually has none (0).
- **Health**: water-quality, fire-smoke and malaria studies linked to land cover; spillover-risk work
  (deforestation and zoonotic emergence; Dobson et al., *Science* 2020, for an order of magnitude).
- **Livelihoods**: impact evaluations of protected areas and fisheries reserves on local incomes (can
  be negative where access is lost).
- **Wellbeing**: green and blue space and life-satisfaction studies, net of where visitors would go.
- **Wild animals**: only where the charity claims welfare effects; more animals alive is not by itself
  a gain, and the sign is often unknown (a range across 0).

## Pitfalls

- **One question per adjustment**: a hectare that would have been lost anyway is in
  `counterfactual_adj`, not also in a lower carbon figure.
- **Catastrophic risk** is usually the least grounded branch: a tiny absolute risk reduction with a
  wide range, its anchor named, and said in the summary when it dominates.
- **Campaigns** (a marine reserve won, a logging rule changed) are past averages:
  `estimate_basis: past_average`, add `marginal_vs_past_average` in the donor section, and count the
  win's years with `@reform_speedup.<kind>` in `years_protected` (normalization.md 2.9). A campaign branch
  is `"credit": "win"` (used share × `mobiliser_share`, Convention 2); land bought or managed `"delivery"`.
- Never a charity's or an evaluator's own value of a hectare or a species.
