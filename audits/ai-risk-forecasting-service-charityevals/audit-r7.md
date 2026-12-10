# Audit: ai-risk-forecasting-service-charityevals, round 7
Result: 4.514e-4 daly/$ = 0.4514 years of healthy life per 1,000 dollars (range 0.000–4.101, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 0.2640 (×1.710). Verdict: pass.
Model-sha: 89c697d3088a970100f4c86eba5856ab30d37d629d98b5a46b06ffc4e91f98b5
Rules: 0.9.0
Scope: a scoped verification of the fixes for round 6 (/tmp/fixnotes/ai-risk-forecasting-service-charityevals.md). The programme is unchanged since round 4: five shared years, Brussels, AI questions 85% of the budget, nuclear 5%, policy-facing biological questions 10%, plus the funders' informed-money branch.
Preflight: pass. One low line: generated/distributions.json is out of date (run `npx tsx scripts/summaries.ts`). `npm run check` exits 0 (0.45 years/$1k).
Previous round: H1 (funder_gain_realised unanchored, too high): resolved. M1 (routes, write-up and summary describing the funders' branch as small): resolved.

**H1, resolved.** `funder_gain_realised` is now 0.03/0.1/0.3. Its explainer names two anchors and their product:
- (a) a resolution share of about 0.45 (0.3 to 0.54), from BTF-3's skill of about 0.54 (1 − 0.116/0.25, https://evals.futuresearch.ai/, verified in round 6), shaded for years-ahead and conditional questions;
- (b) an acted share of about 22% (10% to 55%), referenced to the sibling open-source-ai-forecaster's 15% to 20%, a little higher for forecasts of the measures and company decisions in play.

The products check: 0.45 × 0.22 ≈ 0.10, 0.3 × 0.1 = 0.03, 0.54 × 0.55 ≈ 0.30. The explainer states that the row carries the whole shortfall from knowing, and nothing else in the chain cuts for it. That matches the shared fact's note, so the cut is carried once. One consistent way: the sibling uses the same BTF-3 anchor and the same shading (its best is 0.08 because its acted share is 15% to 20%), so the difference between the two models is the stated difference in audience. The tornado's linear ends (0.3115 at 0.03, 0.8511 at 0.3) give 0.2515 at zero, so the funders' branch is 0.200, 44% of the result, as the notes say.

**M1, resolved.**
- **Routes.** Every route share was re-sized. The shares sum to 1.00 and are proportional to the branch shares: each is about 0.66 × the branch, with the alumni route taking the rest. For example, funders 0.291 against 44%, AI 0.218 against 33%, bio 0.079 against 12%, nuclear 0.07 against 11%. The policymakers' stand-in note, the bio note and the funders' note now give the new shares.
- **Write-up.** The route table reads 29% and "about 44% of the result". "Counting each change once" names the funders' grants at about 44%. The theory of change says "choose better". "What drives the result" puts the funders' route first-tier with its three rows, and now says the misuse questions carry "most of the AI branch's value" (AI, bio and nuclear about 56%). A new "Biggest uncertainties" bullet covers the funders' branch. Its "under a third / triples" matches the tornado: the branch is 0.06 at the low and 0.60 at the high, against 0.20 at the best guess.
- **Summary.** It names the funders' branch as the largest, a little under half, and adds the funders' acted share and resolution to the biggest uncertainties.
- **Staff alumni.** The "+32%" is the old +43% of 0.3337 restated against 0.4514 (0.143 / 0.451).

**No new high or medium.** The fixes changed one model-own row and text. No shared fact or slider changed. The new numbers (0.45, 22%) are ranged judgments with named anchors. No row now shades partial knowledge twice. The write-up's "How this model was checked" gained the rewire and round 6 entries (round 6's L1). The confidential-work route now has a share of 0.02 (round 6's L2, in part).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L1 | low | structure | generated | The stored simulation is still out of date (preflight low). The page's range comes from it. | preflight output | Run `npx tsx scripts/summaries.ts`. | none on the point result |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| funder_gain_realised | https://evals.futuresearch.ai/ | verified in round 6, not re-fetched | The cited figures match round 6's fetch: BTF-3 pooled best 0.116, which gives a skill of 1 − 0.116/0.25 ≈ 0.54. The shading to 0.45 and the 22% acted share are labelled judgments. |
| open-source-ai-forecaster `funder_gain_realised` (reference class) | models/catastrophic-risk/open-source-ai-forecaster-charityevals.json | verified | 0.03/0.08/0.3. Same BTF-3 anchor; funders act 15% to 20% of the time. |

## Drivers
1. `ai_catastrophe_chance` (shared slider, judgment): 0.129–3.59.
2. `@catastrophe.ai_misuse_catastrophe_cut_per_million` (shared estimate): 0.165–3.32.
3. `mobiliser_share`, `win_years_counted`, `missing_data_discount` (shared judgments).
4. `@catastrophe.forecast_grant_choice_gain` (shared judgment, borrowed from the animal value-of-information runs): 0.292–0.851.
5. The funders' own rows: `funder_gain_realised` 0.312–0.851 (now anchored), `funder_share_bearing` 0.351–0.751 (judgment, no reference class).

What would most improve the model is a reference class for `funder_share_bearing`. For example, code a sample of 2025 Coefficient Giving and SFF grants by whether the choice turned on a forecastable question, as the misuse share's fact was coded.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
