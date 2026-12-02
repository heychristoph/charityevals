# Audit: ai-fish-farmer-advisory-charityevals, round 5
Result: 0.001564 years of healthy life per 1,000 dollars (range -5.937e-08 – 38.21, as the page shows it). Verdict: pass.
Model-sha: 46e074d1de56c886f4d014eb8d10e39ea709056206682bf3a777f12b01e083ef
Rules: 0.7.0
Scope: A scoped verification (round 5) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.03412 → 0.001564. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r4): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 4 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.03412, round 4's 0.03412.
3. Applied as it says: the headline falls to 0.0458 of what it was: all of its value is income (or valued like income), which now counts 2.3 / 51.06 = 0.045 of what it did; health and deaths would not have moved.

No open high or medium.
