# Audit: evergreen-collaborative-charityevals, round 5 (scoped verification of rule ecosystem-earth-systems)

Result: 0.003021 t CO₂e/$ = 8.360e-4 years of healthy life per $1,000 (range 1.356e-4 – 0.004472, 0% of draws at or below zero, as audit-model prints them); cause median 7.074e-4 (x1.182). Main was 0.0007593 (+10%). Composition at the defaults: tonnes: federal law the largest; heat about 72% / air pollution 28% of a tonne; public money 11% of the gross.
Verdict: pass
Model-sha: 509ad3f59446172c8afcd2d38d993c6311517e1f94bf16aa3da69a93f0264f58
Rules: 0.10.0
Scope: only what rule ecosystem-earth-systems changed in this model (`git diff 844622f8..HEAD`, one row: the `tco2e_from_*` bridge formula, plus the rows that read it): the tipping factor (1 + @climate.tipping_feedback_vs_heat_deaths) on the heat part and the species term (tcre_c_per_tco2 x extinction_share_per_c x species_total x the tonne's discounting x $species_existence_value x $uov_per_daly) in this model's copy of the tonne conversion; the summary, write-up and routes text that quote the result or its composition. Programmes, reach, cost and effect are as in the previous round and not re-audited.
Preflight: no new blocking line (high gaps gaps: no gaps list: name every programme, outcome or cost the model leaves out, ; the diff touches neither routes nor gaps, so any listed line is pre-existing on main). audit-model: no high finding, all normalization invariants hold.

Checks (all pass unless a finding says otherwise):
- Conversion copy: the model's `tco2e_from_*` formula contains assumptions/default.json `units.tco2e.to_common` verbatim (string comparison), wrapped only by `<its uov row> / ( ... )`; the old copy differed from it by exactly the two inserted terms (the tipping factor on the heat part, and `+ tcre x share x pool x discounting x slider x uov_per_daly`). Reads the model's own methane_share, air_pollution_weight and extra_deaths_per_tco2e rows, all defined.
- Move explained by its tonne mix: methane share 4%, fuel smoke weight 0.022 on a 96% fuel share: heat about 72% of a tonne, air pollution 28%. Per tonne at the defaults: +8.9% (tipping +7.0%, species +1.8%), recomputed outside the engine from the facts. In the result: public money won for households (the law's credits) and compliance costs: tco2e_from_uov -4,927 t/yr of 44,913 gross (11%). the cost is 11% of the gross at the new rate (12% at main's): +8.9% per tonne becomes +10.1% on the net. Engine decomposition agrees: tipping at 0 and species at 0 gives main's 0.0007593; the restamp dry run says +10%.
- No double counting: the model counts tonnes only for the climate term (no hectares, no kilograms), so the habitat term of 2.28 is not in play; the tonne's species term is the climate-driven loss, counted here and nowhere else. No reducer-health row is re-added. The model has no tipping-tail channel of its own, so no `heat_tail_excluded` is needed.
- Text against numbers: the summary and write-up quote the result as {{result}} (rendered from the model), so the headline cannot go stale; the composition and tonne figures were recomputed from the rows (see findings: all pre-existing, none of them moved by this rule). No other summary, write-up, route text, fact or document quotes this model's old headline (grep over the repo for main's value found nothing).
- Pre-existing, out of scope: preflight gaps line (no gaps list) and any others listed above.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | text (pre-existing, rules 0.7.0) | summary and write-up: "a net harm", "public money ... costs taxpayers more than its tonnes are worth" | The headline is positive (main 0.0007593, now 0.000836) and the public money is 11% of the gross tonnes (tco2e_from_uov -4,927 t/yr against 44,913 gross), not more than the tonnes. The words date from before income-wellbeing-anchor; not caused by this rule. Also the summary's "0.012 tonnes ($80 a tonne)" does not match the rows (gross 0.0092 t/$, about $109). | Rewrite the sentence: a positive result about {{result}}, the law's public money offsetting about a tenth of its tonnes; recompute the tonnes per dollar. | text only |
| 2 | low | generated | generated/distributions.json | The stored simulation is out of date (preflight low: run npx tsx scripts/summaries.ts); the range quoted above is audit-model's fresh run. | Run npx tsx scripts/summaries.ts at the restamp. | none |

No open high or medium from this rule. Findings marked pre-existing are on main and not counted.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| tco2e bridge formula | assumptions/default.json units.tco2e.to_common | verified | identical to the model's copy (string containment) |
| tipping_feedback_vs_heat_deaths, tcre_c_per_tco2, extinction_share_per_c, species_total | facts/climate.json, facts/nature.json (Dietz et al. 2021; Urban 2015, 2024; Mora et al. 2011) | not re-fetched | shared facts, audited with the rule; the model reads them unchanged |
| $species_existence_value | assumptions/default.json (400) | not re-fetched | shared judgment, audited with the rule |

## Drivers
The rule adds two shared judgments to this model's tonne: the tipping factor (0.10, range 0 to 0.25) and `$species_existence_value` (400, range 4 to 50,000; at 0 the result falls by the species part above, +1.8% per tonne). The result's own top drivers are unchanged from the previous round (see the tornado in audit-model).

Re-stamped (8 Dec 2026): per-model verification's text fixes (shares, sign sentences, explainers) and, for Sierra Club, the unread bridge added to the outcome. Mechanical: headline unchanged, against b36c2df4.

Re-stamped (9 Dec 2026), rule climate-growth-damages: Summary/write-up figures restated for the climate-growth-damages rule (shared fact 0.6 -> 2.05); rows unchanged; audited under that rule change's round 1. Mechanical: headline 0.000836 → 0.001436 (+72%), 12 rows changed, against e2c8e91f.
