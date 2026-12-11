# Audit: free-vegan-food-charityevals, round 5 (scoped verification of rules sads-v2 and broiler-breeders)
Result: 0.07539 years of healthy life per $1,000 (range 0.000 – 0.3503; 18% of draws at zero or below), before 0.07357 (+2.5%). 12.74 chicken pain days a dollar, 99.98% the households' food value (ced_from_uov 12.74), animals 0.0027, climate and health net about -0.0017. Verdict: pass.
Verdict: pass
Model-sha: bed6892e09d95f26ebc049c49b2e60a86a4f410da5747c5cec83de0eadce71d7
Rules: 0.11.1
Scope: Only the shared-fact changes of rules sads-v2 (2026 SADs restatement, chicken slider re-anchored 0.0023237 to 0.0051832, replaced meal rebuilt) and broiler-breeders (Better Chicken Commitment 0.64 to 0.76) as they reach this model, plus the model's own text and judgments that type a figure those rules changed. The model file and writeup are unchanged since 6ca6ece6 (git diff empty). No re-audit of earlier rounds.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | mechanical | audit-model | 'far-above' medium (50.5x the median of ranked animal-welfare models) is not new (49x before: the result is the households' food value, as the summary says) and was accepted in rounds 1 to 4. | audit-model | none | none |
| 2 | low | presentation | meal_mix_vs_reference explainer | 'The reference meal's suffering already falls mostly on fish' still holds (fish 55.5% of the rebuilt meal, before 92%); 'under 1% of the result' still holds (animal part 0.0027 of 12.74 = 0.02%). Optional: say 'more than half on fish'. | Facts sad_factors.meal_sads_share_*. | Replace 'mostly on fish' with 'more than half on fish'. | none |

Checks
- **Direction**: sads_per_meat_meal 0.902 to 0.0898, egg 0.16 to 0.0765, dairy 0.002 to 0.0109, sads_per_meal 0.779 to 0.0829; the animal branches fall 0.46x to 0.06x in chicken pain days (fish 0.0599x because its share of the meal fell, chicken 0.52x, pig 0.84x); outcome_total 242,580 to 25,822. The headline rises 2.5% because the result is the households' food value, a money term: uov_bridged +2.5% and ced_from_uov divided by the 2.2x slider then multiplied back. As the rules say for a meal-based branch.
- **Model-own figures on the old basis**: meal_mix_vs_reference (1, 0.5 to 3, Malawi's small dried fish): a judgment against 'the reference meal', anchored on the share of fish in it; with the meal now 55% fish (feed fish and unrecorded catch included) rather than 92%, a Malawian meal of many small dried fish would if anything score higher against the reference, which the range's upper end (3) already allows; and the animal part is 0.02% of the result, so no change is worth making. egg_share and meat_fish_share are shares, unaffected. The species step reads aim_sads.*_2024 for the shares of the 2024-basis meal figure, consistent with the facts as stored.
- **Text**: no changed number typed ('about as much animal food as it displaces', 'animals barely move the result' hold).
- **Preflight**: passes (only 'distributions out of date', low).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | not re-fetched | Scoped. |

## Drivers
Not re-assessed. The households' food value against its cost and the shared discount for results nobody measured.

Re-stamped (10 Dec 2026), rule ecosystem-earth-systems: Species value default 400 → 20,000 healthy years (owner, 10 Dec 2026; rules 0.16.0): summary and write-up composition recomputed; no row or value of the model changed. Mechanical: headline 0.07357 → 0.07553 (+2.7%), 24 rows changed, against c7a2733c.

Re-stamped (10 Dec 2026), rule cattle-transport: Cattle get their own suffering figures and welfare range, and live transport is counted: the replaced meal, its species shares (a new cattle, sheep and goats share at Ambitious Impact's 2024 cattle weight), the alternative-protein meal, the dairy serving and the person-year are rebuilt on the shared dairy, calf, veal and beef figures and the per-journey transport figures (facts built by scripts/_cattle-transport-facts.py); welfare_ranges.cattle_vs_chicken becomes cattle's own judgment (the pig's range times Ambitious Impact's cattle-to-pig sentience ratio); every model that counted cattle in its pig row gets sads_cattle and ced_cattle; Compassion in World Farming's other campaigns get a live-export branch (Stena Line's end of calf shipments from Ireland to France) in place of part of their catch-all. Mechanical: headline 0.07553 → 0.07555 (+0.016%), 21 rows changed, against the tree before the rule.

Re-stamped (11 Dec 2026), rule climate-side-effect: Greenhouse gases in a model whose cause isn't climate are a side effect: tonnes tagged in the 18 models that lacked it, and the tonnes' conversion reads its own non-death weight as 1 there, so the side-effects setting applies once (owner decision 2026-12-11). Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
