# Audit: drug-policy-alliance-charityevals, round 10
Result: -0.001944 years of healthy life per 1,000 dollars (range -7.336 – 1.125e-05, as the page shows it). Verdict: pass.
Model-sha: 87e3df194fda15bde7ea10aba2f1c867b59395d1a6656e247fa751bbef6e240c
Rules: 0.7.1
Scope: A scoped verification (round 10) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline -0.001296 → -0.001944. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r9): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 9 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is -0.001296, round 9's -0.001296.
3. Applied as it says: the headline rises 1.5×: costs or the money's other uses that the model values like income now count less next to the health and lives it counts.

No open high or medium.

Re-stamped (4 Dec 2026), rule double-counting-2026-12: a discount applied twice is applied once (double-counting audit, 4 Dec 2026): evidence_adj is 1 where no study measures the effect (2.12), counterfactual_adj asks only about the years counted (Convention 5), one next-dollar figure per average (2.10), evaluator credit shares re-judged without the adopters (2.24). Mechanical: headline -0.001943 → -0.001932 (+0.56%), 13 rows changed, against the tree before the rule.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
