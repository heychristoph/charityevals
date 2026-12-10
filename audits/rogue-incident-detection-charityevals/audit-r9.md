# Audit: rogue-incident-detection-charityevals, round 9 (scoped verification of rule no-staff-alumni)
Result: 0.2709 years of healthy life per $1,000 (before the rule 0.3545, per inventory/rule-changes/no-staff-alumni.md; audit-model and rowvals agree with the inventory's "after").
Verdict: pass
Model-sha: dfd1a9ac5fe9c209454550e4d3ea57fa1925926f064c2162ab721471f808dfc6
Rules: 0.16.0
Scope: the model's diff since its latest round (0ef6b27d (r8)) to HEAD (commits 1aa73caf and 43cce887), and the write-up; only the rule's removals, formula edits and text expected.

| # | Severity | Row | Finding | Fix |
|---|---|---|---|---|
| 1 | low | routes shares | Typed route shares (sum 0.68 modelled) were sized with the staff route (0.231) in the total and not rescaled. | Relabel or rescale. |

## Checks
- Rows removed: the 16 staff-alumni rows (fb_staff_*, fb_years_until_effect, fb_wait_discount, fb_staff_value_uncapped, alumni_adj, alumni_cap_share, alumni_value, fb_staff_animal_harm); outcome_total = outcome_without_alumni + speedup_dalys; staff_work_year_cost kept (still feeds the team cost) and its explainer now says it is not used in the result; labels reworded. Route share 0 left-out with the owner-decision note; gaps row added; write-up sentences replaced; {{row:}} placeholders to removed rows are gone.
- Model diff: only the rule's removals and formula edits plus text; no other value changed; the participants' branch intact where the charity has a programme; no row left reading a removed row (engine computes). Headline equals the inventory's "after" (0.2709).
- Every {{row:...}} / {{range:...}} placeholder in model text and write-up names an existing row; no fb_staff_* or alumni_* name remains in text.
- No description of the staff-alumni route as counted, no cap, no stale alumni percentage in model text or write-up.

Re-stamped (10 Dec 2026): text and metadata only: leftover staff-alumni wording, route shares, gap names and lists (other reviewers' findings on sibling models). Mechanical: headline unchanged, against 43cce887.
