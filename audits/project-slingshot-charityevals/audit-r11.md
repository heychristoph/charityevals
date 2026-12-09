# Audit: project-slingshot-charityevals, round 11 (scoped verification of rules sads-v2 and broiler-breeders)
Result: 0.09271 ced/$ = 5.486e-4 years of healthy life per 1,000 dollars (range 0.000 to 0.003954, 18% of draws at or below zero; round 10: 5.230e-4; after sads-v2 4.482e-4, after broiler-breeders 5.486e-4); cause median 0.001988 (x0.276). Composition (chicken-equivalent days): chickens under pledges 51%, animals in the meals cut 14.5% (fish 4.5, chickens 7.5, pigs 2.5), greenhouse gases 19%, eaters' health 12%, species 6%, pig ban 0.1%, ban's compliance cost -1.8%.
Verdict: fail
Model-sha: 5a96e56ef78eb8b037b4d03be61ee7bf65e1b20d7694b1290663c4ace3f9af2d
Rules: 0.11.1
Scope: rules sads-v2 (0.000523 to 0.0004482, -14%) and broiler-breeders (0.0004482 to 0.0005486, +22%). `git diff 6ca6ece6..HEAD` on the model and write-up is empty (the facts moved, not the model).
Preflight: passes (no blocking line); low: simulation out of date. audit-model: 0 findings.
Previous round: round 10 passed.

Checks:
- sads-v2 as the rules say: the meal branch falls (a meal 0.902 to 0.0898 SADs, shares fish/chicken/pig 0.922/0.065/0.013 to 0.555/0.344/0.101; the slider x2.23 gives a branch of about 0.22 of its old size), the pledges branch rises (BCC 0.64 to 0.4867 stored, x2.23 slider: x1.7). Net -14%.
- broiler-breeders as the rules say: BCC 0.4867 to 0.7607 (breeders' hunger), the 51% branch rises x1.56 and the result +22%.
- No typed model-own constant: `diet_meal_mix` is 1 (no published ratio for a UK or US meal, the template's default), and `brl_sads_per_broiler`, `diet_sads_per_meal` read the shared facts.
- The routes' shares and quick-estimate notes, and the write-up's route table, type the old composition and the old per-bird and per-meal figures.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | Medium | Text | routes: chicken pledges, meals cut; writeups/project-slingshot-charityevals.md route table (lines 27-28) | Shares of the result are typed from the old composition: chicken pledges 0.20 ("about a fifth of the total"), meals cut (animals) 0.44 ("about two fifths of the total"). Computed now: 51% and 14.5%. The table's other modelled routes hold (greenhouse gases 19% vs 0.20, health 11.7% vs 0.12, species 5.8% vs 0.061, pigs 0.1%, compliance cost -1.8% vs 0.017); the catch-alls (+4.4%, 1.7%, 4.4%, 1.7%, backlash -2.8%) are shares of the branches and hold. | ced_chicken_2025 0.04708, ced_fish+chicken+pig 0.01346, of ced_per_donor_dollar 0.09271. | Chicken-pledges route: share 0.51; note "about half of the total". Diet route: share 0.145; note "about a seventh of the total". Write-up table: chickens "20%" to "51%", meals "44%" to "15%". | none (text) |
| 2 | Medium | Text | routes: chicken pledges note; diet note | The quick-estimate notes type the per-bird and per-meal SADs the rules changed: "× 0.64 SADs (2025) per bird" (now 0.76: `sads_per_broiler_bcc` 0.7607) and "× 0.9 SADs per meal ... mostly fish by the site's meal shares" (now 0.09 per meal; fish 56%, chickens 34%, pigs 10%). | facts/sad_factors.json: sads_per_broiler_bcc 0.7607; sads_per_meal_replaced 0.08982; meal_sads_share_fish 0.555. | Chicken note: "× 0.76 SADs (2025) per bird". Diet note: "× 0.09 SADs per meal × the production response, over half of it fish by the site's meal shares". | none (text) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number changed. |

## Drivers
Unchanged in kind: whether pressure produces pledges (brl_extra_pledged_share, brl_attribution_share_shared), diet_changer_share, missing_data_discount, species_existence_value; the chickens branch is now the largest driver. The round fails on findings 1 and 2 (medium, text; one edit of the two notes and the table).
