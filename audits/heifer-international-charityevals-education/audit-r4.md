# Audit: heifer-international-charityevals-education, round 4
Result: 0.0004794 years of healthy life per 1,000 dollars (range 1.983e-09 – 7.94, as the page shows it). Verdict: pass.
Model-sha: 8439808cc1bd90dc5f0ad47802836fa354a5030021496ba4eb97904f921407c8
Rules: 0.7.1
Scope: A scoped verification (round 4) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.0009174 → 0.0004794. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r3): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 3 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.0009174, round 3's 0.0009174.
3. Applied as it says: the headline falls to 0.523 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
