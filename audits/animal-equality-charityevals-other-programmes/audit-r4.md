# Audit: animal-equality-charityevals-other-programmes, round 4
Result: 0.04307 ced/$ = 2.548e-4 years of healthy life per 1,000 dollars (range 1.409e-5–0.002280, 0% of draws at or below zero); cause median 0.001231 (×0.21). Verdict: fix needed.
Model-sha: c39886e9d1a4bd65d6cd48668392533a2297376624f70db8d06283e9d4d7f2e0
Rules: 0.15.3
Scope: the network's "other programmes" line in 2025: education talks, iAnimal screenings, media and rescues, 18% of $7,906,943 × 1.216 = $1.73M. Unchanged since round 2.
- **What this round checks.** `git show e9e4e644`: `media_press_vs_trial` 0.0015 (0.0002–0.006) → 0.0045 (0.0005–0.015), its explainer, the two route shares and the write-up. It is a scoped verification on the strongest model, because the change touched a top-5 driver (`media_press_vs_trial`, now #3 in the tornado).
- **Branches at the defaults** (scripts/story.ts): iAnimal and talks 1,264 SADs, video 1,099, press 10,150, before the 10% catch-all. As shares of the result that is iAnimal 0.09 and media 0.82 (press 0.74, video 0.08). The restated route shares (0.1 and 0.81) match.

Preflight: passes (no blocking line). The medium `shared-fact us_meal_mix` is as in rounds 1–3 (a low for the owner). Lows: `media_press_views` is an estimate with no range; generated/distributions.json is out of date for this model (run `npx tsx scripts/summaries.ts`). audit-model's medium `spread` (43,195× on the model's own ranges) is not reopened: the page's 5–95% range is 162×, and the summary says "more than a hundred". The far-below flag is gone (0.21× the cause median).

Previous round:
- #1 high (`media_press_vs_trial` cut the reach twice): **resolved in the model**.
  - "Who" is now about 0.3 (repeat exposure and readers who eat no meat). 0.05 × 0.3 × 0.3 = 0.0045 checks out.
  - The explainer gives the three reasons to read 79M as estimated reach. (a) Animal Equality calls them "estimated views". (b) 79M / 1,700 mentions ≈ 46,500 a mention. (c) Germany's estimated reach of 7,744,776 is 9.8% of 79M, and `de_program` ($786k) is 9.9% of `program_expenses` ($7.91M).
  - Germany's 0.21 is kept only as the reason, as asked. The range 0.0005–0.015 is the one proposed.
  - The result is 2.548e-4, matching round 3's scratch run.
  - **But the write-up was not fully updated.** Round 3's fix named the write-up sentence about the anchor, and it still describes the removed step (finding 1).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | write-up, "How the model works" (`media_press_vs_trial`, #3 driver) | Stale method text. The write-up still says: "The second is anchored for the press on Germany's own media analysis, which put its coverage's real reach at about a fifth of its potential reach." Round 3's fix named this sentence for update. After e9e4e644 the press share no longer takes any potential-to-real cut. "Who" (about 0.3) comes from repeat exposure and readers who eat no meat. Germany's 0.21 now only supports reading the 79M as estimated reach. A donor reading this sentence would think the third-largest driver still cuts the reach to a fifth. That misdescribes the model's method for a top-3 driver, which is the change this round verifies. The round-3 bullet in "How this model was checked" describes the fix correctly, so the write-up contradicts itself. | writeups/animal-equality-charityevals-other-programmes.md, "How the model works", third paragraph; model `media_press_vs_trial` explainer ("So no further cut from potential to real reach"). | Replace the sentence with: "The second is anchored for the press on how the network counts its coverage: the 79 million are estimated views (about 46,000 a mention, an article's audience), reported the way Germany's media analysis reports estimated rather than potential reach, so only repeat exposure and readers who eat no meat are taken out, leaving about three tenths." | none (text) |
