# Audit: the-life-you-can-save-charityevals, round 6
Result: 1.529 years of healthy life per 1,000 dollars (range 0.01117 – 52.84, as the page shows it). Verdict: pass.
Model-sha: ba0cfe65d89b7817d4186c9d6717a0b8ccf570930887d425b365729456427d66
Rules: 0.7.1
Scope: A scoped verification (round 6) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 2.307 → 1.529. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r5): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 5 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 2.307, round 5's 2.307.
3. Applied as it says: the headline falls to 0.663 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline 1.529 → 1.529 (−0.000011%), 9 rows changed, against the tree before the rule.

Re-stamped (15 Dec 2026), rule lead-figure-refs: Every #owner:charity reference reads the charity's lead evaluator (INV-29); evaluators' own models keep their own figures. Mechanical: headline 1.529 → 1.542 (+0.84%), 9 rows changed, against the tree before the rule.
