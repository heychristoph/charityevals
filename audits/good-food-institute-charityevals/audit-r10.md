# Audit: good-food-institute-charityevals, round 10 (re-verification of rules sads-v2 and broiler-breeders)
Result: 0.09734 ced/$ = 0.0005759 years of healthy life per $1,000 (range 0.00003478 - 0.005022, 0% of draws at or below zero), unchanged from round 9: the fix is text only.
Verdict: pass
Model-sha: fa784c662949160b3640471fd0c62b4090208ced8de59dba31a61aea39449235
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
Re-stamped (10 Dec 2026), rule ecosystem-earth-systems: Species value default 400 → 20,000 healthy years (owner, 10 Dec 2026; rules 0.16.0): summary and write-up composition recomputed; no row or value of the model changed. Mechanical: headline 0.0005759 → 0.00324 (+4.6e+2%), 5 rows changed, against 9fde95c3.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main (#130-#132) into the reform-speedup branch: both sides' changes combined. Mechanical: headline unchanged, against 6ef3a9a8.

Re-stamped (10 Dec 2026): Source link now names the model's own page, since Giving Green headlines the charity; no number changed. Mechanical: headline unchanged, against 235aed7^.

Re-stamped (10 Dec 2026), rule cattle-transport: merge of main (Giving Green text, #136) with rule cattle-transport. Mechanical: headline 0.00324 → 0.003228 (−0.37%), 21 rows changed, against origin/main.

Re-stamped (11 Dec 2026), rule climate-side-effect: Greenhouse gases in a model whose cause isn't climate are a side effect: tonnes tagged in the 18 models that lacked it, and the tonnes' conversion reads its own non-death weight as 1 there, so the side-effects setting applies once (owner decision 2026-12-11). Mechanical: headline unchanged, 1 row changed, against the tree before the rule.

Re-stamped (11 Dec 2026): text: climate named as a side effect (rule climate-side-effect audit r1, low 5). Mechanical: headline unchanged, against 9d46171a.

Re-stamped (15 Dec 2026): source.url: the charity's page (now its lead figure). Mechanical: headline unchanged, against origin/main.
