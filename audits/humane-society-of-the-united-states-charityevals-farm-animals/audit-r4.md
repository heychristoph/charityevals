# Audit: humane-society-of-the-united-states-charityevals-farm-animals, round 4 (scoped verification)

Result: 9.752e-4 years of healthy life per $1,000 (range 1.674e-4 – 0.006019, as audit-model prints it); headline 0.000868 → 0.0009752 (+12%), matching the inventory (0.3676 ced/$). Verdict: **pass** (0 high, 0 medium, 3 low).
Model-sha: 7c43d74d8ae69c7a05e8509048a5d745b338c73c41c2c71e42678021c40124bd
Rules: 0.8.2
Scope: rule double-counting-2026-12 (6427708d, docs/normalization.md 4 December 2026: 2.10, 2.12, 2.24; build-cea templates Convention 5). Rows changed: int_counterfactual_adj (restated, 45% → 70%, 20-75% → 45-90%) and def_evidence_adj (judgment 0.9 → formula 1).
Previous round: round 3 passed (no open high or medium).

## Checks

- **Only the rule's change.** Two input rows changed (int_counterfactual_adj label and value, def_evidence_adj); the other changed rows are derived.
- **Counterfactual restated as the rule says.** The new text asks only whether producers would switch within the years counted ($win_years_counted), says the switch coming some day is the years a win counts, and names the pledge deadlines (2025 to 2030); the label matches. The new value (70%, 45% to 90%) is a reasonable judgment for the within-years question.
- **def_evidence_adj.** The old reason was that the hens are the states' share of the population and the sows a trade body's estimate of demand: a count-quality note about the inputs, not a study validity. Setting 1 is consistent with the rule, as the missing-data step and the count rows' own ranges carry it (low: the rows' ranges could say so).
- **Headline** matches the inventory (0.0009752).
- **Preflight.** The only blockers are the `gaps` list and (low) the out-of-date simulation; the model has no `gaps` field at 6427708d~1 either, so it is pre-existing, not this change's. audit-model exits with no high finding from the change.

Re-stamped (8 Dec 2026), rule ecosystem-earth-systems: ecosystem breakdown per intact hectare, Earth-systems tipping and species for their own sake (normalization 2.28, issue 37); the model reads the shared rows. Mechanical: headline 0.0009752 → 0.0009737 (−0.16%), 2 rows changed, against 844622f8.

Re-stamped (9 Dec 2026), rule coalition-credit: groups that claim the same outcome read one split of it (Brazil's school meals, US institutional meals, Tesco's shrimp stunning, US cage-free pledges), and the cage-free counterfactuals are one value each (state-law share at the pledge stage, 0.2 for accountability). Mechanical: headline unchanged, against the tree before the rule.
