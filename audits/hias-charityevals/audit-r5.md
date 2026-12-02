# Audit: hias-charityevals, round 5
Result: 0.0001468 years of healthy life per 1,000 dollars (range 1.451e-07 – 0.03174, as the page shows it). Verdict: pass.
Model-sha: fb9793a91b47fa63a900ad40247d74741516e5f8b5417222913451e34bb69ddc
Rules: 0.7.0
Scope: A scoped verification (round 5) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.00273 → 0.0001468. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r4): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 4 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.00273, round 4's 0.00273.
3. Applied as it says: the headline falls to 0.0538 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.
