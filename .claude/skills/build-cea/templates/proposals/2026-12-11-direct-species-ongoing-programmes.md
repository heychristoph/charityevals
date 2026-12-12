# Proposal: direct-species path, ongoing programmes and conservation-dependent species

Follows [2026-12-11-conservation-direct-species-path.md](2026-12-11-conservation-direct-species-path.md).
Raised by durrell-charityevals (2026-12-11), the second build on the path.

## 1. A stock-to-flow row for ongoing species programmes

**What.** The path as written counts the species-equivalents a window of one-off operations removes
(eradications in 2021-2025) and divides by the window (`sp_window_years`). Most species work is not
one-off: captive breeding, releases, patrols, biosecurity and supplementary feeding go on for decades,
and the species depend on them continuing (Young et al. 2025, Conservation Science and Practice
7:e70109: the reptiles of ten Mauritian species "more reliant on continued conservation"). Counting the
share of a species' chance that a five-year window of such work removes, window after window, adds up
to more than the species (each window is needed, so each window's marginal effect is the whole). 

durrell-charityevals instead judges, per programme, the share of each species' 100-year chance the
programme removes while it is kept up (`<p>_<group>_risk_removed`), and spreads each programme's whole
gain over that programme's years of work, past and still to come (changed after its audit round 1,
which found one figure for all programmes below its own anchors):

```
<p>_programme_years  judgment per programme: the programme's age + the upkeep still to come
                     (durrell: Mauritius 80, 60 to 120; Madagascar 60, 45 to 100; Caribbean 45, 30 to 80;
                     India 60, 45 to 90; Brazil 40, 25 to 70)
<group>_dependent_share  judgment: the part of a gain that lasts only while the work is kept up
                     (durrell: the Mauritian reptiles 0.8, 0.5 to 1; Young et al. 2025: "more reliant on
                     continued conservation"); that part counts its 100-year change, without sp_horizon_factor
sp_later_share     = (1 - counterfactual_adj) / counterfactual_adj * sp_years_brought_forward / 100
sp_species_kept    = Σ_p (<p>_species_lasting + <p>_species * sp_later_share) / <p>_programme_years
                     * (1 + $discount_rate) ^ -years_until_avoided
<p>_species_lasting = <p>_species * sp_horizon_factor, less (sp_horizon_factor - 1) on the dependent part
```

`sp_later_share` replaces the path's `sp_later_credit` multiple (1 + (1 − c)/c × years/(100 × horizon)) so
that the years brought forward count the 100-year change whether or not a part is lasting; with no
dependent part the two are the same. The years must match the baseline (section 2): with the chance
without the programme as the baseline, the numerator is the programme's whole gain and its past years
belong in the denominator; with the category today, only the years still to come would.

The cost is set against a recent average year (Convention 11). Proposed: add `<p>_programme_years` and
`<group>_dependent_share` to the template as the alternative to `sp_window_years` for ongoing work
(one or the other per model, never both on one species), with the rule above in
references/families/conservation.md. A shared anchor (e.g. the median age of the programmes in Bolam
et al. 2021's lists of saved species) would make builds consistent.

## 2. The baseline for species whose counterfactual is published

**What.** The shared chance by category (`@nature.extinction_chance_100y_*`) "keeps the average
conservation attention other species get". For species that experts judge would already be gone
without conservation, that understates what the programme protects, and the cap of 1 on
`risk_removed` makes it bind:

- Bolam et al. 2021 (Conservation Letters 14:e12762): the pink pigeon and echo parakeet (both now
  Vulnerable, shared chance 0.076) have a 90% or higher chance that conservation prevented their
  extinction in 1993-2020; the pygmy hog (Endangered, 0.15) 50% to 90%, in 1993-2020 and again in
  2010-2020; the Madagascar pochard (Critically Endangered, 0.30) 50% to 90% in 2010-2020.
- Young et al. 2025: nine of ten Mauritian species (four of them now Vulnerable) would likely be extinct
  without conservation.

At the shared chance today, a downlisted species saved by its programme counts at most its new
category's chance: a share of the risk the work leaves, not the change it makes (normalization.md 2.28).
durrell-charityevals' audit round 1 found that a high finding, and the model now does what is proposed
below, pending the owner's ruling: the nine Mauritian species Young et al. 2025 judge would likely be
gone without conservation and the pygmy hog (Bolam ≥50%) are read at `sp_chance_cr`, each
`risk_removed` the share of that chance the programme removes, at most
`1 − sp_chance_<category now>/sp_chance_cr` (about 0.75 for Vulnerable, 0.5 for Endangered at the
best guesses), floored at 0. Species already Critically Endangered, and species without a published
counterfactual, stay at their category today. Its audit put the effect at about +53% with the caps; the result also
moved for other fixes. If the owner rules for the category today,
revert those rows to the current category and drop the programmes' past years from the years of work.

**Proposed** (owner question): for a species with a published counterfactual assessment (Bolam et al.
2021's elicitation, an IUCN Green Status assessment's "without conservation" scenario), let the
direct-species path count the species at the category it would have without the programme (its
Green Status counterfactual or, for Bolam's ≥50% species, Critically Endangered), with `risk_removed`
the share of that chance the programme removes. A shared fact per species (facts/nature.json,
`counterfactual_category_<species>`) would keep it one figure for every model that names the species
(Durrell, the Mauritian Wildlife Foundation and others share them). Effect on durrell-charityevals:
about ×1.5 with the caps (its audit round 1 put it at +53%).

## Owner questions

1. Stock-to-flow for ongoing programmes: judged `<p>_programme_years` per programme, or one shared figure?
2. Counterfactual category for species with published counterfactual assessments (durrell-charityevals
   uses it since its audit round 1, with the caps above), or the current category for all (a stated low
   bias; durrell-charityevals would revert)?
3. A dependent share for gains that need upkeep: a judged share per model, or a shared rule (e.g. no
   horizon factor for species Green Status assessments call conservation-dependent)?
