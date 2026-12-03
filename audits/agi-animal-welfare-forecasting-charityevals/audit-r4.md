# Audit: agi-animal-welfare-forecasting-charityevals, round 4
Result: 1.786e-6 uov/$ = 3.497e-5 years of healthy life per 1,000 dollars (range 3.731e-6–2.095e-4, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 1.676e-4 (×0.209). Verdict: fix needed.
Model-sha: 9499a2c3e297a297eca5f228ffa0bfb2bb1ede486295f05324bb2442de2efc18
Rules: 0.7.1
Scope: an audit of the parts changed after the steelman route audit, plus the route audit itself. Changed parts: two new side-effect shares on the spending changed, `new_money_side_effect` (new money for animal work from AI-safety and longtermist funders, 0.2, 0 to 1) and `wild_animal_funders_side_effect` (0.04, 0 to 0.15); `moved_value` now multiplies by both; the explainers of `careers_changed` (careers now a sized route left out) and `evidence_adj` (now "net of wrong-way shifts"); `routes` (new); `gaps`; summary and write-up. The programme, budget and moved-money chain are unchanged (rounds 1–3 passed them). The headline moved 2.871e-5 → 3.497e-5 (+22%: the two new shares).
Preflight: pass (run for this round, no blocking line). Lows: one route without a `share`; generated/distributions.json out of date (run `npx tsx scripts/summaries.ts`).
Previous round (r3): pass, with no open high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | normalization | `new_money_side_effect`; `moved_value`; routes "New money for animal work from AI-safety and longtermist funders"; write-up "Counting each change once" | Money moving between causes is valued as a gain only (common-misses 2; normalization.md 2.8). The route counts AI-safety and longtermist funders' gifts to animal work as new money "at the full value of where it goes (s × V)". These funders have budgets, so most of such a gift is shifted from their own cause, and the shared rule values shifted money only for the gain over where it would have gone. That is an ordinary charity of the funders' cause (moved-money.ts: "for one whose money goes to several causes, each cause's in its own mix"). An ordinary catastrophic-risk charity is worth about 70× an animal-welfare dollar at the defaults, so the route is a large harm, not +20%. The explainer's "about 3.4 times a shifted dollar" compares the gross value with a shifted dollar after the evidence and missing-data steps. Before those steps, new and shifted animal dollars differ by 3%. | Scratch run on a copy of the model: `prior = @meta.prior_vs_cash * #givedirectly / #cause:global-health * #cause:catastrophic-risk` = 0.00178 uov/$ against `moved_dollar_value` 2.57e-5. With $150,000 at the shared `@meta.new_money_share` (0.5), `mobiliser_share` and the missing-data and success steps, the route is −19.4 uov against the model's +3.09. The result becomes −1.489e-4 years per $1,000. It stays negative unless over about 90% of the money is new. | Value the route with the shared moved-money rows, as a signed term outside the `(1 + …)` side-effect multiplier: amount × `mobiliser_share` × (`@meta.new_money_share` × V + (1 − `@meta.new_money_share`) × (V − prior_cr)) × the missing-data and success steps, with prior_cr as above and the amount a ranged judgment ($150,000, 0 to $1M). A judged new share other than the shared 0.5 needs a source. Update the summary ("smaller side effects for new money …"), the routes table, `gaps` and the write-up's "Counting each change once" to the new sign. | sign change: 3.497e-5 → −1.489e-4 |
| 2 | medium | missing-route | `routes` | The reverse flow is not listed. Scenarios saying AGI decides animals' future may move some animal funders' and donors' money to general AI-safety or AI-governance work. By the same rule this is a large gain: a shifted dollar into a catastrophic-risk destination is worth about 0.018 uov at `mobiliser_share`, about 2,400× an animal dollar's gain. The source's own mention of AI 2027 and the existential-risk scenario review makes the route plausible, and the lenses' "funders" asks for it. | Quick estimate: x% of `informed_money` ($1.27M) moved, at (#cause:catastrophic-risk ≈ 0.060 uov/$ − the animal prior) × 0.3, × the evidence, missing-data and success steps. That is +18% of the result at x = 0.01% and +18× at x = 1%: over a fifth at about 0.014%. | Add the route with a judged share of the changed spending (best guess with its range and an anchor, for example the animal funders that also fund AI safety), valued by the shared moved-money rows with destination #cause:catastrophic-risk and the animal prior. Model it as a branch if the share puts it at a fifth or more. Size it beside finding 1 so the cross-cause flows are counted both ways. | +18% at 0.01%; more above |
| 3 | low | presentation | `wild_animal_funders_side_effect` | The pool is described as "about a tenth" of the farmed movement's, with no anchor. Wild-animal destinations are read at the animal-welfare cause's value, not wild-animal work's. | explainer | Cite the wild-animal pool (e.g. Wild Animal Initiative's budget against the Stray Dog Institute total). Name the destination value used. | none |
| 4 | low | presentation | routes "Path-dependent long-run decisions" | No `share` (preflight). | preflight | Give a share or "unsized, because …". | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| idea | https://www.sentientfutures.ai/residency/ | verified | Slug forecast-agi-outcomes: "Scope and write a scenario report, working with outside forecasters"; "Run wargames and targeted forecasts …"; "Space governance is one speculative but path-dependent area". |
| `new_money_side_effect` | (judgment, "no anchor") | — | $150,000 over five years. The value rule is finding 1. |
| `evidence_adj` (explainer change only) | https://ssrn.com/abstract=4377599 | verified (round 1) | Value unchanged; the added sentence on wrong-way shifts is arithmetic: at 0.6, three in four right with a wrong one losing half gives 0.75 − 0.25 × 0.5 = 0.625. |
| `careers_changed` (explainer) | https://www.sentientfutures.ai/residency/ | verified (residency figure) | The page says "16 residents chosen from over 130 applications" (summer 2026 cohort); the 2025 wargame's 19 leaders come from the sources checked in round 1, not this page. |

## Routes
My list, made from the source page and the lenses before reading `routes`.

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Movement funders and leaders shift spending to strategies robust across AGI scenarios | ~70% | yes | modelled |
| Groups prepare responses before pivotal decisions; scenarios read by labs and policymakers | ~7% | yes | catch-all, holds |
| AI-safety and longtermist funders give to animal work | at the shared rule a large harm (about −4× the current result) | yes, as a gain | **wrong sign** (finding 1) |
| Animal funders move money to general AI-safety work | +18% at 0.01% of the changed spending | no | **missed** (finding 2) |
| Wild-animal funders informed | ~3% | yes | catch-all (finding 3) |
| Careers into AI × animals work | ~+10% | yes | left-out, holds (under a fifth, no anchor) |
| Space governance and other path-dependent decisions | unsized | yes | left-out (finding 4) |
| Use after year five | excluded by I1 | yes | ruled out, holds |
| Harm: wrong forecasts move money to worse work | inside `evidence_adj` (net) | yes | ruled out as separate, holds (one question, one row) |
| Harm: demoralising scenarios, leaders' time | ~−1% | yes | catch-all, holds |
| Harm: information hazards (scenarios of AI-intensified farming read by industry) | negligible (industry has its own forecasts) | no | missed, negligible |
| Version: forecasting tournament only | smaller; exists already | yes | ruled out, holds |
| Version: report for labs and policymakers | the same change other ideas count | yes | ruled out, holds |

Counted twice: the new-money route excludes the movement's own pool, so it is not the shifted money counted again; its fault is the value, not a double count. The steelman added side-effect shares rather than raising parameters, but it valued one of them by a rule that holds only within a cause.

## Drivers
1. `$mobiliser_share` (shared). 2. `$missing_data_discount` (shared). 3. `$chicken_vs_person` (shared, through the live animal portfolio). 4. `share_changed` (judgment with named evidence). 5. `$win_years_counted` (shared); then `share_informed` (anchored on Stray Dog Institute's concentration data and the 2025 wargame) and `evidence_adj` (Tetlock et al.). After finding 1, the cross-cause flows (findings 1 and 2) would drive the result and its sign. What would most improve the model is a sourced split of new against shifted money for outside funders.

Peers (audit only): ×0.209 the cause median, inside 10×. Finding 1 turns it negative.

Sanity check of the page: 0% of draws at or below zero fits the money-moved form of the success step (a failing meta charity still moves some money). After finding 1, a donor would see a negative figure driven by a side effect. The summary must then say why: money drawn from AI-safety funders would have done more where it was.

## Preflight output (`npx tsx scripts/preflight.ts agi-animal-welfare-forecasting-charityevals`, run 2026-12-03)
```
# agi-animal-welfare-forecasting-charityevals
low routes routes "Path-dependent long-run decisions (space governance, animals in AI systems' values)": no share: give the route's share of the total from its quick estimate (.claude/skills/build-cea/references/impact-routes.md section 2)
low generated generated/distributions.json: agi-animal-welfare-forecasting-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
