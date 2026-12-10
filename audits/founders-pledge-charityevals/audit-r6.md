# Audit: founders-pledge-charityevals, round 6
Result: 3.228 years of healthy life per 1,000 dollars (range 0.02744 – 168.4, as the page shows it). Verdict: pass.
Model-sha: d502ce539e7b5869164a16dfaf0534837f34d5e5d4687331a3a58fab5cc4d09d
Rules: 0.7.1
Scope: A scoped verification (round 6) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 5.8 → 3.228. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r5): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 5 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 5.8, round 5's 5.8.
3. Applied as it says: the headline falls to 0.557 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline 3.231 → 3.231 (−0.0066%), 12 rows changed, against the tree before the rule.