| 2 | low | presentation | write-up, "What drives the result" | The driver order is stale after the press share tripled. The tornado now runs `years_of_impact`, `species_existence_value`, `media_press_vs_trial`, `missing_data_discount`, `mobiliser_share`, `@ai_food_answers.smd_map_reduction`, `media_evidence_adj`. The write-up puts the press view fifth and the mobiliser's share sixth, and it ends with "how much a video view changes", which is no longer in the top 12. | audit-model tornado (this round) | Reorder: how long a change lasts; the value of a species kept from extinction; how much a press view changes; the missing-data step; the mobiliser's share; the size of the trials' effect; the media's evidence step. Drop the video view from the list. | none |
| 3 | low | presentation | write-up, "What isn't modelled" | Round 3's low 3 fix left a sentence fragment: "Viewers swapping red meat for chicken or eggs and viewers put off, in its low end." It sits after the video-views sentence, so "its" now reads as the video views. | writeups/animal-equality-charityevals-other-programmes.md | "Leaflets and info stands, the rescues and viewers who go on to volunteer or give are in the catch-all share, and viewers swapping red meat for chicken or eggs and viewers put off are in its low end. iAnimal films watched online are among the media's video views." | none |
| 4 | low | sensitivity | media_press_views | Carried over from round 3: an estimate with no range. Press is now about three quarters of the result. | preflight lint | Give it a range, e.g. 60M–90M, or say in the explainer why the default spread fits. | page range only |
| 5 | low | presentation | generated/distributions.json | The simulation is out of date for this model. | preflight | Run `npx tsx scripts/summaries.ts` before merging. | page range only |

Checked and fine:
- **No new double counting or credit change.** The change is one input's value, range and explainer. `press_attribution_share` still takes `mobiliser_share` once. `meals_credited` and `outcome_total` sum the three branches once.
- **Typed numbers.** `scripts/prose-numbers.ts` finds nothing stale. The two "0.0045" in the explainer are its own value. The summary has no typed result or share, and "uncertain by a factor of more than a hundred" holds (162×). "Which together give most of the result" holds (media 0.82).
- **Write-up and explainers.**
  - The write-up's "the media gives most of the result" holds.
  - "More than half the result comes from the side effects" holds: animals 26%, side effects 74%. The branches share `sads_per_meal` and the bridges, so the reweighting does not move this.
  - The route "Climate, health and land" (0.7) and the `beneficiaries_note` are unchanged and still fit.
  - The `us_viewer_share` explainer ("most of them the media's") holds more strongly than before.
- **Story.** `scripts/story.ts --check` holds. Its numbers are computed.
- **Cross-check wording.** The explainer still says Tonsor and Olynk (2011) "points higher than 0.0045". This is a qualitative cross-check the builder carried over. It sets nothing, and the pooled trials stay the base, so it is not a finding.
- **Peers.** No site text compares with other charities, a median or peers.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| media_press_vs_trial (reasons a–c) | https://animalequality.org/2025-annual-impact-report/; Wirkungsbericht 2025 p. 9 | verified in round 3 | The figures in the new explainer match those round 3 verified ("79+ million Estimated views", 1,700+ mentions; 36,219,716 and 7,744,776). The arithmetic was rechecked this round. |

No other cost or reach input changed.

## Drivers
1. `years_of_impact` (0.5, 0.1–2): judgment, anchored on the iAnimal trial's one-month follow-up and Faunalytics' lapse data.
2. `species_existence_value`: shared slider, through the land spared.
3. `media_press_vs_trial` (0.0045, 0.0005–0.015): judgment, anchored on platform and press reach definitions. Press is now about three quarters of the result.
4. `missing_data_discount`: shared.
5. `mobiliser_share`: shared, on the press branch only.

What would most improve the model: Animal Equality's method for the 79 million (which monitoring service, and whether it counts article or outlet audiences), and any measurement of what people who meet a farm-investigation story then eat.

Sanity check: a donor sees about 50,000 views per $1,000 and a result about a fifth of the charity's corporate work, most of it from press stories credited partly to the outlets. That is plausible for passing views. The only odd thing a donor would meet is finding 1's sentence, which describes a reach cut the model no longer makes.
