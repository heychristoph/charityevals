# Audit: heifer-international-charityevals, round 3
Result: 0.004151 years of healthy life per 1,000 dollars (range 3.747e-06 – 0.4874, as the page shows it). Verdict: pass.
Model-sha: 0ec3e7a1bf30af827c455ca60228a13e0bd1875a693a0f1ebbe630d14f944812
Rules: 0.7.1
Scope: A scoped verification (round 3) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.09583 → 0.004151. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r2): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 2 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.09583, round 2's 0.09583.
3. Applied as it says: the headline falls to 0.0433 of what it was: all of its value is income (or valued like income), which now counts 2.3 / 51.06 = 0.045 of what it did; health and deaths would not have moved.

No open high or medium.

Re-stamped (8 Dec 2026), rule ecosystem-earth-systems: ecosystem breakdown per intact hectare, Earth-systems tipping and species for their own sake (normalization 2.28, issue 37); the model reads the shared rows. Mechanical: headline 0.003879 → 0.003867 (−0.32%), 4 rows changed, against 844622f8.
