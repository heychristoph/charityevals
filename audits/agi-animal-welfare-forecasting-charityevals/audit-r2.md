# Audit: agi-animal-welfare-forecasting-charityevals, round 2
Result: 5.903e-8 uov/$ = 2.566e-5 years of healthy life per 1,000 dollars (range 2.851e-6–1.751e-4, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 2.199e-4 (×0.117). Verdict: pass.
Model-sha: 994f3c80492c19339bcb13a35f0c3c4404fb0cc1f7a42743076b56e1ea691508
Rules: 0.5.11
Scope: scoped verification (Rounds): round 1's three mediums and the changes made for them (commit c4f52c71), plus anything those changes broke. Lows are the builder's and are not re-opened; two small new lows are noted below for the builder.
Preflight: pass (one low line: generated/distributions.json stale; run `npx tsx scripts/summaries.ts`).
Previous round: audit-r1.md (0 high, 3 medium, 9 low). Result moved 3.055e-5 → 2.566e-5 (×0.84), exactly the product of the three fixes' expected effects (×1.2 evidence, ×0.875 counterfactual, ×0.8 growth).

## Round 1's highs and mediums

| r1 # | Severity | Row | Status | Evidence |
|---|---|---|---|---|
| 1 | medium | `evidence_adj` | resolved | Now 0.6 (0.3–0.85), one named question (whether a shift made on the forecasts points the right way); the Cordova-Pozo thin-evidence clause is gone from the explainer (that paper now appears only in the write-up's "Biggest uncertainties" as description, not as a reason for the cut). Anchored on the cause's 0.7 for research that changes animal spending, lowered for horizon, sourced to Tetlock, Karvetski, Satopää and Chen (Futures and Foresight Science, SSRN 4377599). I read the authors' PDF (faculty.wharton.upenn.edu/.../Long-range-subjective-probability.pdf): the abstract has both the quote "although predictability tends to decline over time, its rate of descent is variable" and "(c) accuracy fell faster on topics where expertise conferred no edge in shorter-range forecasts", verbatim. Low end described as "shifts that mostly fail to help"; the net-harm risk is named in the explainer and the write-up ("a harm the model doesn't draw"). |
| 2 | medium | `counterfactual_adj` | resolved | Now 0.7 (0.5–0.9), with the pooled AI x Animals fund (The Navigation Fund, Coefficient Giving, Stray Dog Institute; "Actionable Research and Strategic Foresight"; due 30 April 2026), the Falcon Fund, Sentient Futures' course, its second wargame and the LLM wargame resident named in the explainer, the source and the write-up's "Others have started" list. Grantee check: my search also finds the RFP (about $500,000 to deploy, recommendations 6–12 weeks after 30 April) but no announced grantee list, so no funded project running this programme is known; the builder's statement stands. |
| 3 | medium | `share_informed`, `informed_money` | resolved | Took the first fix: label "at full size", `informed_money` = `movement_spending * share_informed * later_years_scale_share * share_changed * counterfactual_adj * years_used_discounted`, reading the shared `@new_charity.later_years_scale_share` (the same row `later_year_budget` reads, so cost and reach share one growth figure). Use starts at 1.25 years, inside year two, so the years-two-to-five average fits every year used. Write-up's "The money informed" says the same. |

## New findings from the changes

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | `counterfactual_adj` (explainer, source note), write-up "Others have started" | "an AI x Animals course aimed at shifting the movement's priorities toward interventions robust to a changing technology landscape": the course page's stated aim is to prepare fellows for careers at AI and animals ("steer AI toward animal-positive outcomes"); the robustness phrase is the description of its Unit 7, "Animal Advocacy in the Age of Transformative AI" ("shifting priorities toward interventions robust across a changing technological and political landscape"). Course runs 19 October to 13 December 2026. | WebFetch of sentientfutures.ai/courses/aixanimals. | Say "whose unit on animal advocacy in the age of transformative AI argues for shifting priorities toward interventions robust across a changing technological and political landscape", and drop "(to check against the page)" from the source note. | none |
| 2 | low | presentation | write-up "How this model was checked" | "Its lows were fixed too" overstates: round 1's finding 5 asked for an archived copy of the residency page (the note now quotes the page, but no archive link was added), finding 10 is an owner note, and 12 (stale generated files) is still open in preflight. | Model `theoretical`/resources; preflight output. | "Most of its lows were fixed too (sources quoted with pages, explainers corrected, use after the fifth year added to the gaps); the shared prior for a strategy shift is left to the owner." Add the Wayback link of the residency page if it can be saved; run `npx tsx scripts/summaries.ts` before publishing. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `evidence_adj` | https://faculty.wharton.upenn.edu/wp-content/uploads/2016/11/Long-range-subjective-probability.pdf (SSRN 4377599) | verified | Title, authors, "Futures and Foresight Science, in press"; both quoted passages in the abstract. |
| `counterfactual_adj` | https://forum.effectivealtruism.org/posts/6zKrXJDcNgSeCNZxB/request-for-proposals-for-ai-x-animals | verified (search) | Funders, foresight priority, 30 April 2026 deadline; no grantees announced in what search returns. |
| `counterfactual_adj` | https://www.sentientfutures.ai/courses/aixanimals | verified, wording off | New finding 1. |

## Drivers
1. `mobiliser_share` (shared slider): 7.1e-7 – 2.9e-4.
2. `missing_data_discount` (shared slider): 1.0e-6 – 1.0e-4.
3. `chicken_vs_person` (shared): 2.1e-6 – 1.8e-4.
4. `share_changed` (judgment): 6.4e-6 – 1.0e-4.
5. `win_years_counted` (shared): 6.1e-6 – 7.5e-5.
Next: `daly_per_sad`, `share_informed`, `evidence_adj`. The write-up's "What drives the result" still matches this order.

What would most improve the model: unchanged from round 1, a measured share of spending changed by scenario work (a follow-up of the 2025 wargames' players), replacing `share_changed`.

Re-stamped (1 Dec 2026): Round 2's two wording lows fixed (counterfactual_adj explainer and source note, write-up); no value changed. Verdict line set to the receipt format (pass). Mechanical: headline unchanged, against c4f52c71.
