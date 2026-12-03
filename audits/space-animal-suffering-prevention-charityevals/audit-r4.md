# Audit: space-animal-suffering-prevention-charityevals, round 4
Result: 7.486e-5 ced/$ = 8.547e-9 years of healthy life per 1,000 dollars (range 0.000–1.136e-7, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 1.676e-4 (×5.1e-5). Verdict: fix needed.
Model-sha: c55a429464a3fbc2162c788004842e23407935748e5975baab165010bef61c17
Rules: 0.7.1
Scope: an audit of the parts changed after the steelman route audit, plus the route audit itself. Changed parts: two new branches, Earth's insect farms (`earth_*`: space programmes' food choices withhold prestige from insect farming on Earth) and NASA's animal rules (`nasa_*`: NPR 8910.1D kept, not relaxed, at its renewal); per-branch credit (`food_attribution_share_shared`, `nasa_attribution_share_shared`, `food_total_adj`, `nasa_total_adj`); the species step's new `ced_other`; `routes` (new); `gaps`; summary, story, output and write-up. The space-food branch and budget are unchanged (rounds 1–3 passed them). Composition at the defaults: space food 64% of the result, Earth's insect farms 26%, NASA's rules 10%. The headline moved 5.513e-9 → 8.547e-9 (×1.55).
Preflight: pass (run for this round, no blocking line). Lows: `earth_share_moved_if_won` moves the result ×0.74/×26.5 (a judged share's real spread, not a year or remainder; finding 1 is about its anchor); three routes without a `share`; generated files out of date (run `npx tsx scripts/summaries.ts`).
Previous round (r3): pass, with no open high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | sensitivity | `earth_share_moved_if_won` | The tornado's second driver (×0.74 to ×26.5) is a new judgment "with no anchor", spanning four orders of magnitude. A driver needs a reference class, and one exists for a prestige signal's share of an industry's momentum. Space programmes' insect-food research spending is a share of the sector's investment and R&D (Rethink Priorities' report, the branch's own source, tracks the sector's investment). A judged fraction of that signal carries to investors' and buyers' choices. | RP report (fetched): investment trends and the 2030 projection; the row's explainer: "no study measures …". | Build the best guess as (space programmes' yearly insect-food research spend, e.g. ESA's team, Beihang, CSA, from their announcements) ÷ (the sector's yearly investment, from RP's report) × a judged elasticity of output to that signal. State the arithmetic; set the range from the parts' ranges. Never tune it toward the current 3e-9: the anchored figure may be higher or lower. | unknown; range ×0.74 to ×26.5 |
| 2 | low | normalization | `earth_downstream_value` (I10) | The Earth branch counts larvae harvested (RP's 3.9T) at a whole farmed life's SADs. The space branch counts larvae hatched and those that die partway (`share_of_rearing_lived`). Larvae that die before harvest are missing, so the branch is a little low. | formulas; RP counts harvested larvae | Count larvae hatched: `earth_insects_harvested_per_year / larval_survival` × `share_of_rearing_lived` in place of the full life, as the space branch does. | about +3% |
| 3 | low | source | `earth_insects_harvested_per_year` | The range is narrower than the source's. RP's 90% interval for 2030 is 1.5T to 13T, and its 50% interval 2.5T to 6.1T. The row has 1.5T to 8T, described as "half of them between about 2 and 6 trillion". | RP (fetched): "90% of simulations pointing to between 1.5T and 13T harvested larvae" | High 13e12; the explainer quotes RP's intervals. | none at the point; wider range |
| 4 | low | source | `nasa_relaxed_chance_without` | The explainer says "the source reports that NASA's administrator opened a deregulatory review in September 2026". The source's review is of planetary-protection rules, not of NPR 8910.1D. | gallery text (fetched): "ordered a review to modernize planetary protection rules". | Restate the anchor (the rule's expiry on 9 February 2027, verified; any general federal push to cut rules, cited if used) and keep or revise 25% on it. | at most −6% if lowered to 10% |
| 5 | low | missing-route | `routes` | Routes the lenses find that are not listed. (a) Harm: Earth's black soldier fly larvae mostly replace fishmeal in feed, so fewer larvae farmed means a little more fishmeal and more forage fish caught. By quick estimate, about −10% of the Earth branch (about −2.5% of the result). (b) The source's NASA option also asks to "propose extending them to more species" (fruit flies and other invertebrates in NASA biology): small at the insect weight, unsized. | gallery text; RP (most larvae are BSF for feed) | Add (a) as a `left-out` harm with its estimate, and (b) as a route or a version. | none modelled |
| 6 | low | presentation | `beneficiaries` (scripts/beneficiary-countries.ts OURS) | Unchanged at the space programmes' countries, though a quarter of the result is now larvae on Earth's insect farms and a tenth research animals in NASA's work (USA). | composition above | Weight by share of the result: the space-food split × 0.64, NASA's branch to USA (0.10), the Earth branch spread over insect-farming countries or "world" (0.26). | none at default |
| 7 | low | structure | `earth_outcome` | `food_outcome` subtracts `insect_good_never_lived` (0, "none counted"), but `earth_outcome` does not. If the setting is ever wired to the shared slider, the Earth branch's never-lived larvae would be missed. | formulas | Subtract the Earth branch's share of the never-lived good too (normalization.md 2.25). | none at default |
| 8 | low | presentation | write-up "What drives the result" | The Earth share is listed last, but it is the tornado's second input. | tornado | Move it up to follow the tornado's order. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| idea, options | https://www.sentientfutures.ai/residency/ | verified | Slug preventive-space-policy: space food; NASA's animal rules ("expire on February 9, 2027. Make sure they are renewed, not relaxed, and propose extending them to more species"); a guide. |
| `earth_insects_harvested_per_year` | https://rethinkpriorities.org/research-area/investments-into-insect-farming/ | verified (range: finding 3) | "The median model projection is consistent with 3.9T black soldier fly larvae and mealworms being harvested in 2030, and around 293B larvae being farmed at any time." |
| `nasa_rule_protected_share` (quote), expiry | https://nodis3.gsfc.nasa.gov/npg_img/N_PR_8910_001D_/N_PR_8910_001D_.pdf | verified | "Effective Date: February 09, 2022 / Expiration Date: February 09, 2027"; "NPR defines procedures and specific NASA requirements levied in addition to the applicable Federal, state, and local animal welfare laws". |
| `nasa_sads_per_animal` | facts: sad_factors.sads_per_lab_rodent_2026 | read | The shared figure (5); fish and cephalopods are read at it (small branch). |
| `nasa_animals_per_year`, `nasa_p_success`, `earth_share_moved_if_won` | (judgments, no source) | — | Stated as unanchored; finding 1 for the driver. |

