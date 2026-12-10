# Audit: safeguard-drift-monitor-charityevals, round 8 (scoped verification of rule no-staff-alumni)
Result: 0.1892 years of healthy life per 1,000 dollars (before the rule: 0.2515, per inventory/rule-changes/no-staff-alumni.md; `npx tsx scripts/audit-model.ts safeguard-drift-monitor-charityevals` prints 0.1892).
Verdict: fail (0 high, 1 medium)
Model-sha: f1787767cc2ca904e39db69e5feb870e53ad8822e89e1fd9ae8ee5f6a266a7ec
Rules: 0.16.0
Scope: the rule's row removals and formula edits and the text of commits 1aa73caf (rule) and 43cce887 (text), against the model at the last round's commit (round 7); no source or scope re-audit.

| # | Severity | Row/line | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | gaps / routes | The left-out route "Staff who go on to other AI-safety jobs" has no gaps entry that starts with its name: the gap was written as "The later careers of the charity's own staff" (preflight: medium routes, "a route left out has no gaps entry"). | `npx tsx scripts/preflight.ts safeguard-drift-monitor-charityevals` | Rename that gap's `what` to "Staff who go on to other AI-safety jobs" (keeping its note: left out for every charity, owner decision 10 December 2026, lowers the result). | none |

Checks:
- Diff: structural diff of the model JSON against the last round's commit: only the staff-alumni rows were removed (fb_staff_*, fb_years_until_effect and the wait discount where they were the staff's, alumni_* and, where present, alumni_cap_k, w_al and its al_* rows); the formulas that carried the staff term lose exactly that term; every other row is unchanged except label, explainer and route/gap/story/summary text. No value, range or other formula changed. No dangling row references; the staff-only shared facts are no longer read.
- Headline: `npx tsx scripts/audit-model.ts safeguard-drift-monitor-charityevals` gives 0.1892, the inventory's "after" figure.
- Text: routes, gaps, story, summary and explainers say staff careers are left out and the cap is gone; no typed stale result or alumni percentage in the model; every {{row:...}} / {{range:...}} placeholder in the model and write-up names an existing row (checked by script).
- staff_work_year_cost stays as an unused row (its explainer says so). Typed "about 6.8 times the continual-learning idea" re-run: (431.8 before the speed-up harm / 2.0786M) / (86.6 / 2.8289M) = 6.79; "13" and "3" in the bullet below are not re-run and are only a few percent off (low).
