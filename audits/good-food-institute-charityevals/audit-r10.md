# Audit: good-food-institute-charityevals, round 10 (re-verification of rules sads-v2 and broiler-breeders)
Result: 0.09734 ced/$ = 0.0005759 years of healthy life per $1,000 (range 0.00003478 - 0.005022, 0% of draws at or below zero), unchanged from round 9: the fix is text only.
Verdict: pass
Model-sha: b78fd7382f4349db81e94d7a2aebb7bb64d12aeb2b7619cb8c7e4c026cb19b4c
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

Re-stamped (10 Dec 2026), rule cattle-transport: Cattle get their own suffering figures and welfare range, and live transport is counted: the replaced meal, its species shares (a new cattle, sheep and goats share at Ambitious Impact's 2024 cattle weight), the alternative-protein meal, the dairy serving and the person-year are rebuilt on the shared dairy, calf, veal and beef figures and the per-journey transport figures (facts built by scripts/_cattle-transport-facts.py); welfare_ranges.cattle_vs_chicken becomes cattle's own judgment (the pig's range times Ambitious Impact's cattle-to-pig sentience ratio); every model that counted cattle in its pig row gets sads_cattle and ced_cattle; Compassion in World Farming's other campaigns get a live-export branch (Stena Line's end of calf shipments from Ireland to France) in place of part of their catch-all. Mechanical: headline 0.00324 → 0.003227 (−0.40%), 21 rows changed, against the tree before the rule.
