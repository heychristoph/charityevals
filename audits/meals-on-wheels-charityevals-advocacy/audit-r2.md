# Audit: meals-on-wheels-charityevals-advocacy, round 2
Result: -9.853e-5 uov/$ = -0.0428 years of healthy life per 1,000 dollars (range -0.11 to -0.000015, 97% of draws at or below zero, as audit-model prints them: the page's); cause median 0.936 (×-0.046). Verdict: fix needed.
Model-sha: 72983a34bffb1dc21f624ec7f28ab8416ea30886ee30bc8fbb6408b5c5654d2f
Rules: 0.5.1
Scope: National awareness campaigns (990 Part III 4b, $6,223,630 of the cash programme spending), the advocacy half of membership and advocacy, and now also the fundraising-help share (30%) of the capacity work ($2,174,589). Calendar 2025, `past_average`, one-year window. `program_spend` is $10,284,276. It matches its line in charities/meals-on-wheels.json, and with the grants model's $10,132,954 the two make `spending.programme` ($20,417,230).
Preflight: pass, no blocking lines (preflight-meals-on-wheels-charityevals-advocacy-r2.txt). There are three lows: `@meta.prior_vs_cash` alone moves the result from ×0.0002 to ×3, and two generated files are stale.
Scoped verification (round 2): round 1's highs and mediums and the changes made for them. I checked the diff `c8c00a35..79477ce9` myself. Because the result moved from −0.00005 to −0.043, I checked the money-moved rows against src/engine/moved-money.ts and normalization.md 2.8 and 2.12 row by row, and against the other 27 models that carry them.

Where the result comes from at the defaults (units of value). Money moved to providers is $3,419,315: the campaigns' $6.22M × 0.2, plus the fundraising help's $2.17M × 1. It is valued at `moved_dollar_net_value` = 0.3 × (0.5 × 4.35e-6 + 0.5 × (4.35e-6 − 0.00792)) = −0.00119 per dollar, which gives −4,057. Volunteers add +1.56. The federal money kept, net of its payers' cost, is −6.66 (× 1.02 unmodelled). The total, −4,062 over $14.43M, is −0.000282 per dollar. After the next-dollar step (0.35) it is −0.0000985, or −0.0428 years per $1,000. Over 99.8% of the result is the shifted half of the donations, valued against GiveDirectly. At `@meta.prior_vs_cash` 0 the result is −0.0000082.

Previous round:
- **1 (high), taxpayers' cost cut by the evidence step: resolved.** `oaa_cost_adj` and `ssbg_cost_adj` drop `evidence_adj`. `credited_cost_money` carries the cost, and the benefits keep `credited_money` (2.23).
- **2 (high), the campaigns' main channel left out: resolved in structure, with one new high below.**
  - `money_moved` = `mc_spend × campaign_provider_return` (0.2, 0.03–1) + `fund_spend × fund_return` (1, 0.2–4), both ranged judgments with a reference class named (fundraising cost ratios).
  - The shared rows are word for word: I compared each row's formula, label, explainer and format with `MOVED_MONEY_ROWS` and `OWN_SPLIT`, and they are identical. `moved_dollar_value = value_destinations`, and `value_destinations = #meals-on-wheels-charityevals` passes `isDestinationMix`, with the id in `destination_reads`.
  - `prior_dollar_value = @meta.prior_vs_cash * #givedirectly` is the rule for a model filed under `global-health` (2.8, `priorDollarValue`). `new_money_share` reads `@meta.new_money_share` (50%), and `mobiliser_share` comes in once.
  - Volunteers are a row: 33,000 matches (verified, annual report p. 12) × 10% active × 40 hours × $36.14.
  - The +5% is gone from the unmodelled share.
- **3 (medium), unmodelled share on the gross value: resolved.** The share now multiplies `downstream_value` (the adjusted net, which `outcome_total` reads, so round-1 low 7 is fixed too). Only ACL's consolidation is left, at +2% (−5% to +10%). See low 2.
- **4 (medium), loneliness SD mismatch: resolved** in the shared facts, the same as in the grants model's round 2 (2.75, from Table 1; trust 0.75, 0.4–1).
- **5 (medium), nursing-home range: resolved** in the shared fact (0–0.2, beta).

Round-1 lows 6 (the cut at risk re-anchored on the Title III-C series: 0.03, 0.008–0.15) and 7 are fixed.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | normalization | `moved_value` (`money_moved`) | **The new money-moved branch is thin but carries no missing-data step.** Its dollars come from no count at all: they are spending × two judged returns (`campaign_provider_return`, `fund_return`). Under normalization.md 2.12 a branch is *thin* "when its reach is a judgment". The only exemption is for money moved as "measured dollars". Every peer ties that exemption to a count: CEARCH ("the grants are CEARCH's own count, so the money moved takes no missing-data step"), Longview ("the money through its funds is counted and takes no discount"), The Life You Can Save ("counted dollars"). This model already discounts the volunteers' hours, which are judged the same way (`vol_value` × `missing_data_adj`), and the advocacy branches. Convention 12 and audit-cea §2 make a thin branch at 1 a high. | `money_moved` explainer ("the charity publishes no count", write-up); `moved_value = money_moved * moved_dollar_net_value`; the missing-data rows of cearch-, longview-philanthropy- and the-life-you-can-save-charityevals. | Set `moved_value = money_moved * moved_dollar_net_value * missing_data_adj`, and say in `money_moved`'s explainer that it is thin (no count of donations to providers, spending × judged returns). If the charity later supplies counted donations from the year-end campaign or the accelerator members, that part takes 1. | −0.0428 → −0.0214 years per $1,000 (the harm halves, as the slider does for any thin branch) |
| 2 | low | normalization | `outcome_total`, `unmodelled_benefits_adj` | Applied to a negative net, the +2% for a benefit (ACL kept together) adds harm: the item's sign flips with the net's. The peers of this pattern (feeding-america-charityevals-advocacy, habitat-for-humanity-charityevals-awareness) take the share of the households' gross value "so its sign doesn't flip when the net does". Round 1's fix 3 asked for the net, and this is the side effect. | `downstream_value` −6.66 × 0.02 = −0.13 uov. | Apply the share to the gross benefit after adjustments: `downstream_value + unmodelled_benefits_adj * (credited_money * gross_uov_per_dollar + uov_from_wellby + uov_from_daly)`. | < 0.01% |
| 3 | low | presentation | `value_destinations` (explainer) | "Slightly understates": the grants model's live figure per dollar includes Meals on Wheels America's overhead (×1/1.40), its funging (0.8), its wait and the capacity branch's mobiliser share, so a dollar given straight to a provider does perhaps twice as much. This doesn't matter here (V is 0.05% of V_before), but the wording is wrong. | Grants model rows `overhead_ratio`, `leverage_funging_adj`, `wait_discount`. | Write "understates, perhaps by half (Meals on Wheels America's overhead, wait and funging are in it); no model of a local provider exists". | ~0.1% |
| 4 | low | sensitivity | `vol_value` | Shifted volunteer hours are valued at zero gain ("other local volunteering of about the same worth"). That is a point judgment with no range. It is reasonable, since time can't go to GiveDirectly, but it is the one place where this model's resources moved are not valued by 2.8's prior. | `vol_value` explainer. | State it as a ranged judgment (`vol_shifted_gain`, best 0, range −0.5 to 0.5 of V) or say in the explainer why 2.8's prior doesn't apply to time. | negligible (V is tiny) |

## Is the negative result what the rules give?
Yes. I checked every step the brief names:
- **Counterfactual destinations.** V is what a provider's meal dollar does, read live from the grants model. Local providers have no model, so this is the only reading the rules allow short of `#cause:global-health`, which would be GiveWell's Top Charities and absurd here. Its value hardly matters: V is 4.35e-6 against V_before's 0.00792.
- **New against shifted.** `@meta.new_money_share`, 50%, is the site's one figure for every mover. domestic-services.md (line 67) sends a federation's fundraising for its members through these rows.
- **The shifted gifts' alternative.** `prior_dollar_value = @meta.prior_vs_cash × #givedirectly` (1×). This is the rule for any mover filed under `global-health`. The US domestic movers with these rows (Feeding America's and Habitat for Humanity's advocacy models among them) are filed there. 2.8's November amendment ("shifted money in the mover's own cause") covers only movers under other causes.
- **Credit.** `mobiliser_share` (30%) comes in once.

So the shifted half of every dollar raised for providers costs 0.15 × 0.00792 uov, about 270 times what the new half earns. Any positive money moved makes the model negative. The page's figure for Meals on Wheels America, weighted by its two lines, is then also below zero: about −0.021 years per $1,000 now, and about −0.010 after finding 1.

**For the owner (not a model finding; the fix is the rule, not this model).**
- Whether a US donor's shifted gift to a local charity would otherwise have done GiveDirectly's good is a question for normalization.md 2.8, not for any one model. 2.8's own reason for the cause-specific prior ("a choice between causes its donors never faced") applies here too. If the owner agrees, the fix is a domestic-services prior in `priorDollarValue` (for example an ordinary charity of the US domestic-services models, standing to them as GiveDirectly stands to global health's) for every mover whose money goes to domestic charities. Under such a prior the shifted half would gain or lose only the small gap between a meal dollar and an ordinary domestic charity's, so this model would be close to zero.
- One consistent way is broken across models today. feeding-america-charityevals-advocacy sets `money_moved` to 0 *because* the rows would make it negative ("the shared money-moved rows value a dollar moved against GiveDirectly, which the food network's dollars don't beat; that channel is left out"). That contradicts 2.12, 2.17 and domestic-services.md. This model follows the rules, and that one should be rebuilt the same way, or both should follow the owner's decision above.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| volunteer_matches_2025 | https://www.mealsonwheelsamerica.org/wp-content/uploads/2026/08/Annual-Report-2025_final_6.15.26.pdf | verified | p. 12: "matched potential volunteers over 33,000 times". |
| capacity_fundraising_share, campaign_provider_return, fund_return, vol_active_share, vol_hours | none (judgments) | n/a | Ranged, with reference classes named. `fund_return` and `campaign_provider_return` are the #3 and #5 drivers, so a count from the charity would most improve the model. |
| oaa_cut_at_risk (anchor) | https://advancingstates.org/sites/default/files/FY26%20President%27s%20Budget%20Analysis%20%28Updated%20June%2013%202025%29.pdf | verified | FY25 1,058.684, FY26 request flat (round 1). |
| moved-money rows | src/engine/moved-money.ts | verified | Formula, label, explainer and format identical to `MOVED_MONEY_ROWS` and `OWN_SPLIT`; `isDestinationMix` true. |
| shared loneliness and nursing-home facts | as in the grants model's round 2 | verified | |

## Drivers
1. `@meta.prior_vs_cash` (shared judgment, 0–3): −0.000008 to −0.13. It sets the sign.
2. `$mobiliser_share` (shared): −0.007 to −0.14.
3. `fund_return` (judgment, 0.2–4): −0.021 to −0.12.
4. `@next_dollar.meals_on_wheels` (estimate, 0.15–0.7).
5. `campaign_provider_return` (judgment, 0.03–1): −0.030 to −0.105.

The magnitude of the result rests on judged returns with no count. The sign rests on the site's rule for shifted money. What would most improve the model: the charity's own figures for donations raised by the year-end campaign given to members and by the six accelerator members, and the owner's decision on the domestic prior.
