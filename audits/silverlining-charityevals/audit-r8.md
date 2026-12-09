# Audit: silverlining-charityevals, round 8 (scoped verification of fix e2c8e91f, rule ecosystem-earth-systems)

Result: 0.06423 years of healthy life per $1,000 (0.335 t CO₂e per dollar given; range -2.097e-5 – 1.026, 68% of draws at or below zero, as audit-model prints them). Round 7 was 0.06849 (−6%). Composition at the defaults: the heat channel about 85%, the climate-catastrophe channel 13% (1,817,874 of 2,085,374 outcome with `$climate_catastrophe_chance` at 0), AMOC and sea-level deaths about 2%.
Verdict: pass
Model-sha: 6c397daf841ec8e80c7c9474896c4f480178be550fa0982865ba881173fb13fe
Rules: 0.10.0
Scope: only round 7's findings and the fix (`git diff b36c2df4..e2c8e91f`): `catastrophe_discount`, `slr_years_to_2100`'s label and explainer, the summary's share and the write-up. Everything else as in round 7, not re-audited.
Preflight: 1 blocking line (gaps), pre-existing on main, out of scope. No new blocking line. audit-model's outlier and far-above mediums are pre-existing (round 7).
Previous round: #1 (medium, write-up not updated for the rule) resolved: "How the model works" now describes the AMOC, sea-level and catastrophe channels and that the tonnes' tipping share is taken out; "What isn't modelled" counts only ice-sheet tipping beyond the century's sea-level rise as left out; "The sign" gives −8% and the −5% sudden halt, also listed with the side effects. #2 (low, catastrophe timing) resolved: `catastrophe_discount` = pv_annuity_due(1, 4%, 60)/60 × 1.04^−(2100 − 60 − 2024) = 0.209 (was 0.32), the fix as written with the start read from `slr_years_to_2100`. #3 (low, $ a tonne) resolved: "about $3 a tonne" (1/0.335 = $2.99).

Checks (all pass unless a finding says otherwise):
- Discounting: the exponent runs from `period_last_year` (2024) to the decision year (2100 − `slr_years_to_2100`), 1 to 31 years over the row's 45-75 range, never negative; the channel takes no other wait (`years_until_avoided` 0), so nothing is discounted twice. `slr_years_to_2100` now drives both the sea-level and catastrophe channels, as its explainer says.
- Text: summary "about an eighth of it the catastrophe channel" (12.8%) and the write-up's "about an eighth" and "about 2%" (AMOC and sea level) hold; branch shares (e.g. research 28%) are unchanged because the change scales every branch alike.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|

No open finding.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| @catastrophe.xpt_end_year, period_last_year | facts/catastrophe.json; model row (Form 990) | read | 2100 and 2024, as the formula needs |

## Drivers
Unchanged at the top: the mobiliser's share, the discount rate, `decision_value_share`, the missing-data discount. `$climate_catastrophe_chance` at 0.03 gives 0.30; `slr_years_to_2100` now also moves the catastrophe channel.

Re-stamped (8 Dec 2026): catastrophe channel counted only while cooling lasts (Codex review on PR 114). Mechanical: headline 0.06423 → 0.06381 (−0.65%), 12 rows changed, against HEAD.

Re-stamped (9 Dec 2026), rule climate-growth-damages: Summary/write-up figures restated for the climate-growth-damages rule (shared fact 0.6 -> 2.05); rows unchanged; audited under that rule change's round 1. Mechanical: headline 0.06381 → 0.1125 (+76%), 16 rows changed, against fa7f645f.
