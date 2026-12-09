# Audit: mercy-for-animals-charityevals-plant-based, round 3
Result: 0.09794 ced/$ = 0.000260 years of healthy life per 1,000 dollars (range 0.000070–0.00116, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.00123 (×0.21). Verdict: fix needed.
Model-sha: 9b4604fae7110633960491113b413eaca4894969395d6d677581136fbec4980f
Rules: 0.9.1
Scope: unchanged from rounds 1-2 (2024; a fifth of the public-engagement line, $3.25M, $4.50M with overhead; four wins).
Preflight: pass (one low: stored simulation out of date, run `npx tsx scripts/summaries.ts`). audit-model: lint 0 findings; `npm run check` passes.
Previous round:
- 1 (medium, `sav_uov` cut by `evidence_adj`): resolved. Each branch's term is divided by its `*_evidence_adj` as well as `production_response`, explainer says why. Result 0.000220 → 0.000260 (+18%). The fix's second part ("recheck the US share of the result in the next-dollar fact") was not done: finding 1.
- Low 2 (`luc_share_of_tonnes` without the dairy tonnes): resolved; the milk term (servings × credit × delivered share × kg CO2e per serving ÷ kg meat per meal) is in the same units as the meal terms.

Scope of this round: the round-2 medium and low and the changes for them. One new medium, introduced by the `sav_uov` change.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | normalization | `@next_dollar.mercy_for_animals_plant_based`; `beneficiaries` | New in this round's change: taking `evidence_adj` out of the savings raised the savings' weight, and the Brazilian municipalities' savings are the larger part, so the US branches' share of the result fell from 0.30 to about 0.27. The fact still computes use = 0.6 × 0.30 / 0.5 and `beneficiaries` still says BRA 0.70, USA 0.28, CAN 0.02. The fact is a top-5 driver and its stated recipe now gives a different number. | Scratch runs (each side's `*_attribution_share_shared` set to ~0): round-2 model US-only 6.56e-5 of 2.197e-4 (29.8%); this model US-only 6.86e-5, Brazil-only 1.850e-4 of 2.598e-4 (US 26.4% of the total, 27.0% of the two sides' sum) | Set the US share in the fact's note and explainer to 0.27: use = 0.6 × 0.27 / 0.5 = 0.32, best = 0.75 × 0.32 × 0.95 = 0.23, and scale the ends the same way (about 0.11–0.41); set `beneficiaries` to BRA 0.73, USA 0.25, CAN 0.02. | −11% (0.000260 → about 0.000231) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@next_dollar.mercy_for_animals_plant_based` (2024 Schedule F: South America 4,700,000 of 6,785,715) | https://projects.propublica.org/nonprofits/organizations/542076145/202502259349301135/full (read via scripts/irs-990.py) | verified | Matches the quote. 2025 return unchanged since round 2. |
| `dairy_kg_co2e_per_serving`, `meat_per_meal_kg` (new reads in `luc_share_of_tonnes`) | facts/diet_effects.json | shared facts | Read, not retyped. |

## Drivers
1. `mobiliser_share`, `win_years_counted`, `missing_data_discount` (sliders).
2. `@next_dollar.mercy_for_animals_plant_based` (0.26; estimate on a judged US spending share; finding 1).
3. `@mercy_for_animals.plant_share_of_engagement` (judgment, 10–30%).
4. `@welfare_ranges.fish_vs_chicken` (shared; owner question from round 1 stands).
5. `sch_attribution_share_shared` and `evidence_adj` (judgments).

Peers: ×0.21 the cause median, inside the cause's spread; the gap is credit (four shared wins × mobiliser share against a fifth of a large line) and the lower next-dollar figure, both supported by the evidence. What would most improve the model: MFA's split of plant-based spending between the US and Brazil, and whether grants to Brazil resume in 2026.
