# Audit: feeding-america-charityevals, round 4
Result: 0.0006618 years of healthy life per 1,000 dollars (range -1.009e-06 – 0.06492, as the page shows it). Verdict: pass.
Model-sha: 18397f1ad4660852279ddae41b5d94d838de1250a9f4f69f38d7ab335996c78d
Rules: 0.7.1
Scope: A scoped verification (round 4) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.01468 → 0.0006618. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r3): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 3 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.01468, round 3's 0.01468.
3. Applied as it says: the headline falls to 0.0451 of what it was: all of its value is income (or valued like income), which now counts 2.3 / 51.06 = 0.045 of what it did; health and deaths would not have moved.

No open high or medium.

Re-stamped (8 Dec 2026), rule ecosystem-earth-systems: ecosystem breakdown per intact hectare, Earth-systems tipping and species for their own sake (normalization 2.28, issue 37); the model reads the shared rows. Mechanical: headline 0.0006008 → 0.0006011 (+0.043%), 4 rows changed, against 844622f8.
