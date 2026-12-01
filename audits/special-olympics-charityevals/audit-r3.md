# Audit: special-olympics-charityevals, round 3
Result: 9.706e-6 daly/$ = 0.009706 years of healthy life per 1,000 dollars (range 0.001985–0.03899, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.9356 (×0.010). Verdict: pass.
Model-sha: 4c17a0d47dc24953a6daf0302e3f410dec2b21669089fa680b3694091f85d777
Rules: 0.5.1
Scope: unchanged from round 2 (SOI and affiliates, 2025 audited accounts; sport, Unified Champion Schools and the fitness branch; cost $111,763,875 of programme spending, matching the charity record's `sport-and-schools` line).
Preflight: pass (no blocking lines; two lows: generated/ summaries not rerun).
Previous round: round 2 passed with no open high or medium. This round checks only the change made since: its low #1, adopted in ff9db1fb, which counts the fitness branch from 105,110 athletes. That change is verified:
- `fit_participants` is 105,110 (observed), from the Annual Health Report 2025. Its "2025 Metrics: Prevention" panel (PDF p. 9) gives "# of athletes in fitness", 39,733 international and 65,377 US, which sum to 105,110. Addendum B's total column (PDF p. 30) prints the same 105,110 and 65,377.
- The label says 2025, as Convention 9 asks (the same year as the cost).
- The explainer keeps 2024's 127,314 and the annual report's 300,000 as the wider headline.
- `fit_attribution_share_shared`'s explainer now says about $89 a participant, and $9.37m ÷ 105,110 = $89.
- The write-up's fitness bullet and its "How this model was checked" paragraph are updated.
- The result is 0.01032 → 0.009706 (−6%), as round 2 estimated. With `fit_participants` at 0 on a scratch copy it is 0.009376, so the fitness branch is now 3.4% of the result (9% before).

New highs or mediums from the change: none. audit-model's "far-below" and "spread" lines are the ones round 1 traced: the gap with peers is supported by the evidence, and the summary already says the range is mostly judgment. One new low follows from the change.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `beneficiaries`, `beneficiaries_note` | The note's shares of the result are from before the change. It says fitness is "about 9%" and "three-quarters US", sport "about 74%" and schools "about 17%". `beneficiaries` was built from those shares (USA 0.373). | Scratch run with `fit_participants` 0: 0.009376 against 0.009706, so fitness is 3.4%. The Health Report counts 65,377 of 105,110 fitness athletes in the US (62%). | Recompute from the live shares: schools about 18%, fitness about 3% (62% US) and sport about 79%, split by the Reach Report regions as now. That makes the USA about 0.34, with the other countries scaled up to match. Update the note's percentages to these. | none at the defaults (the shares move only the reader's distance weighting) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `fit_participants` | https://media.specialolympics.org/resources/research/health/Special-Olympics-Annual-Health-Report-2025.pdf, PDF p. 9 and Addendum B (PDF p. 30) | verified | "# OF ATHLETES IN FITNESS": international 39,733 and US 65,377. Addendum B total 105,110. |

## Drivers
Unchanged from round 2:
- `sport_effect_sd`: a judgment, with a reference class.
- `$missing_data_discount` and `$daly_per_wellby`: shared sliders.
- `soi_vs_programme_value` and `sport_implementation_adj`: judgments.

What would most improve the model is still a controlled measure of Special Olympics' effect on wellbeing.
