# Audit: american-heart-association-charityevals, round 2 (scoped verification)
Result: 2.309e-6 daly/$ = 0.002309 years of healthy life per 1,000 dollars (range 5.946e-4–0.009539, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.9356 (×0.0025). Verdict: pass.
Model-sha: 786ad4962d649a25d8cd0fd46b1f82894488dfc6d437d9877dbb4c321985195b
Rules: 0.5.1
Scope: round 1's two mediums and the changes made for them (`git diff 6325a445 7913d1eb`), plus any new high or medium those changes brought. No full re-audit. Programmes and year unchanged from round 1 (research and public health education with advocacy, year to June 30, 2026).
Preflight: pass (two lows: generated/distributions.json and generated/usage.json out of date; run `npx tsx scripts/summaries.ts`).
Previous round: medium 1 (volunteers' time in the public-education credit): resolved. Medium 2 (the field's funding range and British Heart Foundation's typed share): resolved. Lows 3–11: fixed as proposed, and verified in passing. Low 12 (regenerated summaries): declined, which a low allows.

Result before 0.002437 (round 1), after 0.002309 (−5%), within round 1's stated effect for medium 1 (−5% to −12%).

## Checked
- **Medium 1.** `edu_volunteer_hours` is a ranged judgment: 2 million hours, 0.5 to 6 million. It is anchored on the 990's 32.6 million volunteers (verified in round 1), with walk and event participants excluded, and on the 16,000 schools' coordinators, Go Red and board volunteers. `edu_volunteer_value` = hours × `us_hour_value`, which reads `@united_states.volunteer_hour_value_2024` ($34.79), the same row as in the -community and -professional models. `edu_attribution_share_shared` = (376,455 − 53,624) / (376,455 + 69,580) = 72.4%. That is cash over cash plus donated media plus volunteers' time, as Convention 2 and normalization.md 2.24 ask, with nothing cut twice. `edu_cash_share` stays as a reading row. `adv_attribution_share_shared`'s explainer now says the Heart Powered advocates' time is inside its judgment.
- **Medium 2.** `facts/cardiovascular_research.json` `world_funding_usd` is now $17bn–$40bn, which matches its explainer: industry at 4% to 12% of $288bn plus $5-6bn of non-commercial funding. The best guess stays $26bn. This model reads it through the new row `world_research_funding`, and british-heart-foundation-charityevals reads it in `research_attribution_share_shared` (see that model's round-4 receipt). The fact is 9th in BHF's tornado and outside this model's top 12.
- **New figures.** `@death_ages.cvd_dalys_world` (436,235,460; 400M–470M) is the same figure both models typed before, so the result does not change. `cvd_dalys_usa` is back at GBD 2019's 16.1M. `cvd_deaths_per_daly_usa` is a point, 0.0559 = 900,760 / 16,107,932. Neither brings a new high or medium.
- **Write-up.** `{{low}}`–`{{high}}` is gone from the opening. The body uses live rows. The audit paragraph lists round 1 and what changed.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up, "How this model was checked" | It says public education's share "fell from 86% to about 70%". The model gives 72.4%. | `(phe_spend − phe_inkind) / (phe_spend + edu_volunteer_value)` = 322,831 / 446,035. | Write "to about 72%", or render it with `{{row:edu_attribution_share_shared}}`. After this round, add round 2 (pass, no open high or medium). | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| edu_volunteer_hours (anchor) | heart.org AHA_2024_2025_IRS_Form_990.pdf, Part I line 6 (IRS e-file XML) | verified (round 1) | `TotalVolunteersCnt` 32,641,955. The hours themselves are a judgment, filed as one. |
| @united_states.volunteer_hour_value_2024 | shared fact | — | Shared and already read by the sister models. |
| @cardiovascular_research.world_funding_usd | shared fact (judgment) | consistent | The range now follows its own explainer's 4% to 12%. |

## Drivers
Unchanged from round 1: `$missing_data_discount`, `$mobiliser_share`, `@next_dollar.american_heart_association` (verified), `@cardiovascular_research.share_burden_averted_per_research_year` (shared judgment), then `$discount_rate`. `edu_volunteer_hours` is not among the top 12 swings. Peers: round 1's tracing still holds. The result sits with the other research funders built on the same template, and the gap below the cause median comes from the family's structure (not for site text).

Re-stamped (29 Nov 2026): years brought forward reads the shared @medical_research.years_brought_forward (same 2/5/15 judgment); no value changed. Mechanical: headline unchanged, against 7913d1eb.
