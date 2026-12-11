# Audit: prosocial-movement-charityevals, round 10
Result: 0.1384 uov/$ = 2.710 years of healthy life per 1,000 dollars (range 0.3437–18.15, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3366 (×8.05). Verdict: pass.
Model-sha: b7a5e061066c732cec2fa0549c08b44ee2027fa0f1aeb8eb2f8af6d547ef0624
Rules: 0.12.2
Scope: unchanged from rounds 1 to 9 (an idea model, `theoretical`, five years of budget, $2.37M). This round is a scoped verification of one change since round 9 and the text it moved, on branch claude/prosocial-takeoff-179638970113675 at 275db51a (clean tree):
- the cost fix from a Codex review (fdf82a0e): `later_cost_per_member = takeoff_cost_per_member * prior_dollar_value * mobiliser_share * join_wait_discount`, and the row's explainer;
- the text it moved: the model summary, the write-up's summary and tornado paragraphs, the takeoff route note's quick estimate, and the proposal 2026-12-04-idea-movement-takeoff.md;
- the merge of main (rules 0.12.2), checked for this model's rows.

Preflight: pass, no blocking line. One low: "simulation is out of date". This is R7-3's false positive: a fresh `simulate()` with every stored simulation loaded reproduces the stored entry exactly (`middle` 0.6842, `mean` 1.929; page figures 0.0672 / 0.435 / 10.8). audit-model prints no invariant violation.
Previous round: round 9 had no high or medium. R7-3 (low, site code) is carried.

## What changed, checked

**The cost fix is right.**
- **Value.** `value_per_member = (moved_value + careers_value) / (new_members * success_adj)`. Both branches carry `join_wait_discount`: moved_value through `caused_donations`, and careers_value directly. So the value is dated at the gift for a member who joins about three years later.
- **Cost, before the fix.** `takeoff_wait_discount` discounts only `takeoff_join_years − join_wait_years`. Before the fix, the cost was therefore dated 17 years out while the value was dated 20 years out. The cost was too large by 1.04³ = 1.125.
- **Cost, now.** Both sides are discounted over `takeoff_join_years` in full.
- **The fix in numbers.** `later_cost_per_member` falls from 9.90 to 8.80. `takeoff_value` rises 1.8% (266,533 at the best guesses), and the best guess goes from 2.672 to 2.710 (+1.4%).

**Nothing is discounted twice or not at all.**
- No other row in the takeoff section, and no row that reads `later_cost_per_member`, carries a wait.
- `prior_dollar_value`, `mobiliser_share`, `takeoff_cost_adj` and `takeoff_counterfactual_adj` carry no time.
- `mobiliser_share` enters cost and value once each.
- One timing difference remains, and it is negligible. The cost is about three member-years from joining, and those years are not discounted among themselves, while the value's giving is an annuity due from joining. This is at most about 4% of the cost, under 0.1% of the result.

**The merge changes nothing else.**
- The model JSON differs from 3ec5c91e only in the summary, `later_cost_per_member`'s formula and explainer, and the takeoff route note.
- I evaluated every row at the best guesses at 3ec5c91e (a worktree) and at HEAD with the old cost formula. They are identical, headline 2.6716.
- With the new formula, only `later_cost_per_member`, `takeoff_value`, `outcome_total` and the per-dollar rows differ.
- The merge's engine change in src/engine/montecarlo.ts (`_pick_weight` candidates) does not touch this model, which has none.
- The facts the merge touched only gained lines.
- The mobiliser-share snapshot was updated to 9.600, which matches the tornado's high end.

**Page figure: best guess × risk factor, years of healthy life per $1,000, measured as the site does.**
- Every model's stored simulation in generated/distributions.json is loaded, and only this model's entry is replaced. Seeds vary by the model id's hash.
- "Without" means `+ takeoff_value` removed from outcome_total. That model has no rare key, so it runs at 1,000 draws, the site's stored size.

| Draws, seeds | Setting 1 | Setting 3 (default) | Setting 10 |
|---|---|---|---|
| Stored entry (= fresh, seed 0, 100,000 draws) | 0.067 | 0.435 | 10.8 |
| 100,000 draws, 10 seeds (0–9) | 0.017 to 0.067 (mean 0.047) | 0.392 to 0.440 (mean 0.424) | 10.7 to 11.5 (mean 11.0) |
| Without the takeoff, 10 seeds (0–9) | 0.270 to 0.286 (mean 0.278) | 0.454 to 0.482 (mean 0.468; seed 0 0.465) | 1.15 to 1.23 (mean 1.19) |

The builder's site-style figures reproduce exactly: 0.435 / 0.067 / 10.8 with the long shot and 0.465 / 0.277 / 1.17 without it (seed 0). The builder's "this model alone" seeds (0.438 to 0.470 at the default) run higher than site-style, so the text should rest on the site-style figures (R10-1).

**The text against the seeds.**
- **"Outweighs it slightly"** (model summary): holds. With the long shot, the default figure is below the figure without it in every seed, by 3.5% to 19%. Against the ten-seed mean without it (0.468), the stored seed is −7% and the ten-seed mean is −9%.
- **"Lowers the figure slightly, by a tenth or less"** (write-up summary; proposal): holds for the stored seed (−7%) and the mean (−9%). Three seeds in ten give −11% to −16% against the same mean, so "or less" is a bound that the spread breaks (R10-1).
- **"Takes most of the figure away"** at the most cautious setting: holds. 0.017 to 0.067 against 0.278 keeps 6% to 24%.
- **"About nine times"** at the expected-value setting: holds. 10.7 to 11.5 against 1.15 to 1.23 is 9.0 to 9.7 times; the mean is 9.2, and the stored seed is 9.2.
- **"A small part of the figure without the long shot"** at the most cautious setting (tornado paragraph): holds.
- **Route note.** The quick estimate's "less about 9 ... discounted like the value" is right (8.80). The estimate gives 1/360 × 3M × (140 × 0.5 − 8.8) × 0.51 × 0.8 × 1.27 ≈ 265,000, against 266,533 in the model. "About four fifths" is 81%.
- **"Multiplies the best guess by about five"**: 2.710 / 0.552 = 4.9. The proposal's "about four times the base case on top of it" is 4.3.
- **"About one takeoff in twelve"**: in 4,000 draws, 7.6% of takeoffs have a cost per member above their value (1 in 13), against 9.0% before the fix (1 in 11). This still holds within "about".
- **Site text rules.** The changed text names no movement as "effective altruism" and compares with no charity.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| R10-1 | low | presentation | write-up, summary paragraph; proposal 2026-12-04-idea-movement-takeoff.md line 16 | "By a tenth or less" is a bound that three seeds in ten exceed, site-style (−11% to −16% against the ten-seed mean without the long shot). The mean effect is −9%. The builder's model-alone seeds read higher than the page does. | The table above. | Write "by about a tenth" in both. | none |
| R10-2 | low | presentation | write-up, tornado paragraph ("What drives the result") | The tornado's figures and order are still those from before the fix (pre-fix audit-model at 3ec5c91e: missing data 0.2471 to 5.842, and so on).<br><br>Now the mobiliser's share leads (0.44 to 9.6), ahead of the missing-data step (0.29 to 5.9). The chance it takes off (0.98 to 9.2) moves ahead of the discount rate (9.2 to 1.0). The share who commit is 0.93 to 5.4, and how much they give 1.5 to 5.0. The missing-data low end is 14% off. | `npx tsx scripts/audit-model.ts` at 275db51a, Tornado block. | Restate the list in the current order with the current figures: "the mobiliser's share (0.44 to 9.6), the missing-data step (0.29 to 5.9), the members who join if it takes off (1.3 to 15), the chance it takes off if the first five years succeed (0.98 to 9.2), the discount rate (9.2 to 1.0), the share who commit to give 10% (0.93 to 5.4) and how much they give (1.5 to 5.0)". | none |
| R10-3 | low | structure | proposal 2026-12-04-idea-movement-takeoff.md, diff item (line 47–48) | The proposal's recipe still gives `later_cost_per_member = takeoff_cost_per_member * prior_dollar_value * mobiliser_share`. The proposal is to make this the rule for every idea of the kind, so adopting it as written would repeat the bug this round fixed (costs dated three years earlier than value). | models/global-health/prosocial-movement-charityevals.json `later_cost_per_member` | Write `takeoff_cost_per_member * prior_dollar_value * mobiliser_share * join_wait_discount`, with "(the base case's wait, as `value_per_member` carries it; `takeoff_wait_discount` is only the extra wait)". | none here; about +1.4% on a model built from the recipe |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| — | — | not re-checked | No source or sourced value changed since round 9. The fix is a formula on existing rows. |

