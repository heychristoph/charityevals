# Audit: aclu-charityevals, round 4
Result: 0.0009691 years of healthy life per 1,000 dollars (range -1.184e-06 – 13.98, as the page shows it). Verdict: pass.
Model-sha: 9fa72f26e0def4c3f1c6b6ba94d4245320cfbc26c9ef6f1146c3ba35e843c33b
Rules: 0.7.1
Scope: A scoped verification (round 4) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.002891 → 0.0009691. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r3): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 3 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.002891, round 3's 0.002891.
3. Applied as it says: the headline falls to 0.335 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
