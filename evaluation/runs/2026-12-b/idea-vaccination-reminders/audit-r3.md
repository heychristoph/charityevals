# Audit: vaccination-reminders-charityevals, round 3

Result: 0.004218 uov/$ = 1.577 years of healthy life per 1,000 dollars (range 0.000–7.33, 21% of draws at or below zero, as audit-model prints them: the page's); cause median 0.325 (×4.86). Verdict: pass.
Model-sha: 5749b14f38b00131b6a4970b734702c6081bc2cd826d31367ad6fbd3a1cc3178
Rules: 0.5.9
Scope: unchanged from rounds 1 and 2. This is an idea model (build-idea-cea) in the direct-health family. The new charity enrols caregivers at the first vaccination visit and sends SMS and voice reminders before the later doses, in Angola, over the shared five years. There are no accounts.
Preflight: pass. audits/preflight-r3.txt was written at 15:40:32, after the last model, fact and write-up edits at 15:40:23. It has no blocking lines: nine `stale` lint lows, expected for a backdated run, and `generated/` is out of date because summaries.ts can't run in the sandbox (known). `npm run check` reproduces the model (4.218e-3 uov/$).
Previous round:
- #1 (medium, the write-up's publication-bias claim): **resolved**. "Biggest uncertainties" now reads "with high heterogeneity (though the review that tested for publication bias found none)". This matches `internal_validity_adj` (0.9, Harbord P = 0.340). The model's text has no other publication-bias claim; the only two mentions are the row's quote and its explainer.
- #2 (medium, the post-cutoff IGME revision): **resolved**. The note on `@angola.u5_mortality_2021` no longer mentions the later edition. Its low end is now anchored before the cutoff: "the survey's 68 carried forward eight years at a 3.8% yearly decline, 68 × 0.962^8". That is 68 × 0.7335 = 49.9, so the low is 0.05. The IIMS figure is re-verified (below), and the 3.8% annual rate of reduction is IGME 2022's, verified in round 2. The write-up's sentence on the revision is gone. "Deaths per extra child" now says "69 per 1,000 in the UN's 2022 estimates, with a wide uncertainty interval". A search of the model, the facts and the write-up for "revis", "53 " and "after the cutoff" finds no remaining reference to the later edition. Best (0.069) and range are unchanged in value.

Scope of this round: the two round-2 mediums and the changes made for them. The builder also changed the result-moving rows `unprotected_risk_ratio` and `share_averted_after_doses` for round-2 lows #3 and #4, and changed the write-up's "How this model was checked". Those changes were checked for any new high or medium they introduced. Neither row is a top-5 driver, the sign or a money row.

What those changes did:
- `unprotected_risk_ratio` now reads `1 / (1 - DTP1 × first_doses_share - DTP3 × mortality_reduction × share_averted_after_doses)` = 1/(1 − 0.63×0.2276 − 0.48×0.40×0.86) = 1/0.6915 = 1.446, against 1.508 before. This is the round-2 fix, and it is consistent with `deaths_averted_per_person`: the population's risk and the deaths averted both use the later doses' protection timed by the same share. Nothing is counted twice. The share appears in both the ratio (as a denominator term) and the deaths averted (as a factor). The two act in opposite directions, and that is the intended structure.
- `share_averted_after_doses` best is now 0.86 (0.80–0.95). The explainer now says "about half of under-five pertussis deaths are in infancy, WHO's model, Yeung et al. 2017" in place of "most pertussis deaths". Yeung 2017 (Lancet Infect Dis) is before the cutoff, and the quote was verified in round 2.
- The result moves 1.679 → 1.577 (−6.1%). Checking the arithmetic: 1.679 × (1.446/1.508) × (0.86/0.88) = 1.573. The small remainder comes from the share's effect inside the ratio and from simulation noise. This matches changes-r2.md.
- `variable_costs_later_years` relabel, `counterfactual_adj` title, and `story.questions.vpd_share`: text only, no effect on the result.
- Every `{{row:…}}` placeholder in the write-up names an existing row.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up, "How this model was checked" | The new round-2 summary says "the share of deaths before the later doses now 86%". The row is the share of deaths that come **after** the later doses (`share_averted_after_doses`, "Share of those deaths that come after the later doses are given", best 0.86). As written, the text inverts the number. | Write-up text against the row's label and explainer. | Replace it with "the share of deaths that come after the later doses now 86%". | 0 |
| 2 | low | presentation | write-up, "How this model was checked" | "cited a revision published after 2023" names the later edition's timing from the page's own future: the model is dated 2023-09-30. | Write-up text; the model's `published` date. | Replace it with "cited a revision published after the model's date". | 0 |
| 3 | low | source | `share_averted_after_doses` source note | The note still says "pertussis deaths concentrate in the first three months". The explainer now says about half of under-five pertussis deaths are in infancy. Round 2 also asked for the 0.86 to be worked in the note (round-2 low #4), and it isn't. | Row text; round-2 #4. | Put the worked check in the note: pneumococcus 51% of the later doses' share × about 10% of deaths before 14 weeks, pertussis 16.5% × about 30%, measles 24% × about 15% before nine months, Hib and rotavirus about 10%, giving about 0.86. Change the pertussis clause to "about half of under-five pertussis deaths are in infancy, most of those in the first months (Yeung 2017)". | 0 |
| 4 | low | double-counting | `unprotected_risk_ratio` | The later-doses term is now timed (× `share_averted_after_doses`), but the first-doses term isn't. Deaths in the first six weeks (neonatal pertussis, early pneumonia) can't be averted by the first visit's doses either, so r0 stays slightly overstated. | Arithmetic: with the first-doses term × 0.95, the ratio is 1/(1 − 0.1362 − 0.1651) = 1.431, against 1.446. | Either multiply the first-doses term by a sourced share of deaths after six weeks, or say in the explainer that this term is untimed and the bias is about 1%. | about −1% |
| 5 | low | source | `@angola.u5_mortality_2021` note | The new low end is anchored, but the high end (0.085) has none. Round 2 suggested "high: towards IGME's upper interval". | Fact note: "from 50 (…) to 85" with no anchor for 85. | Add "high: towards IGME 2022's upper interval (137), and the survey's ten-year rates (urban 68, rural 98)". | 0 |

No new high or medium: the changes for round 2 introduced none.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@angola.u5_mortality_2021` (low-end anchor) | https://dhsprogram.com/pubs/pdf/SR238/SR238.pdf | verified | p. 7: "Angola's neonatal and infant mortality rates for the five-year period before the survey are 24 and 44 … The under-5 mortality rate is 68 deaths per 1,000 live births." Five years before 2015-16, centred about 2013, so eight years to 2021 is right. |
| `@angola.u5_mortality_2021` (best, rate of decline) | https://childmortality.org/wp-content/uploads/2023/01/UN-IGME-Child-Mortality-Report-2022.pdf | verified in round 2 | "Angola 224 205 69 3.8": 69 for 2021, and an annual rate of reduction of 3.8%. The source is unchanged by the fix. |
| `internal_validity_adj` / write-up | https://doi.org/10.1186/s13643-019-1054-0 | verified in round 1 | The Harbord P = 0.340 quote. The write-up now agrees with it. |
| `share_averted_after_doses` | Yeung et al. 2017, doi:10.1016/s1473-3099(17)30390-0 | verified in round 2 | 53% of under-five pertussis deaths are in infants. Published before the cutoff. |

## Drivers
1. `$missing_data_discount` (shared slider; 0.32–3.15): not the builder's.
2. `@immunisation.reminder_completion_rr` (estimate, verified; 0.54–2.43).
3. `share_cohort_enrolled` (judgment with a named reference class; 0.70–2.52).
4. `@immunisation.later_doses_share_of_vpd_deaths_averted` (judgment worked from the shared efficacies; 0.90–2.38).
5. `@angola.vpd_share_u5_deaths` (judgment; 0.95–2.31).

What would most improve the model is unchanged: one Angola-specific source on deaths by pathogen (WHO/MCEE or GBD 2019 country cause fractions, both before the cutoff), used for both shares averted and for `vpd_share`. The result is ×4.9 the cause median, within 10×. The joint low–high on the model's own ranges is 0.12–9.0.

Blind-rule notes: the only source opened this round is the Angola IIMS 2015-16 key findings (published 2017). Nothing from the incubator's report on this idea, any evaluator's assessment of an organisation running it, any such organisation's pages, or charityevals.org was read. No search was made and no paper was read after the cutoff. The model's `theoretical.url` (the incubator's home page) was not opened.

Counts: high 0, medium 0, low 5
