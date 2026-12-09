# Audit: global-south-intervention-research-charityevals, round 10 (scoped verification of rules sads-v2 and broiler-breeders)
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 8 on main, renumbered.)

Result: 7.520e-4 years of healthy life per $1,000 (3.840e-5 uov/$; range 8.563e-5 to 0.004779, 0% of draws at or below zero, as audit-model prints them); before the rules 7.183e-4 (+4.7%: sads-v2 +4.2% to 7.488e-4, broiler-breeders +0.43%). Composition: policy-research-meta idea; all value is research-changed farmed animal spending, valued at the animal-welfare portfolio against an ordinary charity.
Verdict: pass
Model-sha: 4fc46939e81920ec386e1cf5c81201b35c2606a6e08921c2e6b491dce2081e6a
Rules: 0.11.1
Scope: Rules sads-v2 (shared suffering facts restated on Ambitious Impact's 2026 v2 days, stored on their old basis; chicken slider $chicken_vs_person 0.0023237 to 0.0051832; replaced meal rebuilt) and broiler-breeders (rules 0.11.1). Main before the rules: 6ca6ece6. `git diff 6ca6ece6..HEAD` on the model file and its write-up is empty: facts moved, not the model.
Preflight: two blocking lines, both pre-existing and unchanged (file unchanged since main): high gaps (no gaps list) and high routes (no routes list). Lows: distributions.json out of date. No new blocking line.
Previous round: round 7 had no open high or medium.

## Checks

- Diff against main: empty.
- Headline: inventory 0.0007183 to 0.0007488 (sads-v2), 0.0007488 to 0.000752 (broiler-breeders); audit-model 7.520e-4. Matches.
- The move is the cause portfolio's, as for ai-animals-field-coordination: the model reads #cause:animal-welfare and the ordinary-charity prior live and has no SADs, meal or chicken figure of its own.
- Summary and write-up type no figure or composition the rules changed.

## Findings

none

## Sources checked

No source fetched: the model file and write-up are unchanged since main, so its sources are as the earlier rounds checked them; this round checked the shared facts the model reads (facts/sad_factors.json notes) against the rules' notes.

## Drivers

1. mobiliser_share; 2. missing_data_discount; 3. win_years_counted; 4. daly_per_sad; 5. share_changed. Unchanged by the rules.
