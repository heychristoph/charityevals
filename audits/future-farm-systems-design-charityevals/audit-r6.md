# Audit: future-farm-systems-design-charityevals, round 6 (scoped verification of rules sads-v2 and broiler-breeders)
Result: 0.04052 ced/$ = 2.398e-4 years of healthy life per $1,000 (range 0.000 – 0.006319, 76% of draws at or below zero, as audit-model prints them: most draws are zero, as the summary says); main was 0.04346 ced/$ = 1.153e-4 (x2.08). Composition at the defaults: barn design (2026 SADs) 77% of the animals' result, welfare alarms (2025 SADs) 23%, both with the effects not modelled.
Verdict: pass
Model-sha: 19a32e09af60bcb718c7dbba300149a2c31540e45f7ebd875ae760718b9cb486
Rules: 0.11.1
Scope: what the two rules changed in this model. `git diff 6ca6ece6..HEAD` on the model file and write-up is empty. Facts it reads that moved: `sads_per_broiler_welfare_alarms_acted_on` 0.03 -> 0.02281 (the broiler restated to v2 days on the 2025 weight, x0.76; not given the breeders' part, as the broiler-breeders rule says: "the space-only, alarm and selection facts stay on the broiler's own part"); `$chicken_vs_person` x2.23. The barn branch's `sads_per_severe_footpad_lesion_averted` is already 2026 SADs and did not move.
Preflight: passes (no blocking line; low: generated/distributions.json out of date). audit-model: no high, no medium (one low, the spread, which the summary states).

## Checks
- **The move is the rules'.** Alarm branch: `alarm_outcome` 6,408 -> 4,872 SADs (x0.76, the fact) and in ced 0.0123 -> 0.0093 times the slider 2.23 in healthy years: x1.70. Barn branch: `barn_outcome` unchanged (46,931 SADs, 2026 days with species weight 1), ced 0.0312 unchanged, times 2.23. Together x2.08, the weighted mean of the two, as the rule says for figures already in 2026 SADs (barn, x2.2) and for a broiler figure restated lower (alarms).
- **Judgments anchored on the old shared figure.** `alarm_wet_litter_share` (a third of the alarm gain, "used only to take out what the barn design already does") is a share of the alarm figure, not a number of SADs; the restatement scales the whole figure, so it stands. `unmodelled_benefits_adj`, `intensification_side_effect` and `barn_relative_fall` are shares. No model-own SADs constant on the 2024 basis sits beside v2 facts in a formula.
- **Species step.** `ced_chicken` still divides by the 2025 weight and multiplies by Rethink's chicken range; `ced_chicken_2026` by the 2026 weight (1). Each branch goes through its own version, as the row explainers say; the restated fact keeps the 2025 basis, so no formula changes.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | presentation | writeups/future-farm-systems-design-charityevals.md, routes table lines 19-20 | Shares of the result typed from before the rules: barn "about 58%", alarms "about 23%". Recomputed at the defaults (ced, without the catch-alls' 13%): barn about 67%, alarms about 20%. | Barn "about 67%", alarms "about 20%"; the same in the routes' `share` (0.58 -> 0.67, 0.23 -> 0.20). | Text only |
| 2 | low | text | gaps: "Same makers' pig and layer systems" | "about 5 million pigs ... at about 0.15 SADs each" is the model's own figure on an old pig basis; the rule restated shared pig days. The +6% is in `unmodelled_benefits_adj` (a judgment), so no number moves. | Replace "0.15 SADs each" with the shared pig figure it is meant to track, or say "no anchor on the 2026 basis". | Text only |

## Sources checked
No sourced number changed; none re-fetched.

## Drivers
win_years_counted, mobiliser_share, daly_per_sad, missing_data_discount, engaged_vendor_share, `sads_per_severe_footpad_lesion_averted` (0.47 – 6): unchanged by the rules apart from the slider.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
