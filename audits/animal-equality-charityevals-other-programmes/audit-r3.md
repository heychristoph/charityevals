# Audit: animal-equality-charityevals-other-programmes, round 3
Result: 0.01978 ced/$ = 1.170e-4 years of healthy life per 1,000 dollars (range 6.303e-6–0.001039, 0% of draws at or below zero); cause median 0.001231 (×0.095). Verdict: fix needed.
Model-sha: cb558eeafde8bf41afc7a828a48f97d8cc6eb35ec175751db055cdd0d0fcf8f5
Rules: 0.15.3
Scope: the network's "other programmes" line in 2025. It holds education talks, iAnimal screenings, media and rescues: 18% of $7,906,943 × 1.216 = $1.73M. The four lines add up to 100% (42 + 26 + 14 + 18), as charities/animal-equality.json lists them. Scope is unchanged since round 2.
- **What this round checks.** `git diff c8dece85..HEAD` (commit 3f9d6093). It is a scoped verification on the strongest model, because the fixes touched top drivers (`media_press_vs_trial` #5, `mobiliser_share` #6 and `media_video_vs_trial` #7 in the tornado).
- **Branches at the defaults.** iAnimal and talks give about 22% of the modelled result, video about 19% and press about 59%. The route shares (0.2 and 0.71 of the result, after the 10% catch-all) match.

Preflight: passes (no blocking line).
- The medium `shared-fact us_meal_mix` is as in rounds 1 and 2 (a low for the owner).
- Lows: `media_press_views` is an estimate with no range; the simulation is out of date.
- audit-model prints a medium `spread`: the model's own ranges span 37,310×. The page's 5–95% range is 165×, and the summary says "uncertain by a factor of more than a hundred". That is not reopened.
- audit-model also prints a medium `far-below` (0.095× the cause median). It is checked under Drivers. The low result is honest except for finding 1.

Previous round:
- #1 high (press views need the mobiliser's share): **resolved**.
  - The media branch is split. `video_attribution_share` = `media_attribution_share_shared` (`"credit": "delivery"`). `press_attribution_share` = `media_attribution_share_shared * mobiliser_share` (`"credit": "win"`). Only the row `mobiliser_share = $mobiliser_share` reads the setting (INV-22).
  - The iAnimal branch carries `delivery`. The weighted `attribution_share` reads all three branches.
  - The result is affine in the share: video and iAnimal at 1, press at s. The slider's low end (0.05) gives 5.96e-5 and does not break.
  - "No one else commits resources because of it" is gone from the media rows. The summary, the route note and the write-up's credit paragraph say the outlets share the credit.
  - There is no cost row of mobilised resources. That matches the site's other news-coverage credit (Doctors Without Borders' advocacy model), so it is not a finding.
  - The result moved from 3.002e-4 to 1.170e-4. That is −54% for the mobiliser's share, as round 2 computed, plus −7% from the video change.
