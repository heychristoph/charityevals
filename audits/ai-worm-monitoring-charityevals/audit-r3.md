# Audit: ai-worm-monitoring-charityevals, round 3
Result: 6.246e-5 daly/$ = 0.0625 years of healthy life per 1,000 dollars (range 0.000–0.826, 21% of draws at or below zero, as audit-model prints them: the page's); cause median 0.336 (×0.19). Verdict: pass.
Model-sha: a031571a0be5287983933941df7bc81d27713de526a223b0177c215f1b1a27c3
Rules: 0.9.0
Scope: unchanged from rounds 1 and 2 (idea model of honeypot agents on public agent platforms). Round 3 verifies one change: the never-started weighting in the AI value share (`git diff origin/main -- models/`, builder notes /tmp/fixnotes/ns-fix.md).
Preflight: pass. Its only line is a low: the simulation is out of date (`npx tsx scripts/summaries.ts`).
Previous round: round 2 had no open high or medium. Its lows (#1 `p_worms_in_wild` not `single_event`, #2 stale simulation) are still open and don't reopen the round.

The change in this model: two new rows, `misuse_future_value_per_million` (`ai_misuse_cost_share * @catastrophe.ai_misuse_extinction_cut_per_million * ai_future_per_year`) and `ai_future_value_per_million` (`ai_future_per_million`), both `never_started`. `ai_misuse_value_share` is now (misuse deaths × `value_per_death` × `dalys_per_death_value` + misuse future) / (all AI deaths × the same + all AI future). Only this one row reads them.

Checks:

- **Formulas.** The misuse future row is the misuse term of `ai_future_per_million`. `ai_future_per_million` is the cost-share blend of the two cuts times `ai_future_per_year`. So numerator and denominator are on the same basis, and the numerator is part of the denominator. The deaths term is in healthy years through `value_per_death × dalys_per_death_value`, as the model's other deaths rows are. Both future rows are read by a row on the path to the output (`ai_misuse_value_share` feeds `ai_evidence_adj`, `ai_counterfactual_adj` and `ai_attribution_share_shared`). No row reads `$never_started_weight` itself. Preflight, which runs INV-25, passes.
- **No double weighting.** `ai_future_per_year` and `ai_future_per_million` are not marked. The weight is applied once to each new row, where `ai_misuse_value_share` reads it. The existing `ai_future_dalys` row is a separate `never_started` row on the benefit path. It does not feed the share.
- **Weight at 0, 50% and 100%** (scratch evaluation of the library with `never_started_weight` set): the headline is 0.06246, 0.06274 and 0.06302. The misuse value share is 99.16%, 99.08% and 98.99%. At 0 the future terms vanish, so the share equals the old deaths-only share (the result is unchanged at 0.0625, as the notes say). At 100% the share falls a little, because the future tail is a bit less misuse-heavy than the deaths. The same check on agent-reputation-layer and ai-risk-insurance-data gave 0.01457 / 0.01466 / 0.01474 and 0.003614 / 0.003662 / 0.003710, with misuse shares 99.3% to 99.2% and 89.3% to 87.5%. All are sensible and monotone.
- **Labels and explainers.** The label "Share of the value averted that comes from the misuse part" and the explainer (deaths in healthy years plus future generations' years times the weight on lives that never start) say what the formula does. The two new rows' labels and explainers are accurate and say the weight defaults to 0%. The explainer's "Nearly all of the value is in the misuse part" still holds at 99%.

No new high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | simulation | `p_worms_in_wild` | Still not marked `single_event` (round 2's low #1): the chance that worms spread in the wild at all is one event, not a share of many. | Round 2's scratch copy: range 0.000–0.883, 18% of draws at or below zero. | Add `"single_event": true`, then rerun `npx tsx scripts/summaries.ts`. | 0% at the best guess |
| 2 | low | presentation | (generated) | The simulation is out of date (preflight low). | Preflight this round. | Run `npx tsx scripts/summaries.ts` after the last edit. | 0% |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | | | No source or number changed this round. The change is a formula and its label and explainer. |

## Drivers
Unchanged from round 2. The top inputs are `catastrophe_relevant_share` (judgment, anchored on the sibling model's row), `misuse_counterfactual` (judgment), `p_worms_in_wild` (judgment, anchored on the OpenAI report), and the shared sliders `ai_catastrophe_chance` and `@catastrophe.ai_misuse_catastrophe_cut_per_million`. The new rows add no driver at the default weight; at 100% they move the result by +0.9%.
