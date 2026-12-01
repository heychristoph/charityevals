# Backtest report: import-village-enterprise (batch 2026-12-b)

Task: import The Life You Can Save's cost-effectiveness analysis of Village Enterprise with the `import-cea` skill, blind.
Model: `sandbox/models/global-health/village-enterprise-the-life-you-can-save-blind.json` (114 rows); write-up
`sandbox/writeups/village-enterprise-the-life-you-can-save-blind.md`; charity record `sandbox/charities/village-enterprise.json`
(spending and lines added); classification added to `sandbox/scripts/missing-data.ts`; three INV-13 waivers added to
`sandbox/src/engine/normalization-waivers.json`. Research log: `scratch/notes/research.md`. Generator: `scratch/gen_model.py`.

## Bottom line

- **Source's own unit and view:** income gain per dollar (ROI), the plain average of Kenya 2.63, Rwanda 1.47 and Uganda
  7.68 = **3.925** (cell B35, `=AVERAGE(B34:D34)`); the source's own figure is 3.924737331 ("on average a 3.9x ROI" in the
  evaluation document). Reproduced exactly. In years of healthy life per $1,000 the evaluator view is 8.5 (our steps pinned to the sheet's own figures).
- **Our view:** **3.1 years of healthy life per $1,000** (headline 3.127 in audit-model.ts), joint low–high **0.083 – 50.7**
  (check.ts; every input at its end together); the simulated 5–95% range is 1.44 – 7.08, no draws at or below zero.
- **`expected` values:** 16 of 16 reproduce (B18:D18, B22:D22, B26:D26, B32:D32, B34:D34, B35). None fail.

## Standard steps our view adds after the evaluator's bottom line

Our output reads the sheet's three country returns (roi_kenya, roi_rwanda, roi_uganda) and then:

1. **What would have happened anyway** (the step the sheet leaves out; its own comment in E18 says the pre/post figure
   can't be attributed): the before-and-after rise in consumption is replaced by the rise the randomised trial of Village
   Enterprise's own programme found (IDinsight 2022: Kenya 7.3%, Uganda 3.6%, pooled 6.3%, per household offered; ÷ 95.7%
   take-up). Share of the measured rise kept: Kenya 13.6%, Uganda 6.7%, Rwanda 32.6% (trial average × judged 1, 0.5–1.5), all × a judged carry-over of the 2018-2020 trial to the 2024 cohorts (1, 0.6–1.2).
   Assets and savings likewise replaced by the trial's net-asset rise (which includes savings), half counted (judgment).
2. **Years of benefit**: 5 (2–8, judgment, low end anchored on Blattman, Fiala and Martinez 2020; the sheet counts 1, `published` 1; TLYCS's write-up says five), discounted with
   `pv_annuity_due(1, $discount_rate, years)` (`published` 0).
3. **Conversion**: household size × rise in ln(consumption) × `$uov_per_ln_consumption`, against the households' own
   consumption without the programme (Village Enterprise's survey of them, normalization 2.14).
4. **Pooling by spending** instead of the sheet's unweighted average of country returns.
5. **Costs**: East Africa regional costs and a proportional share of management and fundraising from the FY24 audited
   accounts (+34.8% on the country programmes, × judged 100%, 50–100%; US partnership costs excluded); with credit by share of resources on, staff pay below market (personnel
   42% of expenses, `@staff_pay.gap_local_delivery`) and Village Enterprise's resource share (95%, 80–100%).
6. **Beyond income**: `@aid_value.income_mortality_uov_ratio` × `$life_value_multiplier`; `@cash.local_market_spillover_share`
   (side effect); other benefits 5% (0–20%, side effect).
7. Site-wide steps in `modelConversion`: units of value ÷ `$uov_per_daly`; the estimate-age discount (source dated
   2025-07-04); missing-data factor (×1: classified measured, thin_share 0); risk and distance factors.

## Audit rounds

Stop rule: no high finding. Two rounds, each a fresh subagent with the `audit-cea` skill (findings in
`sandbox/audits/audit-r1.md`, `audit-r2.md`).

| Round | High | Medium | Low | Result at audit |
|---|---|---|---|---|
| 1 | 1 | 2 | 10 | 2.956 |
| 2 | 0 | 1 | 9 | 3.127 |

- Round 1 high: our steps had no `published` pins, so the evaluator view ran our trial-based chain (0.77). Fixed: the
  counterfactual shares, asset shares, central costs, mortality, spillover and other benefits are pinned to the sheet's
  figures; evaluator view now 8.5. Mediums fixed: a `trial_transfer` judgment (1, 0.6–1.2) and `benefit_years` narrowed to
  2–8 with Blattman et al. 2020. Lows fixed: US partnership costs removed from overhead (+5.8%), asset ranges and quotes,
  Sedlmayr et al. 2020 cited, accounts quotes, placeholders for typed shares.
- Round 2 medium (text: `benefit_years` explainer and a gap note still said 2–10) fixed after the round, with the East
  Africa line folded into the modelled line (coverage 58% → 70%), the trial-transfer explainer's "near zero" claim
  corrected and the write-up's typed judgments made placeholders. Not re-audited (stop rule already met).
- Open lows from round 2: beneficiaries are equal thirds (the beneficiary script's rule) though the result is about 48%
  Kenya, 32% Uganda, 20% Rwanda; the evaluator view pools by spending (7.98 if averaged as the sheet does); the gain is
  counted at full effect from year 0 (−1.9% if delayed half a year); Rwanda's direct-delivery status not confirmed; the
  stored simulation is stale (summaries.ts needs git).

## Not modelled or improvised

| What | Handling | Rough share |
|---|---|---|
| Ethiopia graduation programme | left out (sheet covers Kenya, Rwanda, Uganda) | 9.8% of FY25 programme spending |
| Partnerships and technical assistance (US programmes, $2.81M grants to partners) | left out | 20.0% of FY25 programme spending |
| East Africa regional programme | counted as overhead of the country programmes (central-cost multiplier); grouped into the modelled line | 11.7% of FY25 programme spending |
| Gain beyond the 2.5 years the trial observed (years 3–5) | stand-in judgment (benefit_years) | ~45% of the consumption value |
| Rwanda's effect (not in the trial) | stand-in: trial average × judged 1 (0.5–1.5) | ~20% of the result |
| Carrying the 2018-2020 trial to 2024 cohorts | stand-in judgment 1 (0.6–1.2) on every country's effect | all of the result (±40%/+20%) |
| Gains to neighbours via local markets | shared cash figure (+10%), not measured for this programme | ~7% of the result |
| Food security, agency, wellbeing | catch-all 5% (0–20%) | ~4% of the result |
| Assets extra to the consumption gain | stand-in: half the trial's net-asset gain counted once | ~4% of the result |
| Deaths averted by higher incomes | shared figure, not measured here | ~15% of the result |
| Participants' own time | left out | small, would lower |
| Sheet covers a subset of the year's cohorts (11,665 households, $3.23M of ~$8.65M country spending) | partial: cost per household taken as typical | either way |
| Sheet rows left out of the model: target populations (row 12), share of women (row 14), baseline/endline assets and savings (rows 23-24, 27-28) | left out (descriptive, no formula reads them) | none |

## Judgments that aren't the source's

- Ranges added (all "ours"): trial effects and asset effects (≈90% intervals from the trial's standard errors), Rwanda scaling 0.5–1.5,
  trial carry-over 0.6–1.2, benefit years 2–8, asset wait 1.5–3.5 years, asset extra share 25–100%, central costs left out 50–100%, resource share
  80–100%, other benefits 0–20%.
- Rows merged/restructured: the sheet's assets and savings rows are summed before the trial replaces them; countries
  pooled by spending.
- Household sizes kept as Village Enterprise's own (6.2, 4.5, 5.8), with INV-13 waivers (they coincide with Nigerian facts).
- Funding weights: charity record lines from the FY25 audited accounts; one line "Kenya, Uganda and Rwanda with East Africa regional
  support" ($11.98M, 70% of programme spending) carries `^village-enterprise-`; the Ethiopia and US partnerships lines
  have no model, so the figure carries the under-90% coverage caveat.
- `source.published` 2025-07-04: no date on the page or sheet; the quality-of-evidence and organisational-quality forms are
  dated 3 and 4 July 2025.

## Sources I could not access

- Form 990 PDF for FY2024 via ProPublica (HTTP 403); used the audited statements instead (and ProPublica's API totals).
- The sheet's own creation date (xlsx export carries none; no Drive metadata without an API key).

## Blind-rule incidents

- None. Web searches excluded GiveWell, Founders Pledge, HLI, Giving What We Can, SoGive and charityevals.org. One search
  snippet paraphrased Village Enterprise's own materials ("roughly four times overall costs") and IDinsight's lifetime
  projection (5×, also in TLYCS's write-up); neither is another evaluator's CEA and neither was used.
- `scripts/summaries.ts` fails in the sandbox ("not a git repository"), so `generated/distributions.json` is stale for this
  model (preflight low).

## Skill: unclear, missing or wrong

- **INV-7 vs a bottom line that is an average.** The native row is an unweighted average of country ROIs; our view
  pools by spending. INV-7 demands the output read the native row or all its direct inputs, so the per-country chain had
  to be routed through `roi_c × total_cost_c / reached_c` (the sheet's gain per household) to satisfy it, which is
  algebraically a detour. The skill could say how to re-weight an evaluator's average.
- **Pre/post evaluator figures.** The skill covers "what would have happened anyway" as a row ×1 or a value, but not the
  case where the charity's own RCT exists and is far below the evaluator's before-and-after figure (here ~10×). Whether
  such a model is `measured` (own RCT) or thin (the evaluator's figure has no counterfactual) is not settled by
  normalization 2.12; I classed it measured because our view's effect is the charity's own trial.
- **Consumption baseline (2.14)** says the World Bank survey mean "wherever a survey exists"; for an ultra-poor programme
  whose evaluator sheet carries its own survey of the people served, it is unclear whether that or the national mean is
  the baseline. Using the relative trial effect makes the ln gain independent of the baseline, so it didn't bite here.
- **A sheet that contradicts its write-up** (write-up: five years of consumption gain and no capital costs; sheet: one year
  and capital included). The skill says reproduce the sheet; it could say which the "published" figure for years should be.
- `scripts/summaries.ts` needs git, which the backtest sandbox lacks.
