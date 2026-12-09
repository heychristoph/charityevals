# Audit: carbon180-charityevals, round 8 (scoped verification of rule ecosystem-earth-systems)

Result: 1.162e-4 t CO₂e/$ = 2.231e-5 years of healthy life per $1,000 (range -8.588e-6 – 1.924e-4, 12% of draws at or below zero, as audit-model prints them); cause median 8.317e-4 (x0.02683). Main was 1.607e-5 (+39%). Composition at the defaults: tonnes 100% heat (no smoke, no methane); public money 60% of the gross.
Verdict: pass
Model-sha: 0d6e0a662a019445fd00204d6936933b296d0abb9f211737bcf7aaa00a581a82
Rules: 0.10.0
Scope: only what rule ecosystem-earth-systems changed in this model (`git diff 844622f8..HEAD`, one row: the `tco2e_from_*` bridge formula, plus the rows that read it): the tipping factor (1 + @climate.tipping_feedback_vs_heat_deaths) on the heat part and the species term (tcre_c_per_tco2 x extinction_share_per_c x species_total x the tonne's discounting x $species_existence_value x $uov_per_daly) in this model's copy of the tonne conversion; the summary, write-up and routes text that quote the result or its composition. Programmes, reach, cost and effect are as in the previous round and not re-audited.
Preflight: no new blocking line (high gaps gaps: no gaps list: name every programme, outcome or cost the model leaves out, ; the diff touches neither routes nor gaps, so any listed line is pre-existing on main). audit-model: no high finding, all normalization invariants hold.

Checks (all pass unless a finding says otherwise):
- Conversion copy: the model's `tco2e_from_*` formula contains assumptions/default.json `units.tco2e.to_common` verbatim (string comparison), wrapped only by `<its uov row> / ( ... )`; the old copy differed from it by exactly the two inserted terms (the tipping factor on the heat part, and `+ tcre x share x pool x discounting x slider x uov_per_daly`). Reads the model's own methane_share, air_pollution_weight and extra_deaths_per_tco2e rows, all defined.
- Move explained by its tonne mix: no methane, no fuel smoke (air_pollution_weight 0): the tonne is 100% heat deaths, so the tipping factor lands in full on it. Per tonne at the defaults: +12.6% (tipping +10.0%, species +2.6%), recomputed outside the engine from the facts. In the result: public money won, netted in tonnes: tco2e_from_uov -5,040 t/yr against 8,404 t/yr gross (the cost is 60% of the gross at the new rate, 67% at main's). net = gross - cost: the cost is fixed in units of value, the gross is valued per tonne, so a +12.6% per tonne on the gross is +39% on the net (3,365 t/yr net; check: k = 1.1262 solves 3,365k/(8,404-5,040k) = 1.389). Engine decomposition agrees: tipping at 0 and species at 0 gives main's 1.607e-5; the restamp dry run says +39%.
- No double counting: the model counts tonnes only for the climate term (no hectares, no kilograms), so the habitat term of 2.28 is not in play; the tonne's species term is the climate-driven loss, counted here and nowhere else. No reducer-health row is re-added. The model has no tipping-tail channel of its own, so no `heat_tail_excluded` is needed.
- Text against numbers: the summary and write-up quote the result as {{result}} (rendered from the model), so the headline cannot go stale; the composition and tonne figures were recomputed from the rows (see findings: all pre-existing, none of them moved by this rule). No other summary, write-up, route text, fact or document quotes this model's old headline (grep over the repo for main's value found nothing).
- Pre-existing, out of scope: preflight gaps line (no gaps list) and any others listed above.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | text (pre-existing, rules 0.7.0) | summary; writeups/carbon180-charityevals.md (Summary, "How the model works") | Both call the result "a net harm" and say the public money "costs its taxpayers more than the tonnes are worth". The headline has been positive since income-wellbeing-anchor (round 7: -0.0007718 → 1.278e-05; main 1.607e-05; now 2.231e-05). The cost is 60% of the gross tonnes at the new rate, so the net is positive; 12% of draws are at or below zero. Not caused by this rule, so not counted. | Rewrite as: a small net benefit (about {{result}}), because the public money's cost (60% of the gross tonnes) leaves a positive remainder; the sign turns on the discount rate and the credit per tonne. | text only |
| 2 | low | explained flag (pre-existing) | audit-model [MEDIUM] far-below, 0.0268x the climate median | Explained, not an error: 60% of the gross tonnes are netted away by the public money (credits, hub grants, farm and forest money) and Carbon180's attribution is 0.3% to 10%; main was 0.02x too (1.607e-05 against a similar median). This rule moves it up, not down. | none | none |
| 3 | low | generated | generated/distributions.json | The stored simulation is out of date (preflight low: run npx tsx scripts/summaries.ts); the range quoted above is audit-model's fresh run. | Run npx tsx scripts/summaries.ts at the restamp. | none |

No open high or medium from this rule. Findings marked pre-existing are on main and not counted.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| tco2e bridge formula | assumptions/default.json units.tco2e.to_common | verified | identical to the model's copy (string containment) |
| tipping_feedback_vs_heat_deaths, tcre_c_per_tco2, extinction_share_per_c, species_total | facts/climate.json, facts/nature.json (Dietz et al. 2021; Urban 2015, 2024; Mora et al. 2011) | not re-fetched | shared facts, audited with the rule; the model reads them unchanged |
| $species_existence_value | assumptions/default.json (400) | not re-fetched | shared judgment, audited with the rule |

## Drivers
The rule adds two shared judgments to this model's tonne: the tipping factor (0.10, range 0 to 0.25) and `$species_existence_value` (400, range 4 to 50,000; at 0 the result falls by the species part above, +2.6% per tonne). The result's own top drivers are unchanged from the previous round (see the tornado in audit-model).

Re-stamped (8 Dec 2026): per-model verification's text fixes (shares, sign sentences, explainers) and, for Sierra Club, the unread bridge added to the outcome. Mechanical: headline unchanged, against b36c2df4.

Re-stamped (9 Dec 2026), rule climate-growth-damages: Summary/write-up figures restated for the climate-growth-damages rule (shared fact 0.6 -> 2.05); rows unchanged; audited under that rule change's round 1. Mechanical: headline 0.00002231 → 0.00006878 (+2.1e+2%), 11 rows changed, against e2c8e91f.
