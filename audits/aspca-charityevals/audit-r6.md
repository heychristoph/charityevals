# Audit: aspca-charityevals, round 6 (scoped verification)

Result: 1.171 ced/$ = 1.336e-4 years of healthy life per $1,000 (range 2.169e-5 – 5.802e-4, 0% of draws at or below zero, as audit-model prints them); cause median 1.610e-4 (×0.83). Verdict: **pass** (0 high, 0 medium, 2 low).
Model-sha: 589aebe9b34935a62e0916f3d6277f2f74e8610f589a508a13a7919db1a33c57
Rules: 0.5.1
Scope: unchanged from earlier rounds (every companion-animal programme in the 2025 audited accounts; farm work in its own model). This round covers only `git diff 2abc9f72 6fe5404b -- models/animal-welfare/aspca-charityevals.json facts/`: three judgments moved into facts/companion_animals.json, and the pet-food owners' term in `wellbys_people` capped at the days the food lasts.
Preflight: pass (two lows: generated/distributions.json and usage.json out of date; not blocking).
Previous round: round 5 had no high or medium; nothing open.

## Checks

- **Nothing else changed.** Row values recomputed before (2abc9f72) and after (6fe5404b) with the repo's engine: only `wellbys_people` (798.28 → 779.68 WELLBYs), `wellbys_bridged`, `ced_from_wellby` and `ced_per_donor_dollar` move. Headline 1.368e-4 → 1.336e-4 (−2.3%). The old model file run against today's facts gives 1.368e-4, so the new facts files change nothing else.
- **Facts moved unchanged.** `@companion_animals.pain_days_unowned_adult_life` 15/50/150 days, `owner_burden_gap_sd` 0.1/0.33/0.6 SD, `owner_years_burdened` 0.03/0.1/0.3 years: the same values, kinds and Spitznagel source as the model's old literals. Only change: `owner_burden_gap_sd`'s domain is now `positive` (was `share`), which is the right kind for an SD gap; no effect at the best guess. The Humane World model reads the same three facts.
- **New source on `owner_years_burdened`** (Pets for Life data report): fetched; "Of all the pets met, 88% were unaltered when met and 69% had never before seen a veterinarian" is there (page number not checked: the extraction has no page breaks). Spitznagel et al. 2017 was verified in earlier rounds and is unchanged.
- **The cap.** Food term = gap × WELLBYs per SD-year × min(`own_years_burdened`, `food_days_per_household` / 365) × `own_share_burdened_need` × households (non-disaster meals / meals per pet-day / days per household / pets per household) × the disaster branch's counterfactual, credit and delivery × missing-data step. When the food runs out before the burden would (30 days < 36.5 at the best guesses) the term no longer depends on days per household: the owners are eased for the food-days delivered, which is right. The other owners' terms still use `own_ls_gain` unchanged. Hand check: 0.33 × 2 × 0.0822 × 0.9 × 15,625 × 0.5 × 0.5 × 0.9 × 0.5 = 85.8 WELLBYs, was 104.4; the difference (18.6) is the engine's.
- **Consistency with Humane World.** Same min() form and the same shared facts. Differences that are right for the ASPCA: a literal 365 instead of HW's `days_per_year` row (cosmetic, as in 37 other formulas on the site); `(1 − food_disaster_share)` in place of HW's `food_owned_share` (the ASPCA's meals figure mixes disaster response, already counted in the disaster branch, with pet food assistance to owners; HW's 0.8 is for trucks sent to shelters' own animals, which the ASPCA's 990 doesn't describe); the disaster branch's adjustments for the food (unchanged from earlier rounds).
- **Story:** `story.ts --check` holds. Summary: unaffected.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | writeups/aspca-charityevals.md line 19 | "most from the clinics, then pet food" is now out of order: at the defaults the owners' WELLBYs are clinics 540, poison control 94, pet food 86, disasters 41, grants 20. | Hand split of `wellbys_people` (sums to the engine's 779.7). | Write "most from the clinics, then poison control and pet food". | none |
| 2 | low | source | `food_meals` and 14 other rows citing the 2025 Form 990 | https://www.aspca.org/sites/default/files/2025-aspca-form-990-pdc.pdf returned HTTP 404 on 28 Nov 2026 (the Wayback Machine reset the connection). The values were verified in earlier rounds and are unchanged. | scripts/fetch.sh | Point the 15 rows at a working copy of the same filing (the ASPCA's current link, or the IRS / ProPublica copy) with the same page references. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| @companion_animals.owner_years_burdened | https://humanepro.org/sites/default/files/documents/pfl-data-report.pdf | verified | Quote present; page not confirmed |
| food_meals (read by the changed formula) | https://www.aspca.org/sites/default/files/2025-aspca-form-990-pdc.pdf | unreachable | 404; verified in earlier rounds |

## Drivers
Unchanged from round 5: the missing-data step, the owners' burden length and gap (now shared facts), the WELLBY-to-DALY slider, the share of clinic owners eased and the clinics' counterfactual. All are sliders or ranged judgments with anchors. The cap makes the pet food term depend on the food-days delivered rather than on the judged days per household.
