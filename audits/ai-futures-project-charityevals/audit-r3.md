# Audit: ai-futures-project-charityevals, round 3

Result: 2.074e-5 daly/$ = 0.02074 years of healthy life per 1,000 dollars (range -0.497–0.671 as the page shows it, 28% of draws at or below zero; the model's own ranges jointly -0.0444–0.759); cause median 0.4533 (×0.0458). Verdict: pass.
Model-sha: d3319481182cd074dd76a27c9f5e7a95c542a3c894a0d8b52b8fad32a0ff32bb
Rules: 0.17.0
Scope: round 3, a scoped text verification (sonnet: text only) of round 2's one open medium, the "What drives the result" paragraph of the write-up. The model is unchanged since round 2 (same Model-sha). Programme scope as in rounds 1 and 2.
Preflight: pass (no blocking line). Six low lines as in round 2: five "alone it moves the result" simulation lines (waived) and the stale-simulation line, cleared by a clean `npx tsx scripts/summaries.ts` at merge.
Previous round:
- 1 (medium, write-up "What drives the result" said the harm offsets most of the good and the sides are close in size): resolved. The text now reads "The speed-up harm takes back about two-fifths of that good at the best guesses. Its range is wide, so the sign of the result depends on a few judgments: how much the reach turns into action, and how much the race story pushes the race."

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|

No new high or medium. Checked:
- Share: `speedup_dalys` -110.25 against `outcome_before_alumni` 278.88 is 39.5%, which is about two fifths. `outcome_total` 168.63 = 278.88 - 110.25.
- "Its range is wide, so the sign depends on a few judgments": the tornado agrees. `race_push_multiple` at 10.5 gives -0.0166, `research_uptake_adj` at 0.4 gives -0.0030, `@catastrophe.capabilities_per_dollar_policy` at 3 gives -0.1013, and 28% of draws are at or below zero.
- The write-up makes no comparison with other charities, a median or peers. The paragraph carries no typed figure that can go stale other than the "two-fifths" share, which holds at the defaults; a live row for it would be an optional improvement for the builder (low).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| none | | | Text-only round; no source or number changed since round 2 |

## Drivers
Unchanged from round 2: (1) `@catastrophe.ai_extinction_cut_per_million` (shared estimate), (2) `@catastrophe.capabilities_per_dollar_policy` with `race_push_multiple` (judgments), (3) `@catastrophe.ai_misuse_catastrophe_cut_per_million` (shared estimate), (4) `mobiliser_share` and `research_uptake_adj` (judgments), (5) `ai_catastrophe_chance` (slider). Any measured uptake or push would most improve the model.
