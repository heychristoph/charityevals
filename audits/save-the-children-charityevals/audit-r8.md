# Audit: save-the-children-charityevals, round 8 (scoped verification)

Result: 0.1028 years of healthy life per $1,000 (range 0.04603 – 0.2779, as audit-model prints it); headline 0.08912 → 0.1028 (+15%), matching the inventory. Verdict: **pass** (0 high, 0 medium, 3 low).
Model-sha: 30179d22b2c0f9399ea8bb5839b91305c50e9f9867399939c9544892a3a254bd
Rules: 0.8.1
Scope: rule double-counting-2026-12 (6427708d, docs/normalization.md 4 December 2026: 2.10, 2.12, 2.24; build-cea templates Convention 5). Rows changed: emg_evidence_adj (judgment 0.75 → 1) and hlt_evidence_adj (judgment 0.6 → 1).
Previous round: round 7 passed (no open high or medium).

## Checks

- **Only the rule's change.** Two evidence rows changed; derived rows follow.
- **Reasons were only "not measured".** emg: "beyond the missing data, the share of deaths averted rests on no trial of a mixed response"; hlt: vaccine and treatment efficacy is well measured, the coverage gain from support is not. The emg row's note that the goods' value needs no effect study is unchanged in the kept "Was" text.
- **Headline** matches the inventory (0.1028).
- **Preflight.** Besides `gaps` and the stale simulation, one high on shared-fact hlt_morbidity_value_ratio (should read @newborn_care.kmc_morbidity_share); that row is not in the diff, so it is pre-existing and not this change's (the builder should fix it separately).