## Routes
My list, made from the source page and the lenses before reading `routes`.

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Space food without insect modules: mealworms not reared for space research | ~60% | yes | modelled |
| Prestige withheld from Earth's insect farming | ~25% at the judged share; ×0.7 to ×26 over its range | yes | modelled (finding 1) |
| NASA's animal rules kept at renewal | ~10% | yes | modelled |
| NASA rules extended to more species (the source's own ask) | small (insect weight) | no | missed, small (finding 5) |
| Prestige for alternative proteins on Earth (microbial, cultivated) | unsized, positive | yes | left-out, holds |
| A guide: readers' money and careers | ~5% (destination-dependent) | yes | left-out, holds |
| Long-run lock-in of settlements' food | beyond the years counted (shared years question) | yes | left-out, holds |
| Planetary protection: seeding ecosystems or terraforming | nothing introduced within the years counted | yes | left-out, holds |
| Fish (Lunar Hatch) and crickets | <1% | yes | stand-in, holds |
| Harm: research value lost | ~0 (fixed budgets) | yes | left-out, holds |
| Harm: fewer feed larvae means more fishmeal and forage fish | ~−2.5% | no | missed, small (finding 5) |
| Harm: never-lived good | 0 at the setting | yes | ruled out, holds (finding 7) |
| Version: NASA's rules as the main ask | about a seventh of space food | yes | ruled out, holds (kept as a branch) |
| Version: a guide as the main work | unanchored | yes | ruled out, holds |

The branches do not double count. The Earth larvae are a different population from the space-food larvae and follow the same won asks under one success step, with a running charity's scale. NASA's branch is a different event with its own chance and credit; it takes the one success step and not the scale share, with the reason stated. The steelman did not raise existing parameters (the space-food rows are unchanged), but the new Earth share is the steelman's own unanchored number and now the second driver (finding 1). The harms got less search than the gains (finding 5), though each missed harm is small.

## Drivers
1. `$chicken_vs_person` (shared). 2. `earth_share_moved_if_won` (judgment, no anchor: finding 1). 3. `@sad_factors.sads_per_farmed_mealworm` (shared judgment). 4. `@welfare_ranges.insect_vs_chicken` (shared). 5. `$mobiliser_share` (shared); then `crewed_test_person_days_per_year` (judgment anchored on the Lunar Palace record). Most would improve the model: an anchor for the Earth share (finding 1).

Peers (audit only): ×5.1e-5 the cause median, a gap rounds 1–3 traced to the insects' small weight and the few larvae reared for space research. The new branches raise it ×1.55, not toward a peer. audit-model's "outlier" and "far-below" mediums are that traced gap, not a separate error.

Sanity check of the page: one draw in five at zero (the charity closing) is the direct-idea form. The 95th percentile (1.1e-7) is about 13× the point, from the Earth share's tail; the write-up says "at the top of its range this branch alone would be many times the whole result".

## Preflight output (`npx tsx scripts/preflight.ts space-animal-suffering-prevention-charityevals`, run 2026-12-03)
```
# space-animal-suffering-prevention-charityevals
low simulation earth_share_moved_if_won: alone at 1.00e-11..3.00e-7 it moves the result ×0.743 / ×26.5: a calendar year drawn, a remainder of large figures or a net near zero?
low routes routes "Spillover to Earth's alternative proteins: programmes choosing microbial or cultivated foods lend those industries a little prestige": no share: give the route's share of the total from its quick estimate (.claude/skills/build-cea/references/impact-routes.md section 2)
low routes routes "Long-run lock-in: what later, larger settlements eat": no share: give the route's share of the total from its quick estimate (.claude/skills/build-cea/references/impact-routes.md section 2)
low routes routes "Wild-animal suffering from seeding ecosystems or terraforming": no share: give the route's share of the total from its quick estimate (.claude/skills/build-cea/references/impact-routes.md section 2)
low generated generated/distributions.json: space-animal-suffering-prevention-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
low generated generated/usage.json: out of date for @sad_factors.sads_per_lab_rodent_2026, @aim_sads.other_2026, @welfare_ranges.other_vs_chicken: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
