# Audit: charityevals-charityevals, round 2

Result: 0.08949 uov/$ = 1.753 years of healthy life per 1,000 dollars (range 0.3249–8.325, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3337 (×5.3). Verdict: **pass** (no open high or medium; 4 new low).
Model-sha: 58710da4a11aa2dc9d5f458b1492455e58560d2b95b2963131d3ae2d66f46242
Rules: 0.7.1
Scope: unchanged from round 1. charityevals as a new meta organisation over its first five years, with three routes. Route shares are now donors 45%, founders 42% and charities helped 12%. Cost and family are unchanged (`policy-research-meta`, money-moved form, meta success step). This round is a scoped verification of round 1's high and four mediums and of the changes made for them (commit 73f4e35b).
Preflight: pass (one known low: generated/distributions.json stale). audit-model: lint 0 findings.
Previous round: 1 (high, `org_credit_share` double count) **resolved**; 2 (medium, founders' and helped charities' destinations) **resolved** (kept, with a reason that holds; see below); 3 (medium, `idea_changed_share` unanchored) **resolved**; 4 (medium, `compute_per_year` source) **resolved**; 5 (medium, ImpactMatters and SoGive not named) **resolved**.

**Round 1's high and mediums**

1. **`org_credit_share` (high): resolved.** The row is now 0.8 (0.5–1) and counts only other advisers and funders (SoGive, Rethink Priorities' consulting, a funder's own evaluation). The explainer says the helped charity's part is the share `mobiliser_share` leaves with it (2.24). `orgs_route_value` still multiplies by `shifted_dollar_value`, which carries `mobiliser_share` once, so the charity's part is now taken once. `attribution_share_shared` now matches. The row's label was not updated (new low 1).
2. **`value_destinations` for the founders and charities-helped routes (medium): resolved, kept with a reason.**
   - The proposed fix would fail the rules. `SET_DESTINATIONS` in src/engine/moved-money.ts (line 250) allows a second destination set only over `value_global_health`, `value_livelihoods` or `value_tlycs_recommended`, and src/engine/invariants.ts (line 1033) fails any other `<set>_moved_dollar_value` under INV-12. Round 1's 8:1 `fd_` mix therefore can't be built. The only second set the rules allow, global health alone, would go further from both stand-ins.
   - The reason given holds when recomputed. At the defaults, Ambitious Impact's 2025 mix (8 human, 1 animal) raises `shifted_dollar_value` from 0.199 to 0.268. Valuing the routes at charityevals' own 58 idea models (11 global health, 37 animal welfare, 10 catastrophic risk) lowers it to 0.056. Valuing them at the whole Ideas page (137 ideas, including Ambitious Impact's 79 imports: 71, 53 and 13) lowers it to 0.156.
   - The founders this route counts are anchored on Ambitious Impact's cohort, but they choose from the site's Ideas page. A cross-cause split between those stand-ins is a fair best guess, and the explainer and write-up now say so. Two text slips remain: the size of the rise is misstated, and the gaps entry was not updated (new lows 2 and 3).
3. **`idea_changed_share` (medium): resolved.** It is now `idea_gap_closed × founders_switch_share` = 0.3 × 0.25 = 0.075.
   - `idea_gap_closed` checks out against the site's own numbers. Ambitious Impact's global-health models published in 2025, at the site's defaults, run from 0.004 (Better Futures Guide) and 0.069 to 9.65, with a median of 0.83 and a top quarter of 2.0–9.65.
   - The gap the row multiplies, `moved_dollar_value − prior_dollar_value`, is 0.664 uov/$, about 13.0 years per $1,000.
   - Moving from the median idea (0.83) to the top quarter's middle (4.7) or mean (5.5) closes 0.30 to 0.36 of that gap. Moving to the round's best closes 0.68. Moving to the first top-quarter idea closes 0.09. Those points match 0.3, 0.7 and 0.1.
   - `founders_switch_share` is a judgment and says no incubator publishes the figure, which is the fallback round 1's fix allowed. It is now 8th in the tornado (1.31–2.50).
4. **`compute_per_year` (medium): resolved.** The price text now matches round 1's fetched quote: $8/$40 for Fable 5.2 and $4/$20 for Opus 5.5. The judgment is re-anchored on what the site's own loop costs (sessions per model × tokens × prices, a few hundred models a year, re-checks when a shared rule changes), with $13 a day kept only as a floor. The arithmetic gives $10,000–$60,000, inside the row's range ($10,000–$100,000). The row is not in the top 12 drivers.
5. **ImpactMatters and SoGive (medium): resolved.** Both are named in each place round 1 asked for:
   - the write-up's "What exists already" and its resources;
   - the `counterfactual_adj` explainer;
   - `donor_giving_full_size`'s source note and explainer, with ImpactMatters as evidence for the low end;
   - the inventory row;
   - `org_credit_share`, which names SoGive.

   The 2021 Charity Entrepreneurship citation was dropped. The figure for nine charities a year now cites the audited accounts that round 1 verified.

**New problems from the changes:** none at high or medium. The result moved 2.074 → 1.753, which matches the fixes' expected effects: credit share +5%, founding wait −5%, the helped charities' wait and years −2%, and `idea_changed_share` 0.1 → 0.075 at about −11%. The round-1 low fixes I spot-checked are correct: the founding wait is 4.5, the helped charities' wait is 4 with 1.5 years changed, and the `model_error_harms` anchor is 224 of 327 round-1 audits with a high, recounted from audits/*/audit-r1.md. The write-up's route statements ("donors and founders about equally", "half of what it causes is new money": `@meta.new_money_share` 0.5) match the computed rows.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `org_credit_share` (label) | The label still reads "charityevals' share of the credit for the change, beside the charity's own staff". That is the double count round 1's high removed, and it contradicts the new explainer. The page shows it. | Row label, unchanged in the diff. | Set the label to "charityevals' share of the credit among those advising the charity". | None |
| 2 | low | presentation | `value_destinations` explainer; write-up "Why that mix for founders too" | (a) "Would raise the founders' and charities' routes by about a fifth" understates the rise. Ambitious Impact's 8:1 mix raises `shifted_dollar_value` 0.199 → 0.268, **+35%** on those two routes. A fifth is its effect on the whole result (+19%, since they are 54% of it). (b) "The ideas the site itself models (58 …)" counts only charityevals' own idea models. The Ideas page also shows Ambitious Impact's 79 imported ideas (60, 16, 3). The whole page's mix (71, 53, 13) would lower the routes by about a fifth (0.156). | Scratch recompute at the defaults, value_destinations swapped for each mix. | (a) Write "would raise those two routes by about a third (the result by about a fifth)". (b) Add: "the whole Ideas page, Ambitious Impact's imported ideas included (71 global health, 53 animal welfare, 13 catastrophic risk), would lower them by about a fifth". | None |
| 3 | low | presentation | `gaps` ("Where the money it moves goes") | The entry still ends "The same mix values the founded and helped charities' changed spending." with no reason. The builder says the reason was added to the gaps; it is in the explainer and the write-up only. | gaps[3].note, unchanged in the diff. | Append: "for founders it sits between Ambitious Impact's 2025 mix, which would raise those routes by about a third, and the Ideas page's, which would lower them; a second destination set may only be a single-cause shared destination (INV-12)". | None |
| 4 | low | presentation | `idea_gap_closed` explainer, write-up route 2 | "From about 0.07 to about 10" leaves out the lowest 2025 model, Better Futures Guide at 0.004. That model is a giving guide, not a charity a founder would start. The explainer doesn't say it was set aside. | Recomputed list of Ambitious Impact global-health models published in 2025: 0.004, 0.069, 0.158, 0.78, 0.78, 0.83, 1.13, 1.17, 2.05, 4.69, 9.65. | Add "(leaving out Better Futures Guide, a giving guide, at 0.004)", or write "from under 0.01". | None |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `idea_gap_closed` (anchor) | models/grants/ambitious-impact/*-aim.json (site's own imports) | verified | 11 global-health models published in 2025 at the defaults: median 0.83, top quarter 2.0–9.65 (scratch run with the site's engine) |
| `model_error_harms` (anchor) | audits/*/audit-r1.md | verified | 224 of 327 round-1 audits have a high finding row |
| `value_destinations` (reason) | src/engine/moved-money.ts `SET_DESTINATIONS`; src/engine/invariants.ts INV-12 | verified | A second set must be global health only, livelihoods or The Life You Can Save; a cross-cause `fd_` mix would fail INV-12 |
| `value_destinations` (idea counts) | models/{global-health,animal-welfare,catastrophic-risk}/*-charityevals.json with `theoretical` | verified | charityevals' own ideas: 11 / 37 / 10 = 58; with Ambitious Impact's imports 71 / 53 / 13 = 137 |
| `compute_per_year` | https://platform.claude.com/docs/en/about-claude/pricing | not re-fetched | The corrected text matches round 1's fetched quote ($8/$40 Fable 5.2, $4/$20 Opus 5.5) |
| `compute_per_year` (session tokens) | this site's build and audit sessions | not checkable | A judgment anchor on internal measurement; the arithmetic it gives sits within the row's range |
| `donor_giving_full_size` (ImpactMatters) | https://en.wikipedia.org/wiki/ImpactMatters | not re-fetched | Round 1 verified the facts now quoted (about 1,000 charities; Charity Navigator, October 2020) |

## Drivers
1. `mobiliser_share` (shared slider, 0.29–6.07).
2. `$missing_data_discount` (shared slider, 0.35–3.56).
3. `donor_giving_full_size` (judgment, 1.04–5.74). It has a reference class of evaluators' first years, now with ImpactMatters at the low end.
4. `charities_informed_per_year` (judgment, 1.16–3.24). Anchored on Ambitious Impact's nine charities a year.
5. `daly_per_child_death` (shared, through the destinations, 1.06–2.45).

Then `idea_gap_closed` (1.26–2.74, anchored above) and `@new_charity.fixed_costs_at_scale`, followed by `founders_switch_share` (1.31–2.50). `founders_switch_share` is the weakest of the model's own rows: it has no reference class, and no incubator publishes one. A survey of one incubation cohort, asking whether the site's models changed any founder's choice, would most improve the model. Peers: ×5.3 the global-health median, under 10×. The comparison stays out of site text.

Re-stamped (3 Dec 2026): Round 2 lows fixed: wording only (labels, explainers, gaps, write-up), no value changed. Mechanical: headline unchanged, against 73f4e35b.
