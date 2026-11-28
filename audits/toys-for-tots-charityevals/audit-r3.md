# Audit: toys-for-tots-charityevals, round 3

Result: 1.031e-5 daly/$ = 0.01031 years of healthy life per 1,000 dollars (range 0.005243–0.02316, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.9521 (×0.01082). Verdict: pass.
Model-sha: c0bc522bd0c38f0f97eaaead16754e45f7214ac5cc9bbe11355f8cb8e1f4a846
Rules: 0.5.1
Scope: unchanged from rounds 1 and 2. The model covers every programme of the Marine Toys for Tots Foundation for calendar 2025 (Form 990 Part III 4a + 4b + 4c = Part IX line 25(B)), less the donated toys and boxes, giving $73.85M of the Foundation's own cash and a `cost_total` of $87.54M. No cost, reach or value row changed in 604deebf.
Preflight: pass (one low: generated/distributions.json is out of date; run `npx tsx scripts/summaries.ts`). `npx tsx scripts/check.ts toys-for-tots-charityevals`: all models valid, so the story chain holds.
Previous round:
- M1 (round 2) story slider questions still asked the round-1 questions: **resolved**. The `implementation_adj` question ("a gift they need") and the `evidence_adj` question ("recorded value … trusted") are gone. Two questions were added, and each matches its row. `unmodelled_benefits_adj` asks about benefits beyond the money saved, "such as a child's happiness at Christmas", which is the row's first-listed item. `volunteer_hours_each` asks "How many hours does each volunteer give in a year?", matching the row's label "Hours each volunteer gives in the year" (unit hours, 5–40). The set is now five questions: `counterfactual_adj`, `recipients_consumption_share`, `inkind_cash_equivalence`, `unmodelled_benefits_adj` and `volunteer_hours_each`. That is within docs/story.md's 3–7. Each is an input or a row that passes one along. Together they are the tornado leaders a reader can answer about this model (tornado ranks 3, 4, 5, 7 and 8). Ranks 1, 2 and 6 are site-wide shared sliders. `evidence_adj` (rank 10) and `implementation_adj` (below 12) are correctly left out.
- Round-2 lows #2 and #3 (the builder's to fix): both were addressed. The new-toys fact's explainer is narrowed. It now covers drives that book toys at a statistical average per toy, and sends goods booked with other donated goods (The Salvation Army's) to `donated_goods_value_vs_recorded`. That matches the Salvation Army model, which was left unchanged. The 2,562,029 is now "holiday-assistance touchpoints, Angel Tree gifts and holiday meals together" in the `counterfactual_adj` explainer and the write-up. That matches the report's p. 21 line, verified in round 2.

Changes checked beyond these. 604deebf changes only text: the story questions, one explainer, one fact explainer and one write-up bullet. No value changed. The result, range and tornado match round 2 exactly (0.01031, 0.005243–0.02316). The model sha differs from round 2 only because of these text edits. No new high or medium was introduced.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `story.questions.unmodelled_benefits_adj` | The question asks only about good done beyond the money saved. The row is signed (−5% to +20%) and also holds harms: displaced shop sales, plastic and packaging. It is also not phrased as a share, which is the row's format (percent of the modelled value). | Row explainer and range; `domain: signed`. | Reword to "What are the gifts' unmeasured good and harm worth, as a share of their value to the family: a child's joy at Christmas, against plastic thrown away?" | none |
| 2 | low | presentation | `@united_states.donated_new_toys_value_vs_recorded` explainer | Since the narrowing, the clause "a drive that books them at a statistical average per toy" appears twice in one sentence. | facts/united_states.json, the fact's explainer. | Cut the second occurrence: "…they are bought at retail shortly before they are given, and such a drive (Toys for Tots: about $14 an item in 2025, $23 in 2024) records about what they cost." | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| counterfactual_adj (Salvation Army) | https://dam.redshieldtoolkit.org/asset/3f64b200-2662-4124-b458-e21cb70e49cc/2026-National-Annual-Report.pdf | verified (round 2) | p. 21 "Holiday Assistance 2,562,029". The new wording ("Angel Tree gifts and holiday meals together") matches the round-2 fix. |

No other source-bearing number changed in this round.

## Drivers
1. `$missing_data_discount` (shared slider; the branch is correctly thin).
2. `$uov_per_daly` (shared slider).
3. `@united_states.food_aid_recipients_consumption_share` (shared judgment, 0.2–0.5), through `recipients_consumption_share`.
4. `counterfactual_adj` (own judgment, 0.35–0.85, anchored on NCCP and the other drives' size). A survey of families turned away by a campaign would improve it most.
5. `@aid_value.inkind_goods_vs_cash` (shared judgment, 0.45–0.9).

The peer position is unchanged: ×0.011 the cause median. As in rounds 1 and 2, the gap comes from the small ln gain per person (gifts against a US household's consumption) and the Foundation's 18% share of the resources behind the gifts. Both are supported by the evidence.
