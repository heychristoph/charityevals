# Audit: world-food-programme-charityevals-systems, round 3
Result: 2.010e-5 uov/$ = 0.008741 years of healthy life per 1,000 dollars (range 0.001469–0.03080, 2% of draws at or below zero, as audit-model prints them: the page's); cause median 0.9356 (×0.0093). Verdict: pass (no high or medium open; two lows).
Model-sha: d501218bd9f2e5b43132cc3f9d6774a8210ae4db76cb70cd855278cda99269ba
Rules: 0.5.1
Scope: unchanged from round 2 (WFP's capacity strengthening in 2025, `program_spend` = the `capacity-strengthening` line, USD 819,853,675). `git diff b83f3013 e3de4fe2` touches no cost or reach row.
Preflight: pass (no blocking line). One low: generated/distributions.json out of date. audit-model: `spread` is now **low** ("the summary says so"); far-below is a medium of audit-model, but round 2 traced it row by row, and the diff changes none of those rows, so it is not a finding. Invariants clean. `scripts/story.ts --check`: the story holds.
Previous round: #1 (medium) **resolved**. Lows #2–#5 addressed (below).

Scoped verification (round 3: round 2's medium and the changes made for it, plus any new high or medium they introduced):

- **r2 #1 resolved.** The summary now ends "The result is mostly uncertainty: it rests on several judgments multiplied together, none measured." audit-model's `spread` check now reads "[LOW] … span 1061× (joint low to high); the summary says so". The sentence is accurate: the judgment share of uncertainty is 96%, and every own input on the path is a judgment or WFP's own unaudited count. It makes no comparison with other charities.
- **Changes for the lows.** (#2) The 2024-to-2025 clause is gone from `evidence_adj`, which stays at 0.75 on the undefined indicator, but the edit left a stray comma (low #1 below). (#3) The story now writes `{counterfactual_adj|%}`, a format docs/story.md allows ("`|%` a share"), and `story.ts --check` holds. (#4) `years_of_impact` and `discounted_years` are kept. They are policy-research-meta template rows (templates/policy-research-meta.json), so keeping them as context is the alternative round 2 allowed. (#5) The three `ue_*` high ends are narrowed to 0.3, as round 2 offered. The page's range moves from 0.001458–0.03153 to 0.001469–0.03080, and the point is unchanged.
- **New high or medium from the changes:** none. The result is unchanged (0.008741), as the builder says.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `evidence_adj` | The explainer reads "… no published definition, country list or method,. That the value …", a leftover comma from deleting the 2024-to-2025 clause. | Explainer. | Delete the comma before the full stop. | None |
| 2 | low | presentation | generated/distributions.json | Preflight: the simulation is out of date. | Preflight r3. | Run `npx tsx scripts/summaries.ts`. | None |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (no source changed) | — | verified in rounds 1–2 | The diff changes only the summary, the story, one explainer and three judged ranges. |

## Drivers
1. `$mobiliser_share` (shared slider): 0.0015–0.029.
2. `$missing_data_discount` (shared slider): 0.0017–0.017. It is correctly applied, since nothing is measured.
3. `pub_displaced_share` (judgment anchored on Lu 2010): 0.013–0.0022.
4. `counterfactual_adj` (judgment anchored on WFP's 2025 evaluation synthesis): 0.0035–0.017.
5. `attribution_share_shared` (judgment): 0.0044–0.013.

What would most improve the model is still WFP's definition of the mobilised-resources indicator, with its country list: who paid, what is new, and what passes through WFP. It would set both `pub_via_wfp_share` and the counterfactual.

Re-stamped (2 Dec 2026), rule value-mix: Multiples of cash split by what they buy, 1 at the defaults (docs/normalization.md 2.27). Mechanical: headline 0.008741 → 0.008741 (−4.4e-14%), against 6b6868f4.
