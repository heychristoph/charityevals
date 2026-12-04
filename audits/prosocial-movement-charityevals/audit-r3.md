# Audit: prosocial-movement-charityevals, round 3
Result: 0.02815 uov/$ = 0.5513 years of healthy life per 1,000 dollars (range 0.07042–3.575, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3244 (×1.70). Verdict: pass.
Model-sha: 6fbf31abdf616a6ac60d9c8e73b14c025633af3abbf705addd29d992829ac2d5
Rules: 0.8.0
Scope: unchanged from rounds 1 and 2. This is an idea model (`theoretical`, no `runs`, owner `charityevals`), filed under policy-research-meta. Five years of the new charity's budget ($2.37M) count against what those years buy. This round is a scoped verification: round 2's mediums (N1, N2) and lows (L1–L6), the changes made for them, and anything those changes introduced.
Preflight: pass. I re-ran it on the audited model. It prints two lows: generated/distributions.json is out of date, and the write-up types row moved_side_effects as "5%" (L6, see R3-4).
Previous round:
- N1 (medium, the pledge cross-check compared a stock with a flow): resolved.
- N2 (medium, the story's "caused" figure read the credited row): resolved.
- L1 (moved_per_dollar): resolved.
- L2 (stale route notes): mostly resolved. Two figures are still out of step (R3-3).
- L3 (an ordinary charity valued two ways): resolved.
- L4 (owner note on career value): unchanged, as allowed. It stays a note for the owner.
- L5 (resource note, process notes, volunteer hours, overlap): resolved.
- L6 (preflight lows): not resolved. The typed "5%" moved from the model's notes to the write-up's route table (R3-4).

## Verification of round 2

**N1, the cross-check (resolved).** `pledges_per_chapter_year`, the flow, is gone. The new row `pledged_regulars_per_chapter = regulars_per_chapter * pledge_share` gives 9 people. It is a stock, labelled "for checking only", and no row reads it. The pledge_share explainer now compares like with like. The groups' pledged members are a stock (mean 5, median 2 or fewer), set against their regulars (mean 16, median 10), for a pledge rate of about 20% to 31% against the model's 30%. The explainer also says the size gap is argued in regulars_per_chapter.

The write-up's Reach bullet makes the same comparison and renders the 9 live with `{{row:pledged_regulars_per_chapter}}`. The new_regulars source note now quotes the survey without the flow reading.

I re-fetched the survey through the forum-bots mirror. Every figure is there: "a mean of 16 and a median of 10" regular attendees; "50% of local groups reported 2 or fewer members taking the GWWC pledge, and the average was 5"; "the median number of new attendees to group events was 30". No input value changed, so the result is unaffected. Wording slips are left in R3-1 and R3-2.

**N2, the story (resolved).** The story now reads `{1000 * caused_donations / cost_total|$}` caused, which gives $892. The summary reads `{{row:caused_per_dollar}}` (0.89×), "before GiveWell's share of the credit". The page now shows one "caused" figure, and `money_moved` ($1.67M, "Giving credited to the movement") is labelled as credited.

**L1 (resolved).** `moved_per_dollar = money_moved / cost_total` (0.703), as in the template and the other meta models. `caused_per_dollar = caused_donations / cost_total` (0.892) is a separate, labelled row.

**L3, the cause-mix prior (resolved; checked for new problems).** The ineffective 23% in `value_destinations` now reads `prior_dollar_value`'s cause-mix expression term for term: `@meta.prior_vs_cash * #givedirectly / #cause:global-health` weighted by the four `prosocial_share_*`. So one ordinary charity is valued one way in the model. This is the same form GWWC, Founders Pledge and Longview use for their priors. Checked at the defaults:
- (0.440853 + 0.23 × 0.016331 − 0.217590) / 0.78825 = 0.28800, and the engine gives 0.28800.
- Shifted money's ineffective part nets to zero (prior − prior), and new money gets the prior, so nothing is counted twice.
- The GiveWell split is still taken out once. `givewell_shared_share` (0.4235) is unchanged.

The result moves 0.5587 → 0.5513 (−1.3%), as round 2 estimated.

**L2 (mostly resolved).** These notes now match the model:
- children: about 180 commitments (177);
- giving: 6.0 years (6.03);
- animals: 550 SADs a year (548);
- climate: about 1 t CO2e a year (0.98);
- wellbeing: 63 WELLBYs ≈ 210 units of value (63.2; 210.7);
- the demanding-commitments share: 0.002 in both places;
- the growth share: 0.15 in routes and gaps.

Two figures are still out of step (R3-3).

**L5 (resolved).**
- (a) The resource note says "about ninety cities, 48 active in December 2019".
- (b) The process notes are gone from the model and from facts/meta.json.
- (c) volunteer_hours is a built-up judgment (two leads × 6 h × 50 weeks = 600), and the donor section's explainer names volunteers.
- (d) The giving route's `overlap` names the GiveWell split.

**Write-up against the live model.** All seven tornado ranges in "What drives the result" match audit-model to two figures:

| Input | Write-up | audit-model |
|---|---|---|
| mobiliser_share | 0.09 to 1.9 | 0.0925–1.940 |
| missing_data_discount | 0.11 to 1.1 | 0.1080–1.131 |
| new_regulars_per_chapter_year | 0.19 to 1.5 | 0.1858–1.465 |
| pledge_share | 0.23 to 1.0 | 0.2275–1.037 |
| chapters_full_size | 0.26 to 0.85 | 0.2630–0.8492 |
| discount_rate | 1.0 to 0.35 | 1.027–0.3460 |
| giving_per_pledger_year | 0.33 to 0.96 | 0.3272–0.9622 |

"About fifty-fold" matches 3.575 / 0.07042 = 50.8.

The route table's shares match the route shares and the branch shares:
- giving: 82%;
- careers: 11% (7,725 / 66,714);
- wellbeing and deaths: each under 0.5% (0.32%, 0.23%);
- diet and activism: each under 0.02%.

The counts match too: about 180 commitments, 1,200 participant-years, 150 converts. Every result-bearing figure is live.

**Anything new.**
- The new rows don't feed the result.
- The cause-mix prior is the shared form.
- The story and summary read the right rows.

No new high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| R3-1 | low | source | pledge_share, pledged_regulars_per_chapter, regulars_per_chapter, new_regulars_per_chapter_year (explainers) | The reworded explainers call the survey "Centre for Effective Altruism's 2019 survey of group organisers". The post says it was run by LEAN and Rethink Priorities with CEA. The like-for-like rate "about 20% to 31%" has two loose ends. The median ratio is an upper bound, since the median group has "2 or fewer" pledged members. And the survey counts pledged *members*, not regulars only. | Survey (forum-bots mirror): "LEAN and Rethink Priorities, in collaboration with the Centre for Effective Altruism, repeated the Local Groups Survey"; "the number of group members who have taken the GWWC Pledge (2)". | Write "a 2019 survey of group organisers by LEAN and Rethink Priorities with the Centre for Effective Altruism". In pledge_share's and pledged_regulars_per_chapter's explainers and the write-up's Reach bullet, write "about 20% or less (medians) to 31% (means) of their regulars, counting pledged members against regulars". | none |
| R3-2 | low | presentation | new_regulars_per_chapter_year explainer; write-up Reach bullet | Two stock/flow slips remain near N1's fix. (a) The write-up says "a median of 30 new attendees and 10 regulars a year". The 10 is regulars at a time, not a year. (b) The explainer says "so a group renews most of its regulars each year". The survey's 30 counts people new to EA who came to at least one event, and it reports no turnover of regulars. | Survey: "how many of those who attended at least one of a group's events weren't familiar … with effective altruism beforehand … the median number of new attendees to group events was 30". | (a) Write "a median of 30 new attendees a year and 10 regular attendees at a time". (b) Replace the clause with "the survey reports no turnover; 15 new regulars a year against 30 at a time means regulars stay about two years on average". | none |
| R3-3 | low | presentation | routes (growth, giving), gaps (growth), write-up "What isn't modelled" | Two figures are out of step. (a) Growth after year five is 0.15 and "about +15%" in the route table, but "about a sixth" in the route note, the gaps note and the write-up's "What isn't modelled" list. (b) The giving route note says "about 61,000 units of value". After L3, `moved_value` is 59,967. | Model rows at the defaults. | (a) Use "about +15%" (or "about a seventh") in all four places. (b) Write "about 60,000". | none |
| R3-4 | low | presentation | write-up route table, generated | The preflight lows persist. The prose lint now matches the write-up's Backlash row, "\| 5% \|", to moved_side_effects (0.05). The row is really movement_side_harms (−5%), so the lint's match is spurious, but the line still prints. generated/distributions.json is out of date. | Preflight re-run; checkProseNumbers gives field `writeups/prosocial-movement-charityevals.md`. | Write that cell as `{{row:movement_side_harms}}` (it renders −5%) or "a twentieth". Run `npx tsx scripts/summaries.ts` in the PR. | none |

Round 2's L4 stays an owner note: valuing careers at the gross destination mix in all five meta career models would give +6.1% here. Lows never re-open a round.

## Routes

Not re-derived this round. My round-1 list and its statuses stand. The changes added no route and dropped none. The route notes were re-checked against the model above (R3-3).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| pledge_share, pledged_regulars_per_chapter, regulars_per_chapter, new_regulars_per_chapter_year | https://forum.effectivealtruism.org/posts/t6bM2T2rohjvwdwYY/local-ea-group-organizers-survey-2019 (via forum-bots.effectivealtruism.org; the main forum gives 403) | verified | Regular attendees: "a mean of 16 and a median of 10". Pledged members: "50% of local groups reported 2 or fewer members taking the GWWC pledge, and the average was 5". New attendees: "the median number of new attendees to group events was 30". The survey is by LEAN and Rethink Priorities with CEA (R3-1). |
| value_destinations, prior_dollar_value | shared facts and live cause values | read, not a finding | The same cause-mix prior form as GWWC, Founders Pledge, Longview and Rethink Priorities' cross-cause model. |
| others (Sunday Assembly accounts, GWWC impact evaluation, Barna, NCES, NCS) | as in round 2 | unchanged | No value or source changed this round. |

## Drivers
These are the top five drivers. All are judgments, and none changed this round.

| # | Input | Kind | Tornado (years of healthy life per $1,000) |
|---|---|---|---|
| 1 | `$mobiliser_share` | shared slider | 0.092–1.94 |
| 2 | `$missing_data_discount` | shared slider | 0.108–1.13 |
| 3 | new_regulars_per_chapter_year | judgment, 15 (5–40), on the 2019 group organisers' survey and congregations | 0.186–1.47 |
| 4 | pledge_share | judgment, 0.3 (0.1–0.6), on Barna and on the groups' pledge rate among regulars, now compared like with like | 0.228–1.04 |
| 5 | chapters_full_size | judgment on Sunday Assembly | 0.263–0.85 |

Next come the discount rate and giving_per_pledger_year (on NCES).

What would most improve the model is a source with a flow: new pledges, or turnover of regulars, per group-year. The cross-check is now a stock on both sides, so it can't test the 15 new regulars a year directly.

Re-stamped (4 Dec 2026): round 3's lows R3-1 to R3-4 fixed in wording only (survey attribution, stock and flow wording, two route-note figures, the backlash cell's placeholder). Headline unchanged at 0.5513 years per $1,000; no row's value moved.
