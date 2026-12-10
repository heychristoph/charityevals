# Audit: frontier-capabilities-observatory-charityevals, round 7 (scoped verification of rule no-staff-alumni)
Result: 0.7555 years of healthy life per $1,000 (before the rule 1.005, per inventory/rule-changes/no-staff-alumni.md; audit-model and rowvals agree with the inventory's "after").
Verdict: pass
Model-sha: 8a099f47971337981de0118fdb9878a5472b5ea0469876a6efe9ed780541007c
Rules: 0.16.0
Scope: the model's diff since its latest round (0ef6b27d (r6)) to HEAD (commits 1aa73caf and 43cce887), and the write-up; only the rule's removals, formula edits and text expected.

| # | Severity | Row | Finding | Fix |
|---|---|---|---|---|
| 1 | low | routes, write-up table | Rough route shares (66%, 1%, ...) were sized with the staff route (23%) in the total and were not rescaled; the main route is now about the whole result. | Relabel as "before 10 Dec 2026" or rescale. |

## Checks
- Rows removed: the 13 staff-alumni rows (fb_staff_*, fb_years_until_effect, fb_wait_discount, alumni_cap_share, alumni_other_value, alumni_uncapped_value, alumni_cap_k). Formulas edited: fb_deaths_averted, fb_future_dalys and future_animal_harm drop their fb_staff_* terms; fb_attribution_share loses alumni_cap_k (= fb_attribution_share_shared * mobiliser_share); no other value changed. No programme (fb_people 0 as before), so the participants branch is unchanged. Route "Staff who go on to other AI-safety jobs" share 0, left-out; gaps and write-up say staff careers are not counted; the old "adds about 30%" and cap sentences are gone.
- Model diff: only the rule's removals and formula edits plus text; no other value changed; the participants' branch intact where the charity has a programme; no row left reading a removed row (engine computes). Headline equals the inventory's "after" (0.7555).
- Every {{row:...}} / {{range:...}} placeholder in model text and write-up names an existing row; no fb_staff_* or alumni_* name remains in text.
- No description of the staff-alumni route as counted, no cap, no stale alumni percentage in model text or write-up.

Re-stamped (10 Dec 2026): text and metadata only: leftover staff-alumni wording, route shares, gap names and lists (other reviewers' findings on sibling models). Mechanical: headline unchanged, against 43cce887.

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, 1 row changed, against 335485b3.
