# Audit: march-of-dimes-charityevals, round 3
Result: 0.0002827 years of healthy life per 1,000 dollars (range 2.95e-07 – 0.08998, as the page shows it). Verdict: pass.
Model-sha: 0f79de79c3f5ecac5e1edbc26c20e4da83c584b5e5e6b9778d2b3b40ee98a48f
Rules: 0.7.1
Scope: A scoped verification (round 3) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.0003947 → 0.0002827. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r2): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 2 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.0003947, round 2's 0.0003947.
3. Applied as it says: the headline falls to 0.716 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
