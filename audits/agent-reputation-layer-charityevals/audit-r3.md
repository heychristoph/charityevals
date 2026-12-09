# Audit: agent-reputation-layer-charityevals, round 3
Result: 1.457e-5 daly/$ = 0.0146 years of healthy life per 1,000 dollars (range 0.000–0.187, 21% of draws at or below zero, as audit-model prints them: the page's); cause median not printed by audit-model in this run (unchanged by this round). Verdict: pass.
Model-sha: 1e9e4ed23bf9fd84c689eb3bbe73dab3b63fc9e4b148cf5c5d1ca50b312d7762
Rules: 0.10.0
Scope: unchanged from round 2; this round verifies one change only (never-started weighting of the future-generations term in ai_misuse_value_share; git diff origin/main on the model).
Preflight: pass (one low line: generated/distributions.json out of date, the generic line).
Previous round: round 2 passed with no open high or medium (its four lows are the builder's; its low 1, that the value share used deaths only, is now fixed by this change).

Checked:
- New rows misuse_future_value_per_million (ai_misuse_cost_share × misuse extinction cut × ai_future_per_year) and ai_future_value_per_million (= ai_future_per_million) are marked never_started and read only by ai_misuse_value_share, which applies $never_started_weight where it reads them (INV-25: no row reads the slider; neither new row reads another marked row; ai_future_per_year and ai_future_per_million are unmarked). Their sum matches how ai_future_dalys is built (ai_future_per_million × dollars × discounted years), and the deaths terms use the same value_per_death × dalys_per_death_value bridge as ai_healthy_years (line 1546), so numerator and denominator are in the same unit (DALYs/year/$1M) and share the same discounted-years factor, which cancels.
- No double weighting: ai_future_dalys itself stays the only other marked reader of the future term and feeds the result, not the share; the share is a ratio used only to weight relevance in ai_evidence_adj.
- Values (scratch run of the engine): weight 0%: share 0.9931, relevant share 0.9747, result 0.014574 (unchanged from round 2); weight 100%: share 0.9918, relevant 0.9699, result 0.014741; weight 100% with a 1% discount rate: share 0.9819, relevant 0.9354, result 0.018879. Sensible: the future term pulls the misuse share down slightly because misalignment's extinction cut carries a larger share of the future than of the deaths. The result at defaults is unchanged, as the notes say.
- Labels and explainers: the share's label ("value averted") and explainer match the formula; the two new rows' explainers are accurate.

No new high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up "What drives the result", line 83 | Says "of the deaths averted ... come from the misuse part", but the relevant share now includes the future-generations term when the slider is above 0%. | writeups/agent-reputation-layer-charityevals.md line 83 | Say "of the value kept (deaths, and future generations' years if you count them)". | text |
| 2 | low | presentation | write-up line 92 | Still shows {{row:ai_misuse_value_share}} ("this small part still carries ... of the value before relevance"), the round-2 low 2 not yet fixed. | write-up line 92 | Show {{row:ai_misuse_relevant_value_share}} and drop "before relevance". | text |

## Sources checked
None re-fetched: no sourced number changed this round.

## Drivers
1. ai_catastrophe_chance and the shared misuse catastrophe cut (shared).
2. mobiliser_share and win_years_counted (shared sliders).
3. catastrophe_relevant_share: judgment.
4. uptake_adj: anchored on the nearest registries.
5. misuse_counterfactual: anchored on KnowThat.ai.
