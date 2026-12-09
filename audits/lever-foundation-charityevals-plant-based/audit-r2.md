# Audit: lever-foundation-charityevals-plant-based, round 2
Result: 4.703 ced/$ = 0.01248 years of healthy life per 1,000 dollars (range 0.001350–0.07259, 1% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001225 (×10.2). Verdict: pass.
Model-sha: 60b177d7b309a35c1feccf4db7883b798dae181169b7a28f355bd879151abf21
Rules: 0.9.1
Scope: Round 2, scoped verification: round 1's two mediums, the changes made for them (builder's list, commit fe0aceae), and any new high or medium those changes introduced. Cost is now $852,000 × (1 − 0.45) × 0.7 = $328,020 of line 4a plus $115,322 of public education, with overhead and a judged 10% (0–50%) for spending outside the return (Lever China): $493,900. This model's line is now the charity's largest ($443,342), so it is the main page (/lever-foundation). The charity record lines still sum to $967,322 (2.17 holds).
Preflight: pass. One low, known: generated/distributions.json is out of date (regenerated at merge).
Previous round: audit-r1.md (0 high, 2 medium, 5 low).

## Round 1 highs and mediums

| r1 # | Severity | Row | Status | What was checked |
|---|---|---|---|---|
| 1 | medium | mm_meals_2025 | resolved | Changed to `kind: "estimate"`, lognormal 15M / 37M / 60M. The explainer says Lever publishes no method and that "shifted" may count menu meals rather than meals eaten (evidence_adj). It is now the 5th tornado input (0.0052–0.0201), and the page range widened (0.0014–0.073). |
| 2 | medium | @lever_foundation.cage_free_share_of_corporate (mm_spend) | resolved | The shared fact is 0.45 (0.3–0.7), with both anchors stated (see the cage-free audit-r2, r1 #5). The r1 point about plant_share_of_rest is answered in that fact's explainer: 2023's startup and investor work moved to the restricted Irish grant (Schedule F), so 0.7 needs no allowance. |

The far-above line (×10.2, was ×16.5) is explained, not a new finding. The closest peer, supermarket-plant-…-charityevals, is higher (ced 8.5/$ against 4.7). The gap to the median is Lever's estimate of meals per policy (about 60 meals a year per dollar), which is now ranged and carries the missing-data discount.

## New findings (from the round 1 changes)

No new high or medium. The owner's questions are answered correctly in the write-up and the gap note:
- Eaters' health is modelled, about a quarter of the result.
- Diners' savings are left out on purpose, with the reason: likely a few percent net under a menu change.
- Cheaper meat for others is a transfer from producers, and their extra buying is production_response. Nothing is counted twice.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | normalization | outside_return_share, cost_total | The Lever China allowance multiplies all of program_spend, public education ($115,322) included. The row's own reasoning (China's share of the company and producer work) does not reach public education, whose content and Planti.ai work are not China-specific. | Row explainer; cost_total formula. | Apply it to mm_spend only: `cost_total = (mm_spend * (1 + outside_return_share) + public_education_spend) * overhead_ratio`. | About +2%. |
| 2 | low | source | @next_dollar.lever_foundation | The EA Forum post behind the fact's quote still returns HTTP 429 (second round). The Growth Fund figures that lowered room to 0.6 are sourced to its 2025 Form 990. | — | Attach an archived copy when one can be made. | 0% |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| mm_meals_2025 | leverfoundation.org/about | verified in round 1 | Quote unchanged; kind and range changed only. |
| @next_dollar.lever_foundation | EA Forum post | unreachable | HTTP 429 again. |

## Drivers
1. `mobiliser_share`, `win_years_counted`, `missing_data_discount` (shared).
2. `@welfare_ranges.fish_vs_chicken` (shared).
3. mm_meals_2025 (now an estimate, 15M–60M). Lever's per-policy arithmetic would improve the model most.
4. `@next_dollar.lever_foundation` (0.45, 0.2–0.76).
5. `@diet_effects.health_dalys_per_kg_meat`, mm_2024_vs_2025, implementation_adj.
