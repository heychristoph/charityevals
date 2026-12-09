# Audit: givewell-charityevals, round 7
Result: 18.54 years of healthy life per 1,000 dollars (range 7.087 – 88.36, as the page shows it). Verdict: pass.
Model-sha: 40666cae555f9f93acb5d170f135bec8cd9a57aff391eea5273725649978949f
Rules: 0.7.1
Scope: A scoped verification (round 7) of rule income-wellbeing-anchor (rules 0.7.0, docs/normalization.md 2.1: a healthy year is worth 51 doubled-income years, calibrated on 0.3 points of life satisfaction per doubling), which moved the headline 24.52 → 18.54. The rule changed shared assumptions only, so the check is mechanical.
Previous round (r6): pass.

Checks:
1. Nothing else changed: the model's content is the fingerprint round 6 passed on.
2. The move is the rule's: at the defaults with $uov_per_daly back at GiveWell's 2.3 the headline is 24.52, round 6's 24.52.
3. Applied as it says: the headline falls to 0.756 of what it was: its income part (or what it values like income) now counts 0.045 of what it did, its health and deaths as before.

No open high or medium.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline 18.54 → 18.54 (+0.0012%), 10 rows changed, against the tree before the rule.
