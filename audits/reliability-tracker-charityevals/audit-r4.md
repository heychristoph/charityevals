# Audit: reliability-tracker-charityevals, round 4
Result: 5.103e-5 daly/$ = 0.0510 years of healthy life per 1,000 dollars (range 0.000–0.485, 19% of draws at or below zero, as audit-model prints them: the page's); cause median 0.802 (×0.064). Verdict: pass.
Model-sha: 9c8df96be73a3cba49d071bed5a5cddee5295d65493b56410d6b6d607cbf823c
Rules: 0.7.1
Scope: a scoped verification of the change since round 3 (f65e2361 to 8e22f830): the model, the write-up, the idea row in inventory/ideas-2026-11.md and the regenerated files. The change fixes round 3's findings:
- `promise_misuse_share` is now defined over catastrophe-relevant promises and anchored on counts, at 0.12 (0.04–0.30).
- `promise_item_share` has a high end of 0.45.
- `ai_cf_misuse` and `ai_cf_misalignment` have zero-division guards.
- The overlap wording in `gaps` and in `promise_cf` is reworded.
- The details on the Seoul Tracker and Watchtower are re-sourced.
- The write-up's sentences on misuse promises are rewritten.

Nothing else changed: no value, row or chain outside these. The idea and version are as in rounds 1 to 3.
Preflight: pass. The only line is a low one: generated/distributions.json is out of date.
Previous round: round 3's one medium (`promise_misuse_share` above every count and over a mixed base) is **resolved**. Round 3's five lows are fixed; low 4 is fixed in the model only (see finding 2). The earlier rounds' high and mediums stay resolved.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up, "Biggest uncertainties" | **Wrong label on the 211, and mixed bases.** The write-up says "0 to 2 of SiPoly's 161 promises, against 2 to 3 of its 211 catastrophe-relevant predictions". SiPoly's 211 catastrophe-relevant items are 176 predictions plus 35 promises, so 211 is not a count of predictions. The comparison also sets all 161 promises against catastrophe-relevant items only. On matching bases, the promises' rate is 0–6% and the predictions' rate is 1.1–1.7%. "As rare as" is therefore loose. The same base issue, from round 1, sits in `prediction_misuse_share`'s explainer: "of the 211 tagged ..., 2 are about misuse ... 0.9% to 1.4%". Over predictions only, that rate is 1.1% to 1.7%. | SiPoly claims API, pages 1–10 (404 items), retrieved 3 December 2026, our count: 211 items are tagged capabilities, agi-timelines or risk-safety, of which 176 are predictions and 35 promises. The 2–3 misuse items are all predictions. | Write-up: "0 to 2 of SiPoly's 35 catastrophe-relevant promises (0% to 6%), against 2 to 3 of its 176 catastrophe-relevant predictions (1% to 2%)". Change "as rare as" to "about as rare as". `prediction_misuse_share` explainer: "of the 176 catastrophe-relevant predictions (211 items with the promises), 2 ... 1.1% to 1.7%". | none: the best guess of 2% stands |
| 2 | low | presentation | write-up, "Who does something close"; inventory row | **Round 3's low 4 is fixed in the model only.** The write-up still says "the shared change is counted once here, through the share for promises, which takes the existing promise trackers out". The idea row still ends "counted once through promise_cf". Both read as if `promise_cf` nets the sibling ideas. It nets only the running promise trackers. | Write-up and inventory/ideas-2026-11.md at 8e22f830. | Use the model's new wording: "None is founded, so none is netted against this one (I8); the running promise trackers are netted through the share for promises." In the idea row: "Overlaps the ai-company-ratings-agency and frontier-lab-accountability ideas (both unfounded, not netted, I8)". | none |
| 3 | low | structure | generated/distributions.json | Preflight low: the stored simulation is out of date, though the commit touched the file. | Preflight. | Run `npx tsx scripts/summaries.ts` after the last model edit, and commit the result. | none |

## Verification of round 3's findings

- **Medium 1, promise_misuse_share: resolved.**
  - The label and explainer now define the row over catastrophe-relevant promises.
  - The halving for "promises not about safety" is gone. `catastrophe_relevant_share` already removes product items.
  - The counts are right. In our recount of the API (161 promises, 35 catastrophe-relevant, 15 risk-and-safety), no promise is clearly about weapons, cyber or bio safeguards. Two are borderline, both from EO 14110 (item 333, AI risk assessments for critical infrastructure; item 332, frontier developers' reports to the government).
  - Google DeepMind's "Frontier Safety Framework fully implemented by early 2025" (item 76) could be a third borderline item, since that framework has CBRN and cyber levels. That makes 0–3 of 35 (0–9%). It doesn't move the best guess.
  - The Seoul Tracker describes the commitments as "'red line' risk evaluation policies", in general terms and none specific to misuse (verified).
  - The 24% high anchor is the ratings agency's `misuse_rating_share` (0.24), unchanged. It is a fair anchor for a tracker that itemises each threshold of the frameworks, which `promise_item_share` names as in scope.
  - 12% lies between the counts and that anchor and is labelled a judgment, with a range of 0.04–0.30. This is a best guess with its anchors named, not a tuned or conservative case.
  - The result moves 0.072 → 0.051 (−29%), as round 3 predicted.
- **Low 2, promise_item_share: fixed.** The high end is 0.45, anchored on SiPoly's 40% (161 of 404, verified again).
- **Low 3, zero-division guards: fixed.** Engine runs on scratch copies:
  - `promise_item_share` 0 and `prediction_misuse_share` 0: `misuse_claim_share` is 0, `ai_cf_misuse` falls back to 0.35 and the adjustment is 0.50, not NaN.
  - `misuse_claim_share` 1 (either way): `ai_cf_misalignment` falls back to 0.50 and the adjustment is finite.
- **Low 4, overlap wording: fixed** in `gaps` and the `promise_cf` explainer. The write-up and idea row still use the old wording (finding 2).
- **Low 5, Seoul Tracker details: fixed.**
  - The launch claim is gone. The page shows "Deadline: Feb 10, 2025" and "sixteen leading tech organizations", both verified.
  - Watchtower now cites its own page, which says "Watchtower tracks changes to, and violations of, corporate AI safety policies". The model's "logs changes to the companies' published policies and commitments" matches it.
- **Low 6, stored simulation:** the file was regenerated, but preflight still calls it out of date (finding 3).

## New rows and arithmetic

From the engine at the defaults:
- `misuse_claim_share` = 0.75 × 0.02 + 0.25 × 0.12 = 0.045.
- `ai_cf_misuse` = (0.00525 + 0.006) / 0.045 = 0.25.
- `ai_cf_misalignment` = (0.3675 + 0.044) / 0.955 = 0.431.
- `ai_counterfactual_adj` = (7,500.5 × 0.25 + 1,625.2 × 0.431) / 9,125.7 = 0.282.

The misuse items carry 73% of the counterfactual-weighted value: promises 53% of that, predictions 47%. This bears out the write-up's new sentence: "much of the result comes from the few misuse items, about as much from promises ... as from predictions". The new `if()` guards change nothing at the defaults or inside the ranges.

No new double count, sign error or unsourced number. The source added to `promise_misuse_share` is the count's API and checks out. No sentence compares with peers or a median. The result is 0.051 (range 0–0.48), which bears out the builder's report.

## Sanity check

The page shows 0.051 years per $1,000, a range of 0–0.48, and 19% of draws at zero (the new charity closing). The result sits at ×0.064 of the cause median. Round 1 traced that gap to the misalignment preset carrying most items, and the model does not tune toward the median. After the fix, scoring promises raises the result by about 28% over round 2's 0.040. The rise comes from counted misuse promises and a low `promise_cf`, which is plausible for a stream already tracked by others.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| promise_misuse_share | https://sipoly.si/wp-json/sipoly/v1/claims (pages 1–10) | verified | 404 items: 243 predictions, 161 promises. 35 promises are catastrophe-relevant, 15 risk-and-safety. 0 promises are clearly about misuse safeguards; 2 are borderline (EO 14110 items 332 and 333), 3 if Google DeepMind's FSF implementation counts. See finding 1 for the 211. |
| promise_misuse_share | https://www.seoul-tracker.org/ | verified | fetch.sh 200: "sixteen leading tech organizations pledged to implement 'red line' risk evaluation policies"; five components, none specific to misuse. |
| promise_misuse_share | models/catastrophic-risk/ai-company-ratings-agency-charityevals.json | verified | `misuse_rating_share` best 0.24. |
| promise_item_share | same API | verified | 161 of 404 = 40%. |
| promise_cf | https://www.seoul-tracker.org/ | verified | "Deadline: Feb 10, 2025"; 6 Fulfilled, 4 Partial, 6 Unfulfilled; 16 companies. |
| promise_cf | https://www.themidasproject.com/watchtower | verified | "Watchtower tracks changes to, and violations of, corporate AI safety policies"; entries through 29 October 2026. |

## Drivers
1. `$ai_catastrophe_chance` (shared slider, judgment): 0.0039–0.51.
2. `@catastrophe.ai_misuse_catastrophe_cut_per_million` (shared estimate): 0.018–0.38.
3. `mobiliser_share` and `win_years_counted` (shared): 0.0085–0.17 and 0.011–0.16.
4. `missing_data_discount` (shared): 0.010–0.10.
5. `tracker_uptake_adj` (judgment, the model's largest own driver): 0.014–0.082. `promise_misuse_share` (judgment, counted anchors) gives 0.038–0.080.

What would most improve the model: itemise the misuse thresholds in the companies' current safety frameworks (OpenAI, Anthropic, Google DeepMind, Meta) as promises, to replace the 24% high anchor with a direct count.

Re-stamped (3 Dec 2026): Round 4's three lows fixed: SiPoly count basis in the write-up and prediction_misuse_share explainer, overlap wording carried to the write-up and idea row, summaries regenerated; no value changed. Mechanical: headline unchanged, against 8e22f830.

Re-stamped (3 Dec 2026): Routes list added (impact-routes.md section 5) with matching gaps entries, and the routes table, chosen version and ceiling check opening the write-up's How the impact would happen; no value or formula changed (any rows counted as changed are the site-wide value-unit rows, value_per_death and kin, rescaled since the audited commit). Mechanical: headline unchanged, against e0a9954a.
