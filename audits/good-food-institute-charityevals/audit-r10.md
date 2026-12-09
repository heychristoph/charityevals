# Audit: good-food-institute-charityevals, round 10 (re-verification of rules sads-v2 and broiler-breeders)
Result: 0.09734 ced/$ = 0.0005759 years of healthy life per $1,000 (range 0.00003478 - 0.005022, 0% of draws at or below zero), unchanged from round 9: the fix is text only.
Verdict: pass
Model-sha: d63d1cae1a8abe7366d481555c9f8c39e22d4fde70a5e640603652b7792cdaac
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
