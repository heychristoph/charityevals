# Audit: heifer-international-charityevals, round 2
Result: 2.204e-4 uov/$ = 0.0958 years of healthy life per 1,000 dollars (range 0.0131–0.484, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.936 (×0.10). Verdict: pass.
Model-sha: 7f4b25068c3c88329f812be174fd407768b1e4aa386a3692b177151a6e49d7b6
Rules: 0.5.1
Scope: unchanged from round 1. The model covers sustainable incomes and agro-ecology in fiscal year 2025, $98,668,152 of $130,448,947 cash programme expenses. Education has its own model. This round is a scoped verification of round 1's high and mediums and of the changes made for them (`git diff 559e5f80 91b44a0b`), with no full re-audit.
Preflight: pass. The only lows are that generated/distributions.json and usage.json are stale (run `npx tsx scripts/summaries.ts`). audit-model: lint 0 findings.
Previous round: #1 (high) resolved; #2, #3, #4 (medium) resolved. Lows #5–#10 were fixed. They do not re-open a round.

| # | R1 finding | Status | Check |
|---|---|---|---|
| 1 (high) | The shared persistence was counted from the end of support, with a judged tail | resolved | `ln_gain_per_person = ln(1 + gain_ratio) * pv_annuity_due(1, $discount_rate, gain_years)` and `gain_years = @relief_development.livelihood_gain_years`. These are the same counting rule the other livelihood models use. `gain_years_pv = pv_annuity_due(1, $discount_rate, gain_years)` feeds both the methane and chicken rows. `y1_share`, `measured_years`, `fade_rate`, `tail_years` and `measured_ln_gain_per_person` are deleted, and no reference to them is left in the model or the write-up. The herd-persistence question is put as a shared proposal (templates/proposals/2026-11-28-livelihood-gain-years-by-package.md) that names all seven livelihood models, not answered in this model. The summary ("for {{row:gain_years}} years from the start of a household's package"), the write-up's **Gain** bullet, "How the impact happens" and "How long gains last" all match. The tornado now has `livelihood_gain_years` at the shared range (0.049–0.18). |
| 2 (medium) | `evidence_adj` above what Heifer's own trial supports | resolved | 0.7 (0.4–1). The explainer has the two parts asked for: the Nepal trial's ~2% gross goat-revenue gain (less net of costs, BCR 0.73), weighed above the Zambia study's ~25% from a heavier package, then publication and self-report bias. |
| 3 (medium) | `implementation_adj` without a reference class | resolved | 0.65 (0.4–0.9). It is anchored on ThriveAgric's 269,000 carded farmers (31% of Africa, 19% of the total, p. 16), the Milky Way's information-only reach (p. 13) and Rwanda's tractor rentals (p. 12). The full-package class is the self-help-group projects: Bangladesh's 16,900, Ecuador's 2,628 and Uganda's 54,000. |
| 4 (medium) | `participation_years` misread the Nepal timeline | resolved | 3.5 (2.5–6). The explainer now gives the Nepal package as about 2.5 years ("one year after the end of the program", p. 3), with the median project life (5) and project lives as the high end. It also notes that the result is inversely proportional to this row. |

No new high or medium. All four fixes together match round 1's arithmetic (0.367 → 0.096). `ch4_gwp100` now reads the new fact `@climate.gwp100_methane_non_fossil` (27.0), so no own conversion remains.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | `@climate.gwp100_methane_non_fossil` (facts/climate.json) | The new fact's only source, the IPCC chapter page, returns 403 to automated reads, so no reader can check it there. A second source gives the same value. | GHG Protocol, Global Warming Potential Values (August 2024), fetched: "Methane – non-fossil CH4 25 28 27.0", with AR6 in the last column. | Add the GHG Protocol table as a second source in the fact's `source.note`, quoting that line: https://ghgprotocol.org/sites/default/files/2024-08/Global-Warming-Potential-Values%20%28August%202024%29.pdf | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@climate.gwp100_methane_non_fossil` (new fact) | https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-7/ | unreachable (403) | Value verified through the GHG Protocol's AR6 table (low #1). |
| `@climate.gwp100_methane_non_fossil` (second source) | GHG Protocol GWP values, August 2024 (PDF) | verified | "Methane – non-fossil … 27.0"; fossil 29.8. |
| `implementation_adj`, `participation_years`, `evidence_adj` anchors | annual report 2025 and Nepal report | verified in round 1 | The new explainer text quotes the passages round 1 checked (pp. 3, 6, 12–13, 16–17). |

## Drivers
1. `@relief_development.livelihood_package_consumption_gain`: shared judgment, 0.016–0.25.
2. `$missing_data_discount`: shared slider.
3. `$uov_per_daly`: shared slider.
4. `@relief_development.livelihood_gain_years`: shared judgment, 0.049–0.18. Whether long, asset-heavy packages should count longer is the open proposal.
5. `evidence_adj` (judgment, 0.055–0.14), then `participation_years` and `implementation_adj`. Each is anchored as asked.

Heifer's own data would improve the model most: its count of active households by type of participation, how long a household takes part, and any recent project evaluation that measures consumption against a comparison group.
