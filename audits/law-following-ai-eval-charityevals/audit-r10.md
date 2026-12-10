# Audit: law-following-ai-eval-charityevals, round 10 (scoped verification of rule no-staff-alumni)
Result: -0.01656 years of healthy life per $1,000 (before -0.01596, -3.8%). Matches the "after" figure in inventory/rule-changes/no-staff-alumni.md (-0.01596 -> -0.01656).
Verdict: fail
Model-sha: 5268223024547b8a333bff9ef1b27d001901bee2ff0c0bb0f2cb5b485464795e
Rules: 0.16.0
Scope: the move from rule no-staff-alumni (commits 1aa73caf and 43cce887): the model diff since 0ef6b27d (round 9), the headline, and the model text and write-up. The talent-to-labs rule (0ef6b27d) is already verified and ignored. Lows are notes.
Previous round: round 9.

| # | Severity | Category | Row | Finding / status | Fix | Resolved |
|---|---|---|---|---|---|---|
| 1 | medium | text | model summary (line 17) | Still says "Staff who later work elsewhere in AI safety are counted by the site's family rule, at the counterfactual career uplift only and capped at a share of the value before them." The route is left out. | Replace the sentence with "The later careers of the charity's own staff are not counted (owner decision)." or delete it. | open |
| 2 | low (note) | text | routes shares | Modelled route shares not renormalised after the 23% staff route went to 0 (misuse route 76%, now about 97%). | Optional: rescale. | note |

## Checks
- Model diff since 0ef6b27d: Removed fb_staff_years_per_person, fb_years_until_effect, fb_wait_discount, fb_staff_work_dollars, alumni_ai_value_adjusted, alumni_value_adjusted, alumni_cap_share. fb_people is now a typed 0 (it was the staff count), fb_share_working and fb_counterfactual_adj are the template neutral judgments (unused while fb_people and fb_work_dollars are 0); fb_deaths_averted and fb_future_dalys lose the staff term.
- Headline from `npx tsx scripts/audit-model.ts law-following-ai-eval-charityevals` equals the inventory's "after" figure.
- Every {{row:...}} placeholder in the model and write-up names an existing row (checked mechanically); grep of model and write-up for alumni, fb_staff, cap and family-rule wording found no description of the route as counted except the finding above.
