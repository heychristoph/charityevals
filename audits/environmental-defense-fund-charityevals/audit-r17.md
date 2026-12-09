# Audit: environmental-defense-fund-charityevals, round 17 (scoped verification of rule ecosystem-earth-systems)

Result: 0.001313 t CO₂e/$ = 7.074e-4 years of healthy life per $1,000 (range 1.644e-4 – 0.002778, 0% of draws at or below zero, as audit-model prints them); cause median 8.317e-4 (x0.8505). Main was 0.000655 (+8.0%). Composition at the defaults: tonnes: methane 72%; heat about 64% / air and ozone 36% of a tonne.
Verdict: pass
Model-sha: b3bf840f28305bec751cc51610ba4d9c5b187d79e8eab31d1fbe572d1cc03c87
Rules: 0.10.0
Scope: only what rule ecosystem-earth-systems changed in this model (`git diff 844622f8..HEAD`, one row: the `tco2e_from_*` bridge formula, plus the rows that read it): the tipping factor (1 + @climate.tipping_feedback_vs_heat_deaths) on the heat part and the species term (tcre_c_per_tco2 x extinction_share_per_c x species_total x the tonne's discounting x $species_existence_value x $uov_per_daly) in this model's copy of the tonne conversion; the summary, write-up and routes text that quote the result or its composition. Programmes, reach, cost and effect are as in the previous round and not re-audited.
Preflight: no new blocking line (high gaps gaps: no gaps list: name every programme, outcome or cost the model leaves out, ; the diff touches neither routes nor gaps, so any listed line is pre-existing on main). audit-model: no high finding, all normalization invariants hold.

Checks (all pass unless a finding says otherwise):
- Conversion copy: the model's `tco2e_from_*` formula contains assumptions/default.json `units.tco2e.to_common` verbatim (string comparison), wrapped only by `<its uov row> / ( ... )`; the old copy differed from it by exactly the two inserted terms (the tipping factor on the heat part, and `+ tcre x share x pool x discounting x slider x uov_per_daly`). Reads the model's own methane_share, air_pollution_weight and extra_deaths_per_tco2e rows, all defined.
- Move explained by its tonne mix: methane share 72%, fuel smoke weight 0.008, VOC deaths: heat about 64% of a tonne, air and ozone 36%. Per tonne at the defaults: +7.8% (tipping +6.2%, species +1.6%), recomputed outside the engine from the facts. In the result: public money won for households and compliance costs: tco2e_from_uov -21,259 t/yr of 943,951 gross (2%). bridge is 2% of gross: +7.8% per tonne becomes +8.0%. Engine decomposition agrees: tipping at 0 and species at 0 gives main's 0.000655; the restamp dry run says +8.0%.
- No double counting: the model counts tonnes only for the climate term (no hectares, no kilograms), so the habitat term of 2.28 is not in play; the tonne's species term is the climate-driven loss, counted here and nowhere else. No reducer-health row is re-added. The model has no tipping-tail channel of its own, so no `heat_tail_excluded` is needed.
- Text against numbers: the summary and write-up quote the result as {{result}} (rendered from the model), so the headline cannot go stale; the composition and tonne figures were recomputed from the rows (see findings: all pre-existing, none of them moved by this rule). No other summary, write-up, route text, fact or document quotes this model's old headline (grep over the repo for main's value found nothing).
- Pre-existing, out of scope: preflight gaps line (no gaps list) and any others listed above.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | text (pre-existing) | summary: "about 0.0018 tonnes of CO₂e (about $560 a tonne)" | Rows give gross 0.0043 t/$ (about $230 a tonne) on $217.8M of period cost, net 0.0042. Not moved by this rule (bridge 2%), so it predates it; the summary's $169M-with-core-capacities figure may be the intended denominator. | Recompute from tco2e_per_dollar and cost_per_period_year. | text only |
| 2 | low | generated | generated/distributions.json | The stored simulation is out of date (preflight low: run npx tsx scripts/summaries.ts); the range quoted above is audit-model's fresh run. | Run npx tsx scripts/summaries.ts at the restamp. | none |

No open high or medium from this rule. Findings marked pre-existing are on main and not counted.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| tco2e bridge formula | assumptions/default.json units.tco2e.to_common | verified | identical to the model's copy (string containment) |
| tipping_feedback_vs_heat_deaths, tcre_c_per_tco2, extinction_share_per_c, species_total | facts/climate.json, facts/nature.json (Dietz et al. 2021; Urban 2015, 2024; Mora et al. 2011) | not re-fetched | shared facts, audited with the rule; the model reads them unchanged |
| $species_existence_value | assumptions/default.json (400) | not re-fetched | shared judgment, audited with the rule |

## Drivers
The rule adds two shared judgments to this model's tonne: the tipping factor (0.10, range 0 to 0.25) and `$species_existence_value` (400, range 4 to 50,000; at 0 the result falls by the species part above, +1.6% per tonne). The result's own top drivers are unchanged from the previous round (see the tornado in audit-model).
