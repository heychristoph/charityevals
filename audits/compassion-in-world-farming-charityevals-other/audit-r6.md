# Audit: compassion-in-world-farming-charityevals-other, round 6 (scoped verification of rules sads-v2 and broiler-breeders)
Result: 0.0001045 years of healthy life per $1,000 (range 1.672e-5 – 5.213e-4; 0% of draws at zero or below), before 0.00007886 (+33%). 0.01766 chicken pain days a dollar: finance benchmark (broilers, enriched-cage and battery-cage hens) about half, octopus 0.0019, fish policies and laws 0.0017, UK and world diet about a fifth with its climate and health side. Verdict: pass.
Verdict: pass
Model-sha: 0fd78b9a9d54cedea62d2e63406351f187e4e6c6c3a53a98bc7dbb5bc9f08396
Rules: 0.11.1
Scope: Only the shared-fact changes of rules sads-v2 (2026 SADs restatement, chicken slider re-anchored 0.0023237 to 0.0051832, replaced meal rebuilt) and broiler-breeders (Better Chicken Commitment 0.64 to 0.76) as they reach this model, plus the model's own text and judgments that type a figure those rules changed. The model file and writeup are unchanged since 6ca6ece6 (git diff empty). No re-audit of earlier rounds.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | writeups/compassion-in-world-farming-charityevals-other.md ('Biggest uncertainties', line 42) | 'The farmland the meat no longer needs is counted ... about 3% of the result' is now about 2% (ced_from_existence 0.000397 of 0.01766; before 0.000885 of 0.02973). | Engine rows. | Replace 'about 3% of the result' with 'about 2% of the result'. | none |
| 2 | low | presentation | writeups/compassion-in-world-farming-charityevals-other.md ('What drives the result') | 'Then come the UK diet work, the octopus campaign, the END.IT and UN work and the corporate fish policies' holds in order only roughly now that the meal figure fell tenfold: the diet branches' animal part is about 0.001 chicken pain days a dollar, their climate, health and existence part about 0.0025; the octopus campaign is 0.0019 and the fish branches 0.0017. | Engine rows. | Replace with 'Then come the UK diet work (mostly its climate and health side), the octopus campaign, the corporate fish policies and the END.IT and UN work'. | none |
| 3 | low | presentation | same section | 'The climate and health gains of fewer animal products eaten add about a seventh': now 14% (0.0025 of 0.0177), matching; before 18%. No change needed. | Engine rows. | none | none |

Checks
- **Direction**: dt_sads_per_meal 0.902 to 0.0898 (meal-based branch falls tenfold, as the rule says; dt_outcome 83191 to 8284, en_outcome 28174 to 2806); bb_hen_sads 5.247 to 2.352 (battery-cage hens, 2024 SADs, x0.448, which the 2.2x slider restores in years), bb_hen_sads_enr 2.135 to 2.601, broiler bb_sads 0.1 to 0.0761 (the BCC figure per the rule: 0.64 to 0.76 in 2025 SADs on the stored basis). Fish and octopus 2026 branches unchanged; ced_fish_2024 (diet fish share) 0.0056 to 0.00033. Headline +33% = 0.594x in chicken pain days times the 2.23x slider: the hen and 2026 branches rise, the meal branches fall. As the rules say.
- **Model-own judgments**: dt_meal_mix_vs_reference and en use the shared figure times 1 (0.5 to 2) against the reference meal, which is now the rebuilt v2 meal: the multiplier is a generic 'no published comparison' default, not built against the old meal. The unmodelled_benefits_adj row (-2% 'plant-based meals that replace dairy or beef spare less than the reference meal') is a judgment on the reference meal's composition; the meal is now 55% fish, 34% chicken, 10% mammals instead of 92%, 6.5%, 1.3%, which makes the -2% (and the +12% catch-all) no less reasonable and they move the result by under 1%.
- **Text**: the lows above; the summary is clean.
- **Preflight**: passes (no blocking line). The audit-model 'far-below' medium (0.05x the median) is unchanged by the rules (0.053x before) and was accepted in rounds 1 to 5.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | not re-fetched | Scoped. |

## Drivers
Not re-assessed. The finance benchmark's hens and broilers (judgments of volumes and of how much of the rating rise is new practice) are about half the result.
