# Audit: project-drawdown-charityevals, round 16 (scoped verification of rule ecosystem-earth-systems)
Result: 0.001737 years of healthy life per 1,000 dollars (main 0.001709, +1.7%; 0.003219 tonnes of CO2e per donor dollar, main 0.003322; range 2.536e-4 – 0.01007 from the stored simulation, 0% at or below zero). Composition in tonnes per dollar: funders' giving (philanthropy branch) about three quarters of the credited tonnes, then companies, investors, public.
Verdict: pass
Model-sha: b389298324d5435316ec459e830f7dc74cca028c155b38215eae87ef2af5d607
Rules: 0.10.0
Scope: The policy-research meta model with its output in tonnes of CO2e. One row changed: `tco2e_from_uov` (philanthropy's money value turned into tonnes), which gained the tipping and species terms in the per-tonne value it divides by; the shared unit conversion back to years changed with the rule in assumptions. No hectares, no ecosystem branch. Scoped to that row, the summary and the write-up.
Previous round (r15): no high or medium was open; it passed. The changes since are the rule's, checked below.

Checks:
- **Why the headline moved +1.7%.** Two things move in opposite directions. (a) The value of a tonne in years rose by 4.9% at this model's methane share (0.16): the headline conversion at the tonnes unit now includes tipping (+10% of heat deaths) and the species term. All tonne-based branches (companies, investors, public) are physical tonnes and gain 4.9%. (b) The philanthropy branch is a money value turned into tonnes: `tco2e_from_uov` = `uov_bridged` ÷ value per tonne, and the same factor is divided out and multiplied back at the headline, so in years that branch is unchanged, while in tonnes it falls 3.7% (116,472 → 112,121). Philanthropy is about three quarters of `outcome_total` (0.25 × 112k of 37.9k), so tonnes per donor dollar fall -3.1% (0.003322 → 0.003219) and the other quarter's 4.9% rise nets the headline +1.7% (0.001709 → 0.001737). I reproduced main's headline on a checkout of 844622f8 (0.001708561, tonnes per dollar 0.003322) and the new one on HEAD (0.001737138, 0.003219).
- **Is it right?** Yes. Money is valued by its worth in healthy years, so a tonne that is worth more takes fewer tonnes to equal the same money: the philanthropy branch correctly does not gain. The tonnes the other branches physically avert are worth more now, so the headline rises by the weight they carry.
- **Wiring.** The formula text in `tco2e_from_uov` is the same as `to_common` for the tonnes unit (tipping term on the heat part, species term with the methane timing weight, ozone untouched); `methane_share` is the model's own weighted mix (0.16). No other rows read it. No double counting: no species or tipping term anywhere else.
- **Text.** The summary uses placeholders for both figures and states no composition numbers; the write-up's figures (0.01 tonnes, 30%, 0.0003) are inputs, not results. Nothing stale.

Preflight against main (844622f8): identical to main (3 shared-fact methane_share lines and the missing gaps list: pre-existing, out of scope). One new low (generated/ out of date).

## Findings
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated/ | Preflight: generated/distributions.json is out of date after the rule (the stored range and the share of draws at or below zero still come from the old simulation). | Preflight output | Run `npx tsx scripts/summaries.ts` before committing. | none |

## Sources checked
No sourced number changed; shared facts as above. I read tipping_feedback_vs_heat_deaths (0.10), tcre (4.5e-13), extinction share per °C (0.03), species total (8.7M), species value (400) and recomputed the uplift.

## Drivers
Top (tornado): `mobiliser_share`, `missing_data_discount`, `win_years_counted`, `phil_share_followed`, `@next_dollar.project_drawdown`; unchanged. The philanthropy branch share of the credited tonnes is what makes the net effect of the rule small.
