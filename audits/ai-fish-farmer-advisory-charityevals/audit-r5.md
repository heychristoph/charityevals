# Audit: ai-fish-farmer-advisory-charityevals, round 5
Result: 0.001564 years of healthy life per 1,000 dollars (range -5.937e-08 – 38.21, as the page shows it). Verdict: pass.
Model-sha: 2600e560b28fb48a589210ec0dae78f4a16ad8d8c3c4549fb92624a15962d925
Rules: 0.7.1
Scope: A scoped verification (round 5) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.03412 → 0.001564. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r4): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 4 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.03412, round 4's 0.03412.
3. Applied as it says: the headline falls to 0.0458 of what it was: all of its value is income (or valued like income), which now counts 2.3 / 51.06 = 0.045 of what it did; health and deaths would not have moved.

No open high or medium.

Re-stamped (3 Dec 2026): Steelman route audit (2026-12-03): routes list added from an independent route audit; missed routes sized in gaps; values unchanged. Mechanical: headline unchanged, against origin/main.

Re-stamped (4 Dec 2026): Shared figures moved to facts without changing values (carp water-testing share averted; hen keel laying-cycle years), read by the steelmanned China and breeding ideas. Mechanical: headline unchanged, against origin/main.
