# Builder's check: ai-readable-animal-data-charityevals (not an independent audit)

This run had no tool to start a separate auditing agent, so build-idea-cea's independent round 1 (audit-cea in a
fresh subagent) has not been run. This file is the builder's own pass through audit-cea's checklist and
references/idea-models.md, kept so the independent round can check it. It is not a receipt: there is no
`audit-r<n>.md` yet, so `src/engine/audit-receipts.test.ts` fails for this model until an independent round passes.

Result: -0.03463 ced/$ = -3.954e-6 years of healthy life per 1,000 dollars (range -3.861e-5 to 6.667e-6, 75% of
draws at or below zero, as audit-model prints them); cause median 2.199e-4.
Model-sha: d02fab69f98c04638227a9437fd89b84eb308eeaf0723b1be040a3fcedfd15ec
Preflight: pass. One medium lint (implementation_adj doesn't read the shared pledge-fulfilment rate): checked
false positive, no pledge is counted; the row is the agents' follow-through, a ranged judgment. Lows: three
"net near zero" simulation notes (true: the animals' gain and the climate harm are of similar size), stale
generated files.

## What the builder checked and changed

| # | Severity (builder's) | Row | Finding | Done |
|---|---|---|---|---|
| 1 | high | tco2e_total | Slower-growing breeds' extra emissions left out as "small"; at the site's climate conversion about 0.6 kg a bird is several times the bird's welfare gain | New shared fact `@climate.bcc_extra_tco2e_per_broiler` (Wageningen 2025 via Faunalytics, ADAS 2019; 0.25-1.7 kg, best 0.6), read through `cf_bcc_broilers`. Result from +4.5e-6 to -4.0e-6 |
| 2 | high (preflight) | sads_per_animal_year | SAME-CHANGE: a mixed hen/broiler average, then a restated copy of the shared hen figure | Reads `@sad_factors.sads_per_hen_year_cage_to_aviary` directly; chickens in `chk_sads_per_broiler` |
| 3 | medium | units | hen-years/year added to chickens/year | units hens / year |
| 4 | medium | sources | Morgan Stanley quote paraphrased from search summaries (page 503) | Digital Commerce 360's verbatim quote |
| 5 | medium | sources | ACES and ASPCA quotes not verbatim; ASPCA release doesn't say certifications differ on breeds | verbatim abstract and release quotes; chk_bcc_share re-anchored on GAP's 277M of ~9B |
| 6 | low | story | sentence implied the animals before adjustments were moved | reworded "up to"; last step names the emissions |

## Open (for the independent round)

- The sign rests on shared figures: the climate conversion, the chicken weight and `$side_effect_weight` (at 0%, +8.5e-6).
  `@climate.cage_free_extra_tco2e_per_hen_year` says every model moving hens out of cages reads it, but the
  The Humane League corporate-campaign models do not; the new broiler fact is read by no other broiler model. A site-wide
  consistency question for the owner, not this model's.
- Climate harm counted before the leakage and procurement shares (as the ASPCA farm-animal model does); counting it after
  would compute a side effect from another (normalization.md 2.16). Effect under 10%.
- No reference class for `share_reached` beyond Open Food Facts; `ai_purchase_share` rests on analysts' forecasts.
- Search-summary sources still to check against their pages: Restaurant Business (NCC 42% foodservice), National
  Geographic (GAP 277M), Bluestone PIM, Brick Meets Click (403), the Open Food Facts blog post, ADAS.
