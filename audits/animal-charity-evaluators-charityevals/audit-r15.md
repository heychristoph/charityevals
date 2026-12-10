# Audit: animal-charity-evaluators-charityevals, round 15 (re-verification of rules coalition-credit and pledge-cost)

Result: 0.003147 years of healthy life per $1,000 (1.607e-4 uov/$; range 0.001012 to 0.01033, 0% of draws at or below zero); unchanged by the fix (one write-up line). The Humane League is read at ACE's own import.
Verdict: pass
Model-sha: ed8b43e4ae778104400034e50225d47fd206dd5016bb08841920b57ede7f7352
Rules: 0.14.0
Scope: `git show fa80b24f` (writeups/animal-charity-evaluators-charityevals.md, the "split between charities" bullet) against round 14 finding 1.
Previous round: round 14 (fail: 0 high, 1 medium, 1 low).

Round 14 finding 1: resolved. The bullet now reads "The Humane League's figure is about three times the next charity's". Recomputed from the library's `#ace:` figures at the defaults: The Humane League 0.04333, Shrimp Welfare Project 0.01396 (the next), ratio 3.10; Sinergia Animal 0.001059 is far below. The model file is unchanged by the fix (same sha as round 14); the other write-up bullets, including "Which figure stands for The Humane League", are unchanged and consistent with the destination switch.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | mechanical | audit-model joint low-high | Joint high is negative and the corner wide (-3.161e-8 to 5.890), as in rounds 13 and 14: a corner of every input at its end at once, not the page's range. | audit-model | none | none |

Preflight: one blocking line, `gaps` (no gaps list), which main (9fde95c3) shows too; low: simulation out of date.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline 0.002377 → 0.002368 (−0.35%), 11 rows changed, against the tree before the rule.
