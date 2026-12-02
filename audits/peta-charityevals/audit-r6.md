# Audit: peta-charityevals, round 6
Result: 0.001206 ced/$ = 1.377e-7 years of healthy life per 1,000 dollars (range 1.302e-8 – 8.561e-7, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 2.263e-4 (×6.084e-4). Verdict: fix needed.
Model-sha: eaec4cc90989078c5fe0f1961958727e1fcd50d961861ea26f46b88927bd8355
Rules: 0.6.0
Scope: This is a scoped verification (round 6) of rule `pain-weights-2026` (commit d24bb3e3): the move from 7.857e-8 to 1.377e-7 (+75%), the model file and write-up unchanged, and the text that states a restated figure, a share of the result or the headline's size or sign. The model's scope is unchanged from r5: PETA, Inc., the year to 31 July 2025, the company and institution campaigns, program_spend $19,530,000 in cash.
Preflight: 1 blocking line. `high gaps: no gaps list` (see G1). The `implementation_adj` medium is the checked false positive from r3 to r5. The lows are that generated/distributions.json is out of date (the rule change's regeneration is not done). audit-model also prints `far-below` (×6.084e-4, traced in r3 and r4 and still supported) and `spread` (3221×, the fur, fibre and judgment ranges) as mediums, both unchanged in kind.
Previous round (r5): no open finding.

Checks:
1. The move is the rule's, applied as it says. Each restated fact was recomputed from its explainer, and the arithmetic holds.
   - `sads_per_lab_rodent_2026`: 30 × 0.245 × 0.4 = 2.9, plus about 2 for the rest, is 5 (0.7–25, the old 0.3–10 × about 2.4).
   - `sads_per_lab_covered_animal_year_2026`: 10 × 0.245 / 0.1 = 24.5, so 25 (5–100).
   - `sads_per_lab_primate_year_2026`: 365 × 14/24 × 0.245 = 52, plus 10 for procedures, is 62, so 60 (20–180).
   - `sads_per_fur_animal_not_farmed_2026`: 210 × 14/24 × 0.245 = 30, plus 5, is 35, set at 30 (12–90). The text says the hen reference class (22) is on the earlier scaling, so it lands between the two anchors. This is a judgment and is within the rule.
   - `sads_per_fibre_skin_animal_2026`: 10 → 25 (5–100), as the covered-animal figure.
   - `sads_per_dissection_frog_2026`: 2 × 0.245 = 0.5, plus 1.0 for holding, plus 0.2 for the killing, is 1.7 (0.5–9).
   - Branch outcomes before and after (old checkout of 1cba8c37 against now): lab 2586 → 5684 (×2.20, the primate ×2 and rodent ×2.5 mix), frog 1445 → 3072 (×2.125 = 1.7/0.8), fur 12797 → 19195 (×1.5 = 30/20), fibres 2986 → 7465 (×2.5). The branches sum to 35,416; × 1.22 (the catch-all) = 43,208 = `outcome_total`. The move is entirely these six facts. The headline is up 75% (the mix of pig and other-animal weights accounts for the rest).
2. Nothing else changed: `git diff 1cba8c37 d24bb3e3 -- models/animal-welfare/peta-charityevals.json writeups/peta-charityevals.md` is empty (0 lines). The Model-sha is the same as r5's.
3. Text. The write-up and the model's explainers hold no hard-coded 2026 SAD figure, no pain weight and no share of the result. Still true: "tens of thousands of animals" (11,700 a year net in the year), "weeks of suffering at most" (14 days on average, at most about 8 weeks for a primate year), the headline's positive sign, and "about two orders of magnitude" (range 66×, 1.8 orders). The round-2 history's "(fur 30 → 20)" is a past change and stays true. The fur, fibre, frog and rodent branches are 54%, 21%, 9% and part of 16% of the modelled result. The write-up's drivers (fur shares, buyers elsewhere, PETA's share, rodent suffering, frogs used) are still the right kind; the shared fur-animal and fibre figures now rank higher, and "How much suffering a laboratory animal or a fur-farmed mink goes through" covers them.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| G1 | high | structure | model root | The model has no `gaps` list; preflight blocks (`gapProblems`, rule from commit 7b66c7ea of 1 Dec, after r5). Not caused by the pain-weights rule. | `npx tsx scripts/preflight.ts peta-charityevals`: "1 blocking: high gaps". The `unmodelled_benefits_adj` catch-all of +22% is at the fifth that also needs a `catch-all` entry. | Add `gaps` (templates.md Convention 14): a `catch-all` entry for `unmodelled_benefits_adj` (company wins with no animal count, entertainment wins, norms; +22% of the modelled result, `of` result, moves it up), a `left-out` entry for the good of the lives of animals never bred (`lab_never_started_good`, `fur_never_started_good`; for want of a sourced figure, moves it up), a `left-out` entry for the policy model's wins (own model) and a `stand-in` entry for mammals counted as pigs. Then re-run preflight and re-stamp. | None (no number changes) |
| G2 | low | presentation | summary | "almost all judgment": the judgment share is 67% (65% before). | audit-model | "mostly judgment". | None |
| G3 | low | presentation | generated | generated/distributions.json is out of date for this model. | preflight | `npx tsx scripts/summaries.ts` (the owner's step after the rule change). | None |

## Sources checked
No source changed. The six restated facts are our judgments from hours and pain intensity (and Carbone 2021 and USDA FY2023 for the rodent and covered-animal anchors, as r3 verified); the intensities are the rule's, from AIM's v2 Pain Scaling sheet.

## Drivers
These are unchanged from r5: `$chicken_vs_person`, `$mobiliser_share`, `@welfare_ranges.pig_vs_chicken`, `$win_years_counted`, `$daly_per_sad`, and now `sads_per_fur_animal_not_farmed_2026` (shared judgment) ahead of the fur branch's own judgments (`fur_shein_share`, `fur_not_bought_elsewhere`, `fur_partner_share`, `fur_vonmaur_share`). Two things would most improve the model: the retailers' own fur volumes, and PETA's count of Kind Frogs ordered for classes against those handed out.
