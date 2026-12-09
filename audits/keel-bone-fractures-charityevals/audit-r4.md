# Audit: keel-bone-fractures-charityevals, round 4 (scoped verification of rules sads-v2 and broiler-breeders)
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 4 on main, renumbered.)

Result: 0.02033 years of healthy life per $1,000 (3.435 ced/$; range 0.000 to 0.4443, 79% of draws at or below zero, as audit-model prints them); before the rules 0.009113 (x2.231, all sads-v2; no broiler-breeders move). Composition: all laying hens' keel fracture pain, a 2026-SADs branch (34 days of disabling-pain equivalent a fractured hen), so it rises with the slider alone: 0.0051832 / 0.0023237 = 2.2306 (x2.231 observed).
Verdict: pass
Model-sha: 26c3d6280c2ebfcf3108276e075bd8395e698254679d92911ae1d84639267cc6
Rules: 0.11.1
Scope: Rules sads-v2 (shared suffering facts restated on Ambitious Impact's 2026 v2 days, stored on their old basis; chicken slider $chicken_vs_person 0.0023237 to 0.0051832; replaced meal rebuilt) and broiler-breeders (rules 0.11.1). Main before the rules: 6ca6ece6. `git diff 6ca6ece6..HEAD` on the model file and its write-up is empty: facts moved, not the model.
Preflight: one blocking line, pre-existing and unchanged (file unchanged since main): high routes (no routes list). Lows: distributions.json out of date. No new blocking line. audit-model's far-above peer line (13.6x the cause median) has its cause: the 2026-SADs pain-day branch took the whole slider move, on an idea that was already x6 the median at round 3; the drivers are the judgments below, not the rules.
Previous round: round 3 had no open high or medium.

## Checks

- Diff against main: empty.
- Headline: inventory 0.009113 to 0.02033 (+1.2e2%); audit-model 0.02033. The ratio 2.231 equals the slider's 2.2306, as a pure 2026-SADs model should: the rule's move.
- Consistency with the restated facts: cage_free_hen_sads_per_year 12.6 is ACE's 2026 cage-free hen, the same v2 figure the restated hen facts use (battery 29.5, enriched 23.3, cage-free 12.6); sads_per_hen_keel_fractured_2026 (34) is a 2026 figure the rules did not restate; both stay on v2 days, so the model has no 2024/2025-basis constant sitting beside v2 facts.
- The row hens_per_egg_side_effect (-0.12 to 0.03 of hens, anchored on 12.6 days against sads_per_animal_year) compares v2 days with v2 days: still consistent.
- Summary and write-up type no figure or composition the rules changed.

## Findings

none

## Sources checked

No source fetched: the model file and write-up are unchanged since main, so its sources are as the earlier rounds checked them; this round checked the shared facts the model reads (facts/sad_factors.json notes) against the rules' notes.

## Drivers

1. mobiliser_share; 2. win_years_counted; 3. daly_per_sad; 4. missing_data_discount; 5. engaged_scheme_share. Unchanged by the rules. Most useful improvement: a source for the share of fracture pain a flock limit averts (fracture_pain_averted_share, judgment 0.05 to 0.35).
