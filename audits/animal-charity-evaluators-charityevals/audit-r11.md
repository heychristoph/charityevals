# Audit: animal-charity-evaluators-charityevals, round 11
Result: 0.0001617 years of healthy life per 1,000 dollars (range 3.613e-10 – 1.234, as the page shows it). Verdict: pass.
Model-sha: faae6e12968c49bf937df68fbaef2de629ecbc4bf42298aac745c638bc0e1747
Rules: 0.7.1
Scope: A scoped verification (round 11) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.0001517 → 0.0001617. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r10): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 10 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.0001517, round 10's 0.0001517.
3. Applied as it says: the headline rises 1.07×: costs or the money's other uses that the model values like income now count less next to the health and lives it counts.

No open high or medium.
