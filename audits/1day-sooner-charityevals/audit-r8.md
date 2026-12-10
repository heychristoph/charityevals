# Audit: 1day-sooner-charityevals, round 8
Result: 1.384 years of healthy life per 1,000 dollars (range 2.451e-06 – 8.909e+04, as the page shows it). Verdict: pass.
Model-sha: 7f53dafe1ab7018956223a6945306c1f9c0e54da93a088c9d9608338c9f8c6c8
Rules: 0.7.1
Scope: A scoped verification (round 8) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 1.321 → 1.384. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r7): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 7 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 1.321, round 7's 1.321.
3. Applied as it says: the headline rises 1.05×: costs or the money's other uses that the model values like income now count less next to the health and lives it counts.

No open high or medium.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
Re-stamped (9 Dec 2026), rule ai-cut-wording: AI cut explainers: Rethink's cut without its backfire step (wording of rule ai-harms-healthy-years). Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, against 027fa773.
