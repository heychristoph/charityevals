# Audit: ai-animals-field-coordination-charityevals, round 7 (scoped verification of rules sads-v2 and broiler-breeders)

Result: 3.984e-4 years of healthy life per $1,000 (2.034e-5 uov/$; range 4.657e-5 to 0.002746, 0% of draws at or below zero, as audit-model prints them); before the rules 3.805e-4 (+4.7%: sads-v2 +4.2% to 3.967e-4, broiler-breeders +0.43%). Composition: policy-research-meta idea; all value is spending its alerts change, valued at the animal-welfare cause portfolio (value_destinations = #cause:animal-welfare) against an ordinary charity (prior_dollar_value), so the move is the cause's charities moving, not this model's rows.
Verdict: pass
Model-sha: 57ec3969db726e851c655ba94fee32d40ebd5dd0f72d141b7283d21ee58c3f0e
Rules: 0.11.1
Scope: Rules sads-v2 (shared suffering facts restated on Ambitious Impact's 2026 v2 days, stored on their old basis; chicken slider $chicken_vs_person 0.0023237 to 0.0051832; replaced meal rebuilt) and broiler-breeders (rules 0.11.1). Main before the rules: 6ca6ece6. `git diff 6ca6ece6..HEAD` on the model file and its write-up is empty: facts moved, not the model.
Preflight: pass, no blocking line (lows: one route has no share; distributions.json out of date; both pre-existing)
Previous round: round 6 had no open high or medium.

## Checks

- Diff against main: empty (model and write-up).
- Headline: inventory sads-v2 0.0003805 to 0.0003967, broiler-breeders 0.0003967 to 0.0003984; audit-model now 3.984e-4. Matches.
- The move is the rules': the model reads the animal-welfare portfolio live (#cause:animal-welfare, moved by The Humane League, FarmKind, ACE and the hen and meal models it averages); +4.7% is the portfolio's, goes the way the rules say (cage-free hen figures barely move, the meal branches fall, pain-day branches rise).
- No row types a SADs, meal or chicken figure; no `meal_mix_vs_reference`. Summary and write-up type no composition the rules changed.

## Findings

none

## Sources checked

No source fetched: the model file and write-up are unchanged since main, so its sources are as the earlier rounds checked them; this round checked the shared facts the model reads (facts/sad_factors.json notes) against the rules' notes.

## Drivers

1. mobiliser_share (judgment, 0.05 to 1); 2. missing_data_discount; 3. win_years_counted; 4. daly_per_sad; 5. share_informed. All unchanged by the rules. Most useful improvement: the same as before, evidence on how much of the partner groups' spending an alert changes.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline 0.0001688 → 0.000168 (−0.47%), 11 rows changed, against the tree before the rule.
