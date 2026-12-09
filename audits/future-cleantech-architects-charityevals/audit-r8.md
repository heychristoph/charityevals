# Audit: future-cleantech-architects-charityevals, round 8 (scoped verification of rule ecosystem-earth-systems)

Result: 3.245e-4 t CO₂e/$ = 1.964e-4 years of healthy life per $1,000 (range 8.439e-6 – 0.002199, 0% of draws at or below zero, as audit-model prints them); cause median 8.317e-4 (x0.2361). Main was 0.0001893 (+3.7%). Composition at the defaults: tonnes: renewable-target branch most of it; heat about 32% / air pollution 68% of a tonne.
Verdict: pass
Model-sha: d2fc44b9af79a088ae4b06cca472b34ccdab6cb1de32f3642816d669dab21c45
Rules: 0.10.0
Scope: only what rule ecosystem-earth-systems changed in this model (`git diff 844622f8..HEAD`, one row: the `tco2e_from_*` bridge formula, plus the rows that read it): the tipping factor (1 + @climate.tipping_feedback_vs_heat_deaths) on the heat part and the species term (tcre_c_per_tco2 x extinction_share_per_c x species_total x the tonne's discounting x $species_existence_value x $uov_per_daly) in this model's copy of the tonne conversion; the summary, write-up and routes text that quote the result or its composition. Programmes, reach, cost and effect are as in the previous round and not re-audited.
Preflight: no new blocking line (high gaps gaps: no gaps list: name every programme, outcome or cost the model leaves out, ; the diff touches neither routes nor gaps, so any listed line is pre-existing on main). audit-model: no high finding, all normalization invariants hold.

Checks (all pass unless a finding says otherwise):
- Conversion copy: the model's `tco2e_from_*` formula contains assumptions/default.json `units.tco2e.to_common` verbatim (string comparison), wrapped only by `<its uov row> / ( ... )`; the old copy differed from it by exactly the two inserted terms (the tipping factor on the heat part, and `+ tcre x share x pool x discounting x slider x uov_per_daly`). Reads the model's own methane_share, air_pollution_weight and extra_deaths_per_tco2e rows, all defined.
- Move explained by its tonne mix: methane share 1.4% (hydrogen branch), fuel smoke weight 0.135 (displaced gas and coal power): heat about 32% of a tonne, air pollution 68%. Per tonne at the defaults: +3.7% (tipping +3.0%, species +0.8%), recomputed outside the engine from the facts. In the result: research consortia's income gains: tco2e_from_uov +7 t/yr of 1,568 (0.4%). bridge is under 1%: per-tonne +3.7% is the result. Engine decomposition agrees: tipping at 0 and species at 0 gives main's 0.0001893; the restamp dry run says +3.7%.
- No double counting: the model counts tonnes only for the climate term (no hectares, no kilograms), so the habitat term of 2.28 is not in play; the tonne's species term is the climate-driven loss, counted here and nowhere else. No reducer-health row is re-added. The model has no tipping-tail channel of its own, so no `heat_tail_excluded` is needed.
- Text against numbers: the summary and write-up quote the result as {{result}} (rendered from the model), so the headline cannot go stale; the composition and tonne figures were recomputed from the rows (see findings: all pre-existing, none of them moved by this rule). No other summary, write-up, route text, fact or document quotes this model's old headline (grep over the repo for main's value found nothing).
- Pre-existing, out of scope: preflight gaps line (no gaps list) and any others listed above.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | text (pre-existing) | summary: "about 0.0012 tonnes of CO₂e" | Rows give gross 0.00135 t/$ (net 0.00135), about 12% apart, so unflagged. No other figure in the summary or write-up quotes a result or a share this rule moved. | none required | none |
| 2 | low | generated | generated/distributions.json | The stored simulation is out of date (preflight low: run npx tsx scripts/summaries.ts); the range quoted above is audit-model's fresh run. | Run npx tsx scripts/summaries.ts at the restamp. | none |

No open high or medium from this rule. Findings marked pre-existing are on main and not counted.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| tco2e bridge formula | assumptions/default.json units.tco2e.to_common | verified | identical to the model's copy (string containment) |
| tipping_feedback_vs_heat_deaths, tcre_c_per_tco2, extinction_share_per_c, species_total | facts/climate.json, facts/nature.json (Dietz et al. 2021; Urban 2015, 2024; Mora et al. 2011) | not re-fetched | shared facts, audited with the rule; the model reads them unchanged |
| $species_existence_value | assumptions/default.json (400) | not re-fetched | shared judgment, audited with the rule |

## Drivers
The rule adds two shared judgments to this model's tonne: the tipping factor (0.10, range 0 to 0.25) and `$species_existence_value` (400, range 4 to 50,000; at 0 the result falls by the species part above, +0.8% per tonne). The result's own top drivers are unchanged from the previous round (see the tornado in audit-model).
