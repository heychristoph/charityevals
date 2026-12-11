# Audit: align-ai-models-animal-welfare-charityevals, round 9 (re-verification of rules sads-v2 and broiler-breeders)

Result: 0.01018 ced/$ = 6.025e-5 years of healthy life per 1,000 dollars (range 0 - 0.001034, 74% of draws at or below zero). Unchanged by the fix (text and route shares only).
Verdict: pass
Model-sha: c5ab8c88da6bdaf3d4831fbc2977e1ca751b195a67c7433f942eda2ea38ad27c
Rules: 0.11.1
Scope: the fix of df130819 (summary, the write-up composition sentence, route shares and notes, gaps notes, the explainers of `sads_per_meal` and `meal_mix_vs_reference`); every typed number and share recomputed from the engine rows (`ced_*`, `ced_from_tco2e` 0.004061, `ced_from_daly` 0.002270, `ced_from_existence` 0.000742, total 0.010182). Preflight: passes (no blocking line, as on main).
Previous round: round 8. Finding 1 (medium, composition): resolved. Computed shares: tonnes 39.9%, animals 30.5%, eaters' health 22.3%, species 7.3%; the summary and write-up now say "about two fifths, about three tenths, about a fifth, about a fourteenth", which match, and the closing "weight of an animal matters most" is gone. Finding 2 (medium, the animals route note and share): resolved; note "0.090 SADs ... about 0.003 ... 30%" and `share` 0.30 match (0.00310 of 0.01018). Other shares restated to match: tonnes 0.40, health 0.22, species 0.07 (notes agree). Findings 3 and 4 (low): resolved; the hen-year note says 7.8 SADs (about 38 ced) against about 18 ced (the emissions' ced fall with the slider; 2.5 kg about 9 ced), "a small gain".

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | text | `meal_mix_vs_reference` explainer | The reference meal is now the world's average-diet meal, but the explainer still ends "ACE's 2025 tabs put a US meal at 1.5 times a Brazilian one and the world average at 0.6 times", a comparison with the old (Latin American) reference. | Say "against the old Latin American reference, ACE's 2025 tabs put a US meal at 1.5 times and the world average at 0.6 times; the shared meal is now the world average, so the range (half to double) stays as our judgment". | Text only |
| 2 | low | mechanical | route "Trained assistants answer open recipe..." rows list | The fix replaced `messages_to_changed_models_per_year` by `share_answers_changed`, which is now listed twice. | Put `messages_to_changed_models_per_year` back in place of the duplicate. | none |
| 3 | low | text | the three species-step version rows (explainers) | Say "2024 SADs, the version of the shared figure above"; the shared figure is the 2026 basis stored on the 2024 one. | "(Ambitious Impact's SADs, the version of the shared figure above)". | Text only |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number changed. |

## Drivers
Unchanged: `share_reached`, `answer_vs_intervention`, `mobiliser_share`, `win_years_counted`, the species' value.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
Re-stamped (10 Dec 2026), rule ecosystem-earth-systems: Species value default 400 → 20,000 healthy years (owner, 10 Dec 2026; rules 0.16.0): summary and write-up composition recomputed; no row or value of the model changed. Mechanical: headline 0.00006025 → 0.0002894 (+3.8e+2%), 5 rows changed, against 9fde95c3.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main (#130-#132) into the reform-speedup branch: both sides' changes combined. Mechanical: headline unchanged, against 6ef3a9a8.

Re-stamped (10 Dec 2026), rule cattle-transport: Cattle get their own suffering figures and welfare range, and live transport is counted: the replaced meal, its species shares (a new cattle, sheep and goats share at Ambitious Impact's 2024 cattle weight), the alternative-protein meal, the dairy serving and the person-year are rebuilt on the shared dairy, calf, veal and beef figures and the per-journey transport figures (facts built by scripts/_cattle-transport-facts.py); welfare_ranges.cattle_vs_chicken becomes cattle's own judgment (the pig's range times Ambitious Impact's cattle-to-pig sentience ratio); every model that counted cattle in its pig row gets sads_cattle and ced_cattle; Compassion in World Farming's other campaigns get a live-export branch (Stena Line's end of calf shipments from Ireland to France) in place of part of their catch-all. Mechanical: headline 0.0002894 → 0.0002884 (−0.36%), 14 rows changed, against the tree before the rule.

Re-stamped (11 Dec 2026), rule climate-side-effect: Greenhouse gases in a model whose cause isn't climate are a side effect: tonnes tagged in the 18 models that lacked it, and the tonnes' conversion reads its own non-death weight as 1 there, so the side-effects setting applies once (owner decision 2026-12-11). Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
