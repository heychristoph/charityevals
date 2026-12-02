# Audit: meals-on-wheels-charityevals-advocacy, round 3
Result: -4.932e-5 uov/$ = -0.0214 years of healthy life per 1,000 dollars (range -0.0563 to -0.0000205, 99% of draws at or below zero, as audit-model prints them: the page's); cause median 0.936 (×-0.023). Verdict: pass.
Model-sha: bfce5a01033f136ace10cdc88f6de8ff66cbdc72ce40025d895de16d6ad4505f
Rules: 0.5.1
Scope: Unchanged since round 2. It covers the national awareness campaigns (990 Part III 4b, $6,223,630), the advocacy half of membership and advocacy, and the fundraising-help share (30%) of the capacity work ($2,174,589), for calendar 2025, `past_average`. `program_spend` is $10,284,276. With the grants model's $10,132,954 the two make `spending.programme` ($20,417,230).
Preflight: pass, no blocking lines (preflight-meals-on-wheels-charityevals-advocacy-r3.txt). There are three lows: `@meta.prior_vs_cash` alone moves the result from ×0.00125 to ×3, and generated/distributions.json and usage.json are stale.
Scoped verification (round 3): round 2's one high and the changes made for it, `git diff 79477ce9 4e08b7cc`, which I checked myself. I also ran the receipts and audit-model, and `npm run check` (both Meals on Wheels models evaluate).

Previous round:
- **Round 2, 1 (high), money-moved branch thin with no missing-data step: resolved.**
  - `moved_value` is now `money_moved * moved_dollar_net_value * missing_data_adj`. `missing_data_adj` is `$missing_data_discount`, the marker 2.12 requires for a thin branch.
  - The branch is thin under 2.12 ("thin when its reach is a judgment"). 2.12's "money moved is measured dollars" exemption doesn't apply, because no count exists: the dollars are spending × `campaign_provider_return` × `fund_return`.
  - The shared money-moved rows (`moved_dollar_net_value`, `new_money_share`, `prior_dollar_value`, `mobiliser_share`) are untouched. I checked the diff: the only change is the outer factor.
  - `money_moved`'s and `moved_value`'s explainers say it is thin, and so does the write-up bullet.
  - The result went from −0.0428 to −0.0214, exactly half, as predicted. `missing_data_discount` is now the #3 swing (−0.0043 to −0.0428).
- **Round 1's highs and mediums** stay resolved (round 2). Medium 3, the unmodelled share, is not reopened; see below.

**Gross or net for the unmodelled share (the brief's question).** The share should apply to the gross benefit, after adjustments. The new formula is right, and it does not reopen round 1's medium 3.
- **Rule.** Convention 5 makes `unmodelled_benefits_adj` a *signed* share: a downside is a negative share, a benefit a positive one. Applied to a net below zero (−6.66 uov, because the payers' cost exceeds the meals' value), a +2% benefit (ACL kept together) adds harm, and its sign flips with the net's. That is a sign-convention breach. On a gross base the sign holds. In the other families' templates the modelled value has no payer-cost term, so gross and net are the same there, and "share of modelled value" never had to choose between them.
- **One consistent way.** The only other models that value money kept net of its payers' cost, feeding-america-charityevals-advocacy and habitat-for-humanity-charityevals-awareness, both take the share of the households' gross value after each branch's adjustments ("so its sign doesn't flip when the net does"). This model now matches them.
- **"After adjustments".** The base is `credited_money * gross_uov_per_dollar + uov_from_wellby + uov_from_daly`. `credited_money` already carries each branch's `total_adj`, and the two bridges read `credited_money`. The payers' cost is left out of the base, which is correct.
- **Round 1's medium 3.** Its substance is still fixed:
  - the share is no longer 10% of the raw gross;
  - the list no longer carries unvalued items (the donations and volunteers are rows, and the block grant's other services are 0);
  - only ACL is left, at 2% (−5% to +10%, the range includes 0).

  Round 1's wording "apply the share to the net" was wrong only on the base, and only in a model whose net can be negative.
- **Effect.** The term moves from −0.13 uov to about +0.5 uov against an outcome of −2,033: under 0.1% of the result.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | structure | `missing_data_adj` | One canonical marker is now read by five branches: `moved_value`, `vol_value`, `careers_value` and both advocacy branches (`oaa_`/`ssbg_total_adj`, `_cost_adj`). Its explainer names only the advocacy's judgments ("the money at risk, the share caused and its share of the coalition"). 2.12's Rows ask for one marker per branch, each naming why it is thin. | Formulas of the five readers; the `missing_data_adj` explainer. | Add `moved_missing_data_adj = $missing_data_discount` (explainer: "no count of donations to providers; spending × judged returns") and `vol_missing_data_adj` (judged conversion and hours). Read them in `moved_value` and `vol_value`, or at least extend `missing_data_adj`'s explainer to name every branch it serves. | none (every branch is thin at the same slider) |
| 2 | low | presentation | generated files | Preflight: generated/distributions.json lacks this model's simulation, and usage.json is out of date. | Preflight r3. | Run `npx tsx scripts/summaries.ts`. | none |
| 3 | low | sensitivity | `@meta.prior_vs_cash` | Preflight's note: alone it moves the result ×0.00125 to ×3. It is the shared prior and sets the sign; it is not the model's. The owner question in round 2 (a domestic-services prior for movers of domestic money, and feeding-america-charityevals-advocacy's `money_moved` = 0) still stands. | audit-model tornado #1 (−0.0000268 to −0.0643). | No model change. Settle the prior in normalization.md 2.8. | sets the sign |

Round 2's lows are all addressed:
- **2 (gross base): fixed.**
- **3:** `value_destinations` now says "understates … perhaps by half", naming overhead, wait, funging and the capacity branch's mobiliser share.
- **4:** `vol_value` now says why 2.8's prior doesn't apply to time.

The grants model's receipt matches. `npx tsx scripts/audit-receipt.ts meals-on-wheels-charityevals` prints `b345f99a758e61f3d925ac5bc58a394593192ae49c864fbe505a74b68562758f`, the Model-sha in audits/meals-on-wheels-charityevals/audit-r2.md (Rules 0.5.1).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (no new numbers) | n/a | n/a | The diff adds no input values. The `@meals_on_wheels.capacity_fundraising_share` change is explainer only (value 0.3, 0.15–0.5, unchanged). The sources of rounds 1 and 2 stand. |
| `missing_data_adj` | docs/normalization.md 2.12 | verified | Thin when reach is a judgment; the measured-dollars exemption needs a count, and there is none here. |
| unmodelled-share base | feeding-america-charityevals-advocacy, habitat-for-humanity-charityevals-awareness `outcome_total` | verified | Both use gross after adjustments. |

## Drivers
1. `@meta.prior_vs_cash` (shared judgment, 0–3): −0.0000268 to −0.0643. It sets the sign.
2. `$mobiliser_share` (shared): −0.0036 to −0.0715.
3. `$missing_data_discount` (shared): −0.0043 to −0.0428.
4. `fund_return` (judgment, 0.2–4): −0.0106 to −0.0623.
5. `@next_dollar.meals_on_wheels` (estimate, 0.15–0.7): −0.0092 to −0.0429.

`campaign_provider_return` (judgment, 0.03–1) follows at −0.0148 to −0.0526. The charity's own counts of donations to members from the year-end campaign and the accelerator would most improve the model: they would make the branch measured (step 1) and replace the two judged returns. Its sign still rests on the owner's decision on 2.8's prior for domestic movers.

Re-stamped (29 Nov 2026): the model's source URL is its own page (which model is the charity's main one decides it). Mechanical: headline unchanged, against 4e08b7cc.

Re-stamped (1 Dec 2026): campaign_provider_return now reads the shared judgment @meta.awareness_return_to_members (same 0.2, range 0.03-1), which Feeding America's advocacy model reads too; no value changed. Mechanical: headline unchanged, against 5983fb02.

Re-stamped (1 Dec 2026): @meta.awareness_return_to_members re-anchored (high end on Greenfield's direct-mail acquisition cost, cited second-hand; BBB's 35% kept only as the bound for direct appeals); explainer wording only, no value changed. Mechanical: headline unchanged, against 6f7d42ca.
