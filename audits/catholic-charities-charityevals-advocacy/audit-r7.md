# Audit: catholic-charities-charityevals-advocacy, round 7
Result: 0.003684 years of healthy life per 1,000 dollars (range -9.076e-09 – 14.79, as the page shows it). Verdict: pass.
Model-sha: 9e305f582aaa30dec25c86213a833332753dcf9e178beaa01ed7c5cd00eeb9b1
Rules: 0.7.1
Scope: A scoped verification (round 7) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.0108 → 0.003684. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r6): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 6 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.0108, round 6's 0.0108.
3. Applied as it says: the headline falls to 0.341 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
