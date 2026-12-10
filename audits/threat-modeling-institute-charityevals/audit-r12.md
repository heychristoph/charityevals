# Audit: threat-modeling-institute-charityevals, round 12 (scoped verification of rule no-staff-alumni)
Result: 0.33 years of healthy life per 1,000 dollars (before the rule: 0.4323, per inventory/rule-changes/no-staff-alumni.md; `npx tsx scripts/audit-model.ts threat-modeling-institute-charityevals` prints 0.33).
Verdict: fail (0 high, 1 medium)
Model-sha: 67dda487ab252754eb0974c13e1dd5f37d85f478d9e993e9ad39a9528e609688
Rules: 0.16.0
Scope: the rule's row removals and formula edits and the text of commits 1aa73caf (rule) and 43cce887 (text), against the model at the last round's commit (round 11); no source or scope re-audit.

| # | Severity | Row/line | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | gaps / routes | The left-out route "Staff who go on to other AI-safety jobs" has no gaps entry that starts with its name: the gap was written as "The later careers of the charity's own staff" (preflight: medium routes, "a route left out has no gaps entry"). | `npx tsx scripts/preflight.ts threat-modeling-institute-charityevals` | Rename that gap's `what` to "Staff who go on to other AI-safety jobs" (keeping its note: left out for every charity, owner decision 10 December 2026, lowers the result). | none |
| 2 | low | text | routes[5] (retargeting) note says "about 160 healthy years against the modelled 804"; the model's outcome before the speed-up harm is 1025.6 (804 is a stale figure from before this change, not typed by it); "under a fifth" still holds (160 / 1026). Low: the write-up's round history says staff who go on to other jobs were "later counted by the family rule (below)"; reword to "left out" (history, not a current claim). | see Checks | Reword. | none |

Checks:
- Diff: structural diff of the model JSON against the last round's commit: only the staff-alumni rows were removed (fb_staff_*, fb_years_until_effect and the wait discount where they were the staff's, alumni_* and, where present, alumni_cap_k, w_al and its al_* rows); the formulas that carried the staff term lose exactly that term; every other row is unchanged except label, explainer and route/gap/story/summary text. No value, range or other formula changed. No dangling row references; the staff-only shared facts are no longer read.
- Headline: `npx tsx scripts/audit-model.ts threat-modeling-institute-charityevals` gives 0.33, the inventory's "after" figure.
- Text: routes, gaps, story, summary and explainers say staff careers are left out and the cap is gone; no typed stale result or alumni percentage in the model; every {{row:...}} / {{range:...}} placeholder in the model and write-up names an existing row (checked by script).
- outcome_before_alumni is now 1025.6 and outcome_total 992.0; the model summary and the write-up say staff careers are not counted.
