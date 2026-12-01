# Audit: catholic-charities-charityevals-advocacy, round 5
Result: 2.018e-5 uov/$ = 0.0088 years of healthy life per 1,000 dollars (range −0.0004–0.0498, 6% of draws at or below zero, as audit-model prints them: the page's); cause median 0.936 (×0.0094). Verdict: fix needed.
Model-sha: f2a4086a5289764b332a4d6f572a67e625043095dcfffc5244d2712c1cba18e0
Rules: 0.5.1
Scope: unchanged. Social policy, a past average over fiscal 2021–2025 in 2025 prices. The model has two branches: the July 2025 housing credit expansion, and the 2025 law's charitable deduction for non-itemisers. This round is a scoped verification of round 4's highs and mediums, the changes made for them (`git diff c61850f4 7e195d82`), and any new high or medium those changes introduced.
Preflight: pass (lows only: generated/distributions.json and usage.json are out of date; run `npx tsx scripts/summaries.ts`). The preflight was run on 7e195d82, and the working tree is clean.
Previous round:
- #1 high (all extra giving valued on the US log scale): resolved.
  - `ucd_international_share` is 0.04 (0.02–0.06), anchored on Giving USA 2025: $35.54B of $592.50B is 6.0%.
  - The share abroad is valued at `@aid_value.oda_vs_cash × @cash.uov_per_dollar`. That is 2.20's figure for aid of unknown use, converted to ln-consumption by `/ $uov_per_ln_consumption` and back by the outer `× $uov_per_ln_consumption`. The units check.
  - `ucd_recipient_vs_giver` is now derived over the domestic subsectors on the log scale. The arithmetic is right: 146.54/557 = 0.26 and 91.15/557 = 0.16, and 0.26/1 + 0.16/0.35 + 0.58/1 = 1.30, so 1/1.30 = 0.77. It is nudged to 0.8 for small donors' lean to congregations, which is the right direction. The figures were re-checked on the Giving USA page.
  - The fix made the slice given abroad about 72% of the result. Two side effects follow (new mediums 1 and 2).
- #2 high (Lilly fact a judgment filed as an estimate): resolved.
  - The fact is now $4.39B (low $1.96B, high $4.39B), as stated, and is in 2025 dollars. Re-fetched from the report's text bitstream: "Estimated to increase total charitable giving by approximately $4.39 billion annually, with a plausible range of $1.96 billion to $4.39 billion". It is long-run and "may phase in over several years". Only the 85% of non-itemising households are modelled.
  - The netting is the judgment `ucd_net_giving_share` 55% (5–100%), anchored on TPC and on Lilly's phase-in. That is acceptable in place of the proposed switcher-fall row. Its low end stays above zero (low 3).
- #3 medium (the givers credited with the tax saved on the extra gifts): resolved.
  - The builder's objection is right. Round 4's written formula `((R − S)(g − p) − S·g + E·r)` works out to R(g − p) − 2S·g + S·p. That subtracts S(g − p) more than its stated intent, "the current formula minus saving × giver_ln".
  - The model's `((R − S)(g − p) − S·p + E·r)` equals R(g − p) − S·g + E·r. So the givers are neither charged nor credited for the extra gifts, and the payers bear all of R, which is 2.8's rule.
  - `ucd_extra_gift_tax_rate` is 12% (10–22%). That fits the below-cap marginal givers.
  - The effect is −2.8% of the branch at today's net giving.
- #4 medium (givers' consumption averaged arithmetically): resolved.
  - The harmonic mean is in place and written out: 1/(0.75/1.25 + 0.25/0.72) = 1.06, and 1.06/1.4 = 0.76, in the range round 4 predicted.
  - The weights stay a judgment and are not taken from TPC figure 1's claimant bars. The explainer itself says that taking claimants only would lower the figure. The upper group's 1.25 is also high for the claimants above the cap, who lean to the fourth quintile (low 4).
  - The effect is under 10%: 0.70 → 0.0095 (+8%).
- Round 4 lows:
  - #6 is fixed. CBO's "2.2 percent annual average over the next decade" (CPI) is verified in the House Budget Committee summary, p. 3.
  - #5 remains (low 6).
- **Services model receipt.** `audits/catholic-charities-charityevals/audit-r2.md` holds Model-sha 904f456b…085c3. `audit-receipt.ts catholic-charities-charityevals` prints the same at 7e195d82, so it still matches. No other model reads the changed fact `@united_states.ucd_extra_giving_per_year`.

At the defaults the parts of the result are as follows:
- The housing branch's credited value is 4.07, and the deduction branch's is 138.56: the deduction is 97% of the result.
- Within the deduction branch, in ln-units a year:
  - transfer +18,912;
  - payers' cost of the extra gifts' subsidy −7,589;
  - gifts at home +66,570;
  - gifts abroad +224,300 (74%).
- Check: with `ucd_international_share` at 0, the result is 0.0025 (−71%).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | normalization | `beneficiaries` (scripts/beneficiary-countries.ts OURS) | The model is still `{ USA: 1 }`, but about 72% of its result is now the slice of the extra gifts given abroad. The reader's distance weight (2.13) therefore weighs the whole result as American. Under the site's one way, every slider should move every model it concerns, and our builds give their branches' shares of the result at the defaults (as Americares and American Cancer Society do). | Scratch: `ucd_international_share` 0 → 0.0025 of 0.0088; the gift term abroad is 224,300 of 302,203 ln-units, and the deduction branch is 97% of the result. | In OURS set `"catholic-charities-charityevals-advocacy": { b: { USA: 0.28, world: 0.72 } }`. Use the note "Our build: the housing credit and the deduction's transfers and gifts in the US (28% of the result at the defaults); the 4% of the extra gifts given abroad (72%), spread by world population as their countries aren't known". Then run `npx tsx scripts/beneficiary-countries.ts catholic-charities-charityevals-advocacy`. | none at the defaults. For a US home at 50% a step, the weight goes from 1 to about 0.48 (−52%). |
| 2 | medium | presentation | `summary`, `story` | The summary explains the result as "both wins are mostly transfers among Americans", but most of the value is now gifts abroad. The story's sentence and four of its five questions are about the housing credit, which is 3% of the result. The tornado's model inputs are `ucd_net_giving_share`, `ucd_attribution_share_shared`, `ucd_counterfactual_adj`, `ucd_international_share` and `ucd_evidence_adj` (docs/story.md: questions are the inputs that move the result most). A donor reading the page would take the housing credit to be the work's value. | audit-model tornado (r5); branch split above. | 1. Rewrite the summary's last sentences. Most of the value is the extra giving the deduction brings, above all the few percent of it that goes to aid abroad. The tax transfers among Americans add little, and the biggest uncertainty is how much new giving the deduction really brings net of switchers.<br>2. Make the story's sentence the extra gifts. For example: "$1,000 pays for a share of Catholic Charities USA's lobbying for the deduction for people who don't itemise, which brings about **{ucd_extra_giving\|$} more given to charity** a year".<br>3. Use as questions `ucd_net_giving_share`, `ucd_international_share`, `ucd_attribution_share_shared`, `ucd_counterfactual_adj` and `ucd_recipient_vs_giver`. | none (words) |
| 3 | low | sensitivity | `ucd_net_giving_share` | The low end of 5% excludes no net rise in giving. TPC says that the design "may well not increase contributions" (p. 4), and that contributions among those losing an incentive are "over twice as large" as among those gaining one (p. 5). At a net of 0 the deduction branch keeps only its transfer term: 0.0008. | TPC pp. 4–5; scratch net 0 → 0.0008. | Allow 0 or below. Either set the low to 0, or switch the row to `ucd_switcher_giving_fall` in dollars with `ucd_extra_giving = fact − fall` and a low at or below 0, as round 4 proposed. | the low end of the range only |
| 4 | low | units | `ucd_giver_vs_payer` | The weights (75/25) and the upper group's 1.25 are judgments the explainer says lean high. Claimants above the cap are switchers and standard-deduction remainers, who lean to the fourth quintile. Their per-person consumption is nearer 1.1 than 1.25 (fourth and fifth quintiles' CE per household over persons per household). Separately, `ucd_recipient_ln_per_dollar` scales the domestic recipients to `ucd_giver_multiple` (the saving-weighted claimants, 1.06 of the average). Its explainer's ratios are against the marginal givers, who are the below-cap group at about 0.72. | Scratch: 0.70 → 0.0095 (+8%). The domestic gift term at 0.72 instead of 1.06 adds about +10%. | Take the weights from TPC figure 1's claimant bars and the upper group from BLS CE fourth and fifth quintiles (add them as shared facts beside `ce_third_quintile_vs_all_2024`). Scale the domestic recipients to the below-cap givers, `ucd_marginal_giver_multiple` about 0.72 / 1.4 × the payer multiple. | about +8% and +10% |
| 5 | low | double-counting | `ucd_evidence_adj` | Its reason "a deduction many eligible filers may not know about" is the gradual recognition that Lilly's phase-in describes, and that is already in `ucd_net_giving_share`. It also multiplies the whole branch, including the revenue-based transfer, which does not depend on the giving estimate. | explainers of both rows; Lilly appendix ("households only gradually realize any changes to their taxes") | Drop awareness from `ucd_evidence_adj`'s reasons and raise it to about 0.9 (0.7–1), keeping one study's estimate as its reason. | about +5% |
| 6 | low | presentation | generated summaries; fact source | The preflight reports generated/distributions.json and usage.json out of date. The Lilly fact's `page` says "text checked by the round-4 audit; the PDF download resets scripted connections": an audit is not a source. | preflight r5; the text is reachable at https://scholarworks.indianapolis.iu.edu/server/api/core/bitstreams/90f5ce58-2a9e-41fe-9c62-6821a5ca1f47/content | Run `npx tsx scripts/summaries.ts`. Set `page` to "pp. 13–14, Results; Methodological Appendix", with the text bitstream URL as the source `url`. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@united_states.ucd_extra_giving_per_year` | https://scholarworks.indianapolis.iu.edu/server/api/core/bitstreams/90f5ce58-2a9e-41fe-9c62-6821a5ca1f47/content (text of the item the fact cites) | verified | It reads "approximately $4.39 billion annually, with a plausible range of $1.96 billion to $4.39 billion". It also says "a net increase of approximately $4.39 billion in 2025 dollars", "long-run annual effects … may phase in over several years", and "focuses on the other 85% of households". |
| `ucd_net_giving_share` (anchors) | https://taxpolicycenter.org/sites/default/files/2026-10/CONGRESS-NEW-TWO-TIER-CHARITABLE-DEDUCTION-MORE-COMPLEXITY-WEAKER-INCENTIVES.pdf | verified | The brief has the $572 example (pp. 2–3), "may well not increase contributions" (p. 4) and "over twice as large" (p. 5). |
| `ucd_international_share`, `ucd_recipient_vs_giver` | https://givingusa.org/giving-usa-2025-u-s-charitable-giving-grew-to-592-50-billion-in-2024-lifted-by-stock-market-gains/ | verified | The page has international affairs at $35.54B, religion at $146.54B and human services at $91.15B, of $592.50B. The 58% "rest" includes environment/animals and gifts to individuals, valued at ratio 1 (fine as a judgment). |
| `ucd_nominal_vs_2025` | https://budget.house.gov/imo/media/doc/january_cbo_baseline_summary.pdf | verified | p. 3, CPI Inflation: "2.2 percent annual average over the next decade". 1.022^4.5–5 is 1.10–1.12. |
| `@aid_value.oda_vs_cash`, `@cash.uov_per_dollar` | facts/aid_value.json, facts/cash.json | shared | 2.20's figure for aid of unknown use is read, not retyped. |
| `ucd_giver_vs_payer` | TPC brief, pp. 3–4 | verified (quotes); weights are a judgment | See low 4. |

