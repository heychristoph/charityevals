# Proposal: conservation template, a direct-species path

**What.** Add to the conservation template a second way to reach `species_kept`: named threatened species, each counted as the change the work makes in its chance of extinction within 100 years, read from a shared figure by Red List category, times a shared factor for a change that lasts (`@nature.extinction_change_lasting_vs_100y`), so that a species kept counts with no time limit, as in the habitat path. Today `species_kept` is only `eco_intact_ha_kept * eco_species_per_intact_ha`, and its explainer says "Wins for single species (a listing, a population kept) add none: no published measure gives their share of a species' extinction risk." The shared figure now exists (facts/nature.json `extinction_chance_100y_cr`, `_en`, `_vu`, `_nt`, added 2026-12-11 with island-conservation-charityevals), so the gap can close.

**Why.** Charities that work on threatened species directly (invasive-species eradication, captive breeding and reintroduction, single-species protection: Island Conservation, Re:wild, BirdLife's Preventing Extinctions, Durrell) change no land use, so the habitat path counts nothing for them, and the species they keep go uncounted. island-conservation-charityevals (2026-12-11) built the path by hand in this template; it passes preflight and the invariants. Its result before its audit (round 1, 2026-12-11): about 0.02 years of healthy life per $1,000 at the default value of a species, with 0.10 species-equivalents a year before adjustments from about $11 million a year. The audit added the horizon factor (×2) and the past-average next-dollar step (×0.40), among others; see the model's write-up for the current figures. The cost per species-equivalent before adjustments sits in the habitat path's range (Rainforest Foundation US, Cool Earth); the next three builds will show whether that holds.

**Cross-checks the path should keep.** Jones et al. 2016 (PNAS): 251 eradications benefited 236 native species, 107 of them highly threatened, 4 downlisted. Holmes et al. 2019 (PLOS ONE): 107 priority islands hold 151 populations of 80 Critically Endangered and Endangered species. At the shared chances a typical priority island counts a few hundredths of a species-equivalent before success and credit; Floreana, one of the largest, about 0.9. Bolam et al. 2021: 28 to 48 bird and mammal extinctions prevented by all conservation in 1993-2020. A build whose species count is far off these should say why.

## The diff

### templates/conservation.json

1. Three fixed rows in the effect section, after `eco_species_per_intact_ha` (shared facts only, don't edit):

   ```
   sp_chance_cr  = min(@nature.extinction_chance_100y_cr, 1 / @nature.extinction_change_lasting_vs_100y)   "Chance a Critically Endangered species goes extinct within 100 years"
   sp_chance_en  = min(@nature.extinction_chance_100y_en, 1 / @nature.extinction_change_lasting_vs_100y)
   sp_chance_vu  = min(@nature.extinction_chance_100y_vu, 1 / @nature.extinction_change_lasting_vs_100y)
   ```

   The cap keeps the lasting chance, min(1, p₁₀₀ × H), at or below 1 (audit of island-conservation-charityevals, round 2, finding 2): without it a CR chance's high end (0.999) × a factor of 2 counts two species per species. It never binds at the defaults. (The saturating 1 − (1 − p₁₀₀)^H, which also gives Mooers et al.'s CR ratio of 1.0, was the alternative; it lowers the best guess about 8%, so it is left to the owner.)
   (`sp_chance_nt` too where a build counts Near Threatened species.)

   And one fixed row for the horizon (audit of island-conservation-charityevals, round 1, finding 1):

   ```
   sp_horizon_factor = @nature.extinction_change_lasting_vs_100y   "A threat removed for good: change in a species' eventual extinction chance over its change within 100 years"
                                                                    (judgment 2, 1.2 to 4: Mooers et al. 2008's IUCN500/IUCN100, NT 2.0, VU 3.9)
   ```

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
   <p>_success                        chance the work holds (eradication succeeds and the island stays free; a release establishes),
                                       judged over the same lasting horizon as sp_horizon_factor:
                                       single_event for one large project, a share for many small ones
   <p>_species = <p>_species_raw × <p>_success
   sp_window_years                    years the projects counted span, matched to the spending they are set against (Convention 11)
   sp_years_brought_forward           judgment: for the share others would have done later (1 − counterfactual_adj), the years it came sooner
   sp_later_credit = 1 + (1 − counterfactual_adj) / counterfactual_adj × sp_years_brought_forward / (100 × sp_horizon_factor)
   sp_species_kept = Σ <p>_species × sp_horizon_factor × sp_later_credit / sp_window_years × (1 + $discount_rate) ^ -years_until_avoided
   ```

   `counterfactual_adj` is then only the share no one else would ever have done (over the lasting horizon); a speed-up by others counts in `sp_later_credit`, in the years counted (common-misses 11).

3. `species_kept`: formula `eco_intact_ha_kept * eco_species_per_intact_ha + sp_species_kept`; explainer: "Species-extinction-equivalents kept a year: the habitat path (intact hectares × species per hectare) plus the direct-species path (sp_species_kept): named threatened species, each counted as the change the work makes in its chance of extinction, for good (the 100-year change × sp_horizon_factor). One path per species: where the direct path counts a site's species, that site's hectares are not counted (hectares_protected 0 for it), so no species counts twice." The credit, counterfactual, next-dollar and missing-data steps stay in the adjustments, as for every branch.

4. Optional harm rows for lethal control (eradications, culls), as island-conservation-charityevals has them: `<p>_animals_killed`, `sp_poison_death_sads` (= `@sad_factors.sads_per_rodent_rodenticide_death_2026` for rodenticide), `sp_natural_death_sads` (judgment), `sads_other = -killed / sp_window_years × (poison − natural)` with `"side_effect": "added"`, `ced_other` by the glue-trap models' species step, `ced_bridged = ced_other`. Changed numbers of wild animals stay at 0 (normalization.md 2.28).

### src/engine/templates.ts (conservation spec)

- Allow `species_kept` to read `sp_species_kept`; require `sp_chance_*` to read `@nature.extinction_chance_100y_*` and `sp_horizon_factor` the lasting factor where present. In the conservation `reads`:

  ```ts
  // each sp_chance_* also reads @nature.extinction_change_lasting_vs_100y for its cap
  { row: "sp_chance_cr", ref: "@nature.extinction_chance_100y_", why: "a Red List category's chance of extinction is the site's one figure" },
  { row: "sp_chance_en", ref: "@nature.extinction_chance_100y_", why: "a Red List category's chance of extinction is the site's one figure" },
  { row: "sp_chance_vu", ref: "@nature.extinction_chance_100y_", why: "a Red List category's chance of extinction is the site's one figure" },
  { row: "sp_horizon_factor", ref: "@nature.extinction_change_lasting_vs_100y", why: "a lasting change counts as the habitat path's species, by the site's one factor (docs/normalization.md 2.28)" },
  ```

  (Only where the rows are present: a model with no direct-species work has none of them.)
- Update `species_kept`'s template explainer: drop "Wins for single species (a listing, a population kept) add none".
- Bounds: `*_risk_removed` in [0, 1]; a lint note when a `*_risk_removed` above 0.5 has no named species and share-on-site reason.

### references/families/conservation.md

A short section "Direct-species path": when to use it (work aimed at named threatened species; no land-use change, or species the per-hectare rule can't see, such as island endemics), the rule of one path per species, the anchors above, and that `hectares_protected` is 0 for land whose species are counted directly. Remove "Wins for single species add none" wherever it appears.

## Owner questions

1. **The 100-year horizon.** Answered by the audit (round 1, finding 1): the direct path counts the 100-year change × the shared factor `@nature.extinction_change_lasting_vs_100y` (2, 1.2 to 4), so both paths count a species with no time limit; success and counterfactual rows are judged over the same horizon. The owner may still prefer 100 years with a stated low bias, or Bates et al.'s transition intensities run to 500 years in place of the judged factor.
2. **Unassessed species.** The site's species pool is all 8.7 million species, named or not, so island-conservation-charityevals counts threatened invertebrates never assessed (7 Floreana-restricted species after the audit, from 20; the rest, also on other islands, left out). Allowed by default, or only with a cited share of the group that is threatened?
3. **Widespread species at many sites** (hawksbill turtles, coconut crabs): counted as species-site pairs, each at a small share of the species' chance. Acceptable, or a shared rule for the share one site holds?
