# Audit: dogs-trust-charityevals, round 7 (scoped verification of rules sads-v2 and broiler-breeders)

Result: 8.780e-5 years of healthy life per $1,000 (0.01484 ced/$; range 3.341e-5 to 2.784e-4, 0% of draws at or below zero, as audit-model prints them); before the rules 6.864e-5 (+28%, sads-v2; no broiler-breeders move). Composition by chicken pain days: owners' and survivors' wellbeing 0.0077 (52%), bites avoided 0.0013 (9%), dogs 0.0046 (31%), cats 0.0013 (9%): animals 40%, people 60%.
Verdict: pass
Model-sha: 1ae186cb0f3e581a8e3051707293f58d35a768a412fb85b847d20e5e5849e34e
Rules: 0.11.1
Scope: Rules sads-v2 (shared suffering facts restated on Ambitious Impact's 2026 v2 days, stored on their old basis; chicken slider $chicken_vs_person 0.0023237 to 0.0051832; replaced meal rebuilt) and broiler-breeders (rules 0.11.1). Main before the rules: 6ca6ece6. `git diff 6ca6ece6..HEAD` on the model file and its write-up is empty: facts moved, not the model.
Preflight: one blocking line, pre-existing and unchanged (file unchanged since main): high gaps, no gaps list. Lows: distributions.json out of date. No new blocking line.
Previous round: round 6 had no open high or medium.

## Checks

- Diff against main: empty.
- Headline: inventory 0.00006864 to 0.0000878 (+28%); audit-model 8.780e-5. Matches.
- Direction: the people's bridges (ced_from_wellby, ced_from_daly) are divided by the slider and multiplied back, so the people's part stands; the animals' pain-day part (companion animals' pain days, anchored on the chicken pain day) rises x2.23. With animals 40% of the result now, 0.6 + 0.4/2.23 = 0.78 before, 1/0.78 = +28%: exactly the move.
- Summary 'the dogs' days count less than the people ... (together most of the result)': animals 40%, people 60%: still true. 'most of them from neutering and treatment overseas': neu 339k + trt 210k + trn 144k of 775k pain days: true.
- No row types a hen, broiler or meal SADs figure; ced_dog and ced_cat read Rethink's welfare ranges.

## Findings

none

## Sources checked

No source fetched: the model file and write-up are unchanged since main, so its sources are as the earlier rounds checked them; this round checked the shared facts the model reads (facts/sad_factors.json notes) against the rules' notes.

## Drivers

1. missing_data_discount; 2. daly_per_wellby; 3. prev_owner_ls_gain; 4. daly_per_sad; 5. prev_years_better_life. Unchanged by the rules.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline 0.0000878 → 0.00008785 (+0.053%), 18 rows changed, against the tree before the rule.
