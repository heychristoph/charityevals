# Audit: automated-violation-reporting-charityevals, round 2
Result: 8.856e-5 ced/$ = 1.011e-8 years of healthy life per 1,000 dollars (range 0.000–7.851e-8, 19% of draws at or below zero, as audit-model prints them: the page's); cause median 2.199e-4 (×4.6e-5). Verdict: pass.
Model-sha: 320d7e8622cc19c28c8ea675deccfa9584a6fdb36f0d475c9ebf062aed488652
Rules: 0.5.11
Scope: unchanged from round 1 (idea model, theoretical; the source's first example, US federally inspected cattle/calf plants under 200,000 head, pig plants under one million head, all chicken and turkey plants, 2025; five years of the shared idea budget). A scoped verification of round 1's high and two mediums against the fix commit 3fb66fdd, plus anything the fixes changed.
Preflight: pass (run after the fix commit; 2 lows, generated files out of date, not regenerated per the brief).
Previous round: #1 high (units: SAD facts at the wrong excruciating weight): resolved. #2 medium (mobiliser_share explainer from another model): resolved. #3 medium (unanchored lairage half of the livestock figure): resolved. The lows (#4–#11) were also all addressed: years_until_effect 3.25 (2–4.5); hosted PDF for the Washington Post quote; the Grandin hedges removed; the 1996/1999 wording in the write-up; cattle_share_of_livestock_sads now a formula on head counts and the unconfirmed species split dropped from lv_share_flagged; the PETA row notes the fetch refusal; variable costs built up from flags × review hours × rate + data + travel (100 × 2 × $350 = $70,000 + $30,000 + $20,000 = $120,000, arithmetic checked); the lint comment no longer says "chicken".

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | facts sad_factors.sads_per_livestock_slaughter_gap_closed (note); source titles of lv_share_flagged, counterfactual_adj | Process wording in donor-facing source notes: "FSIS's data pages refuse this environment", "the page refuses automated fetches". It says how the builder worked, not what the source says. | fact note term (4); row source titles | Say "no count by category was available to us" (or cite the FSIS Humane Handling Data category table once read), and drop the fetch remarks from the titles (the write-up's Sources list can keep "read through search summaries"). | none |

## Verification of round 1's findings

**#1 (high, units): resolved.** Both facts are recomputed at the 2026 version's weights (excruciating ×11.25, hurtful ×0.245, disabling ×1), each term's arithmetic checked:
- Livestock: (1) 0.05 × 1 min × 11.25 = 0.5625; (2) 0.002 × 3 × 11.25 = 0.0675; (3) 0.06 × 1 = 0.06; (4) lairage 0.01 × 25 × 0.245 = 0.061; total 0.751 min / 1,440 = 0.000522 days, best 0.00052 ✓. Low: 0.02 × 0.25 × 11.25 + 0.0005 × 1 × 11.25 + 0.02 + 0.01 = 0.092 min = 6.4e-5, stated 6e-5 ✓. High: 0.10 × 3 × 11.25 + 0.005 × 5 × 11.25 + 0.24 + 0.245 = 4.14 min = 0.0029, stated 0.003 ✓.
- Poultry: (1) 0.0002 × 1.5 × 11.25 = 0.0034; (2) 0.001 × 3.5 × 1 = 0.0035; total 0.0069 min = 4.8e-6 ✓. Low 0.00005 × 1 × 11.25 + 0.0005 × 1 = 0.0011 min = 7.4e-7, stated 7.5e-7 ✓. High 0.0005 × 2.5 × 11.25 + 0.003 × 5 = 0.029 min = 2.0e-5 ✓.
- The "ratios of a hundred or more" high ends are gone; the weight stays the version's across the range, and the ranges now come from failure rates and durations (50× livestock, 27× poultry, as the explainers and write-up say). The other-failures poultry term moved from 2–4 to 3–4 minutes at disabling weight, a judgment within its old range (about +7% on the poultry figure), stated in the note.
- Effect: result 8.28e-9 → 1.011e-8 (+22%; round 1 estimated +40% for #1 alone at a poultry figure of 4.8e-6 and livestock 0.00072; the livestock figure came out at 0.00052 because the lairage term shrank under #3, and the wait moved to 3.25 years under #4, −3%). Consistent.
- Every downstream text is restated: model rows lv_sads_per_animal and py_sads_per_bird ("three quarters of a minute", "two fifths of a second"), the facts' explainers, the write-up's Effect bullet and Biggest uncertainties (a grep finds no "0.7 minutes", "third of a second", "hundredfold" or "five times" left).

**#2 (medium, presentation): resolved.** mobiliser_share's explainer now names the buyers', certifiers' and plants' work and spending; no hatchery, egg or sexing wording remains in the model, write-up or charity record (grep).

**#3 (medium, plausibility): resolved.** The lairage term is now an explicit fourth term, set at about a tenth of the stunning terms on the stated ground that stunning makes 52 of the 56 enforcement actions of 2025 (the figure round 1 confirmed by search), priced at the 2026 hurtful weight, and the note says it is about 8% of the figure (0.061 / 0.751 ✓); its range runs from a sixth to four times the best guess. This is the round-1 fix's no-anchor option, done as specified.

**What the fixes changed elsewhere**: cattle_share_of_livestock_sads is now `cattle_head_smaller_plants / (cattle + hog head)` (about 28%); it does not move the result (cattle take the pig's welfare range as their stand-in), as its explainer says. years_until_effect's wider range (2–4.5) lifts audit-model's spread on the model's own ranges from 3,608× to 3,772×, no material change. No new blocking lint; the lint.ts change is only its comment.

**audit-model's two mediums (unchanged causes, traced as in round 1)**: far-below (×4.6e-5 of the cause median): the row is `sads_per_animal_year`, 6.0e-6 SADs per animal against 0.04–17 for the family's other models, because a fix spares seconds to minutes at one moment of an animal's life rather than a year of housing; reach (3.5e8 animals a year), cost and adjustments are within the family's range. Spread (3,772× on the model's own ranges, shared figures at their best): the product of many independent judgments (py_share_changed 2–30%, the flag, audit and implementation shares, attribution), real uncertainty for an idea; the summary names the biggest uncertainties. Neither is a finding.

## Sources checked
No new sources this round besides those round 1 verified. The new citation (the hosted Washington Post PDF) was round 1's own verified copy; the ACE 2026 SADs summary weights (×11.1 from the male chicks table, ×11.25 from wild-caught shrimp) are round 1's verified figures, and the facts now quote them correctly.

| Row | URL | Status | Note |
|---|---|---|---|
| sads_per_poultry_slaughter_gap_closed | https://openphilanthropy.org/wp-content/uploads/USDA-plan-to-speed-up-poultry-processing-lines-could-increase-risk-of-bird-abuse-The-Washington-Post.pdf | verified (round 1) | 825,000 chickens and 18,000 turkeys a year |
| both SAD facts (intensity weights) | https://docs.google.com/spreadsheets/d/14D-LlxdO88dVXyY9FlNJd6oJfX9PCCIJCKavTERTQEU | verified (round 1) | excruciating ≈ ×11.25, hurtful ×0.245 |

## Drivers
1. `$chicken_vs_person` (shared): the largest swing.
2. `$mobiliser_share`, `$win_years_counted`, `$daly_per_sad`, `$missing_data_discount` (shared).
3. `@sad_factors.sads_per_poultry_slaughter_gap_closed` (judgment, now at the version's weights; birds carry most of the SADs), 7.5e-7–2e-5 → 4.0e-9–3.3e-8.
4. `py_share_changed` (judgment, 2–30%): anchored on the 1999 restaurant audits.
5. `@sad_factors.sads_per_livestock_slaughter_gap_closed` (judgment on Grandin's verified before/after figures), then implementation_adj, py_share_flagged, attribution_share_shared.

What would most improve the model: the failure rates behind both SAD facts and the flagged shares taken from the FSIS Humane Handling Data's noncompliance records by category and plant (recurring scalder, stunning and lairage records against each plant's slaughter volume).