## Drivers
1. `ucd_international_share` (judgment, anchored on Giving USA's 6.0%). It sets about 72% of the result: at 2% the result is 0.0057, at 6% it is 0.0119. `@aid_value.oda_vs_cash` (shared, 0.4–2) multiplies the same slice.
2. `ucd_net_giving_share` (judgment, anchored on TPC and Lilly): 0.0015–0.0153. It multiplies the Lilly fact (sourced, verified).
3. `mobiliser_share`, `win_years_counted`, `missing_data_discount` (shared).
4. `ucd_attribution_share_shared` (from LDA filings, round 3) and `ucd_counterfactual_adj` (judgment).
5. `ucd_evidence_adj` (judgment; overlaps with the phase-in, low 5).

The result is still under a tenth of the cause's median. The rows that explain it are known: a small credited share (0.0021 × 0.4 × 0.85) of a law whose value is mostly the gifts it adds. The gap rests on the site's rules (2.8, 2.20, 2.24), not on a different programme or counting rule.

What would most improve the model:
1. A source for the share of small, non-itemising donors' giving that goes abroad, including congregations' mission giving. The Philanthropy Panel Study's giving by subsector and income would serve.
2. A sourced switcher fall from TPC's microsimulation.
3. Fixing the beneficiaries field and the page's words (mediums 1 and 2).
