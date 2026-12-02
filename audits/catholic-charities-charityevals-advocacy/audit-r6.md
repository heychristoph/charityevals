# Audit: catholic-charities-charityevals-advocacy, round 6
Result: 2.484e-5 uov/$ = 0.0108 years of healthy life per 1,000 dollars (range 0.00025–0.0618, 4% of draws at or below zero, as audit-model prints them: the page's); cause median 0.936 (×0.0115). Verdict: pass.
Model-sha: 9e305f582aaa30dec25c86213a833332753dcf9e178beaa01ed7c5cd00eeb9b1
Rules: 0.5.1
Scope: unchanged. Social policy, a past average over fiscal 2021–2025 in 2025 prices. The model has two branches: the July 2025 housing credit expansion, and the 2025 law's charitable deduction for non-itemisers. This round is a scoped verification of round 5's two mediums, the changes made for them and for lows 3–6 (`git diff 7e195d82 e6a2a815`), and any new high or medium those changes introduced.
Preflight: pass (lows only: generated/distributions.json has no simulation for this model and generated/usage.json is out of date; run `npx tsx scripts/summaries.ts`). The preflight was run on e6a2a815, and the model, facts and scripts are as committed.
Previous round:
- #1 medium (`beneficiaries` all USA while most of the result is gifts abroad): resolved.
  - The model and `scripts/beneficiary-countries.ts` OURS both read `{ USA: 0.38, world: 0.62 }`, with the same note.
  - The 62% was re-derived from a scratch copy that keeps only the gifts-abroad term (`ucd_extra_giving × ucd_international_share × @aid_value.oda_vs_cash × @cash.uov_per_dollar`). That term gives 0.00670 of 0.0108, which is 62.0%.
  - The rest of the result is in the US:
    - gifts at home are 0.0030 (27%);
    - the deduction's transfers net of the payers' cost are 0.0009 (8%);
    - the housing credit is 0.00025 (2%).
  - The weights therefore match the result's split at the defaults.
- #2 medium (summary and story led with the housing credit and "transfers among Americans"): resolved.
  - The summary now says that most of the value is the deduction's extra giving, about $2.4 billion a year net, and above all the 4% of it given abroad. It says the tax transfers and the housing credit add little, and names the three biggest uncertainties: net new giving, the share abroad, and CCUSA's share of the coalition. All of this matches the decomposition above.
  - The sentence is now the extra giving.
  - The questions are the five round 5 proposed. They are the tornado's leading model inputs other than shared ones: net share, credit, counterfactual and share abroad (`ucd_evidence_adj` is now 0.9 and is off the top 12).
  - "Can be a net loss if the deduction brings no new giving" holds. At a net share of 0 the default is still 0.0014, but 15% of draws are at or below zero.
  - `story.ts --check` holds. The steps still walk the housing credit first (low 1).
- Round 5 lows, and the value changes they made (0.0088 → 0.0108):
  - #3 is fixed. The low end of `ucd_net_giving_share` is now 0, which allows no net rise. The page's 5% point is 0.00025.
  - #4 is fixed.
    - `ucd_giver_vs_payer` is 0.7 (0.6–0.95), with the upper group at 1.1. The arithmetic checks: 1/(0.75/1.1 + 0.25/0.72) = 0.97, and 0.97/1.4 = 0.69. This moves the result +5% (scratch: 0.76 → 0.01025).
    - The domestic recipients are now scaled to the new `ucd_marginal_giver_multiple`, which is 0.51 × 1.4 = 0.71 of the average. Check: the CE quintile facts per person are 0.4462×2.4/1.6 = 0.67 and 0.6374×2.4/2.1 = 0.73, and the third quintile is about 0.82, so about 0.72. This moves the result +8% (scratch: old scaling → 0.0100).
    - Two loose ends remain (lows 2 and 3).
  - #5 is fixed. Awareness has moved to the net share's explainer, and `ucd_evidence_adj` is 0.9 (0.7–1), which moves the result +6% (scratch: 0.85 → 0.0102).
  - #6 is half fixed.
    - The Lilly fact's `url` is now the text bitstream, and its `page` no longer cites an audit. Re-fetched: "approximately $4.39 billion annually, with a plausible range of $1…" is there, and "Methodological Appendix" appears 9 times.
    - `summaries.ts` has not been run (low 4).
- **Services model receipt.** `audits/catholic-charities-charityevals/audit-r2.md` holds Model-sha 904f456b…085c3. `audit-receipt.ts catholic-charities-charityevals` prints the same at e6a2a815, so it still matches. The changed fact `@united_states.ucd_extra_giving_per_year` (its source fields only) is read by this model alone.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `story.steps` | The chain's totals are the housing credit's homes, which are 2% of the result. The deduction, 98% of it, is a single `+` op at the end. The numbers are visible, so this is not misleading, but docs/story.md asks for the thing the money buys and what it changes. | `story.ts` path: `downstream_value × hc_total_adj` against `ucd_downstream_value × ucd_total_adj`; split above. | Walk the deduction instead: 1. `1000\|$`. 2. ÷ cost. 3. × `ucd_extra_giving × discounted_years / campaign_years`: dollars more given over the years the win counts. 4. × `ucd_total_adj`: credited gifts. 5. Its share of `result`. Then `+` the housing credit's share. | none (words) |
| 2 | low | units | `ucd_recipient_vs_giver` | The ratio is now against the poorer marginal givers, 0.71 of the average, but its explainer still sets the 58% "rest" (education, health, the arts, foundations) at 1. The people those gifts help consume about the average, so about 1.4 of these givers. Only the label was updated. | Recomputed: 0.26/1 + 0.16/0.35 + 0.58/1.4 = 1.13, which gives 0.88. Scratch: 0.8 → 0.88 gives 0.0105. | Set the rest at 1/0.71 = 1.4 in the explainer and the best guess to 0.88 (0.6–1.2). | −2.5% |
| 3 | low | structure | `ucd_marginal_giver_vs_payer` | The row is a typed 0.51 (0.72 / 1.4), multiplied back by `@public_funds.us_federal_payer_multiple`, which ranges 1.0–2.0. In the simulation the below-cap givers' consumption therefore swings from 0.51 to 1.02 of the average with how progressive federal taxes are, which has nothing to do with them. `ucd_giver_vs_payer` has the same pattern, but that was settled in round 4. | formulas of `ucd_marginal_giver_multiple` and `@public_funds.us_federal_payer_multiple` (1.0/1.4/2.0) | Make `ucd_marginal_giver_multiple` a ranged judgment against the US average: 0.72 (0.6–0.85), anchored on `@united_states.ce_lowest_`, `ce_second_` and `ce_third_quintile_vs_all_2024` per person. Drop the `_vs_payer` row. | none at the defaults; the range only |
| 4 | low | presentation | generated summaries | The preflight still reports that this model's simulation is missing from generated/distributions.json and that generated/usage.json is out of date. | preflight r6 | Run `npx tsx scripts/summaries.ts`. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@united_states.ucd_extra_giving_per_year` | https://scholarworks.indianapolis.iu.edu/server/api/core/bitstreams/90f5ce58-2a9e-41fe-9c62-6821a5ca1f47/content | verified | This is the new source URL. The quote "approximately $4.39 billion annually, with a plausible range of $1.96 billion…" is present, and so is the Methodological Appendix. |
| `ucd_marginal_giver_vs_payer` (anchor) | facts/united_states.json (`ce_*_quintile_vs_all_2024`), facts/household_size.json | shared | The quintiles per person are 0.67, 0.73 and about 0.82, which supports about 0.72. The row should read these facts (low 3). |

## Drivers
1. `ucd_net_giving_share` (judgment, 0–100%, anchored on TPC and Lilly): 0.0014–0.0185. It multiplies the Lilly fact (sourced, verified).
2. `ucd_international_share` (judgment, anchored on Giving USA's 6.0%), with `@aid_value.oda_vs_cash` (shared). Together they set the 62% of the result given abroad.
3. `mobiliser_share`, `win_years_counted`, `missing_data_discount` (shared).
4. `ucd_attribution_share_shared` (from LDA filings) and `ucd_counterfactual_adj` (judgment).
5. `@next_dollar.catholic_charities` (estimate, settled).

The result is still about a hundredth of the cause's median. The rows that explain it are known: a small credited share (0.007 × 0.3 × 0.4 × 0.9 × 0.5) of a law whose value is mostly the gifts it adds. The gap rests on the site's rules (2.8, 2.20, 2.24), not on a different programme or counting rule.

What would most improve the model:
1. A source for the share of small, non-itemising donors' giving that goes abroad (the Philanthropy Panel Study by subsector and income).
2. A sourced switcher fall from TPC's microsimulation.

Re-stamped (2 Dec 2026), rule value-mix: Multiples of cash split by what they buy, 1 at the defaults (docs/normalization.md 2.27). Mechanical: headline unchanged, against 6b6868f4.
