# Proposal: conservation template, a direct-species path

**What.** Add to the conservation template a second way to reach `species_kept`: named threatened species, each counted as the change the work makes in its chance of extinction within 100 years, read from a shared figure by Red List category. Today `species_kept` is only `eco_intact_ha_kept * eco_species_per_intact_ha`, and its explainer says "Wins for single species (a listing, a population kept) add none: no published measure gives their share of a species' extinction risk." The shared figure now exists (facts/nature.json `extinction_chance_100y_cr`, `_en`, `_vu`, `_nt`, added 2026-12-11 with island-conservation-charityevals), so the gap can close.

**Why.** Charities that work on threatened species directly (invasive-species eradication, captive breeding and reintroduction, single-species protection: Island Conservation, Re:wild, BirdLife's Preventing Extinctions, Durrell) change no land use, so the habitat path counts nothing for them, and the species they keep go uncounted. island-conservation-charityevals (2026-12-11) built the path by hand in this template; it passes preflight and the invariants. Its result: about 0.02 years of healthy life per $1,000 at the default value of a species (0.10 species-equivalents a year before adjustments from about $11 million a year: about $110 million per species-equivalent for the eradications as a whole, about $950 million at Island Conservation's credit, counterfactual, next-dollar and missing-data steps). So for this charity the direct path does not beat the habitat path's cost per species-equivalent; the next three builds will show whether that holds.

**Cross-checks the path should keep.** Jones et al. 2016 (PNAS): 251 eradications benefited 236 native species, 107 of them highly threatened, 4 downlisted. Holmes et al. 2019 (PLOS ONE): 107 priority islands hold 151 populations of 80 Critically Endangered and Endangered species. At the shared chances a typical priority island counts a few hundredths of a species-equivalent before success and credit; Floreana, one of the largest, about 0.9. Bolam et al. 2021: 28 to 48 bird and mammal extinctions prevented by all conservation in 1993-2020. A build whose species count is far off these should say why.

## The diff

### templates/conservation.json

1. Three fixed rows in the effect section, after `eco_species_per_intact_ha` (shared facts only, don't edit):

   ```
   sp_chance_cr  = @nature.extinction_chance_100y_cr   "Chance a Critically Endangered species goes extinct within 100 years"
   sp_chance_en  = @nature.extinction_chance_100y_en
   sp_chance_vu  = @nature.extinction_chance_100y_vu
   ```
   (`sp_chance_nt` too where a build counts Near Threatened species.)

2. Model-set rows, one set per project or island (prefix `<p>_`), copied as needed; all 0 or absent where the charity does no direct-species work:

   ```
   <p>_<group>_n_cr / _n_en / _n_vu   observed: threatened species of the group the work helps, by category (Red List, or the project's own list with its date)
   <p>_<group>_risk_removed           judgment, share: the share of each species' chance of extinction the work removes,
                                       anchored on a study of the same kind of work (McCreless et al. 2016 for invasive mammals: 41-75%
                                       of predicted island extirpations) × the share of the species on the site
   <p>_<species>_risk_removed         the same for a named species counted on its own (and kept out of its group)
   <p>_unassessed                     judgment, optional: threatened species never assessed that the work helps the same way, from the
                                       share of assessed species of the group that are threatened; each at its group's average chance
   <p>_species_raw = Σ n × sp_chance_<cat> × risk_removed
   <p>_success                        chance the work holds (eradication succeeds and the island stays free; a release establishes):
                                       single_event for one large project, a share for many small ones
   <p>_species = <p>_species_raw × <p>_success
   sp_window_years                    years the projects counted span, matched to the spending they are set against (Convention 11)
   sp_species_kept = Σ <p>_species / sp_window_years × (1 + $discount_rate) ^ -years_until_avoided
   ```

3. `species_kept`: formula `eco_intact_ha_kept * eco_species_per_intact_ha + sp_species_kept`; explainer: "Species-extinction-equivalents kept a year: the habitat path (intact hectares × species per hectare) plus the direct-species path (sp_species_kept): named threatened species, each counted as the change the work makes in its chance of extinction within 100 years. One path per species: where the direct path counts a site's species, that site's hectares are not counted (hectares_protected 0 for it), so no species counts twice." The credit, counterfactual, next-dollar and missing-data steps stay in the adjustments, as for every branch.

4. Optional harm rows for lethal control (eradications, culls), as island-conservation-charityevals has them: `<p>_animals_killed`, `sp_poison_death_sads` (= `@sad_factors.sads_per_rodent_rodenticide_death_2026` for rodenticide), `sp_natural_death_sads` (judgment), `sads_other = -killed / sp_window_years × (poison − natural)` with `"side_effect": "added"`, `ced_other` by the glue-trap models' species step, `ced_bridged = ced_other`. Changed numbers of wild animals stay at 0 (normalization.md 2.28).

### src/engine/templates.ts (conservation spec)

- Allow `species_kept` to read `sp_species_kept`; require `sp_chance_*` to read `@nature.extinction_chance_100y_*` where present.
- Bounds: `*_risk_removed` in [0, 1]; a lint note when a `*_risk_removed` above 0.5 has no named species and share-on-site reason.

### references/families/conservation.md

A short section "Direct-species path": when to use it (work aimed at named threatened species; no land-use change, or species the per-hectare rule can't see, such as island endemics), the rule of one path per species, the anchors above, and that `hectares_protected` is 0 for land whose species are counted directly. Remove "Wins for single species add none" wherever it appears.

## Owner questions

1. **The 100-year horizon.** The direct path counts the change in a species' chance of extinction within 100 years; the habitat path counts a species-equivalent lost with no time limit. A protection that lasts (an island kept free) goes on lowering the risk after 100 years, so the direct path counts the same kind of change lower. Keep 100 years (the Red List's own horizon and the literature's), or scale by a shared factor for protection that lasts?
2. **Unassessed species.** The site's species pool is all 8.7 million species, named or not, so island-conservation-charityevals counts threatened invertebrates never assessed (about a third of Floreana's count). Allowed by default, or only with a cited share of the group that is threatened?
3. **Widespread species at many sites** (hawksbill turtles, coconut crabs): counted as species-site pairs, each at a small share of the species' chance. Acceptable, or a shared rule for the share one site holds?
