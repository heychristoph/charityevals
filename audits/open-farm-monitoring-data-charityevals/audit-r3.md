# Audit: open-farm-monitoring-data-charityevals, round 3
Result: 0.05993 ced/$ = 6.841e-6 years of healthy life per 1,000 dollars (range 0.000–1.365e-4, 72% of draws at or below zero, as audit-model prints them: the page's); cause median 2.199e-4 (×0.031). Verdict: pass.
Model-sha: 74d5855f116499626a6c491d816857de03bf77ba0e0aebdd9871f9b70f23b593
Rules: 0.5.11
Scope: a scoped verification round (audit-cea "Rounds"). It covers round 2's one open medium, the fix commit 0a085fa6 (model and write-up) and anything the fix broke. The idea, programme, budget ($2.24M over five years) and reach are unchanged since round 2: a new charity in France gets large slaughterhouse groups and grocers to pool broiler camera scores and to write footpad thresholds into their purchasing terms.
Preflight: pass (no blocking line; the output was written at 22:59:30, after the model's last change at 22:54:57). Its two lows about generated files still stand (round 2's finding 4, the caller's step before merging). audit-model's far-below-median note has the same cause as in rounds 1 and 2 (a small effect per bird, the commitment chance and the fulfilment rate stacked); no error.
Previous round:
- 1 (medium, `baseline_severe_share` below every anchor it names): resolved. The value is now 0.3 (0.15–0.4), as round 2 proposed. The explainer names the Dutch whole-year figure after the EU Broiler Directive and before Dutch thresholds (38.4% severe, de Jong et al. 2012) as the closest anchor, and says France's 2005-06 mix looks like Denmark's before its scheme. The paw-price reason is gone; general improvements in litter, drinkers and ventilation spread through shared technical advisers carry only the lower half of the range. The write-up's Effect bullet says the same. `severe_lesion_reduction` is now 0.3 × 0.6 × 0.65 = 11.7 points, still below the starting share at every end of the ranges (low end 0.15 × 0.4 × 0.35). Effect: 4.561e-6 → 6.841e-6 (+50%), as round 2 predicted.
- Round 2's lows 2 and 3 were also fixed ("about three quarters higher"; `standard_share` now quotes FranceAgriMer's 2026 sheet, verified below). Low 4 (generated files) is the caller's step.

Nothing the fix touched broke: no other row, explainer or write-up sentence uses the old 20% starting share or the old 7.8-point drop; the summary's "about three draws in four are zero" still matches audit-model's 72%; the write-up's history paragraph describes round 2 without comparing with other models.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | `baseline_severe_share` | The row's `source` is still Allain et al. 2009, whose cited quote ("deeper footpad lesions" in fast-growing birds) is now the secondary anchor; the number the best guess rests on (38.4% severe) is de Jong et al. 2012, linked only inside the explainer. | Model row. | Make de Jong et al. 2012 (https://doi.org/10.3382/ps.2012-02156, with the 38.4% passage as reported in Aviagen's 2012 note) the row's `source`, and keep Allain et al. 2009 in the explainer or the note. | none |
| 2 | low | source | `chickens_per_year` | Not touched by the fix; noticed while reading the new FranceAgriMer sheet: it gives 864 million poultry slaughtered in France in 2024, 89% broilers (about 769 million), against the row's 726.8 million chickens including spent hens. The row's range (700–820 million) covers it. | FranceAgriMer 2026 sheet, p. 1: "864 millions de volailles abattues en France en 2024, dont 89 % de poulets de chair." | Add the FranceAgriMer 2024 figure to the row's note as a cross-check, or move the best guess to the latest year if FAOSTAT's is older. | about +6% at most if moved |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| standard_share | https://www.franceagrimer.fr/sites/default/files/2026-02/31_FICHE_FILIERE_VOLAILLE_DE_CHAIR_2026.pdf | verified | "En 2024, 81 % des volumes de poulets abattus étaient des poulets standards, 13 % sous cahier des charges Label Rouge, 1 % issu de cahiers des charges biologiques et 5 % sous un autre signe de qualité (AOP , IGP , etc.)." The quote matches word for word. |
| baseline_severe_share (anchor) | doi 10.3382/ps.2012-02156 (de Jong 2012) | verified (round 2) | 38.4% severe in 386 flocks over one year, as round 2 read it; not re-fetched. |

## Drivers
Top 5 in the tornado: `chicken_vs_person`, `@sad_factors.sads_per_severe_footpad_lesion_averted`, `$mobiliser_share`, `$win_years_counted` and `daly_per_sad`, all shared and unchanged. The model's own judgments that drive it most come next: `commitment_chance`, `engaged_share`, `share_not_yet_compliant`, then `buyer_vs_rule_share`; `baseline_severe_share` now sits just outside the top 12. What would most improve the model: a French figure for severe footpad lesions in flocks not paid on foot scores (an ITAVI or ANVOL series, or Allain et al. 2009 Table 2 from a library copy).

Re-stamped (1 Dec 2026): Round 3 lows: baseline_severe_share's source set to de Jong 2012; FranceAgriMer 2024 cross-check noted on chickens_per_year; write-up's checked section updated. No value changed. Mechanical: headline unchanged, against 0a085fa6.
