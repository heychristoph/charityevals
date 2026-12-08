# Audit: sierra-club-foundation-charityevals, round 4 (scoped verification of rule ecosystem-earth-systems)

Result: 0.004682 t CO₂e/$ = 0.001970 years of healthy life per $1,000 (range 4.988e-4 – 0.007590, 0% of draws at or below zero, as audit-model prints them); cause median 7.074e-4 (x2.784). Main was 0.001855 (+6.2%). Composition at the defaults: tonnes only: coal closings about four fifths; heat about 51% / air and ozone 49% of a tonne.
Verdict: pass
Model-sha: e2f31f7778dddd2a3618dd592bf594075ffc584807dd0b4d89cc655f7c55fa1c
Rules: 0.10.0
Scope: only what rule ecosystem-earth-systems changed in this model (`git diff 844622f8..HEAD`, one row: the `tco2e_from_*` bridge formula, plus the rows that read it): the tipping factor (1 + @climate.tipping_feedback_vs_heat_deaths) on the heat part and the species term (tcre_c_per_tco2 x extinction_share_per_c x species_total x the tonne's discounting x $species_existence_value x $uov_per_daly) in this model's copy of the tonne conversion; the summary, write-up and routes text that quote the result or its composition. Programmes, reach, cost and effect are as in the previous round and not re-audited.
Preflight: no new blocking line (high gaps gaps: no gaps list: name every programme, outcome or cost the model leaves out, ; the diff touches neither routes nor gaps, so any listed line is pre-existing on main). audit-model: no high finding, all normalization invariants hold.

Checks (all pass unless a finding says otherwise):
- Conversion copy: the model's `tco2e_from_*` formula contains assumptions/default.json `units.tco2e.to_common` verbatim (string comparison), wrapped only by `<its uov row> / ( ... )`; the old copy differed from it by exactly the two inserted terms (the tipping factor on the heat part, and `+ tcre x share x pool x discounting x slider x uov_per_daly`). Reads the model's own methane_share, air_pollution_weight and extra_deaths_per_tco2e rows, all defined.
- Move explained by its tonne mix: methane share 12%, fuel smoke weight 0.057 on an 88% fuel share (coal closings), VOC deaths: heat about 51% of a tonne, air pollution and ozone 49%. Per tonne at the defaults: +6.2% (tipping +4.9%, species +1.3%), recomputed outside the engine from the facts. In the result: tco2e_from_uov (+725 t/yr) is NOT summed into outcome_total (see finding 2): the move is the per-tonne factor alone. no bridge in the result: +6.2% per tonne is +6.2% (restamp lists 1 row changed, not 4, for the same reason). Engine decomposition agrees: tipping at 0 and species at 0 gives main's 0.001855; the restamp dry run says +6.2%.
- No double counting: the model counts tonnes only for the climate term (no hectares, no kilograms), so the habitat term of 2.28 is not in play; the tonne's species term is the climate-driven loss, counted here and nowhere else. No reducer-health row is re-added. The model has no tipping-tail channel of its own, so no `heat_tail_excluded` is needed.
- Text against numbers: the summary and write-up quote the result as {{result}} (rendered from the model), so the headline cannot go stale; the composition and tonne figures were recomputed from the rows (see findings: all pre-existing, none of them moved by this rule). No other summary, write-up, route text, fact or document quotes this model's old headline (grep over the repo for main's value found nothing).
- Pre-existing, out of scope: preflight gaps line (no gaps list) and any others listed above.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | wiring (pre-existing) | tco2e_from_uov / outcome_total | The compliance-cost bridge row (+725 t/yr, the vehicle rules' net saving outweighing the methane and power-plant costs) is computed but nothing reads it: outcome_total has no `+ tco2e_from_uov`, on main either (round 3 had it). Effect +0.1% of outcome_total. This is why the restamp lists 1 row changed, not 4. Not caused by this rule. | Add `+ tco2e_from_uov` to outcome_total (as the sibling models have), or delete the bridge and the four compliance rows. | +0.1% |
| 2 | low | generated | generated/distributions.json | The stored simulation is out of date (preflight low: run npx tsx scripts/summaries.ts); the range quoted above is audit-model's fresh run. | Run npx tsx scripts/summaries.ts at the restamp. | none |

No open high or medium from this rule. Findings marked pre-existing are on main and not counted.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| tco2e bridge formula | assumptions/default.json units.tco2e.to_common | verified | identical to the model's copy (string containment) |
| tipping_feedback_vs_heat_deaths, tcre_c_per_tco2, extinction_share_per_c, species_total | facts/climate.json, facts/nature.json (Dietz et al. 2021; Urban 2015, 2024; Mora et al. 2011) | not re-fetched | shared facts, audited with the rule; the model reads them unchanged |
| $species_existence_value | assumptions/default.json (400) | not re-fetched | shared judgment, audited with the rule |

## Drivers
The rule adds two shared judgments to this model's tonne: the tipping factor (0.10, range 0 to 0.25) and `$species_existence_value` (400, range 4 to 50,000; at 0 the result falls by the species part above, +1.3% per tonne). The result's own top drivers are unchanged from the previous round (see the tornado in audit-model).

Re-stamped (8 Dec 2026): per-model verification's text fixes (shares, sign sentences, explainers) and, for Sierra Club, the unread bridge added to the outcome. Mechanical: headline 0.00197 → 0.001972 (+0.10%), 3 rows changed, against b36c2df4.
