# Audit: rewiring-america-charityevals, round 8 (scoped verification of rule ecosystem-earth-systems)

Result: 9.825e-4 t CO₂e/$ = 3.045e-4 years of healthy life per $1,000 (range 3.011e-5 – 0.001620, 3% of draws at or below zero, as audit-model prints them); cause median 8.317e-4 (x0.3661). Main was 0.0002902 (+4.9%). Composition at the defaults: native tonnes 58% of the net, public money and households' gain 42%.
Verdict: pass
Model-sha: b313fb96989dd8c984a977e5aada3621404dce08821539ed1fcf1bc172f0161e
Rules: 0.10.0
Scope: only what rule ecosystem-earth-systems changed in this model (`git diff 844622f8..HEAD`, one row: the `tco2e_from_*` bridge formula, plus the rows that read it): the tipping factor (1 + @climate.tipping_feedback_vs_heat_deaths) on the heat part and the species term (tcre_c_per_tco2 x extinction_share_per_c x species_total x the tonne's discounting x $species_existence_value x $uov_per_daly) in this model's copy of the tonne conversion; the summary, write-up and routes text that quote the result or its composition. Programmes, reach, cost and effect are as in the previous round and not re-audited.
Preflight: no new blocking line (high shared-fact tools_years_brought_forward: "Years sooner a household switches because o; high gaps gaps: no gaps list: name every programme, outcome or cost the model leaves out, ; the diff touches neither routes nor gaps, so any listed line is pre-existing on main). audit-model: no high finding, all normalization invariants hold.

Checks (all pass unless a finding says otherwise):
- Conversion copy: the model's `tco2e_from_*` formula contains assumptions/default.json `units.tco2e.to_common` verbatim (string comparison), wrapped only by `<its uov row> / ( ... )`; the old copy differed from it by exactly the two inserted terms (the tipping factor on the heat part, and `+ tcre x share x pool x discounting x slider x uov_per_daly`). Reads the model's own methane_share, air_pollution_weight and extra_deaths_per_tco2e rows, all defined.
- Move explained by its tonne mix: methane share 15%, fuel smoke weight 0.017 on a 85% fuel share: heat about 72% of a tonne, air pollution 28%. Per tonne at the defaults: +8.8% (tipping +7.0%, species +1.8%), recomputed outside the engine from the facts. In the result: households' net gain (tco2e_from_uov +20,553 t/yr) and cleaner indoor air (tco2e_from_daly +597): 42% of outcome_total 50,193; both fixed in units of value / healthy years. only the native 58% scales: +8.8% per tonne is +4.9% on the total (the tonnes are 29,040 t/yr of 50,193). Engine decomposition agrees: tipping at 0 and species at 0 gives main's 0.0002902; the restamp dry run says +4.9%.
- No double counting: the model counts tonnes only for the climate term (no hectares, no kilograms), so the habitat term of 2.28 is not in play; the tonne's species term is the climate-driven loss, counted here and nowhere else. No reducer-health row is re-added. The model has no tipping-tail channel of its own, so no `heat_tail_excluded` is needed.
- Text against numbers: the summary and write-up quote the result as {{result}} (rendered from the model), so the headline cannot go stale; the composition and tonne figures were recomputed from the rows (see findings: all pre-existing, none of them moved by this rule). No other summary, write-up, route text, fact or document quotes this model's old headline (grep over the repo for main's value found nothing).
- Pre-existing, out of scope: preflight gaps line (no gaps list) and any others listed above.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | pre-existing (high, not counted) | preflight (pre-existing) | tools_years_brought_forward | Preflight high "shared-fact": the row has the id of @medical_research.years_brought_forward (typed 7 against the fact's 5). Identical on main (the diff touches only the two bridge rows); out of scope, not counted. | Read the fact or rename the row. | none from this rule |
| 2 | low | text (pre-existing, rules 0.7.0) | summary and write-up ("What drives the result") | "The public money won carries nearly all of the result ... the tonnes giving about 3% of it" no longer holds: native tonnes are 29,040 of 50,193 t/yr (58%), households' net gain 20,553 (41%, a loss of about 13 units of value against 338 of public money), indoor air 1%. On main the tonnes were about 54% of the value too. Not caused by this rule; the tonnes' share rises about 2 points with it. | Recompute the shares from the rows and rewrite the sentence and the "alone puts the tonnes' part slightly below zero" claim. | text only |
| 3 | low | prose (pre-existing) | preflight lows: asthma_cases_per_gas_stove_home and ira_attribution_share_shared typed in prose | Pre-existing. | Use {{row:...}}. | none |
| 4 | low | generated | generated/distributions.json | The stored simulation is out of date (preflight low: run npx tsx scripts/summaries.ts); the range quoted above is audit-model's fresh run. | Run npx tsx scripts/summaries.ts at the restamp. | none |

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

Re-stamped (9 Dec 2026), rule climate-growth-damages: Summary/write-up figures restated for the climate-growth-damages rule (shared fact 0.6 -> 2.05); rows unchanged; audited under that rule change's round 1. Mechanical: headline 0.0003045 → 0.0004293 (+41%), 11 rows changed, against e2c8e91f.
