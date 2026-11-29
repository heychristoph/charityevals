# Audit: american-heart-association-charityevals-community, round 2 (scoped verification)
Result: 2.292e-6 uov/$ = 9.966e-4 years of healthy life per 1,000 dollars (range 2.414e-4–0.004427, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.9356 (×0.0011). Verdict: pass.
Model-sha: c9f1fa37dd6ac77a8cf53a82475ec7637e5b73d485ac626ec78937a03b9fe192
Rules: 0.5.1
Scope: round 1's high and two mediums and the changes made for them (`git diff 6325a445 7913d1eb`), plus any new high or medium those changes brought. No full re-audit. Programme and year unchanged (Community Services, year to June 30, 2026).
Preflight: pass (two lows: generated/distributions.json and generated/usage.json out of date; run `npx tsx scripts/summaries.ts`).
Previous round: high 1 (deaths cut at the events' rate): resolved. Medium 2 (implementation cut twice for adherence): resolved. Medium 3 (other activities tagged as a side effect, with no anchor): resolved. Lows 4–7 fixed. Low 8 is the regenerated summaries.

Result before 0.001255, after 0.000997 (−21%). Round 1 predicted −21% (0.000994) for findings 1 and 2 together. Lows 4–7 add about −0.3% net.

Mechanical: audit-model's `far-below` medium (×0.0011) is round 1's, traced to US deaths at old ages, small effects per person, the missing-data step and shared credit; still traced. Its `spread` low is stated in the summary.

## Checked
- **High 1.** New input `bp_death_cut_per_mmhg` is an estimate: 1%, 0.6% to 1.4%. Its quote was re-fetched and matches (below). `bp_deaths_unadj` = `bp_dalys_unadj × @death_ages.cvd_deaths_per_daly_usa × bp_death_cut_per_mmhg / bp_risk_cut_per_mmhg`. The illness part (`dalys_illness_averted_per_person` = `bp_dalys_unadj × bp_yld_share / participants`) still runs at the events' 2% per mmHg, as round 1 asked. Deaths and illness are separate rows, so nothing is netted or counted twice. The summary now says deaths fall 1% per mmHg.
- **Medium 2.** `bp_implementation_adj` is 0.9 (0.75–1), and its label and explainer now cover no-shows only. Non-adherence among starters is left in the trials' intention-to-treat effect (Convention 5).
- **Medium 3.** The new outcome row `uov_other_activities` = `(uov_deaths + uov_from_daly) × other_activities_share` is untagged and added to `outcome_total` outside `(1 + unmodelled_benefits_adj)`. `unmodelled_benefits_adj` no longer holds `other_activities_share` and keeps `side_effect: added` for its own shares. `other_value_vs_modelled` (0.5, 0.2–1) now names its anchor: community grants for food access, housing and jobs are domestic-services work, and joint events put fundraising first, with the accounts' $7.7M joint-cost allocation. The ends are stated.
- **Lows.** `bp_value_per_death` 50–69 takes the mean of the five-year weights, the same in the professional model. `cpr_attribution_share_shared` counts trainees' time on the dosed basis. `cpr_implementation_adj` is 0.6 (0.4–0.9) and names both removals. `bp_partner_share` says AmeriCorps money is booked in the charity's grants. None of these brings a new high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | summary | "2% fewer heart attacks and strokes, and 1% fewer cardiovascular deaths, per mmHg" types two model figures. | `npx tsx scripts/prose-numbers.ts american-heart-association-charityevals-community` | Use `{{row:bp_risk_cut_per_mmhg}}` and `{{row:bp_death_cut_per_mmhg}}`. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| bp_death_cut_per_mmhg | https://www.ebi.ac.uk/europepmc/webservices/rest/PMC8102467/fullTextXML | verified (fetched 2026-11-28) | "the corresponding proportional risk reductions for stroke, heart failure, ischaemic heart disease, and cardiovascular death were 13%, 13%, 8%, and 5%, respectively." 5% per 5 mmHg is 1% per mmHg. |
| bp_risk_cut_per_mmhg | same meta-analysis | verified (round 1) | 10% per 5 mmHg for major cardiovascular events. |

## Drivers
1. `$missing_data_discount` (shared slider).
2. `bp_cost_per_participant` (judgment, $150–$1,200): 0.0024–0.00042.
3. `bp_sbp_fall` (judgment, 1–6 mmHg).
4. `bp_effect_years` (judgment, 1–4 years).
5. `bp_partner_share` (judgment, 0.3–0.7).

`bp_death_cut_per_mmhg` (sourced) is 9th, and `other_value_vs_modelled` (judgment, now anchored) 10th. A published yearly participant count for the blood-pressure programmes would still improve the model most.

Re-stamped (28 Nov 2026): Value-preserving lows of the passing round fixed: model figures in the summary and write-up rendered as placeholders, and the audit history brought up to date. Mechanical: headline unchanged, against 7913d1eb.
