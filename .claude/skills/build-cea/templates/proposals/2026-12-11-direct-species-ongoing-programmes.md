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
programme removes while it is kept up (`<p>_<group>_risk_removed`), and spreads the lasting gain over the
years of work it takes:

```
sp_programme_years   judgment: years of work, past and still to come, that the programmes' lasting gains take
                     (durrell: 50, 25 to 100; anchors: the programmes' ages and the upkeep ahead)
sp_species_kept = Σ <p>_species × sp_horizon_factor × sp_later_credit / sp_programme_years × (1 + $discount_rate) ^ -years_until_avoided
```

and sets the cost against a recent average year (Convention 11). Proposed: add `sp_programme_years` to
the template as the alternative to `sp_window_years` for ongoing work (one or the other per model,
never both on one species), with the rule above in references/families/conservation.md. It is the
model's top swing after the shared figures; a shared anchor (e.g. the median age of the programmes in
Bolam et al. 2021's lists of saved species) would make builds consistent.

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

At the shared chance, a downlisted species saved by its programme counts at most its new category's
chance, a tenth or less of the extinction the elicitation says was prevented. durrell-charityevals keeps
the shared chances (the rule) and says in its write-up that it undercounts these species, by roughly
3 to 10 times for the species named.

**Proposed** (owner question): for a species with a published counterfactual assessment (Bolam et al.
2021's elicitation, an IUCN Green Status assessment's "without conservation" scenario), let the
direct-species path count the species at the category it would have without the programme (its
Green Status counterfactual or, for Bolam's ≥50% species, Critically Endangered), with `risk_removed`
the share of that chance the programme removes. A shared fact per species (facts/nature.json,
`counterfactual_category_<species>`) would keep it one figure for every model that names the species
(Durrell, the Mauritian Wildlife Foundation and others share them). Effect on durrell-charityevals:
about ×2 to ×4.

## Owner questions

1. Stock-to-flow for ongoing programmes: a judged `sp_programme_years` per model, or one shared figure?
2. Counterfactual category for species with published counterfactual assessments, or the current
   category for all (a stated low bias)?
