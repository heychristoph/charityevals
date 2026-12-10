# Audit: ai-worm-monitoring-charityevals, round 9 (scoped verification of rule no-staff-alumni)
Result: 0.01698 years of healthy life per $1,000 (before 0.02437, -30%). Matches the "after" figure in inventory/rule-changes/no-staff-alumni.md (0.02437 -> 0.01698).
Verdict: pass
Model-sha: e3d98e02f5f8740b28bba6760a94c03f8114565e1e0bca333f92b9de258cba41
Rules: 0.16.0
Scope: the move from rule no-staff-alumni (commits 1aa73caf and 43cce887): the model diff since 0ef6b27d (round 8), the headline, and the model text and write-up. The talent-to-labs rule (0ef6b27d) is already verified and ignored. Lows are notes.
Previous round: round 8.

| # | Severity | Category | Row | Finding / status | Fix | Resolved |
|---|---|---|---|---|---|---|
| 1 | low (note) | text | routes shares and writeup route table | The route shares were not renormalised after the 23% staff route went to 0 (misuse route still 73%, now about 95% of the modelled value; deception route "about 3%" about 4%). | Optional: rescale the shares to sum to the remaining routes. | note |

## Checks
- Model diff since 0ef6b27d: Removed the 13 staff/alumni rows (fb_staff_*, alumni_cap_share, alumni_other_value, alumni_uncapped_value, alumni_cap_k); fb_deaths_averted, fb_future_dalys, future_animal_harm lose their staff terms; fb_attribution_share loses alumni_cap_k. fb_people (0), fb_work_dollars, fb_credit_share intact.
- Headline from `npx tsx scripts/audit-model.ts ai-worm-monitoring-charityevals` equals the inventory's "after" figure.
- Every {{row:...}} placeholder in the model and write-up names an existing row (checked mechanically); grep of model and write-up for alumni, fb_staff, cap and family-rule wording found no description of the route as counted.

Re-stamped (10 Dec 2026): text and metadata only: leftover staff-alumni wording, route shares, gap names and lists (other reviewers' findings on sibling models). Mechanical: headline unchanged, against 43cce887.

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, 1 row changed, against 335485b3.
