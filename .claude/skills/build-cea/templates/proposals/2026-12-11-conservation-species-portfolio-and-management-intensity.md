# Proposal: conservation template, ongoing species work and thinly spread management support

**What.** Two recipes rewild-charityevals (2026-12-11) built by hand that the conservation template and its family doc don't have:

1. **A portfolio of species funded year after year** on the direct-species path. The path in 2026-12-11-conservation-direct-species-path.md counts one-off threat removals (an eradication) as a share of each species' chance of extinction removed for good. Re:wild's Wildlife programme (and BirdLife's Preventing Extinctions, Durrell, the IUCN Save Our Species fund, Mohamed bin Zayed Species Conservation Fund) funds recovery work for hundreds of species every year. rewild-charityevals counts it as: species by Red List category (from the charity's own portfolio count and threatened shares) × the shared 100-year chance × the share of it a sustained recovery programme removes (`@nature.recovery_programme_cut`, 30%, 10-60%, anchored on Bolam et al. 2021) ÷ the years such a programme takes (`@nature.recovery_programme_years`, 30, 15-80) × the shared horizon factor; the charity's part of each programme is the branch's attribution share (its share of the money behind the species). Two shared facts were added to facts/nature.json for this.
2. **Management support spread over a very large area.** Charities that report "supporting the improved management of 159 million hectares" spend a few cents a hectare. rewild-charityevals turns the area into the hectares that its money fully manages: spending on management ÷ the area ÷ the cost a year of managing a hectare well (`mgt_cost_per_ha_year`, a model judgment, $5, 1.5-15), then applies `@climate.protected_area_forest_loss_cut × @climate.improved_management_weight` to those hectares. Attribution is then 1, since the hectares are what the charity's own money buys.

**Why.** Without (1) a species charity whose work is ongoing has no recipe and a builder must invent the per-year share; two builders will invent different ones. Without (2) the per-hectare rules either count the whole reported area (wildly high) or a judged counterfactual of a tenth of a percent with no anchor (the global-alliance branch of rainforest-foundation-us-charityevals). The cost of good management per hectare is a cross-model figure and should be a shared fact.

## The diff

### templates/conservation.json

- Optional direct-species rows for ongoing work, after the one-off rows of the earlier proposal:
  ```
  sp_port_species, sp_port_threatened_share, sp_port_highly_share   observed: the charity's portfolio count and shares
  sp_port_cr_share                                                   judgment where the charity gives no split
  sp_port_n_cr / _en / _vu                                           formulas, less any species named on their own
  sp_programme_cut   = @nature.recovery_programme_cut
  sp_programme_years = @nature.recovery_programme_years
  sp_port_raw = (n_cr × sp_chance_cr + n_en × sp_chance_en + n_vu × sp_chance_vu) × sp_programme_cut / sp_programme_years
  ```
  feeding `sp_species_raw` with the named species, × `sp_horizon_factor`.
- Optional management rows: `mgt_ha_reported`, `mgt_land_share`, `mgt_species_sites_ha` (taken out: one path per species and place), `mgt_spend_share`, `mgt_cost_per_ha_year` (→ a shared fact), `mgt_intensity`, and `mgt_counterfactual_adj = @climate.protected_area_forest_loss_cut * @climate.improved_management_weight`, attribution 1.

### facts/

- `@nature.recovery_programme_cut`, `@nature.recovery_programme_years`: added 2026-12-11 with rewild-charityevals.
- New: `@ecosystem.pa_management_cost_usd_per_ha_year` (or in climate.json beside `improved_management_weight`), sourced from the protected-area cost literature (James, Green & Paine 1999; Bruner, Gullison & Balmford 2004; Waldron et al. 2020), replacing rewild-charityevals' `mgt_cost_per_ha_year` judgment.

### src/engine/templates.ts (conservation spec)

- `reads`: `sp_programme_cut` → `@nature.recovery_programme_cut`, `sp_programme_years` → `@nature.recovery_programme_years` where present.

### references/families/conservation.md

- Under the direct-species section: "Ongoing species work: a year's share of a sustained programme's cut (the two shared facts), the charity's share of the money behind each species as attribution; one-off lasting changes as in the eradication recipe."
- Under "Evidence to look for": "Management support over large areas: the charity's management spending, the area, and the shared cost of managing a hectare well; never the whole reported area at the protected-area effect."

## Owner questions

1. Is 30% over 30 years the right default for a sustained programme? It makes a year of support for a Critically Endangered species worth about 0.006 species-equivalents before the charity's share and the horizon factor; McCarthy et al. 2012's cost of downlisting (about $200,000 a species a year) gives a similar order at Re:wild's spending.
2. Should the cost of managing a hectare well be shared (proposed) or left to each model?
