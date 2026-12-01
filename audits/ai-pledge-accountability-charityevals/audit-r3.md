# Audit: ai-pledge-accountability-charityevals, round 3
Result: 0.2863 ced/$ = 3.268e-5 years of healthy life per 1,000 dollars (range 0.000–2.785e-4, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 2.199e-4 (×0.15). Verdict: pass.
Model-sha: 79c68eaf5af3ab322746144e05ea9666e74b1fc87a4cb74018a32cd2107cebee
Rules: 0.5.11
Scope: a scoped verification (Rounds). It checks round 2's one medium (finding 1, hens_per_pledge) and the changes in commit 7a745a0c, for any new high or medium. Lows are the builder's and are not re-opened. The idea's scope is unchanged: AI-run follow-up of cage-free pledges in Asia-Pacific and Latin America over the new charity's first five years, about $1.72 million. The AI-first budget and the AI-quality row (automated_follow_up_vs_campaigner) are still the idea's own typed inputs. Because the fix touches a top-10 driver, this round was run on the strongest model.
Preflight: pass (no blocking line). Two lows on generated files (distributions.json, usage.json), cleared by `npx tsx scripts/summaries.ts`.
Previous round: finding 1 (medium, hens_per_pledge): resolved. (a) The small-pledge mean is now gross: Sheet8 column I, before column AF's credit to other organisations, 160,392 hens for 47 pledges, 3,413 each. It is also the `low`, 3,400. (b) The national-firm weight is now the sheet's own count, 3 national firms against 47 small pledges, 3 of 50 (6%). This is the fallback that round 2's fix allowed when the Chicken Watch count can't be made. Best = 0.94 × 3,413 + 0.06 × 42,384 = 5,751, typed as 5,750. `high` stays 30,000. Rounds 1 and 2 had no other high or medium.

What the changes do, checked:
- **Figures re-fetched.** The cited sheet was exported again as xlsx on 2026-12-01. Sheet8!I3:I53 has 51 entries, totalling 1,296,635.4. Arcor (row 4) is 1,135,943. Jaidee (row 10), Harmony Life (row 12) and Koi Dumplings (row 18) are 100 each. The remainder is 160,392 hens for 47 pledges. The row's `cell` now points at the column the figure comes from.
- **The high end's arithmetic.** The explainer says 30,000 matches "about two thirds national firms at these sizes", and 0.33 × 3,400 + 0.67 × 42,400 = 29,530, which holds. It also says "a third national firms with a few larger than Sinergia's three": at these sizes a third gives about 16,300, so that case needs firms larger than these, as it says. The range, 3,400 to 30,000 around a best of 5,750, is right-skewed. That fits a weight whose only count comes from one campaigner's choice of targets.
- **Chicken Watch.** https://chickenwatch.org/progress-tracker returns a 16 KB shell that renders its table in script, with no CSV or data link in the page. So the claim that it cannot be counted by company type here holds.
- **Result.** The result moves 4.547e-5 → 3.268e-5 (−28%), as round 2 predicted for (a) and (b) together. hens_per_pledge now runs 1.933e-5 – 1.705e-4 on the tornado, 7th. The draws at or below zero fall from 23% to 20%.
- **Write-up and summary.** Every result in the write-up and the summary is still a live placeholder. Three new statements were checked against the model, and all three are true: "About one draw in five is zero or below" (20%), "lower the result by more than a quarter" (−28%), and "the restaurants, cafés and hotels … average a few thousand hens" (3,400). No stale 2,300, 8,000 or 15% is left in the row, the write-up or the summary. Neither compares with peers or a median.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | hens_per_pledge | The weight "3 of the 50 pledges" leaves Arcor out of the count, as it is left out of the small-pledge mean. That is the same rule on both sides, and consistent: the largest pledges are pressed by the groups above. The weight's sentence does not say so, though, and a reader who counts Arcor as a fourth large firm gets 4 of 51 (8%) and a best of about 6,500. | Sheet8 has 51 entries in I3:I53. With the three already met left out, that is 48, and with Arcor also left out, 47 small pledges. Adding the 3 Tier 2a firms gives 50. | In the explainer, after "3 of the 50 pledges (6%)", add "(Arcor, a multinational whose regional pledge is over a million hens, is left out of both the count and the mean, like the other largest pledges)". | None (text). Counting Arcor at the national-firm size would be +13%. |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| hens_per_pledge | https://docs.google.com/spreadsheets/d/1JGpO5Lrp7tXSM_G9YqxPip76efXWN01z61H4A51G9q8/edit (xlsx export, 2026-12-01) | verified | Column I total 1,296,635, Arcor 1,135,943, three met pledges 100 each, 47 small pledges 160,392. Tier 2a 127,153 hens was verified in round 2. |
| hens_per_pledge (note) | https://chickenwatch.org/progress-tracker | verified (claim) | The page is rendered in script, with no export link, so the tracker cannot be counted by company type here. |

## Drivers
1. chicken_vs_person (shared slider).
2. mobiliser_share, win_years_counted, daly_per_sad, missing_data_discount (shared).
3. pressure_share_not_yet (judgment, ×9), anchored on the site's (0.92 − 0.77) / 0.92 ≈ 0.16.
4. hens_per_pledge (judgment from a numbered reference class, ×8.8 across 3,400 to 30,000). What would most improve it: a count by company type of the due, unreported cage-free pledges in the two regions, for example by hand from Chicken Watch's tracker or from the Open Wing Alliance's regional lists.
5. automated_follow_up_vs_campaigner (the AI-quality judgment, −0.15 to 0.6, ×3.7), then pledges_unfulfilled and share_not_pressed_by_others (each ×3). A pilot comparing letters with no letters would settle the first.

At 0.15 of the cause median, the result needs no row traced.

Re-stamped (1 Dec 2026): Round 3's low fixed: the hens_per_pledge explainer says Arcor is left out of the 3-of-50 count too (wording only). Mechanical: headline unchanged, against 7a745a0c.
