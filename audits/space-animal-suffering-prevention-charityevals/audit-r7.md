# Audit: space-animal-suffering-prevention-charityevals, round 7
Result: 0.01454 ced/$ = 1.660e-6 years of healthy life per 1,000 dollars (range 0.000–2.231e-5, 21% of draws at or below zero, as audit-model prints them: the page's); cause median 2.199e-4 (×0.0076). Verdict: fix needed.
Model-sha: 0cba9e32201c4f86e828887281593add9e462e638fe7a745af8b82d2e5fcf8f5
Rules: 0.7.1
Scope: a scoped verification (audit-cea "Rounds") of round 6's two highs and two mediums and the changes made for them. It runs on the strongest model because the fixes rebuilt the top branch and cut the result about 80-fold (1.323e-4 → 1.660e-6). What changed: `earth_investment_moved_per_year` now also multiplies `share_rearing_removed_if_won` (0.25) and the new `earth_output_elasticity_to_rd` (0.08, 0.01–0.25). `earth_food_insect_share` is now mealworms' share of black soldier fly plus mealworm investment, 0.10 (0.08–0.38). `earth_public_insect_food_research_per_year` is now partly built from CORDIS. `earth_space_insect_research_per_year` and `earth_crew_research_shade` are kept as judgments with context. Two harm routes were added. Composition at the defaults (scratch runs): the Earth branch 99.6% of the result (592,707 insect SADs), space food 0.33% (1,976), NASA's rules about 0.01%. Setting `earth_outcome` to 0 gives 6.34e-9.
Preflight: pass (run for this round, no blocking line). Lows: generated files out of date only.
Previous round (r6):
- 1 (high, the Earth branch ignored `share_rearing_removed_if_won`): **resolved.** It is in the `earth_investment_moved_per_year` formula, the explainer says why (Western programmes easier to reach than Beihang's), and the Earth route's `overlap` says both branches remove the same share of the same programmes' work.
- 2 (high, R&D's output elasticity missing): **resolved.** `earth_output_elasticity_to_rd` 0.08 (0.01–0.25), `estimate`, is verified at the source (below). The row is renamed "output-equivalent investment", and "as if the sector's investment were all R&D" is gone. The write-up's route table and "How the impact would happen" now say private R&D, then output. One leftover phrase is in finding 3.
- 3 (medium, food-insect share): **resolved.** 0.10 (0.08–0.38) is the arithmetic round 6 proposed: 7/(84+7) and 36/(59+36), both RP sentences quoted. The row is relabelled mealworms, and the explainer says the firms sell mainly feed and pet food. The best guess sits near RP's lower bound, which fits Ynsect's collapse (most of the 36%). Not shaded.
- 4 (medium, three bare judgments): **resolved on the rule for judgments with no anchor.**
  - The $300,000 is labelled a judgment, with the reason no programme publishes the figure. Its context is verified: Deep Space Food Challenge prizes, $750,000 to Interstellar Lab for a whole system and $250,000 each to the two runners-up.
  - The crew shade is labelled a judgment, with Jaffe (1989) as context. Its search is stated: no insect firm or investor naming a space programme was found.
  - The public research total is now anchored in part. Both CORDIS figures are verified.
  - The write-up names the space spending and the shade under "Biggest uncertainties" and "What drives the result".
  - One part of round 6's fix (b) was not done: scoping the total to mealworm and cricket research. That is new finding 1.
- Lows 5–6 (missing harm routes, text after the fix): 5 done; 6 mostly done (finding 3).

Shading check: no link was raised past its anchor. The two judgments kept their round-6 values ($300,000, 0.1) and ranges. The share and the elasticity are at their sources' centres. One link is shaded down (finding 1).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | units (scope mismatch, conservative) | `earth_public_insect_food_research_per_year` → `earth_space_share_of_public_research` | The chain is now mealworm-specific. The crowd-in moves mealworm firms' R&D, and the larvae moved are `earth_food_insect_share` (mealworms) of RP's count. So the percentage change in public research has to be the space work over public research that mealworm farms can use. The denominator is instead "farming mealworms and other insects for food and feed", every species: SUSINCHAIN covers black soldier flies, mealworms and crickets, and most Horizon and national insect projects are black soldier fly work. Mixing a mealworm-only share with an all-species denominator understates the percentage change by the ratio of the two pools. Round 6's fix (b) asked for "mealworm and cricket research" and was done only for food versus feed. | CORDIS 837750 (FARMYNG: Tenebrio molitor, coordinated by Ynsect) and 861976 (SUSINCHAIN, multi-species). The label and explainer of the row. Scratch arithmetic: the result scales with 15M / denominator. | Scope the denominator to research mealworm farms can use. Take FARMYNG in full (about $3.5M a year). Take multi-species projects (SUSINCHAIN, Interreg, national programmes) at a stated share for species-general work, such as regulation, safety and processing. Add mealworm and cricket programmes. Set the best guess from that and keep the range at least ×5 wide. If you hold instead that black soldier fly research reaches mealworm firms as fully as mealworm research, say so in the explainer with the reason. Then the current figure stands, and this is a note. | up: about ×1.3 to ×2 if mealworm-relevant research is half to three-quarters of the $15M |
| 2 | medium | presentation (story) | `story` | The story counts only the space-food branch, 0.33% of the result. Its sentence is "$1,000 … would keep about 2.8 mealworms a year from being farmed for space-food research". The step into healthy years then folds in the Earth branch ("with Earth's farmed larvae and NASA's research animals added"), so the value it shows per space mealworm is about 300 times the real one. Three of its four questions are about the space-food branch, and `crewed_test_person_days_per_year` at a tenth moves the result 0.3%. The tornado's drivers (the space spending, the output elasticity, the crew shade) are not asked. docs/story.md: questions are "the 3–7 inputs that move the result most", and "where several channels add up … split the last total with + ops". | Scratch runs: Earth 99.6%, space food 0.33%. Per $1,000 at the defaults: 1000 × 22,643 × 0.2 / $1,602,000 = 2.8 space mealworms a year, against 1000 × 5,434,375 × 0.2 / $1,602,000 = 678 Earth larvae a year. | Name both in the sentence: "…would keep about **{1000 * units_affected_per_year * p_success / cost_total} mealworms a year** out of space-food research and about **{1000 * earth_units_affected_per_year * p_success / cost_total} larvae a year** off Earth's insect farms, if the charity keeps going". Make the middle total the larvae of both branches (or split the last total with + ops per branch). Ask `earth_space_insect_research_per_year`, `earth_crew_research_shade`, `earth_output_elasticity_to_rd`, `share_rearing_removed_if_won` and `p_success`, dropping crew-days. | none (wording) |
| 3 | low | presentation | write-up Summary paragraph 2; `earth_crowd_in_ceiling` label | Round 6's low 6 leftovers. "through the private investment space programmes' insect research pulls into insect farming" and the label "rise in private investment per rise in public research" should say private R&D. | write-up; row label | "the private R&D … pulls into mealworm farming, and the little output it adds"; "rise in private R&D per rise in public research". | none |
| 4 | low | presentation | the fishmeal-harm route and gap | It still says the larvae moved "are food insects (mealworms, crickets), which replace … mostly plant ones". `earth_food_insect_share` now says mealworm firms sell mainly feed and pet food, so they replace fishmeal, soy and other feed protein. | the route note and gap against `earth_food_insect_share`'s explainer | Say "mealworms, sold mainly as feed and pet food, replacing fishmeal, soy and other feed protein; about 1%". | none |
| 5 | low | presentation | the displaced-researchers harm | Its size is given three ways. The gap says "About 0 at the best guess". The route note says "a few percent of the branch, against it", with share 0.02. The write-up says "about 2%". | `gaps`, `routes`, write-up table | Use one figure, about 2%, in all three. | none |
| 6 | low | structure | `earth_public_insect_food_research_per_year` `kind` | Filed `estimate`, but about $5.6M of the $15M is sourced and the rest is "our judgment of the rest". | the row explainer | Either keep `estimate` and say in the explainer which part is judged (it does), or file it `judgment` naming CORDIS as the anchor. Your choice; the write-up already calls it "a judged rest". | none |

Sizes of the scratch runs: the Earth branch to 0 → ×0.0038. Crew-days ×0.1 → ×0.997.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `earth_output_elasticity_to_rd` | https://nber.org/system/files/working_papers/w15622/w15622.pdf | verified | §4.1 (p. 23): "figures for research elasticity ranging from 0.01 to 0.25 but centered on 0.08 or so" (firm data, Cobb-Douglas with R&D capital). Applied to a steady state, where the R&D flow and the R&D stock move together: holds. |
| `earth_public_insect_food_research_per_year` (FARMYNG) | https://cordis.europa.eu/project/id/837750 | verified | EU contribution "€ 19 630 411,18"; 1 June 2019 – 30 June 2025; "Tenebrio molitor insect (mealworm) for the production of animal nutrition"; coordinated by Ynsect. €3.2M a year. |
| same (SUSINCHAIN) | https://cordis.europa.eu/project/id/861976 | verified | EU contribution "€ 7 952 547,16"; 1 October 2019 – 30 September 2023; coordinated by Wageningen Research; multi-species (finding 1). €2.0M a year; together about $5.6M a year, as stated. |
| `earth_space_insect_research_per_year` (context) | https://www.space.com/nasa-deep-space-food-challenge-winners-2024 | verified | "took home the grand prize of $750,000" (Interstellar Lab); runners-up "$250,000" each; "Four American teams were awarded $50,000 each" earlier. |
| `earth_crew_research_shade` (context) | Jaffe (1989), AER 79(5) 957–970, https://econpapers.repec.org/RePEc:aea:aecrev:v:79:y:1989:i:5:p:957-70 | verified (abstract) | A significant effect of university research on corporate patents, strongest in drugs and medical technology and in electronics, optics and nuclear technology. It also has an indirect effect through inducing industrial R&D. Context only, as the row says. |
| `earth_food_insect_share` | https://rethinkpriorities.org/research-area/investments-into-insect-farming/ | verified in round 6 | "84% … 7% … most likely a lower bound"; "black soldier fly larvae (59%) or mealworms (36%)". |
| `earth_crowd_in_ceiling` | https://www.nber.org/papers/w26483 | verified in round 6 | "a 10% increase in government-financed R&D generates a 5% to 6% additional increase in privately funded R&D". |

## Routes
Round 4's list was made from the source page and the lenses before reading `routes`. Rounds 5 and 6 re-sized it. This round re-sizes it at the current result.

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Space food without insect modules | 0.33% | yes (share 0.003) | modelled |
| Earth's insect farms through public-research crowd-in, R&D and output | 99.6% of the modelled result; 93% of all routes' sizes | yes (0.93) | modelled; finding 1 |
| NASA's animal rules kept at renewal | ~0.01% | yes (2e-5) | modelled |
| NASA rules extended to more species | small | yes | left-out, holds |
| Alternative proteins on Earth | ~1% | yes | left-out, holds |
| A guide: readers' money and careers | <1% | yes | left-out, holds |
| Long-run lock-in; seeding ecosystems | beyond the years counted | yes | left-out, holds |
| Harm: fewer mealworms means more of what they replace | ~−1% | yes | left-out, holds; wording finding 4 |
| Harm: displaced researchers bid for Earth-oriented grants | ~−2% with fixed pools | yes | left-out, holds; finding 5 |
| Harm: the campaign publicises insect food | ~−1% | yes | left-out, holds |
| Harm: research value lost; never-lived good | ~0 | yes | holds |
| Versions: NASA rules or a guide as the main work | smaller / unanchored | yes | ruled out, holds |

The route shares are each route's absolute size over the sum of all routes' (impact-routes.md §2), so 0.93 for the Earth branch beside about 6% of left-out routes is consistent. Signs are right. The modelled branches share one success step and one `food_total_adj`. No animal is counted twice: the Earth branch counts Earth larvae, the space branch rearing-module larvae, and both now remove the same share of the same work.

**Did the steelman inflate?** No longer. The result is now ×300 the pre-route-audit 5.5e-9. All of that comes from counting Earth's farms through a chain whose sourced links sit at their sources' centres and whose two judgments are unchanged. The one remaining mismatch (finding 1) runs the other way.

## Drivers
1. `$chicken_vs_person` (shared). 2. `@welfare_ranges.insect_vs_chicken` (shared). 3. `@sad_factors.sads_per_farmed_mealworm` (shared judgment). 4. `earth_space_insect_research_per_year` (judgment with prize context). 5. `earth_output_elasticity_to_rd` (sourced). Then `$mobiliser_share`, `earth_crew_research_shade` (judgment), `win_years_counted`, `share_rearing_removed_if_won`, `daly_per_sad`. What would most improve the model: a mealworm-scoped public research total (finding 1), and any programme's published insect budget.

Peers (audit only): ×0.0076 the cause median, under a tenth (audit-model's far-below medium). The gap is traced, as in rounds 1–3, to the insect weight and the small reach of space research. The Earth branch adds a tiny share of a large count. Nothing to fix beyond finding 1. audit-model's spread medium (the model's own ranges span about 1.4e9-fold): the summary says the range runs over several orders of magnitude.

Sanity check of the page: the figure, 21% at zero (the closing draw) and the range match the summary. The story's sentence (finding 2) is what a donor would find odd: it names 2.8 mealworms a year, while the good is almost all Earth larvae.

## Preflight output (`npx tsx scripts/preflight.ts space-animal-suffering-prevention-charityevals`, run 2026-12-03)
```
# space-animal-suffering-prevention-charityevals
low generated generated/distributions.json: space-animal-suffering-prevention-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
low generated generated/usage.json: out of date for @sad_factors.sads_per_lab_rodent_2026, @aim_sads.other_2026, @welfare_ranges.other_vs_chicken: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
