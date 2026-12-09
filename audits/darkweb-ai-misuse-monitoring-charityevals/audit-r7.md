# Audit: darkweb-ai-misuse-monitoring-charityevals, round 7
Result: 1.000e-4 daly/$ = 0.1000 years of healthy life per 1,000 dollars (range 0.000–1.384, 20% of draws at or below zero, as audit-model prints them). Verdict: pass.
Verdict: pass
Model-sha: 7079daad8acccc65ed1a44fb470257aeffec7e95f100577da337f61a66d87c5d
Rules: 0.10.1
Scope: scoped verification of round 6's fixes (idea model; scope unchanged).
Preflight: pass (no blocking line); low: stale generated/distributions.json.
Previous round: r6 medium 1 (stale typed results in the alumni note, write-up and the briefings route): resolved. The alumni note and write-up now say "many times" with no typed pair; the briefings route note reads "about half this version's result per dollar" and share 0.52; live pair 0.04814 (briefings) against 0.1000, 1 - 0.0481/0.1000 = 0.52, and 0.48 is "about half". r6 lows 2 and 3 resolved (route note "7% against 20%" matches open_weight_counterfactual 0.07; no typed 2.5 left).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| none open | | | | | | | |

## Checks of the fixes
- Typed people count in the alumni note (2.2) equals live fb_staff_people 2.203. Cap still binds (23% = 0.3/1.3); staff-alumni rule intact. Result unchanged at 0.1000.

## Sources checked
No source touched this round.

## Drivers
As r6.
