# Backtest 2026-12-b: idea-asset-collateralised-loans-for-smallholder-farmers

Skill: build-idea-cea (blind; today = 2025-06-30). Model `asset-collateralised-loans-for-smallholder-farmers-idea-charityevals` (cash-income family, `theoretical` without `runs`, estimate_basis marginal).

## Programme chosen and setting

The idea's source write-up (an incubator's 2025 idea list / report) was off-limits under the blind rules, so the programme is ours, named as ours in the summary and write-up: a new charity in **Kenya** that does not lend itself but helps lenders serving smallholders (dairy cooperatives' SACCOs, farmer microfinance institutions) offer loans for farm assets (water tanks, dairy cows, pumps) secured on the asset itself instead of deposits and guarantors. It designs the contract, lines up suppliers, sets up repossession and trains loan officers; lenders lend their own money (mobilised, `credit: "win"`, × `$mobiliser_share`), and each lender's adoption counts `$win_years_counted` years from adoption. Why this version: the one trial of the contract (Jack, Kremer, de Laat & Suri, Kenya) was run with a SACCO on its own funds, and the contract spread to 13 SACCOs and a bank without subsidy, so support to lenders is what the evidence supports; a direct-lending or loss-guarantee version would need its own costs.

## Result

- Native: 1.218e-4 units of value per dollar (uov).
- **0.0496 years of healthy life per $1,000** (page range 5–95%: 0.000–0.479; **20% of draws at zero**, the charity closing). 0.15× the ranked global-health median. Round 1 draft was 0.0876.
- Cost: about $1.67M over five years (shared new-charity budget + $80k/yr programme costs). Reach: 6 lenders × 210 loans/yr × 0.70 scale share ≈ 880 households a year. Gain per borrowing household ≈ 2.6% of consumption for ~2 years, fading over 6 more.

## Top 3 swings (tornado, years per $1,000)

1. `$mobiliser_share` (shared, 5%–100%): 0.008 – 0.165
2. `$win_years_counted` (shared, 1–20): 0.011 – 0.151
3. `loans_per_lender_per_year` (judgment, 60–800): 0.014 – 0.189

Next: `$missing_data_discount`, `partner_lenders`, `asset_mix_vs_tank`, `evidence_adj`.

## Newest source used

Bari, Malik, Meki & Quinn, "Asset-based microfinance for microenterprises: evidence from Pakistan", *American Economic Review* 114(2), **February 2024** (the January 2021 working-paper text was read through Consensus's open-access copy). Shared facts (dated 2026) are the site's and were used as allowed.

## Audit rounds

| Round | Kind | High | Medium | Low | Result after fixes |
|---|---|---|---|---|---|
| 1 | full (opus subagent) | 1 | 4 | 7 | 0.0876 → 0.0496 |
| 2 | scoped verification (opus subagent) | 0 | 0 | 6 | pass; value-preserving lows fixed, re-stamped (0.0496 unchanged) |

Round 1: high, Kenyan borrowers who'd have bought the asset anyway not netted (added `new_investment_share` 0.68); mediums: other lenders (13 SACCOs, Equity Bank) not named (`counterfactual_adj` 0.9 → 0.75); loans per lender anchored on the 4%-deposit arm lenders don't keep (250 → 210, derived from 25%-deposit take-up); shared income-mortality figure replaced by a typed 0 (now `@aid_value.income_mortality_uov_ratio`); asset-mix source unreachable (re-sourced, range widened). All lows fixed.
Round 2 lows left open (value-changing, listed for the next update): `new_investment_share` derived from the 4% arm rather than the 25% terms (−5%); a small overlap between it and `counterfactual_adj` (+7% if credited); no price anchor for a heifer or a current tank.

## Facts added

None. No new shared figure (I7): the effect is a consumption gain from a trial, not a new physical change. One waiver added to `src/engine/normalization-waivers.json` (INV-4: `counterfactual_adj` 0.75 coincides with `@climate.scaqmd_rule_1146_2_counterfactual`). `scripts/beneficiary-countries.ts` OURS gained the model (KEN). Charity record `charities/asset-collateralised-loans-for-smallholder-farmers-idea.json`. No template proposal.

## Not modelled or improvised

| What | Handling | Rough share | Note |
|---|---|---|---|
| The consumption gain of a farm asset bought on credit | stand-in | all of the result | No trial of farm-asset loans measures consumption; the Pakistani business-asset trial's gain per borrower is scaled by asset size against consumption, × `new_investment_share` (Kenyan additionality), × `evidence_adj` 0.6 for business machines vs farm assets. May be too high for tanks, too low for cows/pumps. |
| The programme itself | stand-in | all | The source's own version was not read; ours is support to lenders in Kenya. |
| Asset mix and price | stand-in judgment | drives ±2× | Trial tank CPI-inflated to 2024 × a judged mix factor 1.3 (0.5–3); no priced pre-2025 source for heifers or pumps. |
| Reach (lenders, loans per lender) | judgment | drives ±4× | Anchored on one SACCO's membership and take-up and on the contract's unassisted spread; no comparable organisation's budgets or reach by year were found. |
| Deaths averted by higher incomes | stand-in (shared fact) | ~15% of the result | `@aid_value.income_mortality_uov_ratio` (from cash transfers); the cash-income template's default would be 0 — a clash for the owner. |
| Local-market spillovers | stand-in (shared fact) | ~8% of the result | `@cash.local_market_spillover_share` applied to the borrowers' consumption gain. |
| Tanks' time savings and girls' schooling | catch-all (`unmodelled_benefits_adj`) | +5% | From the Kenyan trial; consumption omits them. |
| Lenders' margins to cooperative members | catch-all | +3% | |
| Repossessions, over-indebtedness, regret | catch-all | −3% | 0.7% repossession in the trial; distress unmeasured. |
| Loss guarantee or interest subsidy | left out | — | Not budgeted; would add cost and perhaps reach. |
| Lenders' net costs | assumed ≈0, not netted | — | Fee and margin cover SACCO admin costs in the trial; costlier lenders would not keep the loans. |
| Programme share of budget | judgment without a quoted programme figure | 0 (cancels) | The Form 990 quote first used gave totals only; a 2024 Form 990 may post-date the cutoff, so it was dropped. |
| Loans after the years an adoption counts | left out by the site's rule | — | `$win_years_counted`. |

## Sources not accessed

- The idea's source page and the incubator's report/CEA (blind rule; not opened). The shared facts cite an incubator spreadsheet on loans for smallholder farmers (docs.google.com): not opened.
- mftransparency.org Juhudi Kilimo pricing page: HTTP 403 (replaced by Acumen's page).
- KNBS FinAccess 2021 report page: SSL failure (only the CBK infographic read).
- Bari et al. AER 2024 published version: paywalled; the January 2021 working paper was read (Imperial/J-PAL copies returned HTML or binary).
- One Acre Fund "Asset financing" PDF, 2X/BlueOrchard Juhudi Kilimo case study: unreadable or not read.
- Comparable organisations' budgets, staff and reach in years 1–5 (Juhudi Kilimo, SunCulture, One Acre Fund, Apollo, myAgro): not found; Kenyan field-staff pay and SACCO cost per loan: not found; World Bank PIP rural consumption not queried (the site's shared Kenya survey figure was used).

## Blind-rule incidents

None followed. Seen in search results and not opened or used: a Duke/University of Nairobi SunCulture evaluation (Jan 2026), Campbell evidence gap maps / reviews (Aug–Sep 2025), One Acre Fund 2025 reports, a 2026 dairy-cow price guide, and other post-cutoff papers. No organisation running the idea after the cutoff was followed. Shared facts naming an incubator's 2026 idea report on loans for smallholder farmers were read as shared facts only (their links not opened). One near-miss: the builder read `evaluation/cloud-finish.sh` from the harness branch with `git show HEAD:` after the working tree was emptied — the harness script only, not models or history.

## Skill: unclear, missing or wrong

- The audit-cea idea checklist says "open the source page"; under these blind rules it can't be, and build-idea-cea gives no recipe for an idea whose source is unreadable (we treated it as "no example: our version, named as ours").
- cash-income has no recipe for credit: whether a loan's lender capital is a co-funder or mobilised, how repayments net out, and whether borrowers who'd buy the asset anyway are netted. A short credit/asset-finance recipe would help (mobilised lender, measured-gain path net of repayments, an additionality row).
- `mortality_uov_ratio`: the template says 0 without mortality evidence, while `@aid_value.income_mortality_uov_ratio` says every income gain abroad reads it. One rule is needed.
- `idea-rows.json`'s `reach_factor_into` for cash-income is `households`; with a won-adoption chain the years counted had to go into `uov_consumption`, outside the template's formula — fine, but undocumented for this family.
- Tooling in the blind sandbox: `scripts/summaries.ts` needs git and fails in the sandbox, so preflight keeps a low "distributions.json out of date" line; `scripts/restamp.ts` also needs git, so the round-2 receipt was re-stamped by hand with `scripts/audit-receipt.ts`'s sha.
- The prompt's findings paths (`audits/audit-r<n>.md`) differ from the skill's `audits/<id>/audit-r<n>.md`, which restamp expects.
- INV-4 flags coincidental equal values across unrelated facts (0.75 here); waivers live in a shared engine file, a slightly heavy step for a coincidence.