## Drivers
The fix shifted the tornado's order slightly (audit-model, best guess with the long shot at its expected value):
1. `$mobiliser_share` (shared): 0.44 to 9.6;
2. `$missing_data_discount` (shared): 0.29 to 5.9;
3. takeoff_members (judgment): 1.3 to 15;
4. takeoff_given_success (judgment): 0.98 to 9.2;
5. `$discount_rate` (shared): 9.2 to 1.0.

On the page, the long-shot setting moves the figure most: about 0.05 at setting 1, 0.42 at the default and 11 at the expected value, settled across ten seeds. The stored seed is within 3% of the ten-seed mean at the default.

What would most improve the model now is wording (R10-1, R10-2) and the proposal's recipe (R10-3). No number is in question.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline 2.709 → 2.705 (−0.15%), 16 rows changed, against the tree before the rule.

Re-stamped (10 Dec 2026), rule cattle-transport: Cattle get their own suffering figures and welfare range, and live transport is counted: the replaced meal, its species shares (a new cattle, sheep and goats share at Ambitious Impact's 2024 cattle weight), the alternative-protein meal, the dairy serving and the person-year are rebuilt on the shared dairy, calf, veal and beef figures and the per-journey transport figures (facts built by scripts/_cattle-transport-facts.py); welfare_ranges.cattle_vs_chicken becomes cattle's own judgment (the pig's range times Ambitious Impact's cattle-to-pig sentience ratio); every model that counted cattle in its pig row gets sads_cattle and ced_cattle; Compassion in World Farming's other campaigns get a live-export branch (Stena Line's end of calf shipments from Ireland to France) in place of part of their catch-all. Mechanical: headline 2.73 → 2.73 (+0.00013%), 36 rows changed, against the tree before the rule.

Re-stamped (11 Dec 2026), rule climate-side-effect: Greenhouse gases in a model whose cause isn't climate are a side effect: tonnes tagged in the 18 models that lacked it, and the tonnes' conversion reads its own non-death weight as 1 there, so the side-effects setting applies once (owner decision 2026-12-11). Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
