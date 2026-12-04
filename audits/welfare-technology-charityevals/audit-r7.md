# Audit: welfare-technology-charityevals, round 7
Result: 0.08112 ced/$ = 2.152e-4 years of healthy life per 1,000 dollars (range 5.66e-10–0.02075, 19% of draws at or below zero, as audit-model prints them: audit-model re-simulates; generated/distributions.json is still stale, not rebuilt per the brief). Cause median 0.001225 (×0.18). Verdict: **pass** (no open high or medium).
Model-sha: 275bd70de25395a438e9611e0dd2262011c2bd6a80474cbdfd6363a167ed560c
Rules: 0.8.0
Scope: A scoped verification round. It covers round 6's one open finding (medium, no highs) and its fix in commit af24c701. That commit is text only for this model: the `gaps` note "Other welfare technologies" and the write-up's "What isn't modelled" bullet. No input, formula or shared fact this model reads changed. The figures are the same as in round 6: the branches in ced/$ if picked are shrimp 0.0890, wq 0.0628, fish 0.0474 and ovo 0.0415, the pick weights are shrimp 0.7 and wq 0.3, and the result is 0.08112. The China idea has a later commit (ba5db569) that touches only its carp candidate (aerator electricity), so its in-ovo branch is unchanged.
Preflight: pass (/tmp/reaudit2-welfare-technology/preflight.txt). It has no blocking line. Its lows are the same as round 6's: the two shrimp shared facts' swings, which are checked false positives; stale generated/ files; and the prose lint for "$60,000" in `exploration_extra_cost`. `scripts/headlines.ts` gives 0.000215200, which matches.
Previous round (round 6: 0 highs, 1 medium):
- **1 (medium, in-ovo China size wrong after the r5 fixes): resolved.**
  - **The gap note now reads:** "about 0.08 chicken-equivalent pain days a dollar in this budget, above pond oxygen in Bangladesh, so as a fifth candidate it would be the runner-up and add about 7%".
  - **The write-up now reads:** "a little above water quality in Bangladesh in this budget, so as a fifth candidate it would be the runner-up and add about 7%".
  - **No other passage in the model or write-up still gives the old size.** I searched for "level with", "well under" and "0.3%".
  - **The numbers, rechecked today by a scratch compute:** china-animal-welfare-charityevals gives `ced_chicken_if_picked` 0.08834 on `cost_total` $1.886M, which is 0.0814 in this budget. That is above wq at 0.0628. As a fifth candidate: 0.7 × 0.0890 + 0.3 × 0.0814 = 0.0867, which is +6.9%. The stated 7% is correct.
  - **Placing it as a fifth candidate** stays the owner's choice, as in round 6.

**New problems from the fix:** none at high or medium. Nothing touches units, double counting, sign, side effects or the pick mechanics, because no number changed. See low 1 for the one wording point.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up "What isn't modelled" | The write-up says "a little above water quality in Bangladesh", but in-ovo China is 0.0814 against 0.0628, about 30% above. The 7% stated beside it is right. | Scratch compute above | Write "about a third above water quality in Bangladesh in this budget". | none |
| 2 | low | presentation | write-up "The pick" ("a close second"), "Biggest uncertainties" ("a little ahead of"); `beneficiaries` CHN 0.72 / BGD 0.28; write-up Sources | Round 6's lows 2, 4 and 6 are still open: wq is about seven tenths of shrimp; the result's shares are 0.77 / 0.23; the Bangladesh sources are not listed. Round 6's lows 3 and 5 were not rechecked. Lows don't reopen a round. | Round 6, lows 2, 4 and 6 | As in round 6. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| In-ovo China quick estimate | models/animal-welfare/china-animal-welfare-charityevals.json (scratch compute, today) | checked | 0.08834 ced/$ on $1.886M, which is 0.0814 in this budget. The fix needs no other number |

## Drivers
These are unchanged from round 6. The top drivers are shared figures and site-wide judgments: `@welfare_ranges.shrimp_vs_chicken`, `mobiliser_share`, `@sad_factors.sads_per_shrimp_stunned`, `win_years_counted`, `missing_data_discount` and `daly_per_sad`. The first of the model's own inputs are `shrimp_share_reached` and `wq_share_reached`, both judgments on SWP and FWI anchors. What would most improve the model is the owner's decision on placing the China candidates, in-ovo sexing (+6.9%) and carp oxygen.

Re-stamped (4 Dec 2026): Species shares keep the sign of a net harm (outcome_total <> 0 instead of > 0, I11), from the Codex review of PR 106; values at the defaults unchanged. Mechanical: headline unchanged, against HEAD.

Re-stamped (4 Dec 2026): Title without inner brackets for the Ideas page; values unchanged. Mechanical: headline unchanged, against HEAD.

Re-stamped (4 Dec 2026): Name-only change: the short name the Ideas page lists the idea by (at most 45 characters, main's rule), chosen to cover every version the model explores; no formula, value or other text changed. Mechanical: headline unchanged, against HEAD.
