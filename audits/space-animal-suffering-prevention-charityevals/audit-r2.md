# Audit: space-animal-suffering-prevention-charityevals, round 2
Result: 5.269e-5 ced/$ = 6.015e-9 years of healthy life per 1,000 dollars (range 0.000–9.163e-8, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 2.199e-4 (×2.7e-5). Verdict: pass.
Model-sha: b47012e22997dccad9e980daa5df14386337d708a1d0b3bcd18c4f1f356be3a4
Rules: 0.5.11
Scope: unchanged from round 1. This is an idea model, so there are no accounts. It models the gallery's first option, "Space food", from Sentient Futures' 2027 residency entry "Avoid spreading suffering into space". The cost is five years of a new charity's budget, about $1.60 million. The benefit is the larvae reared for space-food research and closed-habitat tests that won asks would remove, counted for `$win_years_counted` years.
Preflight: pass. There are two lows. (1) `crewed_test_person_days_per_year` moves the result ×0.25 / ×12.5 on its own. This is a checked false positive: the row is a skewed judgment of a count, not a calendar year or a remainder. (2) generated/distributions.json is out of date. The brief says the generated files are current, and they are not part of the model.
Previous round: H1 resolved; M1 resolved; M2 resolved.

This is a scoped verification. It covers round 1's high and mediums, the fix commit (ffd296c9), and anything that commit could have broken. The fixes changed a top-5 driver (`crewed_test_person_days_per_year`, #2 in the tornado) and another top-5 driver (`insects_eaten_per_person_day`, #5). I re-ran `scripts/audit-model.ts` on the model as it now stands. The result is 6.015e-9. Round 1's scratch run predicted about 6.0e-9 for H1 and M1 together, so the two agree. That is −65% from round 1's 1.735e-8.

## Previous findings

| # | Round-1 finding | Status | Evidence in the model now |
|---|---|---|---|
| H1 | Crew-days a year about ten times their own reference class (best 1,500, 300–8,000) | resolved | The values are now 100 / 400 / 5,000, as proposed. The explainer gives the anchor as a number: "about 1,800 crew-days in the thirteen years 2014 to 2026, or about 140 a year, with no newer crewed test found". It explains the raise to 400 (ESA's insect team, China's lunar station, further Lunar Palace tests). It says what each end stands for, and that the figure is the average over the default window (this also answers L6). The write-up's Reach bullet no longer says "about one year-long Lunar Palace test a year"; it gives the 140-a-year record. The 2014 crew is now "three volunteers" and the 2017–18 crews "two groups of four rotating", which matches Wikipedia. A grep of the model, write-up and charity record found no leftover 1,500, 8,000 or 375,000. |
| M1 | Mealworms a crew-day rested on a misreading ("occasional protein") | resolved | "Occasional protein" is gone. The explainer now says "main source of protein" and sets the best guess at 130, the geometric middle of "dozens" (≈40) and the protein arithmetic (≈450), with the range 24–500 unchanged. This is the proposed fix. The row's source is now a reachable IANS report (OneIndia, 22 May 2014). I fetched it and the quote is there: "Volunteers spent 105 days on a diet of insects, including larvae of a beetle known as Tenebrio as the main source of protein". The "dozens" anchor is still quoted from search summaries of the 403 SCMP page, and the explainer says so. I found no reachable copy (search, 2026-12-01). That is round 1's L5, a low, and it does not reopen M1: the correction M1 asked for (the anchor and the best guess) is made. |
| M2 | The model summary did not say the result is mostly uncertainty | resolved | The summary ends: "Almost every input is a judgment, and the range runs over several orders of magnitude, from zero (where the charity closes) to {{high}}." `{{high}}` is a placeholder other models' summaries already use. With the model's own ranges, the joint low–high spans ≈1.8 million×. |

## New findings from the fixes

No new high or medium.

The fix commit also changed things outside the rows above. Each was checked and none moves the result:
- `beneficiaries` was re-split (SWE 0.2, FRA 0.1) and the note re-worded to match ESA's page. The same split is in `scripts/beneficiary-countries.ts`, and the weights sum to 1.
- `larval_survival` now cites Rowe's EA Forum summary. The shared mealworm SADs fact keeps the DOI and adds the summary in its note.
- The `p_success` explainer and the write-up now name the challenge's runners-up as Nolux and SATED (round 1's L7).
- The write-up's paragraph on the planetary protection review now gives the gallery's own reason (round 1's L1).
- The write-up gives a new reason for leaving out the NASA-rules option (round 1's L2).
- The write-up's "How this model was checked" describes round 1 correctly. Its "about two thirds" matches the −65% change.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L1 | low | source | `insects_eaten_per_person_day` | The "dozens" anchor still rests on search summaries of a page that returns 403 (carried over from round 1's L5; it does not reopen a round). The reachable IANS report says "45 percent of the meals comprised vegetables". Read alone, that suggests a heavy insect share, but it is not a count. | OneIndia/IANS, fetched. A search for the "dozens" quote found no reachable copy. | When it can be found, cite a measured intake from the Lunar Palace papers (Beihang's published diet tables, e.g. Fu et al. on Lunar Palace 365 in *Acta Astronautica*, 2025) in place of both anchors. Until then, leave as is. | none until a figure is found |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `insects_eaten_per_person_day` | https://www.oneindia.com/international/worms-can-form-part-of-astronauts-diet-chinese-study-1452074.html | verified | "larvae of a beetle known as Tenebrio as the main source of protein" (IANS, 2014), quoted exactly. |
| `insects_eaten_per_person_day` ("dozens") | https://www.scmp.com/news/china/article/1517052/scientists-tackle-final-frontier-worms-space | unreachable (403, as in round 1) | The explainer says it is from search summaries; no second copy found (L1). |
| `crewed_test_person_days_per_year` | https://en.wikipedia.org/wiki/Yuegong-1 | verified (round 1) | 105 days × 3 and 370 days (groups of four). The new anchor's arithmetic, 315 + about 1,480 ≈ 1,800 over 13 years ≈ 140 a year, checks. |

## Drivers
Top inputs (tornado, this round):
1. `chicken_vs_person`: a shared judgment.
2. `crewed_test_person_days_per_year`: a judgment, now anchored on the 2014–2026 record.
3. `@welfare_ranges.insect_vs_chicken`: a shared judgment (Rethink Priorities).
4. `@sad_factors.sads_per_farmed_mealworm`: a shared judgment, built the way the black soldier fly figure is.
5. `insects_eaten_per_person_day`: a judgment set between two anchors.

The model would improve most from counts of the insects these programmes rear and their crews eat. Beihang's diet and rearing tables, and the experiment plans of ESA's team, would give the two reach judgments a measured base. The gap to the cause's median comes from the reach and the insect weights, as round 1 found. It follows from the version chosen and from rule 2.9, and is recorded only here, never in the site text.
