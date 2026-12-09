# Audit: ai-diet-coach-charityevals, round 11 (scoped verification of rules sads-v2 and broiler-breeders)

Result: 0.3576 ced/$ = 0.002116 years of healthy life per $1,000 (range 0 - 0.01704, 18% of draws at or below zero, as audit-model prints them). Composition at the defaults: tonnes 51%, animals 22%, health 18%, species on freed land 10%. Before the rules 0.002964 (-29%).
Verdict: fail
Model-sha: 7e076f2ccdb2aa05809ddf3ebc099ef0dbf5a36a2cb88a18f3561ddfab180b14
Rules: 0.11.1
Scope: only what rules sads-v2 and broiler-breeders changed for this model: no row, value or text of the model changed since main (`git diff 6ca6ece6..HEAD` is empty for the model and write-up); the shared facts and the chicken slider it reads moved.
Preflight: no new blocking line (the model file is unchanged since main; the only lines are low 'simulation out of date', regenerated at the restamp).

Checks:
- Direction: a meal-based branch must fall and it does. `sads_per_meal` = `@sad_factors.sads_per_meal_replaced` 0.08982 (was 0.902) x `meal_mix_vs_reference` 1 = 0.08982; credited meals 1,612,000 x 0.08982 = 144,790 SADs, as the chain says. The animals' ced falls from about 44% to 22% of the result; the tonnes and health rows are divided by the re-anchored `$chicken_vs_person` (0.0023237 -> 0.0051832) and their years are unchanged. Net move -29%, the table's (inventory/rule-changes/sads-v2.md), and at the old slider the headline is 0.001863, so the slider alone is +14% and the meal alone about -37%: both the rules'.
- `meal_mix_vs_reference` 1 (0.5-2) still holds under the template rule (a ratio only where one published estimate compares the meals the same way; none for Brazil). The ratio was not built against the old reference, so nothing to restate. The species split `meal_sads_share_*` and the `ced_*` rows read the shared facts with the 2024 weights as before.
- No model-own SADs constant: every SADs figure is read from `@sad_factors` / `@aim_sads`.
- No broiler row: broiler-breeders does not touch the model.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | presentation | summary | The composition sentence is now false: "about half of it from the greenhouse gases and farm air pollution of the meals people skip and from their health, over two fifths from the animals spared at the site's shared figures, and about a fourteenth from the species". Computed: tonnes 51%, health 18%, animals 22%, species 10%. | Replace with "about half of it from the greenhouse gases and farm air pollution of the meals people skip, nearly a fifth from their health, about a fifth from the animals spared at the site's shared figures, and about a tenth from the species". The same sentence in writeups/ai-diet-coach-charityevals.md ("Most of that is the greenhouse gases ... and their health; the animals spared are a smaller part") is still true. | Text only |
| 2 | medium | presentation | gaps "The species split of the meals given up" and write-up "The species split" bullet | Types the old meal composition: "(92% of the suffering fish)" (write-up: "mostly fish (92% of the suffering)"); the shared split is now fish 55.5%, chickens 34.4%, mammals 10.1%. The sizes are off too: fish SADs are 6.7% of the result (ced_fish 0.0240 of 0.3576), so a third of them is -4.5% (as written) and none is -6.7%, not "about 6%". | Gap note: "(92% of the suffering fish)" -> "(56% of the suffering fish)", "with none about 6% lower" -> "with none about 7% lower". Write-up bullet: "mostly fish (92% of the suffering)" -> "more than half fish (56% of the suffering)", "with none about 6% lower" -> "with none about 7% lower". | Text only |
| 3 | low | presentation | `sads_per_meal` and `meal_mix_vs_reference` explainers | They type the old reference meal: "a Latin American canteen meal, 2024 SADs" and "the shared per-meal figure is itself a Latin American canteen meal (Sinergia Animal's, ACE's estimate)". The shared meal is now a meal of the average diet on 2026 SADs. | `sads_per_meal`: "(a meal of the average diet on Ambitious Impact's 2026 SADs, stored on the 2024 basis the species rows below divide by)". `meal_mix_vs_reference`: "1: the shared per-meal figure is a meal of the average diet (ACE's 105 vertebrates a person-year on 2026 SADs; fish 56%, chickens 34%, mammals 10%), so a Brazilian meal takes it as it is ..."; keep the rest, including "Brazilians eat less fish than the shared species split assumes". | Text only |
| 4 | low | presentation | routes (animals 0.029, emissions 0.548, health 0.198, species 0.07) and the write-up route table | Quick-estimate shares and notes ("the animals' part is about 4%", "about 70% of each branch's value", "about 26%") sit far from the computed 22% / 51% / 18% / 10% (the animals' were already off before the rules). | Set the shares to 0.22, 0.51, 0.18, 0.10 and the notes to "about 22% of the own branch's value" etc.; same in the write-up table (3% -> 22%, 55% -> 51%, 20% -> 18%, 7% -> 10%). | Text only |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| shared SADs facts (sad_factors, lives, aim_wp) and the chicken slider | ACE's 2026 SADs summary (https://docs.google.com/spreadsheets/d/14D-LlxdO88dVXyY9FlNJd6oJfX9PCCIJCKavTERTQEU/edit) | not re-fetched | restated and audited with rules sads-v2 and broiler-breeders; the model reads them unchanged |
| model-own sources | as in the previous round | not re-fetched | scoped verification: no row, source or value of the model changed |

## Drivers
Top drivers as in the tornado: `species_existence_value` (4 - 50,000), `missing_data_discount`, `tail_years`, `evidence_adj`, `rel_reduction_3m`. The rules moved the animals' term only; `$chicken_vs_person` now divides the tonnes, health and species terms by 2.2 and multiplies the years back, so they are unchanged.
