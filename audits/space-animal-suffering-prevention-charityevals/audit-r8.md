# Audit: space-animal-suffering-prevention-charityevals, round 8
Result: 0.02903 ced/$ = 3.314e-6 years of healthy life per 1,000 dollars (range 0.000–4.755e-5, 21% of draws at or below zero, as audit-model prints them: the page's); cause median 1.937e-4 (×0.017). Verdict: pass.
Model-sha: 3d63c51aa1017b4513cd21140aee8ef8ad0044112d236255ff1ba3f4afeae26f
Rules: 0.7.1
Scope: a scoped verification (audit-cea "Rounds") of round 7's two mediums and the changes made for them, plus a check that the summary, write-up, routes and story match the model.

What changed:
- `earth_public_insect_food_research_per_year` is now $7.5M ($3M–$20M), filed as a `judgment` anchored on CORDIS and scoped to research mealworm and cricket farms can use.
- The story counts the Earth larvae and asks about the inputs that drive the result.
- Round 7's lows were taken up.

The result doubled (1.660e-6 → 3.314e-6), as round 7 sized it (×15/7.5). Composition at the defaults (scratch runs): the Earth branch 99.8%, space food 0.17%, NASA's rules about 0.001%. With the Earth branch at 0 the result is 6.34e-9.

Preflight: pass (run for this round, no blocking line). Lows: generated files out of date only. `npx tsx scripts/story.ts <id> --check`: "story holds".

Previous round (r7):
- 1 (medium, the denominator covered all species while the chain reaches only mealworm farms): **resolved.**
  - The row's label and explainer now scope it to research mealworm (and cricket) farms can use, and say why black soldier fly research is left out: it reaches mealworm firms only where it is species-general.
  - The build is stated and adds up: FARMYNG in full (€19.63M over June 2019–June 2025, about $3.5M a year; verified in round 7), SUSINCHAIN at two fifths of about $2.1M a year for its species-general work, and about $3M of smaller mealworm and cricket programmes. That is $7.3M, rounded to $7.5M.
  - The low end, $3M, falls below FARMYNG's own rate. That holds for the years counted, because FARMYNG closed in June 2025.
  - It is now filed `judgment` with its anchor named, which also settles round 7's low 6.
  - `earth_space_share_of_public_research` is relabelled to match.
  - Not shaded: the two fifths and the $3M are stated judgments, and the range spans ×6.7.
- 2 (medium, the story counted only space-food mealworms): **resolved.**
  - The sentence names both groups: about 2.8 mealworms a year out of space-food research and about 1,357 larvae a year off Earth's farms per $1,000, at the defaults.
  - The middle total is the larvae of both branches.
  - The step into healthy years adds only NASA's animals, 0.001% of the result.
  - The five questions are the model's own top drivers in the tornado: the space spending, the crew shade, the output elasticity, the reachable share and the share of asks won.
  - The chain holds by `story.ts --check`.
- Lows 3–6: done.
  - "Private R&D" now in the write-up's summary and in the `earth_crowd_in_ceiling` label.
  - The fishmeal harm now reads mealworms "sold mainly as feed and pet food, replacing fishmeal, soy and other feed protein", in the gap, the route and the write-up.
  - The displaced-researcher harm is "about 2%" in the gap, the route (0.02) and the write-up.
  - The public research total is now filed as a judgment.

No new high or medium. The summary's text holds at the new result: almost all of it is the Earth branch, through private R&D and output, with judgments named. The route shares hold: 0.93 for the Earth branch as a share of all routes' absolute sizes, and the rest under 1% or a few percent. Signs are unchanged and right.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up Summary paragraph 2 | "a tiny share of trillions of larvae, a few million a year" is now about 11 million a year: `earth_units_affected_per_year` is 10,868,750 if every ask were won. | scratch run | Say "about ten million a year", or use `{{row:earth_units_affected_per_year}}`. | none |
| 2 | low | presentation | the Earth route's `note` | It still says "the space programmes' share of public insect research". The denominator is now research mealworm and cricket farms can use. | `routes` | Say "of the public research mealworm and cricket farms can use". | none |
| 3 | low | presentation | write-up "How this model was checked" | "The public research total is now partly built from EU project figures, and since the seventh round scoped to research mealworm and cricket farms can use, the crew shade is labelled a judgment…" runs two rounds together. | write-up | Split it: round 6 built the total partly from EU figures; round 7 scoped it to mealworm and cricket research ($7.5M) and the result doubled. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `earth_public_insect_food_research_per_year` | https://cordis.europa.eu/project/id/837750; https://cordis.europa.eu/project/id/861976 | verified in round 7 | FARMYNG "€ 19 630 411,18", 1 June 2019 – 30 June 2025, mealworms; SUSINCHAIN "€ 7 952 547,16", 1 October 2019 – 30 September 2023, multi-species. The two-fifths share and the $3M rest are judgments, labelled so. |
| `earth_output_elasticity_to_rd` | https://nber.org/system/files/working_papers/w15622/w15622.pdf | verified in round 7 | "centered on 0.08 or so". |

## Routes
Unchanged from round 7 except the sizes: Earth spillover 99.8% of the modelled result (0.93 of all routes' sizes), space food 0.17%, NASA's rules about 0.001%, and the left-out harms 1–2% each. No route is missed or counted twice. Did the steelman inflate? No: the result is ×600 the pre-route-audit figure, all from counting Earth's farms on a chain whose sourced links sit at their sources' centres. The last change corrected a mismatch that had held the result down.

## Drivers
1. `$chicken_vs_person` (shared). 2. `@welfare_ranges.insect_vs_chicken` (shared). 3. `@sad_factors.sads_per_farmed_mealworm` (shared judgment). 4. `earth_space_insect_research_per_year` (judgment with prize context). 5. `earth_output_elasticity_to_rd` (sourced). Then `$mobiliser_share`, `earth_crew_research_shade` (judgment), `win_years_counted`, `share_rearing_removed_if_won`, `daly_per_sad`.

Peers (audit only): ×0.017 the cause median, under a tenth (audit-model's far-below medium). The gap is traced to the insect weight and the small reach of space research, as in earlier rounds. The spread medium (the model's own ranges span about 2.2e9-fold) is stated in the summary.

## Preflight output (`npx tsx scripts/preflight.ts space-animal-suffering-prevention-charityevals`, run 2026-12-03)
```
# space-animal-suffering-prevention-charityevals
low generated generated/distributions.json: space-animal-suffering-prevention-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
low generated generated/usage.json: out of date for @sad_factors.sads_per_lab_rodent_2026, @aim_sads.other_2026, @welfare_ranges.other_vs_chicken: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```

Re-stamped (3 Dec 2026): Value-preserving lows of the passing round fixed (write-up and route-note wording); headline as the round printed it. Mechanical: headline unchanged, against HEAD.

Re-stamped (3 Dec 2026): Zero-total guard on the species and credit shares (a reader's 0% evidence adjustment gave 0/0); no value changes at any non-zero setting. Mechanical: headline unchanged, against HEAD~1.
