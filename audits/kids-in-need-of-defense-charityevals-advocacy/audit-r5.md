# Audit: kids-in-need-of-defense-charityevals-advocacy, round 5
Result: 0.0001322 years of healthy life per 1,000 dollars (range 1.716e-10 – 4.693, as the page shows it). Verdict: pass.
Model-sha: 7eed6d96e9350eedac959dfd0b6af720241917ffe39e147f20de1fd41a37b34f
Rules: 0.7.1
Scope: A scoped verification (round 5) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.002435 → 0.0001322. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r4): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 4 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.002435, round 4's 0.002435.
3. Applied as it says: the headline falls to 0.0543 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
