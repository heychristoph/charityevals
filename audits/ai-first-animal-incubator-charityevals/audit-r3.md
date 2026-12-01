# Audit: ai-first-animal-incubator-charityevals, round 3 (scoped verification)

Result: 7.854e-7 uov/$ = 3.415e-4 years of healthy life per 1,000 dollars (range 7.575e-5–0.001419, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 2.199e-4 (×1.553). r2: 3.415e-4 (range 6.640e-5–0.001636); best estimate unchanged, range narrowed by the engine fix. Verdict: **pass** (0 high, 0 medium).
Model-sha: 011d53428f43af6cb4f643cb9b5b79553f8f71c54c8154c1a202f976873eb9a8
Rules: 0.5.12
Scope: unchanged from r1 and r2 (an idea with no accounts: a London incubator's first five years, its whole programme; seed grants outside the budget, as in the Ambitious Impact (AIM) model). This round checks only what changed since r2: commit 9e92aae5 (the Humlum and Vestergaard quote, r2 low #2) and commit 58fbf1ed (the engine fix for r2 medium #1: `plan()` in src/engine/montecarlo.ts honours a fact's `drawn_with`; a test in montecarlo.test.ts; landed with scripts/rule-change.ts as rules 0.5.12, log inventory/rule-changes/fact-drawn-with.md; the write-up's "How this model was checked" notes round 2).
Preflight: pass (preflight-r3.txt; re-run on HEAD: the same two lows, generated/distributions.json and usage.json stale, run `npx tsx scripts/summaries.ts`). `rules-version.ts --check`: "rules 0.5.12: current". Outside this audit's scope, as in r2: `preflight.ts ambitious-impact-charityevals` still prints its one blocking line, "no gaps list" (the 0.5.10 rule wave, not this change).
Previous round (r2): #1 medium (fact-level `drawn_with` ignored by the engine): **resolved**. r1 #1–#4 mediums: resolved in r2, untouched since. Lows: #2 (quote not verbatim) fixed; #3 (stale generated/) still open, the builder's.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated/ | r2 low #3, still open: the stored simulation and usage are stale (preflight lows). | preflight on HEAD | Run `npx tsx scripts/summaries.ts` and commit generated/ with the commit that closes the audit. | none |
| 2 | low | presentation | inventory/rule-changes/fact-drawn-with.md | "Applied by" names a script in the session scratchpad (`/tmp/claude-0/…/fact_drawn_with.py`), which is not in the repo, so the log can't be replayed from it. The change itself is fully in the commit (montecarlo.ts, the test). | `git show 58fbf1ed` | Replace the path with "commit 58fbf1ed (src/engine/montecarlo.ts `plan()`, montecarlo.test.ts)". | none |
| 3 | low | structure | facts/*.json `drawn_with` | Nothing checks that a fact's `drawn_with` names a fact of its own file. A typo would give a one-member draw group, the old independent draw, silently. Not introduced by this change (a row's `drawn_with` is not checked either), and all three facts that declare one name an existing fact (`overdose_share_15_49_usa`, `daly_rate_women_15_49_eastern_ssa`, `aim_lifetime_vs_to_date`; one match each). | `grep -rn drawn_with src`: only montecarlo.ts and schema.ts | Add an invariant in src/engine/invariants.ts: a fact's `drawn_with` names a row id in the same facts file (and a row's, a row of its model). | none |

**r2 #1, resolved: the engine change is correct and minimal.** The diff touches only `plan()` (+10 lines, 1 changed) and adds one test. After the row loop, each kept fact driver whose fact has `drawn_with` joins `@<file>.<id>` with `@<file>.<drawn_with>` in the same union-find as rows and series. The file prefix is `d.id.slice(0, d.id.length - f.id.length)`, where `d.id` is the fact's key `<file>.<row id>` and `f.id` the row id (src/engine/model.ts line 102 builds the key that way), so the prefix is `<file>.` even if an id held a dot. That is sturdier than r2's `lastIndexOf(".")`, with the same result here. In the spec loop the fact branch now takes `group: draw:<root>` exactly as the row branch does, so the two facts share one z per draw. Fact keys start with `@` and row ids never do, so no group name can collide with a row group. If the partner isn't drawn (pruned at the 99.9% contribution cut, or a point), the fact sits in a one-member group: one z, the same as an independent draw, which is what the three other models show. Tests: montecarlo.test.ts 10/10. The new test checks both sides: the linked ratio `@f.b / @f.a` is 1 at the 5th and 95th percentiles, and the unlinked one spreads more than 2×. The whole engine suite: 704/705. The one failure is audit-receipts.test.ts asking that this model's latest round pass, which this round answers.

**Ranges, measured** (audit-model on HEAD, and on a scratch worktree at HEAD with montecarlo.ts from 58fbf1ed^):

| model | best estimate before → after | range before | range after |
|---|---|---|---|
| ambitious-impact-charityevals | 5.678 → 5.678 | 2.733 – 13.86 | **2.934 – 13.22** (its audited range, restored) |
| ai-first-animal-incubator-charityevals | 3.415e-4 → 3.415e-4 | 6.640e-5 – 0.001636 | 7.575e-5 – 0.001419 (r2's prediction, exactly) |
| drug-policy-alliance-charityevals | -0.001291 → -0.001291 | -0.003887 – 5.520e-4 (78% ≤ 0) | unchanged |
| novah-charityevals | 0.05777 → 0.05777 | 0.007348 – 0.2832 | unchanged |
| vawg-community-activists-aim | 1.127 → 1.127 | 0.8017 – 1.834 | unchanged |

Why the three are unchanged (checked with `sampleDraws`, not inferred): each reads both facts of its pair, but at most one of them is a kept driver. In drug-policy-alliance neither overdose share is drawn. In novah only `daly_rate_women_15_49_eastern_ssa` is drawn, in vawg only `death_rate_women_15_49_eastern_ssa`. In both AIM models both AIM facts are drawn, and the correlation of their draws went from 0.02 (AIM) and −0.01 (this model) to 0.98 in both. It is below 1 only because the two have different shapes on one z. The audit-r18 re-stamp of the AIM model ("values unchanged … headline unchanged") is now true of its range as well. The rule-change log's tables match these measurements. 0.5.12 is a patch: no headline moved.

**r2 #2 (low), fixed.** `savings_to_reach_share`'s quote is now r2's verified sentence word for word ("the vast majority (80%) of chatbot users say redirect time savings from AI chatbots to other job tasks. By contrast, fewer than 10% report taking additional breaks or leisure"). The title cites BFI WP 2025-56, Appendix E, Table E.7. The commit changes nothing else (2 lines).

**New highs or mediums from the changes:** none. The best estimate is unchanged, so the gap with peers is still ×1.55 the cause median. The write-up's added paragraph says what changed and states no number that could go stale.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `savings_to_reach_share` | https://bfi.uchicago.edu/working-papers/large-language-models-small-labor-market-effects (BFI_WP_2025-56-4.pdf) | verified in r2 | The committed quote equals the Appendix E, Table E.7 sentence r2 found in the PDF, character for character |
| (r2 #1) | src/engine/montecarlo.ts, src/engine/model.ts | read | fact key `<file>.<id>` (model.ts:102); new join and group in `plan()` |

## Drivers
Unchanged from r2. The shared settings come first (`$mobiliser_share`, `$missing_data_discount`, the chicken-to-person weight, `$win_years_counted`, SADs per healthy year). Then `founding_counterfactual_share` (0.25–0.8), `@meta.aim_lifetime_vs_to_date` (1.5–5, now drawn with the projected midpoint, as its explainer says), `animal_vs_average_fundraising` (0.4–1.2) and `ai_output_quality` (0.5–1.2). What would most improve the model: measure animal charities' fundraising within AIM's own record. That means summing Coefficient Giving and ACE Movement Grants grants to AIM's animal charities, against the all-cause average, in place of one charity's Form 990s.
