# Audit: high-impact-professionals-charityevals, round 3
Result: 0.1387 uov/$ = 2.716 years of healthy life per 1,000 dollars (range 0.644–11.9, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.324 (×8.37). Verdict: pass.
Model-sha: f0f57195824e0cf3c23b03c1b192ecbf59fdc2dda7a09b7f6494d288e22b205d
Rules: 0.9.1
Scope: unchanged since round 1. One chain covers the Impact Accelerator Program, Career Impact Track, Talent Directory and Pledge Club. Cost is 2025 spending, our estimate of $150,000 ($120,000–200,000). Reach is 53 transitions and 18 10% Pledges plus 50 Trial Pledges.
Preflight: pass (/tmp/cea/preflight-r3.txt: one low, generated/distributions.json stale).
Previous round: 2 (medium, `npm run check` failing on the write-up) resolved. Round 2's lows (1 and 3) were also done and are checked below; lows do not reopen a round.

This is a scoped round-3 verification of commit ffcc7baf. Figures come from `npx tsx scripts/audit-model.ts` and `npm run check` on the committed tree (working tree clean).

**Round 2, finding 2 (medium, write-up lint): resolved.** The "Pay given up" bullet now reads "A US management analyst on the median pay ($101,860) …", the wording round 2 tested against `comparisons()`. `npm run check` exits 0 with "✓ all models valid". The `career_forgone_pay` explainer uses the same wording.

**Round 2, finding 1 (low, GiveWell split): done, and correct.**
- `givewell_shared_share` and `givewell_credit_share` are identical, character for character, to giving-what-we-can-charityevals' rows (checked by string comparison). `value_destinations` is still identical.
- `money_moved = pledge_money_moved * (1 - givewell_shared_share * (1 - givewell_credit_share))` is Giving What We Can's `caused_donations − givewell_shared_moved × (1 − givewell_credit_share)` with `givewell_shared_moved = caused_donations × givewell_shared_share`, applied to this model's pledged money. The split now runs in both places: the dollars and the mix.
- Outcome went from 44,878 to 43,330 (−3.45%), and the result from 2.81 to 2.716, as round 2 predicted (−3.4%). No new double count: the careers branch still does not read the pledge rows.
- The `pledge_own_effect` explainer now uses round 2's sentence. The write-up's Audit paragraph records round 2 and the new figure ("about 2.7").
- Giving What We Can's `money_moved` also takes out an Effektiv Spenden share. That term is not copied here. It is a pre-existing gap, not one these changes introduced, and it is worth about −0.2% of the result (low 1).

**Round 2, finding 3 (low, forgone-pay mix): done.** The explainer now shows the mix: a third at about $50,000 and two thirds at about $5,000 or less, giving 1/3 × 50,000 + 2/3 × 5,000 ≈ $20,000, which matches the best value. The BLS URL is in the source note, and the unsourced Europe clause is gone. The write-up bullet states the same mix.

No new high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | double-counting | money_moved | Giving What We Can's `money_moved` also subtracts `effektiv_spenden_shared_moved × (1 − effektiv_spenden_credit_share)`, for pledgers' gifts made through Effektiv Spenden's platform. Those pledges are the same kind of pledges as this model's, but this model doesn't subtract that share. This is pre-existing and not introduced by ffcc7baf. | giving-what-we-can-charityevals rows `effektiv_spenden_shared_moved` and `effektiv_spenden_credit_share`. The via-Effektiv-Spenden share is 1,541,950 / 67,476,618 = 2.3% of pledgers' giving, × (1 − givewell_shared_share) × 0.5 ≈ 0.8% of money moved. Pledges are about 20% of the outcome. | Optional: add `effektiv_spenden_shared_share = @meta.gwwc_moved_2023_24_via_effektiv_spenden / @meta.gwwc_donations_2023_24_pledge * (1 - givewell_shared_share)` and `effektiv_spenden_credit_share = @meta.shared_credit_donor_side` (Giving What We Can's formulas). Then subtract `effektiv_spenden_shared_share * (1 - effektiv_spenden_credit_share)` inside the bracket of `money_moved`. Or leave it out and say in the explainer that this split is left out as under 1%. | ≈ −0.2% |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| givewell_shared_share, givewell_credit_share, value_destinations | giving-what-we-can-charityevals.json | verified | Formulas identical character for character. |
| career_forgone_pay (pay before) | https://www.bls.gov/ooh/business-and-financial/management-analysts.htm | verified in round 2 (search results) | URL now in the note. $101,860 median, May 2025. |
| career_forgone_pay (destination pay) | givewell.org/about/jobs/research-analyst | verified in round 2 (secondary) | Unchanged. |

## Drivers
1. `mobiliser_share` (slider, 0.39–12.5): shared.
2. `missing_data_discount` (slider, 0.48–6.19): shared.
3. `career_forgone_pay` (judgment, 1.03–5.52): its mix is now stated and anchored on GiveWell and BLS pay.
4. `@next_dollar.high_impact_professionals` (estimate, 1.13–5.38): sourced in round 1.
5. `@meta.career_counterfactual_share_default` (shared judgment, 1.22–4.96).

The most useful improvement: none is needed to pass. Low 1 is optional (under 1%).

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline 2.715 → 2.724 (+0.32%), 10 rows changed, against the tree before the rule.
