# Audit: open-source-ai-forecaster-charityevals, round 3
Result: 8.332e-5 daly/$ = 0.08332 years of healthy life per 1,000 dollars (range 0.000–0.8582, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3357 (×0.248). Verdict: pass.
Model-sha: 637801cfb9b23898f97b6cc8fdb92cb2031e45868354f543a3b3aa4180abb828
Rules: 0.9.0
Scope: a scoped round-3 check of round 2's medium (N1) and of the changes made for it and for round 2's lows. The only number that changed is `funder_gain_realised`, which went from 0.04/0.12/0.35 to 0.03/0.08/0.30. The rest is text: the row's explainer, the funders' route note, the light-outreach route note, `theoretical.reason`, and the write-up's "What the idea is", "How the impact would happen" and "How this model was checked" sections. No shared fact changed. The result went from 0.110 to 0.0833 (−24%), which matches round 2's estimate of −20% to −25%. At the new defaults the funders' branch is about 64% of the result and the AI branch about 36%. That comes from the tornado's linear ends: 0.0499 at 0.03 and 0.2303 at 0.3 give 0.0299 with the row at zero.
Preflight: pass. One low line: generated/distributions.json is out of date (run `npx tsx scripts/summaries.ts`).
Previous round: N1 resolved. L-a was applied in the model but not in the write-up's table (see the low below). L-b was applied.

- **N1 (resolved).** The "two thirds" clause is gone. The explainer now derives the skill from BTF-3's own numbers: 1 − 0.116/0.25 ≈ 0.54, where 0.116 is Opus 5's binary Brier (resources[1]: "Claude Opus 5 (xhigh) 0.120 (binary 0.116)"). It says the benchmark publishes no base-rate baseline and that the skill is lower against a sub-50% base rate. It shades the skill to about 0.45 for years-ahead questions. The arithmetic holds: 15% to 20% × 0.45 = 6.75% to 9%, so a best guess of 8% fits. The 3% and 30% ends are each tied to a stated scenario. The write-up's funders' line (line 66) and the funders' route note now give the same derivation. The "Round 2" entry under "How this model was checked" states the change correctly: the funders' branch falls by a third (0.12 → 0.08) and the result by about a quarter.
- No new high or medium. The change moves one own-judgment row within the range round 2 proposed. It does not touch the sign, a money row or a shared fact. The text changes are consistent with the model except for the stale figures in the low below, which don't mislead about the result.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L1 | low | presentation | write-up "How the impact would happen" table; routes notes and shares | Some text still gives the composition from before the change. First, the light-outreach row in the write-up's table still says "by a quick estimate a tenth to a third less good per dollar", while the model's route note now says "about a tenth more good per dollar" (L-a was applied in only one place). Second, the policymakers' route note says "the AI branch is about 27% of the modelled value at the defaults (funders about 73%)", and the funders' route note says "about 73% of the modelled value". At the new defaults the split is about 36% to 64%. Third, the rough shares (funders 0.441) and the table header ("the funders' about three fifths") also come from before the change. | writeups/open-source-ai-forecaster-charityevals.md lines 30 and 50; model `routes[0].note`, `routes[4].note` and `routes[4].share`; tornado ends for `funder_gain_realised` | Make the write-up's light-outreach "Why" cell match the route note ("about a tenth less good per dollar on this model's own numbers"). In both route notes, write "about 36% … (funders about 64%)". Then scale the funders' rough share down by a third (0.441 → about 0.29, then renormalise) and restate the header. | 0 |
| L2 | low | mechanical | generated/distributions.json | The preflight's out-of-date simulation line. | preflight | Run `npx tsx scripts/summaries.ts`. | 0 |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `funder_gain_realised` (skill 0.54 = 1 − 0.116/0.25) | https://evals.futuresearch.ai/ | verified (from the model's resource note and round 2's fetch on 2026-12-08, not fetched again) | Opus 5 (xhigh) binary Brier 0.116, pooled 0.120; the page publishes no base-rate baseline, as the explainer now says |

## Drivers
1. `$ai_catastrophe_chance` (shared slider): 0.0063 to 0.83.
2. `@catastrophe.ai_misuse_catastrophe_cut_per_million` (shared estimate): 0.017 to 0.75.
3. `$mobiliser_share` and `$win_years_counted` (shared): 0.014 to 0.28 and 0.018 to 0.25.
4. `ai_counterfactual_adj` (own judgment, 0.03 to 0.3): 0.025 to 0.25. It nets both branches.
5. The funders' chain: `funder_gain_realised` (0.050 to 0.23), the shared choice gain (0.041 to 0.19) and `funder_share_bearing` (0.053 to 0.18). This chain is still about two thirds of the value. The most useful evidence would be how often AI-safety funders' grant write-ups cite outside forecasts (AIRO, Metaculus), plus any measure of forecast skill on questions that resolve years ahead.

Peers: ×0.25 of the cause median, inside the 10× band.

Note for the caller (another model, outside this round's scope): the builder's change notes point out that ai-risk-forecasting-service-charityevals' `funder_gain_realised` (0.2) has no derivation. Its own round 6 already raised this as H1, with the same BTF-3 anchor, so it is being handled in that model's rounds.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
