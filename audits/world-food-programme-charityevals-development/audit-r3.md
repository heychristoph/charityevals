# Audit: world-food-programme-charityevals-development, round 3
Result: 0.2932 years of healthy life per 1,000 dollars (range 0.002056 – 55.65, as the page shows it). Verdict: pass.
Model-sha: a35735e916823f1fcc559aae82724f13cc8d58fafb607354129dc792780d12e3
Rules: 0.7.0
Scope: A scoped verification (round 3) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 1.455 → 0.2932. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r2): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 2 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 1.455, round 2's 1.455.
3. Applied as it says: the headline falls to 0.202 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
