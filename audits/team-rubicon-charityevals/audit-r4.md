# Audit: team-rubicon-charityevals, round 4
Result: 8.625e-05 years of healthy life per 1,000 dollars (range 2.765e-07 – 0.006719, as the page shows it). Verdict: pass.
Model-sha: 65da4dd50ea3ac6b9acd74b1790e0441207141790d86918948cb9ab07a9c762a
Rules: 0.7.1
Scope: A scoped verification (round 4) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.001048 → 8.625e-05. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r3): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 3 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.001048, round 3's 0.001048.
3. Applied as it says: the headline falls to 0.0823 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.

Re-stamped (4 Dec 2026), rule double-counting-2026-12: a discount applied twice is applied once (double-counting audit, 4 Dec 2026): evidence_adj is 1 where no study measures the effect (2.12), counterfactual_adj asks only about the years counted (Convention 5), one next-dollar figure per average (2.10), evaluator credit shares re-judged without the adopters (2.24). Mechanical: headline 0.00008207 → 0.00008258 (+0.62%), 10 rows changed, against the tree before the rule.

Re-stamped (18 Dec 2026), rule freed-public-money: Funging's freed public money valued at its next use (docs/normalization.md 2.20): public_drawn_in_value, outside the adjustments. Mechanical: headline 0.00008632 → 0.0000882 (+2.2%), 7 rows changed, against HEAD.
