# Audit: save-the-children-charityevals, round 7
Result: 0.08943 years of healthy life per 1,000 dollars (range 8.604e-05 – 12.57, as the page shows it). Verdict: pass.
Model-sha: 2485c729d97fd95233f8ab1002566c0767cb9c99fbb5f851d167b8f3329ba7a1
Rules: 0.7.1
Scope: A scoped verification (round 7) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.1912 → 0.08943. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r6): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 6 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.1912, round 6's 0.1912.
3. Applied as it says: the headline falls to 0.468 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
