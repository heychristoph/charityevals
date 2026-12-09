# Audit: lever-foundation-charityevals-plant-based, round 1
Result: 7.634 ced/$ = 0.02025 years of healthy life per 1,000 dollars (range 0.002595–0.1087, 1% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001225 (×16.5). Verdict: fix needed.
Model-sha: c25adc8ff7d994be795bdddb5f914036c6380934f70a77449b40093690006727
Rules: 0.9.1
Scope: Lever Foundation's plant-based work in 2024. Plant-forward menu policies get $852,000 × (1 − 0.6) × 0.7 = $238,560 of Form 990 line 4a, by the shared split. Public education is line 4b, $115,322. With overhead the cost is $358,500. The accounts check is as in the cage-free audit (charity record lines add to $967,322 of own programmes; the $1,133,000 restricted pass-through is out). Aquaculture, seafood and food waste ($102,240) is in `gaps`.
Preflight: pass. One low, known: generated/distributions.json is out of date (regenerated at merge).
Previous round: none (first round).

What the result is made of (scratch runs, each part removed in turn): animals 0.0105 (52%), eaters' health 0.0055 (27%), greenhouse gases 0.0049 (24%). Public education is about 1% (0.02025 → 0.02000 without it).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | source / normalization | mm_meals_2025 | Lever's "37 million meals … (estimated)" is filed as `observed` with no range, and Lever publishes no method for it. It is Lever's modelled estimate, not a count, and every meal in the menu branch (99% of the result) scales with it. Being a point value, the simulation gives it only the default spread. It is also the row behind most of the ×16.5 gap to the median: about 124 meals a year per dollar of menu spending. | leverfoundation.org/about (verified: "37 million meals will be shifted to plant-based each year thanks to new company policies (estimated)"). | Set `kind: "estimate"`, with a range of about 15M–60M (lognormal, best 37M). Say in the explainer that the method is unpublished and that "shifted" may count meals on menus rather than meals eaten (evidence_adj handles the second). Ask Lever for the per-policy arithmetic. | 0% at the best guess; widens the page range. |
| 2 | medium | source | @lever_foundation.cage_free_share_of_corporate (mm_spend) | Same as cage-free finding 5. The best guess of 60% cage-free ignores the only observed spending split, the 2023 return's 33% cage-free against 67% alternative proteins. That lowers this model's cost share. | 2023 Form 990 Part III ($300,000 against $612,112). | In the shared fact set best ≈ 0.45 (0.3–0.7) and state both anchors. Also note that 2023's alternative-protein line included startup and investor work, which plant_share_of_rest (0.7) should allow for. | 0.02025 → 0.01616 (−20%); the cage-free model +33%. |
| 3 | low | missing-adjustment | gaps: "Diners' savings and food prices" | This answers the owner's question. Diners' savings are left out, and the gap calls them "small… slightly". Measured by normalization 2.26, the savings on the credited meals, spread thinly at about $5,000 consumption per person a year, would add +5% at $0.05 a meal and +22% at $0.20 a meal, before any loss from diners eating a meal they wouldn't have chosen (revealed preference: under a default or menu change, net welfare is near zero). The other half of the note, other buyers' gain from cheaper meat, is mostly a transfer from meat producers (common-misses 2), so it shouldn't raise the result at all. The quantity side, others buying more meat as prices fall, is already in production_response (0.76). | Scratch runs adding `credited_meals × saving / 5000 × $uov_per_ln_consumption` through the DALY bridge. | Rewrite the gap note: "Diners' net savings: the gross saving would add about 5–20% at $0.05–0.20 a meal, but under a default or menu change it is largely offset by diners' preferences, so net it is likely small. Lower meat prices for others are a transfer from producers (not counted); their extra purchases are the production response." Optionally add a ranged `side_effect` row (net saving per meal, best $0.02, $0–0.15) valued by 2.26. | +0 to +5% at a small net saving. |
| 4 | low | presentation | write-up, "Each meal not eaten" | The eaters' health is said to improve "slightly", but it is 27% of the result, more than the greenhouse gases. The owner asked whether health gains are modelled; they are, at the shared `@diet_effects.health_dalys_per_kg_meat` (0.00001 per kg, from −0.000005 to 0.00006), on net consumption after the production response, discounted over the shared 8-year lag. | Scratch run without ced_from_daly: 0.02025 → 0.01472. | Say "the eaters' health gain, about a quarter of the result at the defaults" instead of "slightly". | 0% |
| 5 | low | normalization | counterfactual_adj | Set to 1 by Convention 5 and common-misses 11, which is right. The sibling cage-free model does it the other way (its finding 2). No change here; keep the two consistent when that one is fixed. | — | None here. | 0% |
| 6 | low | presentation | gaps, charity record | As cage-free finding 8. Schedule F describes the Ireland grant as program-related investments in startups. The Lever Foundation Growth Fund, a controlled supporting charity, isn't named. | 2024 990 Schedules F and R. | Same fix. | 0% |
| 7 | low | presentation | write-up | "The independent audit has not run yet" will be stale. | — | Update after the fixes. | 0% |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| corp_producer_spend, public_education_spend, total_expenses, program_expenses, contract_labour, passthrough_grant | IRS e-file 202543219349307129 (XML) | verified | As in the cage-free audit. |
| mm_meals_2025 | leverfoundation.org/about | verified | Quote present (2025, "estimated"). |
| pe_impressions | leverfoundation.org/public-education | verified (2025) | "billion impressions of digital content" (About: 1 billion). The 2024 figure is a judgment, as filed. |
| @next_dollar.lever_foundation | EA Forum post | unreachable | HTTP 429. |

## Drivers
1. `mobiliser_share`, `win_years_counted`, `missing_data_discount` (shared).
2. `@welfare_ranges.fish_vs_chicken` (shared; most of a replaced meal's suffering is fish).
3. `@next_dollar.lever_foundation` (estimate).
4. `@diet_effects.health_dalys_per_kg_meat` (shared judgment; 27% of the result).
5. mm_2024_vs_2025, implementation_adj, evidence_adj: judgments of 0.8, 0.5 and 0.55, each anchored on related evidence (pledge-keeping rates, default-nudge studies), not on Lever.

The single most useful improvement would be Lever's method for the 37 million meals, and a 2024 count.
