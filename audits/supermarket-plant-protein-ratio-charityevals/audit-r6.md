# Audit: supermarket-plant-protein-ratio-charityevals, round 6 (re-verification of rules sads-v2 and broiler-breeders)
Result: 0.01904 years of healthy life per $1,000 (3.218 ced/$; range 0.000 to 0.1566, 19% of draws at or below zero, as audit-model prints them); unchanged by the fix (text only). Composition by chicken pain days (engine rows): animals 0.7449 (23.2%: fish 0.1850, chickens 0.3682, pigs 0.1914), greenhouse gases 1.4392 (44.7%), eaters' health 0.6744 (21.0%), species 0.3598 (11.2%), of 3.2180.
Verdict: pass
Model-sha: 55d8797221c34af30803d5de9d17d9b3f26adffb6bde01af0fb9fae88eb48fda
Rules: 0.11.1
Scope: round 5's medium and low and the fix commit df130819 (`git diff 38123601..df130819`: `summary`, the `meal_mix_vs_reference`, `sads_per_meal`, `sads_per_egg_meal`, `sads_per_dairy_meal` and three species-weight explainers, write-up line 37). Composition words checked against the engine's rows; the explainers' wording against facts/sad_factors.json; preflight run.
Previous round: round 5, finding 1 (medium, shares typed from the old composition): resolved. Summary and write-up now say about a quarter (23.2%), about 45% (44.7%), about a fifth (21.0%) and about a ninth (11.2%), as round 5 prescribed. Finding 2 (low, "fish carry most of the suffering"): resolved ("a little over half": facts meal_sads_share_fish 0.555; the "feed fish and unrecorded catch" parenthetical matches the shared meal figure's own explainer, which counts wild fish caught for fishmeal and oil and unrecorded catch). The "2024 SADs" labels the fixer reworded to "stored on the 2024 basis" read as the shared fact's explainer does.

## Checks
- **Composition words against the rows**: as above; the four shares sum to 100%. "About one draw in five is zero: the new charity closes" matches 19% at or below zero.
- **Text left on the old basis**: grep for "two fifths", "a third", "a sixth", "twelfth", "fish carry most", "2024 SADs" in the model and write-up: none left (the one "a quarter to a third" is a restaurant's ingredient cost, unrelated).
- **Preflight:** one blocking line, `routes` (no routes list), pre-existing and identical on main (the model has had no routes list since before the rules); low: generated/distributions.json out of date. audit-model: a `far-above` medium (12.7 times the cause median) and a `spread` low, both as in round 5, which gave the cause: three quarters of the result is greenhouse gases, health and species, which the rules did not move.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| (none open from the rules) | | | | | | |

## Sources checked
No source or number changed; none re-fetched.

## Drivers
animal_sales_fall, mobiliser_share, species_existence_value, win_years_counted, missing_data_discount (unchanged by the rules).

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
Re-stamped (10 Dec 2026), rule ecosystem-earth-systems: Species value default 400 → 20,000 healthy years (owner, 10 Dec 2026; rules 0.16.0): summary and write-up composition recomputed; no row or value of the model changed. Mechanical: headline 0.01904 → 0.1284 (+5.7e+2%), 5 rows changed, against 9fde95c3.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main (#130-#132) into the reform-speedup branch: both sides' changes combined. Mechanical: headline unchanged, against 6ef3a9a8.

Re-stamped (10 Dec 2026), rule cattle-transport: Cattle get their own suffering figures and welfare range, and live transport is counted: the replaced meal, its species shares (a new cattle, sheep and goats share at Ambitious Impact's 2024 cattle weight), the alternative-protein meal, the dairy serving and the person-year are rebuilt on the shared dairy, calf, veal and beef figures and the per-journey transport figures (facts built by scripts/_cattle-transport-facts.py); welfare_ranges.cattle_vs_chicken becomes cattle's own judgment (the pig's range times Ambitious Impact's cattle-to-pig sentience ratio); every model that counted cattle in its pig row gets sads_cattle and ced_cattle; Compassion in World Farming's other campaigns get a live-export branch (Stena Line's end of calf shipments from Ireland to France) in place of part of their catch-all. Mechanical: headline 0.1284 → 0.1278 (−0.43%), 20 rows changed, against the tree before the rule.

Re-stamped (11 Dec 2026), rule climate-side-effect: Greenhouse gases in a model whose cause isn't climate are a side effect: tonnes tagged in the 18 models that lacked it, and the tonnes' conversion reads its own non-death weight as 1 there, so the side-effects setting applies once (owner decision 2026-12-11). Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
