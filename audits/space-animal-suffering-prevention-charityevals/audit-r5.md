# Audit: space-animal-suffering-prevention-charityevals, round 5
Result: 0.04352 ced/$ = 4.968e-6 years of healthy life per 1,000 dollars (range 0.000–9.036e-5, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 1.937e-4 (×0.0256). Verdict: fix needed.
Model-sha: 1fe8afffea5a7797517bffa9027011b2a5410de836c38c70ee55c9b311bc4156
Rules: 0.7.1
Scope: a scoped verification (audit-cea "Rounds") of round 4's medium and the changes made for it, on the strongest model because the fix rebuilt the top driver and raised the result about 580× (8.547e-9 → 4.968e-6). Changed: `earth_share_moved_if_won` is now a formula, `earth_space_insect_research_per_year` ($300,000; judgment) / `earth_sector_investment_per_year` ($250M; Rethink Priorities' tracking) × `earth_signal_elasticity` (0.005; judgment). It equals 6.0e-6, against about 3e-9 before. Also changed: `earth_downstream_value` (larvae hatched), the `earth_insects_harvested_per_year` range (to 13T), `earth_insect_good_never_lived`, the NASA explainer, routes (fishmeal harm, more species), beneficiaries, summary and write-up. Composition at the defaults (SADs): Earth's insect farms 1,778,120 (99.9%), space food 1,976 (0.1%), NASA's rules 12.
Preflight: pass (run for this round, no blocking line). Lows: four routes without a `share`; generated files out of date.
Previous round (r4):
- 1 (medium, `earth_share_moved_if_won` no anchor): **resolved as specified.** The best guess is built as round 4's fix asked: the space programmes' insect-food spend over the sector's investment × a judged elasticity, with the arithmetic stated and the range from the parts. That moved the judgment onto the elasticity, which is now the top driver with no reference class (finding 1).

Larvae and their suffering, checked: units = RP's harvested larvae × the share moved × a running charity's scale; ÷ `larval_survival` to count larvae hatched; × `sads_per_larva_hatched` (the shared farmed mealworm × the share of the rearing lived, 0.99). That matches the space-food branch (round 4 low 2, done). The mealworm figure for the mix holds because the elasticity confines the effect to human-food insects (its "a tenth of the larvae"), mostly mealworms and crickets. No double count: Earth's larvae are a different population, under the same won asks, `food_total_adj` and one success step. Never-lived good is subtracted in both branches (round 4 low 7, done).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | sensitivity | `earth_signal_elasticity` | New with round 4's fix. The elasticity is now the top driver: ×0.10 to ×10 over its range, and 99.9% of the result rests on it. It is "our judgment, with no anchor": "a tenth of the larvae × a twentieth of an investment dollar's effect". The twentieth is bare. The mechanism it rests on is also unsupported. It says prestige is something "insect-food firms and their investors cite (the reason the source gives for keeping animals out of space food)". The source gives no such reason: its space-food option says only "make the case for plant and cultivated foods as the default". No insect firm citing ESA or NASA was found. The nearest precedent is a fungal-protein firm (Nature's Fynd) that NASA's Spinoff credits with space-food contracts. A reference class for a research dollar's pull on private money exists. In OECD industries, a 10% rise in government-funded R&D raises private R&D by 5–6% (Moretti, Steinwender and Van Reenen, Review of Economics and Statistics 2025). That is a ceiling for research done for the industry itself, which space rearing modules mostly are not. | Tornado: 5.0e-7 at 0.0005, 4.96e-5 at 0.05. Gallery text (fetched, slug preventive-space-policy): no mention of prestige or firms citing space programmes. Search for insect firms citing ESA or NASA: none found. NASA Spinoff (Nature's Fynd): a fungal firm, not insects. NBER w26483 abstract (search result): "a 10% increase in government-financed R&D generates 5% to 6% additional increase in privately funded R&D". | Anchor the elasticity and state the arithmetic. Take the crowd-in elasticity (about 0.5) as the ceiling for research done for the industry. Apply it to the space programmes' share of all public insect-food research (EU Horizon's insect projects and national programmes, from their funding pages), not to the sector's investment. Then shade it, with a stated factor, for research that serves crews rather than farms, and for the human-food share of the larvae. Rethink Priorities' page puts 36% of historical investment in mealworm firms and 84% in black soldier fly firms once failed or restructured firms are excluded. Cite those for "a tenth". Remove "the reason the source gives". Cite a firm or investor naming a space programme if one is found; otherwise say the prestige channel is our judgment with no example. In the write-up, stop calling the rebuilt figure "anchored" until it is. | ×0.10 to ×10 (the anchored figure may be higher or lower; never tune toward the old 3e-9) |
| 2 | low | source | `earth_sector_investment_per_year` | The best guess ($250M) is the 2022–23 average, while the latest data are lower: $64M in the first half of 2024, after "at least 36%" of the cumulative total went to firms that stopped or restructured. The ratio in `earth_share_moved_if_won` treats output as proportional to one year's investment, a steady state. The 2030 larvae (3.9T) and the yearly investment then have to describe the same steady state, and the explainer doesn't say which. | RP page (fetched): "fell back to $306M in 2023"; "In H1 2024 … only $64M"; "Cumulative publicly disclosed investments … just under $2B until end June 2024". At $128M (2024 annualised) the result is about ×1.95. | Say the steady-state assumption in `earth_share_moved_if_won`'s explainer. Choose the yearly investment consistent with RP's 2030 projection (the investment rate that projection assumes), or the latest annual rate with the reason. Keep the $100M–$500M range. | up to about ×2 |
| 3 | low | presentation | routes "A definitive guide …" | The route's note ("about 5% of the result if $20,000 went to wild-animal work, far more if money reached the average animal-welfare charity") contradicts the gap ("well under 1% … now that Earth's insect farms are counted"). The gap's figure is the current one. | routes vs gaps | Copy the gap's sizes into the route's note. | none |
| 4 | low | presentation | write-up "How this model was checked" | "That anchored figure is about two thousand times the old judgment": only its scale is anchored, and the elasticity is a judgment (finding 1). | write-up | "That figure, built on the sector's scale with a judged elasticity, …". | none |
| 5 | low | presentation | routes | Four routes without a `share` (preflight), including the newly listed "more species". | preflight | Add the field or the "unsized, because …" note in the form preflight reads. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `earth_sector_investment_per_year` | https://rethinkpriorities.org/research-area/investments-into-insect-farming/ | verified (finding 2) | $495M (or $539M) in 2022, $306M in 2023, $64M in H1 2024; cumulative just under $2B to mid-2024; 59% BSF and 36% mealworm firms, 84% BSF excluding failed firms. |
| `earth_insects_harvested_per_year` | same | verified | Median 3.9T in 2030; 50% interval 2.5T–6.1T; 90% interval 1.5T–13T (round 4 low 3 done). |
| `earth_signal_elasticity` (mechanism) | https://www.sentientfutures.ai/residency/ | unsupported (finding 1) | The space-food option: "Map these programs and make the case for plant and cultivated foods as the default". No prestige reason is given. |
| `earth_signal_elasticity` (reference class proposed) | https://www.nber.org/papers/w26483 | search result, not fetched | Moretti, Steinwender and Van Reenen: 10% more government R&D → 5–6% more private R&D. |
| `earth_space_insect_research_per_year` | (judgment) | — | Bottom-up from named programmes; no source publishes it. 5th in the tornado. |

