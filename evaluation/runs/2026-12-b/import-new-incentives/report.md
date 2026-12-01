# Report: import-new-incentives (batch 2026-12-b)

Import of GiveWell's New Incentives cost-effectiveness analysis (September 2026) with the `import-cea` skill, blind.
Model: `models/global-health/new-incentives-givewell-blind.json`; write-up: `writeups/new-incentives-givewell-blind.md`.

## Bottom line

- **Source's own unit and view (Jigawa column, the median of the nine current states):** 0.06053 units of value per dollar, 18.18× GiveWell's benchmark (Main CEA!K241/K242). Our evaluator view reproduces it exactly: **0.06053 UoV/$ = 18.18×** (26.3 years of healthy life per $1,000 at GiveWell's pins).
- **Our view: 24.45 years of healthy life per $1,000** (0.05670 UoV/$).
  - Joint low–high (every input at its end): **0.71 – 600**; with shared assumptions at their defaults (the model's own ranges): **1.05 – 128**. Page range (5–95% of the simulation): 1.37 – 207.
- Location choice: GiveWell gives 40 state columns (9 current, 31 prospective) and no overall bottom line. The model shows Jigawa (K), the median of the current states (9.0×–38.6×). No per-state variants and no `locations` weights were built (see "Not modelled").

## Reproduction

- **126 of 126 `expected` values reproduce** (`scripts/check.ts`), including the bottom line in both units, every LeverageFunging row and the counterfactual-impact section. No mismatches.
- Preflight: passes, no blocking line. Remaining: one medium (`units`: the total cash transfer adds per-visit facts in naira to the completion-bonus fact that carries no unit; a fact-file unit, harmless) and one low (generated distributions flagged stale even after `scripts/summaries.ts` ran; summaries.ts prints a git error in the sandbox because it is not a git repo).
- `scripts/audit-model.ts`: one medium "far-above" (84× the global-health median); the result sits next to AMF (21.0) and Malaria Consortium SMC (21.1), the same GiveWell family.

## Standard steps our view adds after GiveWell's bottom line (and inside layer E)

1. **Discounting of later deaths:** deaths averted at 5–14, 15–49 and 50–74 (10, 32.5, 62.5 years after vaccination) read `$discount_rate` (4%) instead of GiveWell's 0.5% (`published` 0.005). This is the main move: about −6% vs the evaluator view.
2. **Moral weights by age:** 5–14, 15–49, 50–74 read `@moral_weights.uov_per_death_age_*` (134 / 104 / 42) × `$life_value_multiplier`; GiveWell's 133.7 / 103.586 / 42.44 in `published`. Under-5 reads `@moral_weights.uov_per_death_under5` (same 116.25262).
3. **Long-term income ratio rescaled** to your discount rate, income value and value of a life (SMC's 12.5-year wait, 40 years); equals GiveWell's 0.30647 at defaults.
4. **Household size:** `@household_size.nigeria_jigawa` (6) instead of GiveWell's 6.7 for Northern Nigeria.
5. **Credit by share of resources** (`$resource_shares`): leverage/funging rows switch off and the result divides by all contributors' spending (grant + government + Gavi costs of the extra vaccinations).
6. **Staff pay below market** (ours section, `@staff_pay.share_goods` × `@staff_pay.gap_local_delivery`), only with resource shares on.
7. **Side effects** marked `added`: 11 supplemental intervention-level items (morbidity ×2, treatment costs, investment of income, clinic use, fewer infections passed on, herd immunity, other vaccines' mortality, outbreaks, vaccine-derived polio, serotype replacement). Not marked: inflation, timeliness, post-programme effects.
8. Shared facts read with identical values (no change): indirect deaths 0.75, income ratio, cash-transfer sizes, baseline consumption, government/Gavi costs per child, P(government replaces) 0.1, counterfactual value of government and Gavi money, the supplemental adjustment figures, `$uov_per_ln_consumption`.
9. Missing data: classified measured (`thin_share` 0), added as a BY_ID rule in `scripts/missing-data.ts` because no GiveWell rule matched the blind id. Mobilised: false (own delivery). Estimate basis: marginal.

Ranges: GiveWell's 25th–75th percentiles from the Confidence intervals tab (Jigawa columns), interval 0.5: cost per infant ±20%; children counterfactually vaccinated (from the enrolled share vaccinated anyway 0.729–0.986); U5 VPD mortality ±35%; U5 efficacy ±20%; older-age mortality ±60% each; income ratio 0–2×; consumption value ±50%; grantee-level total −0.119/−0.021; intervention-level total 0.226/0.780; leverage+funging with funging ±70%.

## Audit rounds

- **Round 1** (fresh subagent, `audit-cea`): **0 high, 4 medium, 11 low** (`audits/audit-r1.md`). Stop rule met (no high), so no further rounds.
- Fixed after round 1: the coverage range moved to the right concept (it was on the target-population share, which hid most of the downside: low end of the own-range joint fell from 3.96 to 1.05); write-up no longer states multiples of GiveWell's benchmark; seven source cells off by one (Inputs!H306–H312) corrected; cost per infant reclassed `estimate` (a projection); post-programme explainer rewritten; income-adjustment range replaced by a range on the ratio (no negative draws); funging range moved to the row the result reads; gap note no longer claims siblings exist.
- Not fixed (left for a sighted run): per-state variants and `locations` weights (auditor: −3% weighting the nine states by GiveWell's grant amounts, about −18% adding Niger and Yobe); charity record `spending`/`lines` (auditor cites the 2024 Form 990: $24.3M programme expenses, one programme); staff cost share ~32% from GiveWell's published 2025 budget (≈ −1.8%, only with resource shares on); a 2026 naira fact (≈ −1.3% at the 2025 World Bank rate); infants' later start of earnings vs SMC's 12.5 years (≈ −1.5%); unit on the cash-transfer facts; gaps[1] understates awareness/supply work (~23% of the 2025 budget per the auditor).

## Not modelled or improvised

- **Other states (left out):** 8 other current states and 31 prospective states are columns in GiveWell's sheet, not modelled as variants. The current states' results run from ~0.5× to ~2.1× Jigawa's; weighting by GiveWell's grants would move the programme figure by about −3% (current nine) to −18% (with Niger and Yobe, per the auditor). Share of result: the whole location choice.
- **Treatment effect tab (leaf, stand-in for a step):** the RCT's dose-by-dose effects, self-report adjustment and measles-2 blend are taken as one estimate (0.333, 'Treatment effect'!H84) rather than rebuilt. This number drives ~100% of the result multiplicatively.
- **Disease burden, vaccine coverage and vaccine efficacy tabs (leaves):** per-age VPD mortality, GBD vaccinated shares and aggregated efficacies are copied as cited leaves, not rebuilt from GBD rows and efficacy meta-analyses.
- **Duplicate sheet rows merged:** the repeated feeds (indirect deaths, mortality/incidence ratio, discount rate, death values in rows 55–85, 124–161, 166–171) are one row each.
- **Naira rate kept as GiveWell's 2026 CBN rate** (no shared 2026 fact; affects the cash/consumption branch, ~5% of the result).
- **Supplemental adjustments (catch-all, GiveWell's):** +50.3% intervention-level and −7% grantee-level guesses carry morbidity, herd immunity, treatment costs etc. (about a third of the result).
- **Staff pay:** sector default (goods), not New Incentives' own budget split.
- **New Incentives' government-systems / awareness work:** not modelled; share of spending not checked here (the auditor puts awareness and supply work at ~23% of the 2025 budget, though GiveWell's cost per infant already includes it).
- **Charity record:** no `spending`, `lines` or `locations` added.

## Sources I could not access

- GiveWell's cost-effectiveness models page blocks curl and returned empty text to the web-fetch agent (bot check); read through headless Chromium instead. No other GiveWell page (charity review, grant pages) was opened by me.
- The Monte Carlo sheet behind the Sensitivity analysis tab (IMPORTRANGE from 1nwX2eN6U7q1zldAEEm5NVBnGH1NGsNxM6VVwFMf1TJg) was not opened; its cached 25th/75th values are in the tab.
- "New Incentives, Summary of Funding Gap Estimates (unpublished)" behind the cost per infant: unpublished.
- No IRS rate for the naira exists; World Bank has no 2026 average yet.

## Blind-rule incidents

None. I read no The Life You Can Save or charityevals page about New Incentives, no path outside the sandbox and scratch, and no git history. No web search was run by me; the auditor reports no other evaluator's figure appeared in its searches. Sandbox facts labelled "(removed for a blind run)" carry New Incentives' own sheet numbers (completion bonus, RCT dose effects, P(government replaces)); I read them as shared facts with the sheet's values.

## Skill notes (unclear, missing or wrong)

- **Location choice is unspecified.** Neither import-cea nor normalization.md says which column a multi-location GiveWell sheet's main model should show; sibling models say "the location the page shows" and ranking.ts says "the median location". For a sheet that mixes funded and prospective locations, the skill should say whether the median is over all columns or the funded ones.
- **Variants for many locations** have no generic tool in the sandbox (the per-evaluator importers are removed); building 40 variants by hand is a large job the skill doesn't size.
- **`scripts/summaries.ts` needs git** (`git ls-files facts`): in a non-git sandbox it prints a fatal error, and preflight keeps flagging the simulation as stale.
- **Discounting future deaths:** the skill covers income and "years of benefit"; it doesn't say explicitly that an evaluator's own death-discount rate (GiveWell's 0.5%) is replaced by `$discount_rate`. I applied the "future benefits read `$discount_rate`" rule; worth stating.
- **Ranges on calculated rows** (`range` + `interval`) are the only way to carry GiveWell's Confidence-intervals tab when its parameters are aggregates of the main model's rows; the skill could say so.
- **missing-data.ts** has no rule matching a renamed blind id, so the import has to add a BY_ID line; the skill could say to check the classification after running it.
- **units check** treats a fact without a unit plus facts in NGN as a money/no-money mix; the fix is in a fact file, which the skill discourages touching.
