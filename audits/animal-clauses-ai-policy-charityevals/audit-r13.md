# Audit: animal-clauses-ai-policy-charityevals, round 13 (re-verification of rules sads-v2 and broiler-breeders)

Result: 0.008443 ced/$ = 4.996e-5 years of healthy life per 1,000 dollars (range 0 - 0.002107, 91% of draws at or below zero). Unchanged by the fix (text and route shares).
Verdict: pass
Model-sha: 26a1accacaacce67cdbd84c35ad824bb6dd887c0b04baaf892a0a5f862887579
Rules: 0.11.1
Scope: the fix of df130819 (write-up line 72, route shares and notes, the explainers of `sads_per_meal` and `meal_mix_vs_reference`); every share recomputed from the engine rows. Preflight: passes (no blocking line, as on main).
Previous round: round 12. Finding 1 (medium, composition sentence): resolved. Computed from the rows: animals 30.5% (0.002573), tonnes 43.0%, eaters' health 20.2%, species 11.3%, compliance -4.9%; the write-up says "about three tenths, over two fifths, about a fifth, about an eighth, less about a twentieth", all match, and the closing claim (clause effect on answers and the species' value matter most) agrees with the tornado (`clause_effect_vs_training` first, `species_existence_value` fourth). Findings 2 and 3 (low): resolved (explainers now the world's average-diet meal, 0.0898). Route shares restated and matching: animals 0.305, tonnes 0.43, health 0.20, species 0.11.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | text | the three species-step version rows | "(2024 SADs, the version of the shared figure above)": the shared figure is the 2026 basis stored on the 2024 one. | "(Ambitious Impact's SADs, the version of the shared figure above)". | Text only |

The `audit-model` `far-below` medium (x0.025 the cause median) is pre-existing, recorded in round 12, and out of scope.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number changed. |

## Drivers
`clause_effect_vs_training`, `answer_vs_intervention`, `mobiliser_share`, the species' value, `p_success`.

Re-stamped (10 Dec 2026), rule ecosystem-earth-systems: Species value default 400 → 20,000 healthy years (owner, 10 Dec 2026; rules 0.16.0): summary and write-up composition recomputed; no row or value of the model changed. Mechanical: headline 0.00004996 → 0.0003375 (+5.8e+2%), 9 rows changed, against 9fde95c3.