## Routes
Round 4's list was made from the source page and the lenses before reading `routes`; this round re-sizes it at the new result.

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Space food without insect modules | 0.1% | yes | modelled |
| Prestige withheld from Earth's insect farming | 99.9% at the judged elasticity (×0.1 to ×10) | yes | modelled (finding 1) |
| NASA's animal rules kept at renewal | <0.01% | yes | modelled |
| NASA rules extended to more species | small | yes | left-out, holds (finding 5) |
| Prestige for alternative proteins on Earth | unsized, positive | yes | left-out, holds |
| A guide: readers' money and careers | <1% | yes | left-out (finding 3) |
| Long-run lock-in of settlements' food | beyond the years counted | yes | left-out, holds |
| Seeding ecosystems, terraforming | nothing within the years counted | yes | left-out, holds |
| Harm: fewer feed larvae means more fishmeal | about −10% of the Earth branch at most; less because the prestige bears on food insects | yes | left-out, holds (now about −5% of the whole) |
| Harm: research value lost | ~0 | yes | left-out, holds |
| Versions: NASA rules as main ask; a guide as main work | smaller / unanchored | yes | ruled out, holds |

The fix raised one route by about 2,000×, not a parameter. The rise comes from replacing a bare judgment with arithmetic on the sector's scale, and the old 3e-9 had no anchor either, so this is not inflation. But the whole result now rests on the elasticity (finding 1). The harm route that grew with the Earth branch (fishmeal) is listed with its size.

## Drivers
1. `earth_signal_elasticity` (judgment, no reference class: finding 1). 2. `$chicken_vs_person` (shared). 3. `@welfare_ranges.insect_vs_chicken` (shared). 4. `@sad_factors.sads_per_farmed_mealworm` (shared judgment). 5. `earth_space_insect_research_per_year` (judgment, bottom-up). Then `$mobiliser_share`, the years counted, `p_success`, RP's larvae and investment. Most would improve the model: evidence that insect-food firms or investors respond to space programmes' insect work (finding 1).

Peers (audit only): ×0.0256 the cause median, under a tenth. audit-model's "far-below" medium is the gap rounds 1–3 traced to the insects' small weight; the new branch narrows it, not by tuning. Its "spread" medium (the model's own ranges span 4.6 million-fold): the summary says the range runs over several orders of magnitude.

Sanity check of the page: a donor would find it odd that an idea about space food gets 99.9% of its value from Earth's insect farms. The summary and write-up say so plainly ("almost all of the result"), so it is traced to its cause. It rests on finding 1's elasticity.

## Preflight output (`npx tsx scripts/preflight.ts space-animal-suffering-prevention-charityevals`, run 2026-12-03)
```
# space-animal-suffering-prevention-charityevals
low routes routes "Spillover to Earth's alternative proteins: programmes choosing microbial or cultivated foods lend those industries a little prestige": no share: give the route's share of the total from its quick estimate (.claude/skills/build-cea/references/impact-routes.md section 2)
low routes routes "Long-run lock-in: what later, larger settlements eat": no share: give the route's share of the total from its quick estimate (.claude/skills/build-cea/references/impact-routes.md section 2)
low routes routes "Wild-animal suffering from seeding ecosystems or terraforming": no share: give the route's share of the total from its quick estimate (.claude/skills/build-cea/references/impact-routes.md section 2)
low routes routes "NASA's rules extended to more species (fruit flies and other invertebrates in NASA biology), the source's own further ask": no share: give the route's share of the total from its quick estimate (.claude/skills/build-cea/references/impact-routes.md section 2)
low generated generated/distributions.json: space-animal-suffering-prevention-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
low generated generated/usage.json: out of date for @sad_factors.sads_per_lab_rodent_2026, @aim_sads.other_2026, @welfare_ranges.other_vs_chicken: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
