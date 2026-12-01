# Audit: shrimp-stunning-charityevals, round 1
Result: 0.1198 ced/$ = 1.054e-5 years of healthy life per 1,000 dollars (range 0.000–1.944e-4, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 5.345e-5 (×0.197). Verdict: fix needed (2 medium).
Model-sha: not stamped (scripts/audit-receipt.ts not run: the run's machine rules allow only check.ts and audit-model.ts).
Auditor: NOT independent. The builder's environment had no subagent (Agent) tool, so this round was run by the builder itself following audit-cea and references/idea-models.md, after finishing the build, without the research log open. Treat it as a self-review.
Rules: today = 2021-06-30 (blind run); no hindsight; the idea's source page and any incubator report on it were not opened (so the "open the source page" check of idea-models.md was not done).
Scope: an idea; programme chosen: a new charity in India working with export processors and their supplying farms to stun farmed shrimp electrically before slaughter (the idea's own example, stunning first; the country is ours, named in summary and write-up).
Preflight: scripts/check.ts: no problem for this model; 15 lines "assumptions portfolios.animal-welfare: unknown charity (removed for a blind run)" are blind-run removals elsewhere (waived: not this model). Warnings: theoretical; range spans ~2e15x (shared welfare range and chicken weight); one point input (failure_money_share, shared idea row); "source analysis about 5 years old" (published 2021-06-30 by the blind date).
Previous round: none.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | double-counting | `share_reached`, `animals_per_year`, `implementation_adj` | Reach is labelled as shrimp "stunned at processors and farms the charity brings on board" (a delivered count) while `implementation_adj` (0.5) also discounts harvests a processor's commitment covers but runs without a stunner (checklist: delivery twice). Read literally, partial coverage is cut twice. | Labels and explainers of the three rows. | Count every shrimp under the commitments in reach (relabel `share_reached` and `animals_per_year` as under commitments, say so in the explainer) and keep only delivery shortfalls (harvests without a unit, skipped batches, failed stuns) in `implementation_adj`; values unchanged. | none on the number; removes the double-cut reading |
| 2 | medium | plausibility | `further_practices_side_effect` | 10% (0–40%) for further practices has no reference class and ignores I1: practices adopted after the five budgeted years can't count, and the budget is costed for stunning only. | Row explainer; idea-rows.md I1. | Set 5% (0–30%), explainer naming I1 and that the budget is for stunning. | ×0.955 (1.054e-5 → 1.006e-5) |
| 3 | low | source | `share_reached` | The reach judgment rests on one processor's volume (Avanti, 13,397 t = 1.7% of the harvest); no comparable organisation's published reach a few years in (I3). None existed for shrimp by mid-2021. | Avanti call transcript (verified: "13397 tons of processed shrimps"). | Keep the 20-fold range; the explainer already says so. Add a comparable's reach when one publishes. | none |
| 4 | low | source | `programme_share` | Source URL (Fish Welfare Initiative's ProPublica page) shows no functional split; it documents only that none was found. | Fetched 2021 return list: 2020 total $39,693, no split. | Retitle the source to say what it shows. | none |
| 5 | low | source | `share_not_yet_compliant`, `implementation_adj` | ICAR-CIFT harvesting guide is undated. | Fetched PDF: no date. | Keep "undated; to check" in the title; find a dated edition. | none |
| 6 | low | normalization | `source.published` | Published 2021-06-30 (the blind date) brings the estimate-age slider to five years: ×0.77 against an estimate of today (1.37e-5 at age 0). Correct under the run's rules; for the owner. | audit-model tornado: estimate_age_discount 0 → 1.37e-5. | None in a blind run; a real build stamps the build date. | (×0.77 already in) |
| 7 | low | presentation | `theoretical.url`, resources | The idea's URL is the incubator's home page, not the idea page (blind rule: not opened). | — | Replace with the idea page's URL when allowed. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `national_shrimp_tonnes` | https://www.globalseafood.org/advocate/indias-shrimp-industry-adapts-to-covid-19-restrictions/ | verified | "2019: 804,000 MT"; published 2020-06-01; Avanti call agrees (8.00 lakh t) |
| `shrimp_per_kg` | https://doi.org/10.1371/journal.pone.0250727 | verified (Consensus full-text excerpt) | Table 3: 46.25 / 51.25 / 42.00 shrimps per kg for L. vannamei |
| `share_reached` | https://financialfilings.com/filings/avanti-feeds-ltd/call-transcript/2020/43296937/ | verified | "13397 tons of processed shrimps" FY20; call 2020-07-16 |
| `years_until_effect`, `attribution_share_shared`, side effect | https://www.mdpi.com/2076-2615/11/4/1089 | verified | quotes match the article (2021-04-11) |
| `share_not_yet_compliant`, `implementation_adj` | ICAR-CIFT PDF | verified, undated | "Chill Killed"; "packed with ice in 1: 1 ratio in plastic crates" |
| `variable_costs_later_years` | https://www.globalseafood.org/advocate/global-aquaculture-innovation-award-2019-finalist-ace-aquatec/ | verified | price not disclosed; crustacean configuration possible |
| `sads_per_animal_year` | shared fact | not opened | shared figure, source removed for the blind run |

## Drivers
1. `@welfare_ranges.shrimp_vs_chicken` (shared estimate; 1.6e-7 to 3.7e-4).
2. `$chicken_vs_person` (shared slider).
3. `@sad_factors.sads_per_shrimp_stunned` (shared estimate; best at its low end, high ×23).
4. `share_reached` (judgment, anchored on one processor's volume).
5. `$mobiliser_share` and `$win_years_counted` (shared sliders).
Checks passed: success counted once (I4 split, ~20% zero draws, no other "may not get going" cut); five years' budget against reach adopted within them, counted $win_years_counted from adoption with the wait discounted (I1); no founders' or funders' counterfactual (I5); evidence_adj 1 and counterfactual_adj 1 with reasons (I6, I8); no incubator CEA or other charity's result used; shrimp counted at slaughter, whole-life species weight (I10); species step on the 2025 SAD version matching the fact; credit "win" with mobiliser share, adopters not in attribution_share_shared; variable costs plus the shared fixed costs cover a 4-5 person team and co-funded early stunners (I2). Would most improve the model: a dated, measured shrimp stunning trial (time to insensibility in ice vs. after a stun) and one comparable organisation's reach.
