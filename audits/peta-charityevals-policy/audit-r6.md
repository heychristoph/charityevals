# Audit: peta-charityevals-policy, round 6 (scoped verification of rules sads-v2 and broiler-breeders)
Result: -0.3622 ced/$ = -0.002143 years of healthy life per 1,000 dollars (range -0.05323 – 0.04091, 31% of draws at or below zero, as audit-model prints them: the page's). Composition: almost all a side effect on people's health (NIH and FDA policy), animals' gain about 6% of the harm (side_effect_weight 0: +1.2e-4). Headline -0.002216 -> -0.002143 (+3.3%, a smaller harm).
Verdict: pass
Model-sha: d15f3184e195a3e23aa2ddd07fa72e35ebcc1ff986964964d7948ccb6f967948
Rules: 0.11.1
Scope: The two rules (sads-v2, broiler-breeders; docs/normalization.md 2.4) against this model: the model JSON and its write-up are byte-identical to main 6ca6ece6 (`git diff 6ca6ece6..HEAD` empty), so only shared facts moved. Checked that the headline moved by the rules' factor and direction, that no model-own judgment is anchored on a restated figure, and that no text types a figure or composition the rules changed. Engine run in a clean export of 6ca6ece6 and at HEAD. Headline before -> now: -0.002216 -> -0.002143. The move is the rules': the model reads the 2026 SADs (`sads_per_lab_rodent_2026` etc., unchanged) and the people side is in healthy years, so only `ced_from_daly` changed (divided by the slider) while the headline multiplies the slider back: the harm is constant, the small animal gain rises 2.2x, so the net harm shrinks 3%. `wild_suffering_share_avoided` (0.245, a hurtful day) is anchored on `pain_weight_hurtful_2026`, which the rules did not change. The summary ('a small net harm, almost all of it a side effect on people's health') and the 'two draws in five' wording still hold (31% of draws at or below zero, as r5's 32%).
Preflight: two blocking lines, both pre-existing and identical on a clean export of main 6ca6ece6: the typed `wild_suffering_share_avoided` = pain_weight_hurtful_2026 (r5 already read it) and the missing `gaps` list. No new line. Lows: gov_gap_nih/fda simulation spread (checked false positive, r2 to r5) and out-of-date generated file.

Findings: none.

## Sources checked
| (all rows) | engine at 6ca6ece6 and at HEAD | verified | ced_from_daly, ced_per_donor_dollar and the animal terms compared |

## Drivers
- `gov_gap_nih` (judgment): #1 (-0.0295 to +0.0252); `gov_gap_fda`: #2.
- `side_effect_weight`, `mobiliser_share`, `gov_use_cut`: next. Unchanged from r5.

Sanity check: a small negative best guess (-2.1e-3) with a range from -0.053 to +0.041 and 31% of draws at or below zero, as r5 found; the move is the rules' slider effect on the small animal term only.
