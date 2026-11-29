# Audit: special-olympics-charityevals-health, round 3
Result: 2.851e-6 uov/$ = 0.001240 years of healthy life per 1,000 dollars (range 0.0004179–0.005160, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.9356 (×0.0013). Verdict: pass.
Model-sha: 7e362d777eb2074b7bb55692e2fada5371b8a6768075a7333f1c2024873cd162
Rules: 0.5.1
Scope: unchanged from round 2. The cost is SOI's 2025 health cash × the shared screening (0.5) and training (0.2) shares, which is $21,872,288 of programme spending. The model has three branches: glasses, referrals and training. Fitness is in the sport model.
Preflight: pass (no blocking lines; two lows: generated/ summaries not rerun).
Previous round (round 3 is a scoped check of `git diff a2cd5a54 ff9db1fb`; the working tree matches ff9db1fb):
- #1 (high, `health_workers_trained`): resolved. The row is 47,593 (observed), from the Annual Health Report 2025's executive summary. That is 21,127 at events + 24,508 beyond them + 1,958 community health workers. The explainer gives the Reach Report's 165,985 and 114,180 and the 2024 itemised 49,858, and the sentence about "mostly short online courses" is gone. The page and quote are verified, and so is the 7,170 + 13,957 split.
- #2 (high, `train_evidence_adj`): resolved. It is formula `1`, with the proposed explainer, and `train_total_adj` reads it. The step from attitudes to practice is taken only in `train_practice_change_share`.
- #3 (medium, `train_practice_change_share`): resolved. Forsetlund 2021 (CD003030.pub3) is the anchor and is added to `resources`. The best guess is 0.04 (0.01–0.15), and Morin 2024 is kept as context. The review's figures are verified in its abstract: median 4.00%, interquartile range 0.29% to 13.00%, 65 comparisons.
- The lows were also applied. #4: `train_delay_years` is 1 (0–3), and `train_wait_discount` replaces `wait_discount` in `train_total_adj`. #5: 2025's glasses, urgent and non-urgent counts are in, with the ratios now over `people_reached`, which is the same report's 105,486.

Where the change in result comes from (0.001791 → 0.001240, −31%): the training branch fell from 54% of the result to 35%. Run with `health_workers_trained` = 0 on a scratch copy, the result is 0.000811, so training contributes about 0.00043. The reasons are the count (×0.29), evidence 0.5 → 1 (×2), practice change 0.05 → 0.04 (×0.8) and the added wait. The 2025 ratios (glasses 8.2% of screenings against 8.4%, urgent 4.4% against 4.2%, non-urgent 17.8% against 19.8%) move glasses and referrals by −2%.

Changes checked for new highs or mediums:
- `train_wait_discount` discounts only the wait before practice starts. The years of practice are discounted in `train_dalys_raw`'s `pv_annuity_due(1, $discount_rate, train_years)`, and the screenings' `benefit_midpoint_years` is 0, so nothing is discounted twice.
- `train_delay_years` is a duration, not a calendar year, so it may carry a range.
- `train_evidence_adj` no longer has a `domain`, which is right for a formula row.
- The summary and story have no stale count.
- The audit-model mediums "far-below" and "spread" are not new. Round 1 traced the first to small DALYs per screening (a gap the evidence supports). The summary already says nearly every step is a judgment.

None found. One low is below.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | normalization | `train_delay_years` | The best guess of 1 year is a little under the row's own arithmetic. About half of all those trained are students (13,957 of 21,127 at the events, and Addendum B's "Students Trained Outside of Healthy Athletes" beyond them), each two to four years from practice, which is about 1.5 years on average. | Health Report 2025, p. 6 and Addendum B (PDF p. 30). | Set the best guess to 1.5 (0–3), keeping the explainer's reasoning, or say why 1. | −0.7% (→ 0.001231) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `health_workers_trained` | Special-Olympics-Annual-Health-Report-2025.pdf, executive summary (PDF p. 4) | verified | "This year 21,127 clinicians and students were trained at Healthy Athletes events. Beyond events, 24,508 clinicians and students received training, and Community Health Worker training expanded to 1,958 participants globally." The training section also has "(7,170 clinicians and 13,957 students)". |
| `glasses_2025`, `urgent_referrals_2025`, `nonurgent_referrals_2025` | same, executive summary, Assessment | verified | "Healthy Athletes® conducted 105,486 screenings … The screenings generated 4,685 urgent and 18,757 non-urgent referrals and 8,632 pairs of prescription eyewear". |
| `people_reached` (denominator of the new ratios) | same page; Reach Report 2025 | verified | 105,486 in both. |
| `train_practice_change_share` anchor | Europe PMC record of doi 10.1002/14651858.CD003030.pub3 | verified | "65 comparisons, 7868 health professionals … adjusted risk difference 6.79% … median 4.00%; interquartile range 0.29% to 13.00%". |

## Drivers
- `$missing_data_discount`: a shared slider.
- `train_practice_change_share`: a judgment, now anchored on Forsetlund 2021.
- `train_patients_per_year`, `train_dalys_per_patient_year` and `train_years`: judgments.
- `glasses_years`, `glasses_wear_share` and `glasses_counterfactual_adj`: judgments, of the same size as the training rows.

What would most improve the model is unchanged: SOI's health spending by activity (it reports this to CDC), any follow-up of trained clinicians' practice, and Opening Eyes acuity data.
