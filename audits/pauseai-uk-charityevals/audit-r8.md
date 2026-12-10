# Audit: pauseai-uk-charityevals, round 8 (scoped verification of rule no-staff-alumni)
Result: 0.05832 years of healthy life per 1,000 dollars (before the rule: 0.07634, per inventory/rule-changes/no-staff-alumni.md; `npx tsx scripts/audit-model.ts pauseai-uk-charityevals` prints 0.05832).
Verdict: fail (0 high, 1 medium)
Model-sha: bbb13ab48496c1b7986b7f03c512395b57e4b3fc92e7e226ab1bb6445437258a
Rules: 0.16.0
Scope: the rule's row removals and formula edits and the text of commits 1aa73caf (rule) and 43cce887 (text), against the model at the last round's commit (round 7); no source or scope re-audit.

| # | Severity | Row/line | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | gaps / routes | The left-out route "Staff who go on to other AI-risk advocacy jobs" has no gaps entry that starts with its name: the gap was written as "The later careers of the charity's own staff" (preflight: medium routes, "a route left out has no gaps entry"). | `npx tsx scripts/preflight.ts pauseai-uk-charityevals` | Rename that gap's `what` to "Staff who go on to other AI-risk advocacy jobs" (keeping its note: left out for every charity, owner decision 10 December 2026, lowers the result). | none |

Checks:
- Diff: structural diff of the model JSON against the last round's commit: only the staff-alumni rows were removed (fb_staff_*, fb_years_until_effect and the wait discount where they were the staff's, alumni_* and, where present, alumni_cap_k, w_al and its al_* rows); the formulas that carried the staff term lose exactly that term; every other row is unchanged except label, explainer and route/gap/story/summary text. No value, range or other formula changed. No dangling row references; the staff-only shared facts are no longer read.
- Headline: `npx tsx scripts/audit-model.ts pauseai-uk-charityevals` gives 0.05832, the inventory's "after" figure.
- Text: routes, gaps, story, summary and explainers say staff careers are left out and the cap is gone; no typed stale result or alumni percentage in the model; every {{row:...}} / {{range:...}} placeholder in the model and write-up names an existing row (checked by script).
- The participants branch is intact (fb_people 60, fb_work_dollars 500,029, fb_credit_share, fb_attribution_share_shared and fb_wait_discount unchanged). Typed claims re-run with /tmp/tools/ovr.ts: monthly spend 45,000 gives +7.5% and 72,000 -3.9% ("about 7% up, about 4% down"); fb_misuse_share 0.03 gives 0.1020 = +75% ("about three quarters").
