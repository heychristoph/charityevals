# Audit: ai-adoption-benchmark-charityevals, round 12 (scoped verification of rule no-staff-alumni)
Result: -0.07025 years of healthy life per 1,000 dollars (before the rule: -0.06933, per inventory/rule-changes/no-staff-alumni.md; `npx tsx scripts/audit-model.ts ai-adoption-benchmark-charityevals` prints -0.07025).
Verdict: fail (0 high, 1 medium)
Model-sha: 8c6d4729005d6afaf1bc24cb6b87a6909e41d6574d9f674684610008c817690c
Rules: 0.16.0
Scope: the rule's row removals and formula edits and the text of commits 1aa73caf (rule) and 43cce887 (text), against the model at the last round's commit (round 11); no source or scope re-audit.

| # | Severity | Row/line | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | gaps / routes | The left-out route "Staff who go on to other AI-safety jobs" has no gaps entry that starts with its name: the gap was written as "The later careers of the charity's own staff" (preflight: medium routes, "a route left out has no gaps entry"). | `npx tsx scripts/preflight.ts ai-adoption-benchmark-charityevals` | Rename that gap's `what` to "Staff who go on to other AI-safety jobs" (keeping its note: left out for every charity, owner decision 10 December 2026, lowers the result). | none |

Checks:
- Diff: structural diff of the model JSON against the last round's commit: only the staff-alumni rows were removed (fb_staff_*, fb_years_until_effect and the wait discount where they were the staff's, alumni_* and, where present, alumni_cap_k, w_al and its al_* rows); the formulas that carried the staff term lose exactly that term; every other row is unchanged except label, explainer and route/gap/story/summary text. No value, range or other formula changed. No dangling row references; the staff-only shared facts are no longer read.
- Headline: `npx tsx scripts/audit-model.ts ai-adoption-benchmark-charityevals` gives -0.07025, the inventory's "after" figure.
- Text: routes, gaps, story, summary and explainers say staff careers are left out and the cap is gone; no typed stale result or alumni percentage in the model; every {{row:...}} / {{range:...}} placeholder in the model and write-up names an existing row (checked by script).
- Write-up typed claims: route table now "nearly all" / "about 10%" / left out "—"; summary and Staff-who-move-on paragraph say staff careers are not counted; nothing typed depends on the removed route.
