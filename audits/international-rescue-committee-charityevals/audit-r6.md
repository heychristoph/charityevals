# Audit: international-rescue-committee-charityevals, round 6
Result: 0.2294 years of healthy life per 1,000 dollars (range -0.0003829 – 16.84, as the page shows it). Verdict: pass.
Model-sha: 108600d01a9e092be1bcc12b1ea2312b95129b9c693a36a9a6b907426af2a1de
Rules: 0.7.1
Scope: A scoped verification (round 6) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.3279 → 0.2294. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r5): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 5 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.3279, round 5's 0.3279.
3. Applied as it says: the headline falls to 0.7 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
