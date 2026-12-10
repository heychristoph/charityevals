# Audit: horizon-institute-for-public-service-charityevals, round 9 (scoped verification of rule no-staff-alumni)
Result: 1.256 years of healthy life per 1,000 dollars (before the rule: 1.305, per inventory/rule-changes/no-staff-alumni.md; audit-model.ts prints 1.256).
Verdict: fail (0 high, 2 medium)
Model-sha: 6cbc17f6540329b0483427f3953cc3803b6f988f4358282faedd75f08d525874
Rules: 0.16.0
Scope: the rule's row removals, the formula edits (fb_deaths_averted, fb_future_dalys, future_animal_harm, fb_attribution_share, outcome_total, as the model had them) and text; commits 1aa73caf (rule) and 43cce887 (text), against the model at the last round's commit.

| # | Severity | Row/line | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | gaps / routes | The left-out route "Staff who go on to other AI-safety or biosecurity jobs" has no gaps entry that starts with its name: the gap was written as "The later careers of the charity's own staff" (preflight: medium routes, "a route left out has no gaps entry"). | `npx tsx scripts/preflight.ts horizon-institute-for-public-service-charityevals` | Rename the gap's `what` to "Staff who go on to other AI-safety or biosecurity jobs" (or the route to the gap's name). | none |
| 2 | medium | write-up, route table | The table row "Staff who go on to other AI-safety or biosecurity jobs" is marked left out but still shows a rough share of 3.9%, the old staff-alumni size; the model's route share is 0. | writeups/horizon-institute-for-public-service-charityevals.md, "Rough share" column | Show 0 (as for the other left-out zero rows) or n/a. | none |

Checks:
- Diff: Structural diff against the previous round: only the staff-alumni rows were removed (fb_staff_*, fb_years_until_effect, alumni_* and, where present, alumni_cap_k); the formulas that added the staff term (fb_deaths_averted, fb_future_dalys, future_animal_harm, outcome_total) lose exactly that term; the rest is text. The programme branch (fb_people, fb_work_dollars, fb_credit_share, fb_attribution_share_shared) is intact; no other value changed.
- Headline: `npx tsx scripts/audit-model.ts horizon-institute-for-public-service-charityevals` gives 1.256, the inventory's "after" figure.
- Text: the model's routes, gaps, story and explainers say staff careers are left out and the cap is gone; the write-up's placeholders all name existing rows; findings above are the text that is still wrong.
