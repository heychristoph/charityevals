# Proposal: conservation template, ongoing species work and thinly spread management support

**What.** Two recipes rewild-charityevals (2026-12-11) built by hand that the conservation template and its family doc don't have:

1. **A portfolio of species funded year after year** on the direct-species path. The path in 2026-12-11-conservation-direct-species-path.md counts one-off threat removals (an eradication) as a share of each species' chance of extinction removed for good. Re:wild's Wildlife programme (and BirdLife's Preventing Extinctions, Durrell, the IUCN Save Our Species fund, Mohamed bin Zayed Species Conservation Fund) funds recovery work for hundreds of species every year. rewild-charityevals counts it as: species by Red List category (from the charity's own portfolio count and threatened shares) × the shared 100-year chance × the share of it a sustained recovery programme removes (`@nature.recovery_programme_cut`, 30%, 10-60%, anchored on Bolam et al. 2021) ÷ the years such a programme takes (`@nature.recovery_programme_years`, 30, 15-80) × a horizon factor for the part that lasts; the charity's part of each programme is the branch's attribution share (its share of the money behind the species). Two shared facts were added to facts/nature.json for this.
   - **The base of the cut** (audit r1, finding 3). The shared chance by Red List category (`@nature.extinction_chance_100y_*`) already holds the average conservation attention species get. `recovery_programme_cut` is the share of that chance a sustained programme removes *beyond* average attention; Bolam et al.'s all-action-versus-none figure (two thirds to three quarters of no-action extinctions prevented) is an upper bound on it. So the species counterfactual row is 1: "the shared chance already holds the average attention others give; the cut is beyond it".
   - **What lasts** (audit r1, finding 1). `@nature.extinction_change_lasting_vs_100y` is for a threat removed for good. Ongoing work whose threat stays (poaching, trade, fishing, the portfolio's recovery programmes) gets `1 + sp_lasting_share × (sp_horizon_factor − 1)`, where `sp_lasting_share` is the share of the cut that outlasts the funding (a secure second population, a breeding colony kept, a downlisting held): rewild-charityevals judges 30% (10-60%), anchored on Bolam et al. 2021 ("Many remain highly threatened, and may still become extinct in the near future") and Butchart et al. 2006 (most birds saved "reliant on continued conservation efforts"). Every ongoing-species model meets the same question, so this could become a shared fact (`@nature.recovery_lasting_share`).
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
  sp_lasting_share         judgment (or the shared fact above)
  sp_ongoing_horizon_factor = 1 + sp_lasting_share × (sp_horizon_factor − 1)
  sp_species_raw = (lasting removals × sp_horizon_factor + (ongoing named + sp_port_raw) × sp_ongoing_horizon_factor) × discount for the wait
  ```
  The portfolio count is the mean over the years the spending averages (Convention 11).
- Optional management rows: `mgt_ha_reported`, `mgt_land_share`, `mgt_species_sites_ha` (taken out: one path per species and place), `mgt_spend_share`, `mgt_cost_per_ha_year` (→ a shared fact), `mgt_intensity` computed over **all** the managed land (`mgt_ha_reported × mgt_land_share`), with only `mgt_ha` (less the species sites) counted, so the species sites' share of the money comes out too (audit r1, finding 2: taking the sites out of the intensity's denominator does nothing), and `mgt_counterfactual_adj = @climate.protected_area_forest_loss_cut * @climate.improved_management_weight`, attribution 1.

### facts/

- `@nature.recovery_programme_cut`, `@nature.recovery_programme_years`: added 2026-12-11 with rewild-charityevals.
- New: `@climate.pa_management_shortfall_usd_per_ha_year_<region>` beside `improved_management_weight`: the cost of the step that weight measures (an under-funded protected area to a funded one), i.e. the budget shortfall, not a whole budget. By region, since one figure would be wrong for both Amazonian and island models. James, Green & Paine 1999 (WCMC Biodiversity Series 10, Table 3; 1996 US$ per km², shortfall): South America 90, Mexico 234, Africa 215, South-East Asia 309, South Asia 413, Central America 250, Caribbean 1,949, all developing countries 353; ×2.05 to 2025 dollars ($1.85, $4.8, $4.4, $6.3, $8.5, $5.1, $40, $7.2 a hectare). Cross-check: Bruner, Gullison & Balmford 2004 (later studies 'converge on a funding shortfall of $1 billion to $1.7 billion per year' for existing areas in developing countries); update with Waldron et al. 2020. rewild-charityevals' `mgt_cost_per_ha_year` ($5, 1.5-15) is its own mix of these until then.

### docs/normalization.md 2.28 (audit r1, finding 12)

Add to the direct-species bullet: "Ongoing species work (a portfolio funded year after year): a year's share of a sustained programme's cut of the shared chance beyond average attention (`@nature.recovery_programme_cut` ÷ `@nature.recovery_programme_years`); the lasting factor applies only to the share of the cut that outlasts the funding; the counterfactual row is 1, as the shared chance already holds average attention."

### src/engine/templates.ts (conservation spec)

- `reads`: `sp_programme_cut` → `@nature.recovery_programme_cut`, `sp_programme_years` → `@nature.recovery_programme_years` where present.

### references/families/conservation.md

- Under the direct-species section: "Ongoing species work: a year's share of a sustained programme's cut (the two shared facts), the charity's share of the money behind each species as attribution; one-off lasting changes as in the eradication recipe."
- Under "Evidence to look for": "Management support over large areas: the charity's management spending, the area, and the shared cost of managing a hectare well; never the whole reported area at the protected-area effect."

## Owner questions

1. Is 30% over 30 years the right default for a sustained programme, on the average-attention base? And should the lasting share (30%) be shared? It makes a year of support for a Critically Endangered species worth about 0.006 species-equivalents before the charity's share and the horizon factor; McCarthy et al. 2012's cost of downlisting (about $200,000 a species a year) gives a similar order at Re:wild's spending.
2. Should the cost of managing a hectare well be shared (proposed) or left to each model?
