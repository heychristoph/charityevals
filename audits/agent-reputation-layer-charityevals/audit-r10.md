# Audit: agent-reputation-layer-charityevals, round 10 (scoped verification of rule no-staff-alumni)
Result: -2.152e-5 ced/$ = -0.02152 years of healthy life per 1,000 dollars (range -0.05609 - 0.003653 years per $1,000, 78% of draws at or below zero); moved by the rule from -0.01676 (inventory/rule-changes/no-staff-alumni.md, before and after as in its table).
Verdict: pass
Model-sha: 24f225010fa57dcacde0bb4b4bb8ffaeaac7c35bc89b140d6b25ec20f4075e49
Rules: 0.16.0
Scope: the rule's move on this model (`git diff 0ef6b27d HEAD -- models/catastrophic-risk/agent-reputation-layer-charityevals.json writeups/agent-reputation-layer-charityevals.md`): the removed fb_staff_* and alumni_* rows, outcome_total, the gaps and routes text, summary and write-up.
Previous round: round 9 (not re-opened).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | naming | value_before_alumni | The row id still says "alumni" though its label now reads "before the speed-up cost". | Rename to value_before_speedup at the next edit. | none |

## Checks
- Row diff against 0ef6b27d: only the 12 staff-alumni rows removed (fb_staff_years_per_person, fb_staff_people, fb_staff_share_working, fb_years_until_effect, fb_wait_discount, fb_staff_work_dollars, fb_staff_deaths_averted, fb_staff_future_dalys, alumni_dalys_before_adj, alumni_adj, alumni_cap_share, alumni_value); outcome_total is now value_before_alumni + speedup_dalys; label and explainer text of value_before_alumni and capabilities_dollars_per_dollar changed; no other value or formula changed. This idea has no programme, so there is no participants' branch (fb_people is 0, as before).
- audit-model: -0.02152 years per $1,000, equal to the "after" in the inventory.
- Text: routes row now left-out, share 0, naming the owner decision; gaps entry says staff careers are left out and that this lowers the result; summary and write-up say they are not counted; no cap, no alumni percentage and no stale typed result remain; placeholders ({{row:cost_total}}, {{result}}) name existing rows.

Re-stamped (10 Dec 2026): text and metadata only: leftover staff-alumni wording, route shares, gap names and lists (other reviewers' findings on sibling models). Mechanical: headline unchanged, against 43cce887.

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, 1 row changed, against 335485b3.
