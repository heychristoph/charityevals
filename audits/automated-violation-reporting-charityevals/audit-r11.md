# Audit: automated-violation-reporting-charityevals, round 11 (scoped verification of rules sads-v2 and broiler-breeders)

Result: 4.164e-6 years of healthy life per $1,000 (7.037e-4 ced/$; range -1.949e-4 to 1.932e-4, 56% of draws at or below zero, as audit-model prints them); before the rules 3.952e-6 (+5.3%, sads-v2; no broiler-breeders move). Composition: almost all net people's health and money from the farm fixes (ammonia, nitrate, water, methane), about zero by construction; the slaughter flags are 2026-SADs pain days and add little.
Verdict: pass
Model-sha: d74f2fe8f221aab7e6b3164c938c69bb2b612b01d32cad6466faa55bfe9a4c6e
Rules: 0.11.1
Scope: Rules sads-v2 (shared suffering facts restated on Ambitious Impact's 2026 v2 days, stored on their old basis; chicken slider $chicken_vs_person 0.0023237 to 0.0051832; replaced meal rebuilt) and broiler-breeders (rules 0.11.1). Main before the rules: 6ca6ece6. `git diff 6ca6ece6..HEAD` on the model file and its write-up is empty: facts moved, not the model.
Preflight: pass, no blocking line (lows: five simulation lines on env_nh3/ch4 ratios and env_causal_share, pre-existing; distributions.json out of date). audit-model's far-below peer line (0.0021x the cause median) is the known net-near-zero result, cause identified in the summary.
Previous round: round 10 had no open high or medium.

## Checks

- Diff against main: empty.
- Headline: inventory 3.952e-6 to 4.164e-6 (+5.3%); audit-model 4.164e-6. Matches.
- Direction: the animal branches read 2026-SADs facts (slaughter gap closed; not restated) and the species step on 2026 SADs; the slider x2.23 raises them, the people's money and health bridges do not move. A +5.3% rise on a result that is almost all people's health means the animal part is about 4% of the total, and the summary says the slaughter flags add little: consistent.
- Left-out dog-breeder quick estimate ('5 SADs a dog-year ... under 1% of the total, about 0.3%'): own judgment in dog days, not a shared restated fact; with the slider x2.23 it would be about 0.7% of the total, still under 1%, so its text stays true.
- No row types a meal, hen or broiler figure. Text types no composition the rules changed.

## Findings

none

## Sources checked

No source fetched: the model file and write-up are unchanged since main, so its sources are as the earlier rounds checked them; this round checked the shared facts the model reads (facts/sad_factors.json notes) against the rules' notes.

## Drivers

1. env_nh3_damage_ratio; 2. env_nh3_emission_ratio; 3. env_ch4_winter_hold; 4. env_nh3_emission_ratio_solid; 5. env_causal_share (all alone move the sign). Unchanged by the rules.

Re-stamped (9 Dec 2026), rule climate-growth-damages: Summary/write-up figures restated for the climate-growth-damages rule (shared fact 0.6 -> 2.05); rows unchanged; audited under that rule change's round 1. Mechanical: headline 0.000003952 → -0.000005797 (−2.5e+2%), 12 rows changed, against e2c8e91f.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (11 Dec 2026), rule climate-side-effect: Greenhouse gases in a model whose cause isn't climate are a side effect: tonnes tagged in the 18 models that lacked it, and the tonnes' conversion reads its own non-death weight as 1 there, so the side-effects setting applies once (owner decision 2026-12-11). Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
