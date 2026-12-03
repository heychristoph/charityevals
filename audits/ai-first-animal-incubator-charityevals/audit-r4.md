# Audit: ai-first-animal-incubator-charityevals, round 4
Result: 0.0003707 years of healthy life per 1,000 dollars (range 1.183e-11 – 67.59, as the page shows it). Verdict: pass.
Model-sha: 92fcb1e8bedc5cf2db3528b2205ee746fe261f79dd459f309e25226615397424
Rules: 0.7.1
Scope: A scoped verification (round 4) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.0003415 → 0.0003707. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r3): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 3 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.0003415, round 3's 0.0003415.
3. Applied as it says: the headline rises 1.09×: costs or the money's other uses that the model values like income now count less next to the health and lives it counts.

No open high or medium.

Re-stamped (3 Dec 2026): Steelman route audit (2026-12-03): routes list added from an independent route audit; missed routes sized in gaps; values unchanged. Mechanical: headline unchanged, against origin/main.
