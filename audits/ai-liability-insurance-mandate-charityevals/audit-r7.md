# Audit: ai-liability-insurance-mandate-charityevals, round 7 (scoped verification of rule no-staff-alumni)
Result: 6.883e-6 ced/$ = 0.006883 years of healthy life per 1,000 dollars (range -0.4313 - 0.08957 years per $1,000, 93% of draws at or below zero); moved by the rule from 0.01243 (inventory/rule-changes/no-staff-alumni.md, before and after as in its table).
Verdict: pass
Model-sha: 863b707c7417fa23b9c76316639f5c9eca1f020d96520ee1121c1d9aa34e2b63
Rules: 0.16.0
Scope: the rule's move on this model (`git diff 0ef6b27d HEAD -- models/catastrophic-risk/ai-liability-insurance-mandate-charityevals.json writeups/ai-liability-insurance-mandate-charityevals.md`): the removed fb_staff_* and alumni_* rows, the fb_* formulas the cap scaled, future_animal_harm, the gaps and routes text, summary and write-up.
Previous round: round 4 (not re-opened).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | text | routes ("Staff who go on to other AI-safety jobs") | The overlap line still says their later work "beyond the uplift is credited to their next employer's model", a leftover of the counted route; the note beside it is right. | Replace the overlap with "Their later work is not counted here; where they go next, their next employers' models credit it." | none |
| 2 | low | text | fb_share_working | Explainer ends with the template's instruction "Name the survey." | Drop the sentence (the row is unused, fb_people is 0). | none |

## Checks
- Row diff against 0ef6b27d: removed fb_staff_years_per_person, fb_staff_people, fb_staff_share_working, fb_years_until_effect, fb_wait_discount, fb_staff_work_dollars, alumni_uncapped_value, alumni_cap_share, alumni_cap_factor; fb_deaths_raw, fb_future_raw, fb_deaths_averted, fb_future_dalys and future_animal_harm lost the staff term and the `* alumni_cap_factor` factor, nothing else in a formula changed; the rest is label and explainer text. No value changed. The participants' branch (fb_people, fb_work_dollars, fb_credit_share and friends) is intact (fb_people is 0, no programme).
- audit-model: 0.006883 years per $1,000, equal to the "after" in the inventory.
- Text: gaps entry and routes row say staff careers are left out for every charity; summary and write-up say the same; no cap, no alumni percentage and no stale typed result remain; placeholders name existing rows.

Re-stamped (10 Dec 2026): text and metadata only: leftover staff-alumni wording, route shares, gap names and lists (other reviewers' findings on sibling models). Mechanical: headline unchanged, against 43cce887.

(Renumbered from round 5 when merging main's rule reform-speedup, whose rounds 5-6 came first.)
