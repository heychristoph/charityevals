# Audit: ai-grant-evaluator-charityevals, round 12 (scoped verification of rule no-staff-alumni)
Result: 0.008345 years of healthy life per $1,000 (before 0.009035, -7.6%). Matches the "after" figure in inventory/rule-changes/no-staff-alumni.md (0.009035 -> 0.008345).
Verdict: pass
Model-sha: f5375b58a4e7aa03402b90c0d855b2f5e2b6bcdbbce0d5f746c84a7dc5dfc47c
Rules: 0.16.0
Scope: the move from rule no-staff-alumni (commits 1aa73caf and 43cce887): the model diff since 61efceb0 (round 10), the headline, and the model text and write-up. The talent-to-labs rule (0ef6b27d) is already verified and ignored. Lows are notes.
Previous round: round 10.

| # | Severity | Category | Row | Finding / status | Fix | Resolved |
|---|---|---|---|---|---|---|
| - | none | - | - | No high or medium finding. | - | - |

## Checks
- Model diff since 61efceb0: Removed: fb_staff_years_per_person, fb_staff_share_working, fb_years_until_effect, fb_wait_discount, fb_staff_people, fb_staff_work_dollars, alumni_uncapped, alumni_cap_share, alumni_value. outcome_total is now outcome_before_alumni; no other row value or formula changed. The plan has no participant programme, so no participants branch exists to protect.
- Headline from `npx tsx scripts/audit-model.ts ai-grant-evaluator-charityevals` equals the inventory's "after" figure.
- Every {{row:...}} placeholder in the model and write-up names an existing row (checked mechanically); grep of model and write-up for alumni, fb_staff, cap and family-rule wording found no description of the route as counted.

Re-stamped (10 Dec 2026): text and metadata only: leftover staff-alumni wording, route shares, gap names and lists (other reviewers' findings on sibling models). Mechanical: headline unchanged, against 43cce887.

(Renumbered from round 11 when merging main's rule reform-speedup, whose rounds 11-11 came first.)
