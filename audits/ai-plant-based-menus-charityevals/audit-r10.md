# Audit: ai-plant-based-menus-charityevals, round 10 (re-verification of rules sads-v2 and broiler-breeders)
Result: 0.08006 ced/$ = 4.737e-4 years of healthy life per $1,000 (range 0.000 - 0.004423, 21% of draws at zero or below); unchanged from round 9 (the fix is text only). Composition from the rows at the defaults: climate and air pollution (tonnes) 72.6%, species on freed land 16.4%, pupils' health 7.0%, animals 4.1%.
Verdict: pass
Model-sha: db102ac64ed5cf1365ef3ddc80c1f527c8bd37cae0f72a32bc3bf1cb22cde232
Rules: 0.11.1
Scope: the fix commit edead416 (`git diff 32d7ca47..edead416` on the model and write-up: the summary's two composition words, the write-up's 'Why Brazil's municipal schools' sentence on the replaced meal); the rest of the model and write-up grepped for the old "Latin American canteen meal" basis.
Previous round: round 9 finding 1 (medium, write-up line 11 gave the old rationale for the shared meal): resolved. It now says the shared figure is a meal of the average diet on Ambitious Impact's 2026 SADs, that the model takes the chickens' and mammals' 44% of it (the meal-mix row), and that a Brazilian meal as its own shared figure is a question for the owner; 0.344 + 0.101 = 0.445 of the 2026 meal, equal to `meal_mix_vs_reference` 0.45 within rounding; it agrees with the 'Stand-ins' bullet. No other "Latin American canteen" text remains (grep). Finding 2 (low, summary composition words): resolved; the summary now says "nearly three quarters" (72.6%) and "about a sixth" (16.4%); "about a twentieth" for the animals (4.1%) is left and is fine.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| (none) | | | | No new finding from the fix. | | |

## Checks
- Every number or share the fixer typed: 44% (0.445 of the meal), "nearly three quarters", "about a sixth", checked against the engine's rows (same composition as round 9, the model's rows are unchanged).
- Value changes: none in this fix; round 9 found `meal_mix_vs_reference` sound.
- Preflight: passes (lows only: two routes without a share, simulation out of date); same as main. audit-model: no high; the spread medium (pre-existing).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number changed. |

## Drivers
species_existence_value, share_adopting, mobiliser_share, win_years_counted (unchanged).

Re-stamped (10 Dec 2026), rule ecosystem-earth-systems: Species value default 400 → 20,000 healthy years (owner, 10 Dec 2026; rules 0.16.0): summary and write-up composition recomputed; no row or value of the model changed. Mechanical: headline 0.0004737 → 0.004504 (+8.5e+2%), 5 rows changed, against 9fde95c3.
