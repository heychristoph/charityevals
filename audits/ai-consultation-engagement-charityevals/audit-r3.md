# Audit: ai-consultation-engagement-charityevals, round 3
Result: -0.01156 years of healthy life per 1,000 dollars (range -3.273e+06 – 1.25e-10, as the page shows it). Verdict: pass.
Model-sha: 0c995d53d7ace6657b8e3c27ce219d5b6b28b13203fea7d606d4957578febda2
Rules: 0.7.1
Scope: A scoped verification (round 3) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline -0.2685 → -0.01156. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r2): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 2 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is -0.2685, round 2's -0.2685.
3. Applied as it says: the headline falls to 0.0431 of what it was: all of its value is income (or valued like income), which now counts 2.3 / 51.06 = 0.045 of what it did; health and deaths would not have moved.

No open high or medium.

Re-stamped (3 Dec 2026): Steelman route audit (2026-12-03): routes list added from an independent route audit; missed routes sized in gaps; values unchanged. Mechanical: headline unchanged, against origin/main.
