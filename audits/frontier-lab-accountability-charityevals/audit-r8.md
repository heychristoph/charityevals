# Audit: frontier-lab-accountability-charityevals, round 8 (scoped verification of rule no-staff-alumni)
Result: 0.926 years of healthy life per 1,000 dollars (before the rule: 1.207, per inventory/rule-changes/no-staff-alumni.md; `npx tsx scripts/audit-model.ts frontier-lab-accountability-charityevals` prints 0.926).
Verdict: fail (0 high, 2 medium)
Model-sha: 4a8c1e4db9b400349b2cba4aba1529391dea026299e1ab84245473bb7ad9558c
Rules: 0.16.0
Scope: the rule's row removals and formula edits and the text of commits 1aa73caf (rule) and 43cce887 (text), against the model at the last round's commit (round 7); no source or scope re-audit.

| # | Severity | Row/line | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | gaps / routes | The left-out route "Staff who go on to other AI-safety jobs" has no gaps entry that starts with its name: the gap was written as "The later careers of the charity's own staff" (preflight: medium routes, "a route left out has no gaps entry"). | `npx tsx scripts/preflight.ts frontier-lab-accountability-charityevals` | Rename that gap's `what` to "Staff who go on to other AI-safety jobs" (keeping its note: left out for every charity, owner decision 10 December 2026, lowers the result). | none |
| 2 | medium | write-up, What isn't modelled | "Staff who go on to other AI-safety jobs are counted only for the extra field work the job causes; the rest of their later work is credited to their next employers' models, not here" still describes the route as counted. | writeups/frontier-lab-accountability-charityevals.md, "What isn't modelled" | Replace with: not counted (owner decision of 10 December 2026, as for every charity); their later work is their next employers' models'. | none |

Checks:
- Diff: structural diff of the model JSON against the last round's commit: only the staff-alumni rows were removed (fb_staff_*, fb_years_until_effect and the wait discount where they were the staff's, alumni_* and, where present, alumni_cap_k, w_al and its al_* rows); the formulas that carried the staff term lose exactly that term; every other row is unchanged except label, explainer and route/gap/story/summary text. No value, range or other formula changed. No dangling row references; the staff-only shared facts are no longer read.
- Headline: `npx tsx scripts/audit-model.ts frontier-lab-accountability-charityevals` gives 0.926, the inventory's "after" figure.
- Text: routes, gaps, story, summary and explainers say staff careers are left out and the cap is gone; no typed stale result or alumni percentage in the model; every {{row:...}} / {{range:...}} placeholder in the model and write-up names an existing row (checked by script).
- fb_people is 0 (no programme): fb_work_dollars 0; fb_attribution_share loses only "* alumni_cap_k".
- Preflight high shared-fact (capabilities_dollars_per_dollar equals @catastrophe.capabilities_per_dollar_policy, 0.3) is pre-existing: the row, its value and the fact are unchanged by this change; not counted against this round, but the builder should read the fact.
