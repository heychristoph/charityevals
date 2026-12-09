# Audit: the-humane-league-charityevals-owa-grants, round 9 (scoped verification of rules sads-v2 and broiler-breeders)
Result: 0.8479 ced/$ = 0.005017 years of healthy life per 1,000 dollars (range 0.001708 to 0.0189, 0% of draws at or below zero; round 8: 0.002875, after sads-v2 0.004811); cause median 0.001494 (x3.36). Composition: UK grant 89% (supermarket space commitments 70%, the breed case 11%, enriched-cage hens and the ban 8%), Open Wing Alliance grants abroad 11%, US policy grants 0.2%; compliance costs -0.3%.
Verdict: fail
Model-sha: 4c9056cf7262ba55229615d66002c5828d82ae704f4a64b475e0564f1c26c24c
Rules: 0.11.1
Scope: rules sads-v2 (0.002875 to 0.004811, +67%) and broiler-breeders (0.004811 to 0.005017, +4.3%). `git diff 6ca6ece6..HEAD` on the model and write-up is empty.
Preflight: passes (no blocking line); low: simulation out of date. audit-model: 0 findings.
Previous round: round 8 passed.

Checks:
- sads-v2 as the rules say: the broiler branches (2025 basis) rise with the slider x2.23 against the restated broiler facts (`sads_per_broiler_space_only` 0.1 to 0.07605 stored, x0.76); battery hens 17.49 to 7.841 stored (x0.45, but x2.23 slider: about flat); enriched hens 3.05 to 3.716 (x1.22, so x2.7 with the slider); the plant-based-meal branch falls (0.902 to 0.0898 a meal) but is 0.01% of the result.
- broiler-breeders as the rules say: `sads_per_broiler_bcc` 0.4867 to 0.7607; the full-standard share of the broiler grants rises, the space-only branch (the largest) does not read it. +4.3%.
- Row-by-row: no model-own SADs constant, no row typed on 28.94 or the old meal; `apalocal_*` reads the shared meal and dairy facts.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | Medium | Text | summary; writeups/the-humane-league-charityevals-owa-grants.md "What drives the result" | The summary says the US sales laws' and the UK cage ban's compliance costs "outweigh the hens' and sows' gain in those two branches" and lists "those costs" among the biggest uncertainties; the write-up says the UK ban and US preemption work "cost more in compliance than they spare animals at the defaults" and "The UK space commitments are more than the whole net result", and that the compliance costs drive the result. At the defaults the UK ban's compliance cost is -0.0027 against its gain of 0.0223 chicken-equivalent days per dollar (an eighth), the US laws' -0.00008 against 0.0018 (a twenty-fifth); all compliance costs are -0.3% of the result, and they are not in the tornado's top twelve. The animal slider's rise (x2.23) widened a gap that was already this way. The space commitments are 61% of the branches, not more than the whole. | vals: ukban_compliance_uov -9.93 of compliance_uov -10.21; ced_from_uov -0.002727 of 0.8479; ukban_sads 87,431 and ukbcc_sads 2,307,981 of outcome_total 3,761,564. | Summary: replace "which outweigh the hens' and sows' gain in those two branches. The biggest uncertainties are those costs, how much more space does" with "which are small next to the hens' and sows' gain in those two branches (about an eighth of the UK ban's and a twenty-fifth of the US laws', 0.3% of the result in all). The biggest uncertainties are how much more space does". Write-up "What drives the result": delete "So do the regulators' compliance costs and, among" and read "Among the model's own judgments, how much more space alone does for a broiler, ...", and replace the last sentence with "The UK space commitments are about three fifths of the result; the compliance costs of the UK cage ban and the US preemption work are small against what they spare animals (an eighth and a twenty-fifth)." | none (text) |
| 2 | Low | Text | beneficiaries_note | "THL UK ... 86%, the US policy grants (1%), and the Open Wing Alliance grants abroad (12%)". Computed now: 89%, 0.2%, 11%. | ced split by branch from the model's sads rows. | "(UK ..., 89%), the US policy grants (under 1%), and the Open Wing Alliance grants abroad (11%)". | none |
| 3 | Low | Text | apalocal_meal_mix, meal_sads | The explainer says "the shared per-meal figure is a Latin American canteen meal"; on the 2026 basis the shared figure (`sads_per_meal_replaced`, 0.0898) is a meal swapped from the average diet (docs/normalization.md 2.4), and the 1.5 US ratio is read from ACE's 2025 tabs under the old method (fish-heavy). The branch is 0.01% of the result, so only the words matter. | facts/sad_factors.json, sads_per_meal_replaced. | "ACE's 2025 meal estimates put a US meal at 1.5 times the global one (0.75-3); the shared per-meal figure is the average diet's meal on the 2026 basis." | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number changed. |

## Drivers
mobiliser_share, win_years_counted, daly_per_sad, missing_data_discount, chicken_vs_person, `@sad_factors.sads_per_broiler_space_only`, THL's next dollar, ukbcc_coalition_share; all judgments or estimates. The round fails on finding 1 (medium, text).
