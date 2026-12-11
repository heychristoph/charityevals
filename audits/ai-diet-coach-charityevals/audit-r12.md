# Audit: ai-diet-coach-charityevals, round 12 (re-verification of rules sads-v2 and broiler-breeders)

Result: 0.3576 ced/$ = 0.002116 years of healthy life per $1,000 (range 0 - 0.01704, 18% of draws at or below zero, as audit-model prints them), unchanged by the fix. Composition at the defaults, recomputed from the rows (ced_* over ced_per_donor_dollar 0.35760): tonnes 50.7%, health 17.8%, animals 21.7% (fish 6.7%, chickens 11.2%, pigs 3.8%), species on freed land 9.8%.
Verdict: pass
Model-sha: 0a301ebc0fdee6b8db9494f937f436ac68329db99236c7785cea4bcc72db1b20
Rules: 0.11.1
Scope: the findings of round 11 and the text-only changes made for them (`git diff 38123601..df130819` on the model and write-up: summary, two explainers, the species-split gap note, the four route shares and notes, the write-up route table and species-split bullet); each typed share and composition word recomputed from the rows.
Preflight: `npx tsx scripts/preflight.ts ai-diet-coach-charityevals`: passes; the only line is low 'simulation out of date' (restamped at the build), which main shows too. audit-model: result as in round 11, one low finding (spread), pre-existing.

Previous round:
- Finding 1 (medium, composition sentence in summary): RESOLVED. The summary now says "about half ... of the meals people skip, nearly a fifth from their health, about a fifth from the animals spared ..., and about a tenth from the species": 50.7%, 17.8%, 21.7%, 9.8% computed. The write-up's sentence was already true.
- Finding 2 (medium, species-split gap and write-up bullet typed the old fish share): RESOLVED. Both now say 56% of the suffering fish (the shared `meal_sads_share_fish` split on the 2026 basis) and "about 7% lower" with no fish (ced_fish is 6.7% of the result); "about 4.5% lower" with a third of the fish (6.7% x 2/3) is right.
- Finding 3 (low, explainers typed the old Latin American canteen meal): RESOLVED. `sads_per_meal` and `meal_mix_vs_reference` now describe a meal of the average diet (ACE's 105 vertebrates a person-year on 2026 SADs; fish 56%, chickens 34%, mammals 10%, as docs/normalization.md 2.4 "2026 basis" gives it). `meal_mix_vs_reference` is still 1 (0.5-2), a judgment with no comparison study.
- Finding 4 (low, route shares and notes): RESOLVED. Shares 0.22, 0.51, 0.18, 0.10 and the write-up table (22%, 51%, 18%, 10%) match the computed 21.7%, 50.7%, 17.8%, 9.8%; the notes say "about a fifth", 51%, 18%, 10% of the own branch's value.

No new high or medium from the fix: no row value or formula changed (sha differs from round 11 only by the text). The write-up's "about a quarter / a fifth of each branch's value" wording for the health and emissions rows now reads "about a fifth of the own branch's value" for health, consistent with 17.8%.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | presentation | `ced_fish`, `ced_chicken`, `ced_pig` explainers | They still say "Ambitious Impact's species weight (2024 SADs, the version of the shared figure above)". True as the stored basis (the shared facts keep the 2024 weight and hold v2 days), but a reader may take it for the old method. | Append "(the shared facts hold the 2026 days on this stored basis)". | Text only |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| shared SADs facts and the chicken slider | ACE's 2026 SADs summary (https://docs.google.com/spreadsheets/d/14D-LlxdO88dVXyY9FlNJd6oJfX9PCCIJCKavTERTQEU/edit) | not re-fetched | audited with the rules; docs/normalization.md 2.4 "2026 basis" gives the 56/34/10 split quoted |
| model-own sources | as in the previous round | not re-fetched | no source or value changed |

## Drivers
As in round 11: `species_existence_value`, `missing_data_discount`, `tail_years`, `evidence_adj`, `rel_reduction_3m`. Nothing numeric changed.

Re-stamped (10 Dec 2026), rule ecosystem-earth-systems: Species value default 400 → 20,000 healthy years (owner, 10 Dec 2026; rules 0.16.0): summary and write-up composition recomputed; no row or value of the model changed. Mechanical: headline 0.002116 → 0.01298 (+5.1e+2%), 5 rows changed, against 9fde95c3.

Re-stamped (10 Dec 2026), rule cattle-transport: Cattle get their own suffering figures and welfare range, and live transport is counted: the replaced meal, its species shares (a new cattle, sheep and goats share at Ambitious Impact's 2024 cattle weight), the alternative-protein meal, the dairy serving and the person-year are rebuilt on the shared dairy, calf, veal and beef figures and the per-journey transport figures (facts built by scripts/_cattle-transport-facts.py); welfare_ranges.cattle_vs_chicken becomes cattle's own judgment (the pig's range times Ambitious Impact's cattle-to-pig sentience ratio); every model that counted cattle in its pig row gets sads_cattle and ced_cattle; Compassion in World Farming's other campaigns get a live-export branch (Stena Line's end of calf shipments from Ireland to France) in place of part of their catch-all. Mechanical: headline 0.01298 → 0.01296 (−0.20%), 14 rows changed, against the tree before the rule.

Re-stamped (11 Dec 2026), rule climate-side-effect: Greenhouse gases in a model whose cause isn't climate are a side effect: tonnes tagged in the 18 models that lacked it, and the tonnes' conversion reads its own non-death weight as 1 there, so the side-effects setting applies once (owner decision 2026-12-11). Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
