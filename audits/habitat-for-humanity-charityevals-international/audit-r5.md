# Audit: habitat-for-humanity-charityevals-international, round 5
Result: 0.007851 years of healthy life per 1,000 dollars (range 4.465e-05 – 0.3338, as the page shows it). Verdict: pass.
Model-sha: 977ccd8174e3d485377bcb7248349c73501c4e78475d7db08e32b063f366020d
Rules: 0.7.0
Scope: A scoped verification (round 5) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.1169 → 0.007851. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r4): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 4 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.1169, round 4's 0.1169.
3. Applied as it says: the headline falls to 0.0672 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
