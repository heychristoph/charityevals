# Audit: ai-grant-evaluator-charityevals, round 5 (scoped verification of round 4)
Result: 1.794e-4 uov/$ = 0.003514 years of healthy life per 1,000 dollars (range 2.408e-4–0.02380, 0% of draws at or below zero, as audit-model prints them: the page's). This is down from 0.008477, −59%. Verdict: pass (no open high or medium).
Model-sha: aa20805229799d2d1d49b2056b80ff55e98a24119c764545e41f67e858683000
Rules: 0.9.0
Scope: round 4's one medium, the changes made for it, and any new high or medium those changes introduced. The changes include two shared facts in facts/meta.json: `meta.grant_evaluator_market_meta`, renamed from `_other`, and `meta.grant_evaluator_market_gcr`. They also include the new INV-12 waiver in src/engine/normalization-waivers.json. Lows are not re-opened.
Preflight: pass (one low: "simulation out of date"). `npm run check`: every model is valid. It exits 1 only on generated/browser-models.json being out of date, with the first difference in another idea model (concurrent builders). Not blocking here.

Previous round:
1. medium, the "other" slice valued at GiveWell's Top Charities: **resolved**.
   - **The facts.** `meta.grant_evaluator_market_other` is gone, and nothing outside the audits refers to it. It is replaced by `meta.grant_evaluator_market_meta`: $2M (1–5M), the EA Infrastructure Fund alone. The source and quote are verified (the March 2024 payout report: 9.5 months, $1,697,882 recommended, $1,386,854 paid out). Manifund's money moved into `meta.grant_evaluator_market_gcr`, now $104M (62–255M). Its note quotes Manifund's about page, also verified ("536 projects funded", "$18.2M to projects", "$5.57M through regrantors"). The "about three quarters AI safety" share is labelled as judgment. There is no global-health slice, and the reason is stated.
   - **Who reads them.** Only this model reads the two facts (grep of models/src/scripts). The change moves no other model.
   - **The value rows.** `value_destinations` values the meta slice at the Giving What We Can high-impact mix. It is the same mix and the same form as charityevals-charityevals' `value_destinations`, the site's way for cross-cause meta money. `prior_dollar_value` mirrors the weights, using `#cause:global-health` for the global-health part as charityevals-charityevals' prior does.
   - **The text.** The summary, gaps, Effect and "What drives the result" all say catastrophic risk carries most of the value. They also say the meta slice adds "about a fifth". A scratch run confirms this: with the meta slice's value set to 0, the result is 0.002863, i.e. the slice gives 18.5% of the result. At `#cause:catastrophic-risk` the result is 0.002920. The old Top Charities stand-in and the $12M figure are gone from the model and write-up.
   - **The INV-12 waiver** ("ai-grant-evaluator-charityevals prior_dollar_value formula") is a checked false positive. `causeSplitShares`/`priorDollarValueMix` (src/engine/invariants.ts ~1016–1021) only recognise a flat split of one `@meta` key per cause. The nested formula is exactly the flat mix rule applied with effective cause weights: meta × GWWC shares + the animals and gcr slices, each cause at `#cause:x`, in the same shares as `value_destinations`. So the rule's intent holds, and the waiver's reason says so. It is acceptable as a waiver. A tidier long-term fix would be for the checker to accept nested `@meta` weights (an engine change, not this model's).

New findings from the changes: none high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | fact `meta.grant_evaluator_market_gcr` (note, explainer) | "Since early 2023" for Manifund's $18.2M (used to get about $4.5M a year) is not on the about page fetched. The page gives totals with no start date. | https://manifund.org/about (verified totals only) | Cite the start date from Manifund's finances page or launch post, or say "since its launch". | under 1% (Manifund is about $4M of $104M) |
| 2 | low | normalization | src/engine/invariants.ts INV-12 prior-mix check | The waiver covers a checker limit: a nested `@meta` mix can't be matched. | waiver text; `causeSplitShares` | Optional: teach `causeSplitShares` to expand a nested `@meta` mix into effective cause weights, then drop the waiver. | none |

Scratch runs (copies in /tmp/r5grant, model untouched): base 0.003514; meta slice valued at `#cause:catastrophic-risk` 0.002920; meta slice's value at 0 (its money still in the denominator) 0.002863.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| meta.grant_evaluator_market_meta | https://funds.effectivealtruism.org/payouts/march-2024-ea-infrastructure-fund-grant-recommendations | verified | "from June 16th 2023 to March 31st 2024 (9.5 months)", "Total funding recommended: $1,697,882", "Total funding paid out: $1,386,854" |
| meta.grant_evaluator_market_gcr (Manifund note) | https://manifund.org/about | verified | "536 projects funded", "$18.2M to projects", "$5.57M through regrantors"; start date not on the page (low 1) |
| meta.grant_evaluator_market_gcr (SFF) | https://survivalandflourishing.fund/ | verified in round 4 | $34.92MM (2025), $63.64MM (2026 main round) |

## Drivers
Tornado: `mobiliser_share` (shared), `missing_data_discount` (shared), `ai_catastrophe_chance` (shared, through the catastrophic-risk value), `adoption_share`, `win_years_counted`, `decision_gain_share`, `small_fund_counterfactual_adj`, `@meta.grant_evaluator_market_gcr` (0.0024–0.0077), `applicant_time_saved_share`, `decision_changed_share`. About nine tenths of the scored money is catastrophic-risk money. Round 4's low 4, the model's filing under global health, remains the owner's decision.

Memory: not used.
