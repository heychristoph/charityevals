# Audit: animal-welfare-estimates-charityevals, round 9 (scoped verification of rules sads-v2 and broiler-breeders)
Result: 0.00092 years of healthy life per $1,000 after sads-v2, 0.0009239 after broiler-breeders (before 0.0008824, +4.7% in all). Composition: all of it money moved or informed, valued at the animal-welfare portfolio read live (value_destinations 0.000801 to 0.000838, +5%). Verdict: pass.
Verdict: pass
Model-sha: 1ac38b772fe26a3a2b56cfe9005557362b1036a62eb06ae8bb6d73efcb8949b5
Rules: 0.11.1
Scope: Only the shared-fact changes of rules sads-v2 (2026 SADs restatement, chicken slider re-anchored 0.0023237 to 0.0051832, replaced meal rebuilt) and broiler-breeders (Better Chicken Commitment 0.64 to 0.76) as they reach this model, plus the model's own text and judgments that type a figure those rules changed. The model file and writeup are unchanged since 6ca6ece6 (git diff empty). No re-audit of earlier rounds. The model reads #cause:animal-welfare and #givewell: the move is the portfolio's.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | choice_gain_if_known explainer | The typed value-of-information figures (best five of the 30 ranked animal charities 4.4% more, best ten 1.6%, our builds and ideas best five 19.7%, a single top pick 19% to 72%) come from scripts/animal-voi.ts at 600 draws on the facts before sads-v2. A 150-draw run at HEAD gives about 4.7% (best five), 2.0% (best ten), 11.3% (builds and ideas best five) and 83% (top pick); the first two are within noise, the last two moved. The row's value (2%, 0.5% to 10%) still sits between the ten and five figures and inside its range, so the result is not affected. | Run of npx tsx scripts/animal-voi.ts --draws 150 at HEAD ('all of the above' rows). | Rerun at 600 draws and replace the four typed figures; keep 2%. | none |
| 2 | low | presentation | summary / break-even | 'if more than about one in three hundred of it came out of global health instead, the result would be below zero': from value_global_health 1.0284, moved_dollar_value 0.000838 and prior_dollar_value 0.0000248 a rough break-even is nearer one in a thousand of the shifted money (not exact: the template's meaning of 'it' not checked); unchanged by the rules (+5% on both sides) and not checked against the template's definition of 'it'. | Engine rows. | Recompute the break-even and retype it, or drop it. | none |

Checks
- **The move is the rule's**: value_destinations (the animal-welfare portfolio, 2026-SADs and pain-day models, read live) +5% and prior_dollar_value +6%; shifted_gain_share 0.9707 to 0.9704; value_global_health 1.0276 to 1.0284; headline +4.3% (+0.43% more for broiler-breeders). No SADs row of its own.
- **Model-own judgments anchored on old figures**: the VOI anchor (finding 1) only; the chicken weight there is RP's 0.332, independent of the slider.
- **Text**: no figure the rules changed beyond the two lows.
- **Preflight**: passes (only 'distributions out of date', low).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | not re-fetched | Scoped. |

## Drivers
Not re-assessed. The persuaded giving carries most of the result; its value is the animal-welfare portfolio's.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline 0.0003916 → 0.0003897 (−0.47%), 12 rows changed, against the tree before the rule.
