# Audit: league-of-women-voters-education-fund-charityevals, round 6
Result: 0.0001308 years of healthy life per 1,000 dollars (range 7.928e-11 – 3.692, as the page shows it). Verdict: pass.
Model-sha: 442f9ea2600c4b2d23996e7f5bb171c17d2cfbf7d681d3c058dd19967cf2991b
Rules: 0.7.1
Scope: A scoped verification (round 6) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 0.002915 → 0.0001308. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r5): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 5 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 0.002915, round 5's 0.002915.
3. Applied as it says: the headline falls to 0.0449 of what it was: all of its value is income (or valued like income), which now counts 2.3 / 51.06 = 0.045 of what it did; health and deaths would not have moved.

No open high or medium.
