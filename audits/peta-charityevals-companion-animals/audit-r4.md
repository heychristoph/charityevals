# Audit: peta-charityevals-companion-animals, round 4 (scoped verification of rules sads-v2 and broiler-breeders)

Result: 1.061e-4 years of healthy life per $1,000 (0.01793 ced/$; range 3.195e-5 to 3.802e-4, 0% of draws at or below zero, as audit-model prints them); before the rules 7.727e-5 (+37%, sads-v2; no broiler-breeders move). Composition by chicken pain days: owners' wellbeing 0.0091 (51%), dogs 0.0028 (16%), cats 0.0053 (30%), other animals 0.0007 (4%).
Verdict: pass
Model-sha: 2c8a93ad8ce3d859ad0730cdfbb2c98651f174e8991f7149f668ba234bbc2b06
Rules: 0.11.1
Scope: Rules sads-v2 (shared suffering facts restated on Ambitious Impact's 2026 v2 days, stored on their old basis; chicken slider $chicken_vs_person 0.0023237 to 0.0051832; replaced meal rebuilt) and broiler-breeders (rules 0.11.1). Main before the rules: 6ca6ece6. `git diff 6ca6ece6..HEAD` on the model file and its write-up is empty: facts moved, not the model.
Preflight: two blocking lines, both pre-existing and unchanged (file unchanged since main; pain_weight_hurtful_2026 is not a fact the rules touched): high shared-fact crl_suffering_share_avoided (0.245, the value of @sad_factors.pain_weight_hurtful_2026) and high gaps (no gaps list). Lows: distributions.json out of date. No new blocking line.
Previous round: round 3 had no open high or medium.

## Checks

- Diff against main: empty.
- Headline: inventory 0.00007727 to 0.0001061 (+37%); audit-model 1.061e-4. Matches.
- Direction: the owners' wellbeing bridge does not move; the animals' pain-day part (49% now) rises x2.23: 0.51 + 0.49/2.23 = 0.73 before, 1/0.73 = +37%, exactly the move.
- No row types a hen, broiler, meal or SADs figure; ced_dog, ced_cat and ced_other read Rethink's welfare ranges.
- The summary's 'among the animals, the unowned litters neutering prevents and dying animals' suffering cut short count most' is not touched by the rules (all animal branches scale alike); by outcome_total the Global Compassion Fund line is the largest animal branch (gcf 76k, neu 20k, crl 6k, eol 1.7k of 114k), so the sentence may already have been out of line with the numbers before the rules: the builder's to check, not this round's.

## Findings

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | summary | 'most of it the life satisfaction of poor families whose animals PETA treats' read 69% before the rules (the animals' pain-day part moved x2.23, the people's did not); it is now 51% (ced_from_wellby 0.0091 of 0.0179). | audit-model rows ced_from_wellby, ced_dog, ced_cat, ced_other | In the summary replace 'most of it the life satisfaction of poor families' with 'about half of it the life satisfaction of poor families'. | text only |


## Sources checked

No source fetched: the model file and write-up are unchanged since main, so its sources are as the earlier rounds checked them; this round checked the shared facts the model reads (facts/sad_factors.json notes) against the rules' notes.

## Drivers

1. missing_data_discount; 2. daly_per_wellby; 3. @companion_animals.owner_years_burdened; 4. daly_per_sad; 5. @companion_animals.owner_burden_gap_sd. Unchanged by the rules.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline 0.0001061 → 0.0001063 (+0.19%), 21 rows changed, against the tree before the rule.
