# Audit: ai-company-ratings-agency-charityevals, round 2

Result: 1.435e-4 daly/$ = 0.143 years of healthy life per 1,000 dollars (range 0.000–1.76, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 1.385 (×0.10). Verdict: fix needed.
Model-sha: 98188c94b4b802b6ee89d1df07d2ccf80fc1d5f4f59051a35d965c2d8f44af1f
Rules: 0.6.1
Scope: a scoped verification (round 2): round 1's four mediums and the builder's changes for them (commit 1c43c31a: the model, the write-up, the inventory row and the removed normalization waiver), plus any new high or medium those changes brought in. The programme and budget are unchanged from round 1: a remote Amsterdam nonprofit rating about ten frontier AI companies, five years' budget about $2.69M (full size $800,000 a year).
Preflight: pass (one low, as in round 1: generated/distributions.json out of date; run `npx tsx scripts/summaries.ts`)
Previous round: 1 (medium, `ai_cf_*` rest on additions that do not exist) resolved; 2 (medium, credit share not by money) resolved in structure, but its new figure has a period error (finding 1 below); 3 (medium, military use in the misuse share) resolved; 4 (medium, story's "if it gets going") resolved.

**Round 1's mediums, checked against the changes.**
1. `ai_cf_misuse` is 0.25 (0.10–0.50) and `ai_cf_misalignment` 0.20 (0.10–0.45). The explainers now say FLI and SaferAI already rate all ten companies, quote SaferAI's aim at "the AI deployer and investment community" (the tracker's source title carries the quote), and rest the addition only on currency within weeks plus an active user service. "Companies the others skip" and "a form built for…" are gone from the model, the write-up, the summary and the inventory row (grep). Resolved.
2. `ai_attribution_share_shared` is now a formula, `full_size_budget / (full_size_budget + reviewers_spend_per_year)`, which is the money split of normalization.md 2.24. The new row `reviewers_spend_per_year` names four groups, each with a figure, at $1.5M ($0.7M–$3M). That gives 0.348 (0.21–0.53). FLA is left out of the best guess, and the explainer and write-up give the lower share if it is founded (800 / (800 + 1,500 + 1,370) = 0.22, "about a fifth"; correct). The structure is resolved. The METR figure underneath it, though, is eight months' spending treated as a year (finding 1).
3. `misuse_rating_share` is 0.24 (0.13–0.37), with Military Use of AI moved to the rest (7.5 of 31 = 0.242). The explainer and the write-up's Effect bullet say so. Resolved.
4. The story sentence now reads "would prevent one death in a catastrophe, in expectation, counting the chance that the charity closes or stays small, for every …". Resolved.

Lows from round 1, for the record (they do not re-open a round): 5 reworded (each idea modelled as if the other is not founded, with both shares falling if both are); 6 a paragraph on the EU legal floor for misuse added to `rating_uptake_adj`, with Meta's refusal to sign the Code of Practice cited; 7 item (2) moved to the low end of uptake, harm −3% (−15% to 0), and the waiver for −0.05 removed (preflight still passes); 8 budget anchors added (SaferAI's EUR 2M+ room for more funding, verified on Manifund; METR's first-return spending); 9 the uncited "35 people" dropped; 10 "How this model was checked" updated; 11 still open (preflight low).

**Arithmetic of the change.** 0.318 × (about 0.25/0.35 on the misuse part, which carries almost all the value) × (0.348/0.5) × (0.24/0.27) × (0.97/0.95) ≈ 0.143, which matches audit-model's 0.1435. The write-up's "lowered the result by a little over half" (−55%) is right. "No high and four medium" also matches round 1.

**Sanity check.** At 0.14 the result is ×0.10 of the cause median and ×0.19 of frontier-lab-accountability (0.74). It sits just inside the factor-of-ten band, and the gap is fully explained by the three corrected rows above. It is close to metr-charityevals (0.024) on the low side and to rogue-incident-detection and ai-incident-investigations (about 0.2) on the high side. Fixing finding 1 takes it to about 0.125, ×0.09 of the cause median. Even so, the rows behind the gap (counterfactual, credit, misuse share) are found and sourced, so the gap is not a finding in itself.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | units | `reviewers_spend_per_year` (feeds `ai_attribution_share_shared`, a top-10 driver: 0.087–0.22 in the tornado) | The row is yearly spending, but its largest part takes "METR, whose 2024 programme spending was $6.9M" as a year and puts its public reviews at "about a tenth, $700,000". The $6.9M is METR's first return, which covers eight months (May to December 2024). The same model's `team_size_at_scale` explainer says METR "spent about $12M a year in its first year", so the model contradicts itself. A tenth of a year's programme spending is about $1.0M, and the programme runs 2027–2031, when METR is larger still. | The `programme_share` row of this family's idea models: "METR's programme expenses were 84% of its total in its first return (eight months of 2024, $6.9M of $8.2M)". metr-charityevals: "its first return, May to December 2024 ($6.9M of $8.2M spent)". The model's own budget note: "METR's first Form 990, May to December 2024, total expenses 8,234,524". | Annualise METR's part: $6.9M × 12/8 = $10.4M of programme spending a year, a tenth $1.0M. Say "eight months of 2024, about $10.4M a year" in the explainer. Set `reviewers_spend_per_year` to $1.85M (low $0.9M, high $3.5M), with the other three parts unchanged. `ai_attribution_share_shared` becomes 800 / 2,650 = 0.30 (0.19–0.47). Update the write-up's "about a fifth if both are founded" (800 / 4,020 = 0.20, unchanged in words). | 0.143 → about 0.125 (−13%) |
| 2 | low | presentation | `reviewers_spend_per_year` explainer | "(2) Epoch AI's and others' reviews … about $150,000; (3) … about $300,000; (4) … about $300,000" are judgments with no reference class stated beyond the named outputs. | Row explainer. | Add one clause each on the basis, e.g. Epoch's review as one researcher-month among its staff, and the institutes' published results as a few staff on public write-ups. | none |
| 3 | low | presentation | generated/distributions.json | The simulation is still out of date (preflight low, round 1's 11). | Preflight. | Run `npx tsx scripts/summaries.ts`. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `reviewers_spend_per_year` | https://apps.irs.gov/pub/epostcard/990/xml/2025/2025_TEOS_XML_11C.zip | verified by agreement (not re-downloaded) | 6,924,735 of 8,234,524 matches the same return as cited in metr-charityevals and the family's `programme_share` rows, which give its period as May–December 2024 (finding 1). |
| `team_size_at_scale` (note) | https://manifund.org/projects/general-support-for-saferai | verified | "room for more funding of €2M+ given the span of opportunities they see." |
| `ai_cf_misuse` | https://tracker.safer-ai.org/ | verified in round 1 | The quote now in the source title, "Ultimately, we aim for these assessments to be used across the AI deployer and investment community", is the one round 1 read. |
| `misuse_rating_share` | https://futureoflife.org/wp-content/uploads/2026/07/AI-Safety-Index-Summer-2026-Digital-14-Jul.pdf | verified in round 1 | The Military Use of AI definition, p. 9. 7.5/31 = 0.242. |
| `rating_uptake_adj` (note) | https://www.theregister.com/2025/07/18/meta_declines_eu_ai_guidelines/ | not fetched | A widely reported event (Meta declined to sign the GPAI Code of Practice, July 2025). Low weight. |

## Drivers
1. `ai_catastrophe_chance` (shared slider; judgment): 0.011–1.44.
2. `@catastrophe.ai_misuse_catastrophe_cut_per_million` (shared; estimate): 0.019–1.39.
3. `mobiliser_share` (shared setting): 0.024–0.48.
4. `win_years_counted` (shared): 0.031–0.44.
5. `rating_uptake_adj` (judgment; ESG and CSR rating studies, mixed, now with the EU legal floor argued for the misuse part): 0.036–0.36.

The model's own drivers after these are `ai_cf_misuse` (0.060–0.28), `misuse_rating_share` (0.080–0.22) and `reviewers_spend_per_year` (0.087–0.22). The three are now each tied to a named comparison, and the last needs finding 1's period fix. What would most improve the model is unchanged from round 1: evidence on whether frontier companies changed their misuse safeguards after FLI's or SaferAI's grades. That would replace the ESG analogy for the part that carries almost all of the value.
