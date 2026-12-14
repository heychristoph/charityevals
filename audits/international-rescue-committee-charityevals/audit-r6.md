# Audit: international-rescue-committee-charityevals, round 6
Result: 0.2294 years of healthy life per 1,000 dollars (range -0.0003829 – 16.84, as the page shows it). Verdict: pass.
Model-sha: a12ba2a39299e5df95379521a76c3665f1cc187a853b369c07b9aa360af444d3
Rules: 0.7.1
Scope: A scoped verification (round 6) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.3279 → 0.2294. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r5): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 5 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.3279, round 5's 0.3279.
3. Applied as it says: the headline falls to 0.7 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.

Re-stamped (14 Dec 2026): source.url moved to the charity's page: this model now leads it (coverage rule, rules 0.19.6). Mechanical: headline unchanged, against origin/main.
