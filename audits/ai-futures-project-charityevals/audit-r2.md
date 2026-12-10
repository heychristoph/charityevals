# Audit: ai-futures-project-charityevals, round 2

Result: 2.074e-5 daly/$ = 0.02074 years of healthy life per 1,000 dollars (range -0.497–0.671 as the page shows it, 28% of draws at or below zero; the model's own ranges jointly -0.0444–0.759); cause median 0.4533 (×0.0458). Verdict: fix needed (one new medium; every round-1 high and medium resolved).
Model-sha: d3319481182cd074dd76a27c9f5e7a95c542a3c894a0d8b52b8fad32a0ff32bb
Rules: 0.17.0
Scope: round 2, a scoped verification (strongest model: the fixes touched top-5 drivers, the sign and the money rows). It covers round 1's four highs and four mediums, the changes made for them, and any new high or medium those changes introduced. The model and write-up were read in full where the fixes touched them, and facts/next_dollar.json `ai_futures_project` was read in full. The programme scope is unchanged from round 1: one programme (scenario forecasting), 2024 from the Form 990 plus 2025 as a ranged judgment. Cost is now $2,032,139 in 2025 dollars.
Preflight: pass (no blocking line). Six low lines: the five "alone it moves the result" simulation lines (a net near zero by construction, waived in round 1) and "generated/distributions.json ... simulation is out of date". This audit ran `npx tsx scripts/summaries.ts` to completion (exit 0), but preflight still reports the simulation stale. Other agents' concurrent runs and model edits write the same generated files, so a fresh run at merge clears this low. The page renders `{{low}}`/`{{high}}` from the stored simulation, and the figures above are audit-model's fresh simulation of the current model.
Previous round:
- 1 (high, no simulation): resolved. A simulation exists, preflight has no blocking line, and the range renders. A stale-simulation low remains until a clean run at merge.
- 2 (high, `years_of_impact`): resolved. The row now reads `@reform_speedup.other` (5), and its explainer cites 2.9.
- 3 (high, `race_push_multiple`): resolved. The value is 2.8 (0.7–10.5), which is 4 × the 0.7 of `ai_counterfactual_adj`, with the Situational Awareness quote. `speedup_dalys`'s explainer now says the push is net of substitutes.
- 4 (high, CPI): resolved. The model adds `cpi_2024_to_2025` = `@cpi.usa_2025 / @cpi.usa_2024`, and the 2024 rows in 2025 dollars feed `total_expenses` and `program_expenses`. The labels say "in 2025 dollars".
- 5 (medium, typed 5): resolved. The write-up now has `{{row:years_of_impact}}`.
- 6 (medium, attribution): resolved. The value is 0.90 (0.80–0.97). Others' inputs are about $0.23M against about $2.03M: 2.03 / 2.26 = 0.90. The players, as the audience, are excluded under Convention 2.
- 7 (medium, uptake anchor): resolved. One numbered reach anchor sets both rows: World Bank WP 6851, quote verified. Reach among decision makers is about 3× (1.5–6). Uptake is 3 × 0.45 = 1.3, and push is 3 × 1.33 × 0.7 = 2.8. The explainer says why push takes no conversion cut. "Undocumented" is gone as a reason, and missing_data_adj carries it.
- 8 (medium, next dollar): resolved. Both SFF rounds are in the note (the 2026 figure was re-fetched and verified). Room is 0.5 (0.3–0.8), and use's low end is the band floor of 0.4. The result is 0.25 (0.10–0.67).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | write-up, "What drives the result" | The text is left behind by finding 3's fix (common-misses 4). The write-up says "Most of that good is then offset by the speed-up harm" and "both sides are large and close in size". After the push was netted of substitutes, the speed-up harm is 110 healthy years against 279 of good: 40%, not most. A donor reads it as a harm that nearly cancels the good. It was true at round 1 (98 of 164, 60%). | Rows at the defaults (engine `compute`): `outcome_before_alumni` 278.9, `speedup_dalys` -110.3, `outcome_total` 168.6. | Replace the two sentences with: "At the best guesses the speed-up harm then takes away about two fifths of that good. Both sides are uncertain enough that the sign of the result depends on a few judgments: how much the reach turns into action, and how much the race story pushes the race." Alternatively, render the share live from a row (`-speedup_dalys / outcome_before_alumni`) so it cannot go stale again. | None |

No other new high or medium. Checked:
- `race_push_multiple`'s range ends: 0.7 = 1 × 0.7, and 10.5 = 15 × 0.7.
- `research_uptake_adj`'s ends: 0.4 ≈ 1.5 × 0.27, and 2.5 ≈ 6 × 0.42.
- The write-up's uncertainty claims match the tornado. At uptake 0.4 the result is -0.0030, below zero. At 2.5 it is 0.0524, more than double. At push 10.5 it is -0.0166, below zero.
- `staff_cost_share` 0.674 now reads `fy2024_staff_pay` in 2025 dollars.
- The charity record's `spending` is 2025 alone ($1,699,356).
- The `routes` list passes preflight.
- The summary and write-up make no comparison with other charities or a median.

## Sources checked

| Row | URL | Status | Note |
|---|---|---|---|
| `research_uptake_adj`, `race_push_multiple` | https://documents1.worldbank.org/curated/en/387501468322733597/pdf/WPS6851.pdf | verified | Abstract: "About 13 percent of policy reports were downloaded at least 250 times while more than 31 percent of policy reports are never downloaded." |
| `@next_dollar.ai_futures_project` | https://survivalandflourishing.fund/2026/recommendations | verified | "AI Futures Project Main: $989,000 Freedom: $136,000 Fairness: $11,000 Mean: $168,000 $1,305,000 ... Jaan Tallinn & Dustin Moskovitz". |
| `race_push_multiple` | https://www.lesswrong.com/posts/g5hWKtSYP3pq7urcw/se-gyges-response-to-ai-2027 | verified in round 1 | The Situational Awareness quote now used in the explainer is the one round 1 quoted. |
| `fy2024_*`, `cpi_2024_to_2025` | IRS 990 XML (round 1); facts/cpi.json | verified in round 1; shared facts | 2024's staff pay of 184,661 = 154,439 + 17,416 + 12,806 (round 1's read of Part IX). |

## Drivers

1. `@catastrophe.ai_extinction_cut_per_million` (shared estimate): -0.0026 to 0.254.
2. `@catastrophe.capabilities_per_dollar_policy` (shared judgment) × `race_push_multiple` (own judgment, 2.8, now anchored and net of substitutes): 0.0334 to -0.1013, and 0.0309 to -0.0166.
3. `@catastrophe.ai_misuse_catastrophe_cut_per_million` (shared estimate): 0.0315 to -0.0871.
4. `mobiliser_share` (slider) and `research_uptake_adj` (own judgment, 1.3, anchored on WP 6851): -0.0078 to 0.1008, and -0.0030 to 0.0524.
5. `ai_catastrophe_chance` (slider): 0.0016 to 0.207.

Both own judgments now rest on one numbered reach comparison, with the substitutes netted on both sides. What would most improve the model is any measured uptake or push, for example decision makers' survey responses on AI 2027. The gap to peers (×0.046 of the cause median) is explained, as in round 1, by the speed-up harm (40% of the good) and the next dollar at 0.25. No further finding.
