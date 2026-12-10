# Audit: open-source-pluralism-research-charityevals, round 10 (scoped verification of rule no-staff-alumni)
Result: 0.01938 years of healthy life per 1,000 dollars (before the rule: 0.03045, per inventory/rule-changes/no-staff-alumni.md; audit-model.ts prints 0.01938).
Verdict: fail (0 high, 2 medium)
Model-sha: 06b647338b68eaff0e7b45e244a569700e2861c03229fae98f2c1b26ae2b708a
Rules: 0.16.0
Scope: the rule's row removals, the formula edits (fb_deaths_averted, fb_future_dalys, future_animal_harm, fb_attribution_share, outcome_total, as the model had them) and text; commits 1aa73caf (rule) and 43cce887 (text), against the model at the last round's commit.

| # | Severity | Row/line | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | gaps / routes | The left-out route "Staff who go on to other AI-safety jobs" has no gaps entry that starts with its name: the gap was written as "The later careers of the charity's own staff" (preflight: medium routes, "a route left out has no gaps entry"). | `npx tsx scripts/preflight.ts open-source-pluralism-research-charityevals` | Rename the gap's `what` to "Staff who go on to other AI-safety jobs" (or the route to the gap's name). | none |
| 2 | medium | write-up, route table | The table row "Staff who go on to other AI-safety jobs" is marked left out but still shows a rough share of 23%, the old staff-alumni size; the model's route share is 0. | writeups/open-source-pluralism-research-charityevals.md, "Rough share" column | Show 0 (as for the other left-out zero rows) or n/a. | none |
| 3 | low | staff_work_year_cost | Orphan row, labelled "Staff alumni: a staff work-year's full cost" and "the later work of the alumni is valued at ...", read by nothing since the route went. | grep of the model | Delete the row. | none |

Checks:
- Diff: Structural diff against the previous round: only the staff-alumni rows were removed (fb_staff_*, fb_years_until_effect, alumni_* and, where present, alumni_cap_k); the formulas that added the staff term (fb_deaths_averted, fb_future_dalys, future_animal_harm, fb_attribution_share, outcome_total) lose exactly that term; the rest is text. The programme branch (fb_people, fb_work_dollars, fb_credit_share, fb_attribution_share_shared) is intact; no other value changed.
- Headline: `npx tsx scripts/audit-model.ts open-source-pluralism-research-charityevals` gives 0.01938, the inventory's "after" figure.
- Text: the model's routes, gaps, story and explainers say staff careers are left out and the cap is gone; the write-up's placeholders all name existing rows; findings above are the text that is still wrong.
