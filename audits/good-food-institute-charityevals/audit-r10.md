# Audit: good-food-institute-charityevals, round 10 (re-verification of rules sads-v2 and broiler-breeders)
Result: 0.09734 ced/$ = 0.0005759 years of healthy life per $1,000 (range 0.00003478 - 0.005022, 0% of draws at or below zero), unchanged from round 9: the fix is text only.
Verdict: pass
Model-sha: 11ddae2ded1bf41c6bf7a69fb65a54cb84041fec93f3fce5745abcb52a84c084
Rules: 0.11.1
Scope: the fix commit df130819 (`git diff 38123601..df130819`: four explainers and the write-up's 'Animals' bullet).
Previous round: round 9 finding 1 (medium, ratio typed as 0.19): resolved. The row explainer reads '0.63, 0.6-0.74' (fact: best 0.63, low 0.598, high 0.739) and the write-up '0.63: mostly beef, chicken and pork, about 3% seafood'. Finding 2 (low): done: '2026 SADs, stored on the 2024 basis' in the meal, egg and dairy explainers (the fact notes say the same basis). No other 0.19 or 0.902 remains in the model or write-up.

No open finding.

## Checks
- Result re-run: 0.0005759, as round 9.
- Preflight: one blocking line, `gaps` list missing, pre-existing on main (round 9); no new line.
- No value changed.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | not re-fetched | Scoped to the fix. |

## Drivers
Unchanged from round 9.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