- #2 medium (per-view shares need anchors): **resolved as asked**.
  - Video: `media_video_vs_trial` cites the platforms' view definitions for its dose.
  - Press: `media_press_vs_trial` cites Germany's potential and estimated reach (0.21, p. 9, footnotes 10–11). It names Tonsor and Olynk (2011) as the cross-check, says it points higher and says why the pooled trials stay the base.
  - But the press anchor is applied to a figure it probably does not describe. That is new finding 1, a high.
  - The video anchor and the halving it brought are judged in finding 2: well enough anchored, with a low.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | double-counting | media_press_vs_trial (#5 swing, 5.7e-5–3.2e-4) | New, from round 2's finding 2 fix. The explainer's "who" step starts from Germany's estimated/potential press reach (0.21) because "the network's 79 million mixes such estimates with outlets' whole audiences", then halves that to about a tenth. No source says the global figure includes outlets' whole audiences, and the evidence points the other way, so the reach deflation is probably applied to a figure that already carries it. (a) The source calls it "79+ million **Estimated** views in the media", the same word as Germany's "Geschätzte Reichweite". (b) 79M over 1,700+ mentions is about 46,000 per mention. That fits estimated audiences of articles and reports, not the summed monthly audiences of the outlets. (c) Germany's estimated reach (7,744,776) is about 10% of 79M, the same as Germany's share of the network's programme spending (EUR 696,655 of $7.9M). Germany's potential reach alone (36,219,716) would be 46% of the network's figure. The builder's own chain implies a factor of 0.1 / 0.21 ≈ 0.48 for repeat exposure and readers who already eat no meat. Without the reach deflation, "who" is that factor, trimmed for heavier repeat exposure over a year of 1,700 mentions. Press audiences are the general public, less selected for supporters than the views on its own channels, where "who" is also 0.1. This is the #5 driver and press is 59% of the result. | Animal Equality 2025 Annual Impact Report: "1,700+ Media mentions 79+ million Estimated views in the media" (re-fetched 2026-12-10; no method given). Wirkungsbericht 2025 p. 9: "Potenzielle Reichweite 36.219.716 / Geschätzte Reichweite 7.744.776". `de_program` and `program_expenses` rows. | In `media_press_vs_trial`, drop the potential-to-real step from "who". The network's figure is already estimated views; cite (a)–(c) above. Set "who" from repeat exposure and eligibility alone, about 0.3: the builder's 0.48, trimmed for readers who meet several of the year's stories. That gives 0.05 × 0.3 × 0.3 = 0.0045, range 0.0005–0.015. Keep Germany's 0.21 only as the reason the global figure is taken as estimated, not potential, reach. Update the write-up sentence "anchored for the press on Germany's own media analysis, which put its coverage's real reach at about a fifth of its potential reach", the summary's result and the "How this model was checked" list. Keep 0.0015 only if Animal Equality states that the 79M sums outlets' potential audiences, and cite that. Never tune toward a peer. | 1.170e-4 → 2.548e-4 (+118%; scratch run with 0.0045, 0.0005–0.015). With "who" 0.2 (0.003): +59%. |
| 2 | low | source | media_video_vs_trial | The builder halved the share (0.003 → 0.0015), citing platform view definitions. The anchor holds up. TechCrunch (26 March 2025) verifies that Shorts count every start or replay from 31 March 2025, matching TikTok and Reels. Facebook's 3-second view is its published definition. With about a fifth of counted views lasting 30 seconds or more, against a film of several minutes, a seconds-weighted dose is about 0.05: for example, 0.8 × about 3% + 0.2 × about 15%. So a twentieth is a fair best guess, and it moves the result away from the cause median, not toward it. Two gaps remain. The step from the anchor to "a twentieth" is not shown. The Medium page behind "about a fifth of counted views last 30 seconds" returned HTTP 403, so that clause is unverified. The video branch is about 19% of the result, so reverting the halving would be +19%. | TechCrunch, https://techcrunch.com/2025/03/26/youtube-is-changing-how-youtube-shorts-views-are-counted: "Shorts views will now count the number of times a creator's Short starts to play or replay … The change goes into effect on March 31". Medium (Hank Green): 403. | Show the arithmetic in the explainer: the share of views under 30 seconds × their share of a film, plus the rest × theirs. Replace the Medium link with a reachable copy or a primary source for the share of Facebook views lasting 30 seconds, or drop that clause. Keep 0.0015. | none at the best guess |
| 3 | low | presentation | write-up "What isn't modelled" | "iAnimal films watched online are among the media's video views. So are viewers swapping red meat for chicken or eggs and viewers put off, in its low end." Now "So are" reads as if those viewers were among the video views, but they are in the catch-all. | writeups/animal-equality-charityevals-other-programmes.md | Move the iAnimal sentence after "…in its low end." | none |
| 4 | low | sensitivity | media_press_views | Preflight lint: an estimate with no range. | preflight | Give it a range, e.g. 60M–90M, or say in the explainer why the estimate's default spread is right. | page range only |

Checked and fine:
- The split adds no double counting. `video_raw` and `press_raw` read the same `discounted_years`, `sads_per_meal` and `production_response`. The weighted reading rows use `video_raw + press_raw` for the shared media steps and separate the attribution shares. `meals_credited` and `outcome_total` sum the three branches once.
- `media_counterfactual_adj` (whether the audience would have seen other footage) and the mobiliser's share (who carries the stories) ask different questions (Convention 5).
- The volunteer-time co-funder share (`cash_credit_share`) still enters each branch once, before the mobiliser's share.
- The story sentence now counts views. The write-up's driver order matches the tornado. The route note on investigations paid from other lines is right and leaves the charity's total unchanged.
- No site text compares with other charities, a median or peers.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| media_press_views | https://animalequality.org/2025-annual-impact-report/ | verified | "1,700+ Media mentions 79+ million Estimated views in the media *Global data from January to December 2025"; the president's letter says "more than 78 million media views". No method is given (finding 1). |
| media_video_views | same | verified | "7.7+ MILLION VIDEO VIEWS". |
| media_press_vs_trial (anchor) | Wirkungsbericht 2025 p. 9, footnotes 10–11 | verified in round 2 | Potential 36,219,716 and estimated 7,744,776 (Landau Media). The numbers match the explainer; their application is finding 1. |
| media_press_vs_trial (cross-check) | https://econpapers.repec.org/RePEc:bla:jageco:v:62:y:2011:i:1:p:59-72 | verified in round 2 (abstract) | Described correctly. |
| media_video_vs_trial | https://techcrunch.com/2025/03/26/youtube-is-changing-how-youtube-shorts-views-are-counted | verified | Shorts count starts and replays from 31 March 2025. |
| media_video_vs_trial | https://medium.com/@hankgreen/is-facebook-lying-about-video-views-4fc41450a266 | unreachable (403) | "About a fifth last 30 seconds" is unverified (finding 2). |

## Drivers
1. `years_of_impact` (0.5, 0.1–2): judgment, anchored on the iAnimal trial's one-month follow-up and Faunalytics' lapse data.
2. `species_existence_value`: shared slider, through the land spared.
3. `missing_data_discount`: shared.
4. `@ai_food_answers.smd_map_reduction`: sourced.
5. `media_press_vs_trial` (0.0015): judgment. Its "who" step misreads the reach figure (finding 1). Next come `mobiliser_share` (shared) and `media_video_vs_trial` (judgment, anchored).

What would most improve the model: Animal Equality's method for the 79 million (estimated or potential audiences, and which monitoring service), and any measurement of what people who meet a farm-investigation story then eat.

Peers (far-below, 0.095× the cause median). I checked scope, reach and persistence in that order.
- **Scope.** Complete: the four programmes of the line, all in. The line's share is a shared judgment, and the four lines add to 1.
- **Reach.** Every view the network counts is credited here, including views of investigations paid from other lines, which raises this line.
- **Persistence.** Half a year for a full showing, with a passing view's shorter fade inside its share. That fits individual persuasion. The median is mostly corporate and policy wins credited `@reform_speedup` years.
- **Counting rule.** Video is credited about 0.012 meals per view (0.0015 × 16.4 meals a year × 0.5 years). That is close to the 0.01 meals per view in the site's other model of an animal charity's social-media views, so the rule is consistent. The press branch takes the mobiliser's share, as news coverage does elsewhere.
- **The cause of the gap.** Small judged per-view shares, short persistence, the media evidence step (0.4), the missing-data step and the mobiliser's share. The one part that is not honest is finding 1's double reach cut. After its fix the result is about 0.21× the median.
- The gap is never mentioned in site text.

Sanity check: a donor sees about 50,000 views per $1,000 and a result well below the charity's corporate work, most of it from press stories shared with the outlets. That is plausible for passing views. The one odd step, crediting a tenth of "estimated views" to distinct, changeable readers because of a potential-reach ratio, is finding 1.
