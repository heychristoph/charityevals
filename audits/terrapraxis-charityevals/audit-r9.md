# Audit: terrapraxis-charityevals, round 9 (scoped verification of rule ecosystem-earth-systems)

Result: 0.002154 t CO₂e/$ = 0.001375 years of healthy life per $1,000 (range 1.059e-4 – 0.009189, 1% of draws at or below zero, as audit-model prints them); cause median 7.074e-4 (x1.943). Main was 0.001327 (+3.6%). Composition at the defaults: native tonnes 93% of the net (heat about 33% / air pollution 67% of a tonne), money effects 7%.
Verdict: pass
Model-sha: 270d85158013ccdfdf68f3ac995d8290ee737d2cea3159f81a2fb1332d9dbfb1
Rules: 0.10.0
Scope: only what rule ecosystem-earth-systems changed in this model (`git diff 844622f8..HEAD`, one row: the `tco2e_from_*` bridge formula, plus the rows that read it): the tipping factor (1 + @climate.tipping_feedback_vs_heat_deaths) on the heat part and the species term (tcre_c_per_tco2 x extinction_share_per_c x species_total x the tonne's discounting x $species_existence_value x $uov_per_daly) in this model's copy of the tonne conversion; the summary, write-up and routes text that quote the result or its composition. Programmes, reach, cost and effect are as in the previous round and not re-audited.
Preflight: no new blocking line (high gaps gaps: no gaps list: name every programme, outcome or cost the model leaves out, ; the diff touches neither routes nor gaps, so any listed line is pre-existing on main). audit-model: no high finding, all normalization invariants hold.

Checks (all pass unless a finding says otherwise):
- Conversion copy: the model's `tco2e_from_*` formula contains assumptions/default.json `units.tco2e.to_common` verbatim (string comparison), wrapped only by `<its uov row> / ( ... )`; the old copy differed from it by exactly the two inserted terms (the tipping factor on the heat part, and `+ tcre x share x pool x discounting x slider x uov_per_daly`). Reads the model's own methane_share, air_pollution_weight and extra_deaths_per_tco2e rows, all defined.
- Move explained by its tonne mix: methane share 9%, fuel smoke weight 0.134 (coal plants replaced): heat about 33% of a tonne, air pollution 67%. Per tonne at the defaults: +3.9% (tipping +3.1%, species +0.8%), recomputed outside the engine from the facts. In the result: deployment's money effects: tco2e_from_uov +622 t/yr of 8,426 (7%). bridge is 7% of the net and fixed: +3.9% per tonne becomes +3.6%. Engine decomposition agrees: tipping at 0 and species at 0 gives main's 0.001327; the restamp dry run says +3.6%.
- No double counting: the model counts tonnes only for the climate term (no hectares, no kilograms), so the habitat term of 2.28 is not in play; the tonne's species term is the climate-driven loss, counted here and nowhere else. No reducer-health row is re-added. The model has no tipping-tail channel of its own, so no `heat_tail_excluded` is needed.
- Text against numbers: the summary and write-up quote the result as {{result}} (rendered from the model), so the headline cannot go stale; the composition and tonne figures were recomputed from the rows (see findings: all pre-existing, none of them moved by this rule). No other summary, write-up, route text, fact or document quotes this model's old headline (grep over the repo for main's value found nothing).
- Pre-existing, out of scope: preflight gaps line (no gaps list) and any others listed above.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | text (pre-existing) | summary and write-up: "about seven tenths of it from those savings", "the money comes to about two and a half times the tonnes' value" | As the rows come out the money effects are +622 t/yr of 8,426 (7%) and the native tonnes 93%; main was 6-7% too. The tonnes rose 3.9% with this rule against fixed money, so the gap widens slightly. Not caused by this rule. I did not re-derive the branch split behind it. | Recompute the money's and the tonnes' shares from the rows and rewrite the two sentences. | text only |
| 2 | low | lint (pre-existing) | counterfactual_adj, attribution_share, total_adj | Three diagnostic-row lows. | Say in each explainer that it is the outcome-weighted average of the branches. | none |
| 3 | low | generated | generated/distributions.json | The stored simulation is out of date (preflight low: run npx tsx scripts/summaries.ts); the range quoted above is audit-model's fresh run. | Run npx tsx scripts/summaries.ts at the restamp. | none |

No open high or medium from this rule. Findings marked pre-existing are on main and not counted.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| tco2e bridge formula | assumptions/default.json units.tco2e.to_common | verified | identical to the model's copy (string containment) |
| tipping_feedback_vs_heat_deaths, tcre_c_per_tco2, extinction_share_per_c, species_total | facts/climate.json, facts/nature.json (Dietz et al. 2021; Urban 2015, 2024; Mora et al. 2011) | not re-fetched | shared facts, audited with the rule; the model reads them unchanged |
| $species_existence_value | assumptions/default.json (400) | not re-fetched | shared judgment, audited with the rule |

## Drivers
The rule adds two shared judgments to this model's tonne: the tipping factor (0.10, range 0 to 0.25) and `$species_existence_value` (400, range 4 to 50,000; at 0 the result falls by the species part above, +0.8% per tonne). The result's own top drivers are unchanged from the previous round (see the tornado in audit-model).

Re-stamped (8 Dec 2026): per-model verification's text fixes (shares, sign sentences, explainers) and, for Sierra Club, the unread bridge added to the outcome. Mechanical: headline unchanged, against b36c2df4.

Re-stamped (9 Dec 2026), rule climate-growth-damages: Summary/write-up figures restated for the climate-growth-damages rule (shared fact 0.6 -> 2.05); rows unchanged; audited under that rule change's round 1. Mechanical: headline 0.001375 → 0.001765 (+28%), 7 rows changed, against e2c8e91f.
