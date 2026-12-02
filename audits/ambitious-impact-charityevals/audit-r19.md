# Audit: ambitious-impact-charityevals, round 19
Result: 3.676 years of healthy life per 1,000 dollars (range 0.01691 – 352.8, as the page shows it). Verdict: pass.
Model-sha: e445be0b73ea4362f1e4977f0ee84925973f666ebe7348c26224f7ebc3f7f089
Rules: 0.7.0
Scope: A scoped verification (round 19) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 5.678 → 3.676. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r18): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 18 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 5.678, round 18's 5.678.
3. Applied as it says: the headline falls to 0.647 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
