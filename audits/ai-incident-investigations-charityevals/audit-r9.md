# Audit: ai-incident-investigations-charityevals, round 9 (scoped verification of rule no-staff-alumni)
Result: 0.3287 years of healthy life per 1,000 dollars (before the rule: 0.4297, per inventory/rule-changes/no-staff-alumni.md; audit-model.ts prints 0.3287).
Verdict: fail (0 high, 3 medium)
Model-sha: 3ce15969a5d860639e35bb856ef3a37b0a428a2b40555524a1cb126d4ba96559
Rules: 0.16.0
Scope: the rule's row removals, the formula edits (fb_deaths_averted, fb_future_dalys, future_animal_harm, fb_attribution_share, outcome_total, as the model had them) and text; commits 1aa73caf (rule) and 43cce887 (text), against the model at the last round's commit.

| # | Severity | Row/line | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | gaps / routes | The left-out route "Staff who go on to other AI-safety jobs" has no gaps entry that starts with its name: the gap was written as "The later careers of the charity's own staff" (preflight: medium routes, "a route left out has no gaps entry"). | `npx tsx scripts/preflight.ts ai-incident-investigations-charityevals` | Rename the gap's `what` to "Staff who go on to other AI-safety jobs" (or the route to the gap's name). | none |
| 2 | medium | write-up, route table | The table row "Staff who go on to other AI-safety jobs" is marked left out but still shows a rough share of 23%, the old staff-alumni size; the model's route share is 0. | writeups/ai-incident-investigations-charityevals.md, "Rough share" column | Show 0 (as for the other left-out zero rows) or n/a. | none |
| 3 | medium | write-up, What isn't modelled | "Staff who go on to other AI-safety jobs are counted only for the extra field work the job causes; the rest of their later work is credited to their next employers' models" still describes the route as counted. | writeups/ai-incident-investigations-charityevals.md | Replace with the continual-learning-evals wording: not counted (owner decision, as for every charity); their later work is credited to their next employers' models. | none |

Checks:
- Diff: Structural diff against the previous round: only the staff-alumni rows were removed (fb_staff_*, fb_years_until_effect, alumni_* and, where present, alumni_cap_k); the formulas that added the staff term (fb_deaths_averted, fb_future_dalys, future_animal_harm, fb_attribution_share, outcome_total) lose exactly that term; the rest is text. The programme branch (fb_people, fb_work_dollars, fb_credit_share, fb_attribution_share_shared) is intact; no other value changed.
- Headline: `npx tsx scripts/audit-model.ts ai-incident-investigations-charityevals` gives 0.3287, the inventory's "after" figure.
- Text: the model's routes, gaps, story and explainers say staff careers are left out and the cap is gone; the write-up's placeholders all name existing rows; findings above are the text that is still wrong.
