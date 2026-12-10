# Audit: federation-of-american-scientists-charityevals, round 11 (scoped verification of rule no-staff-alumni)
Result: 0.3825 years of healthy life per 1,000 dollars (before the rule: 0.4972, per inventory/rule-changes/no-staff-alumni.md; audit-model.ts prints 0.3825).
Verdict: pass (0 high, 0 medium)
Model-sha: 4f19ec308f4694aab78601cc5aecaa294c55da58c22cf6b9323526a0b371ac1b
Rules: 0.16.0
Scope: the rule's row removals (fb_staff_* and alumni_* rows, 18 of them) and the two formula edits (outcome_total, label of outcome_before_alumni), plus text; commits 1aa73caf (rule) and 43cce887 (text), against the model at the last round's commit.

| # | Severity | Row/line | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|
| none | | | | | | |

Checks:
- Diff: Structural diff against the previous round: only the staff-alumni rows were removed (fb_staff_*, fb_years_until_effect, alumni_value_uncapped, alumni_cap_share, alumni_value, alumni_share); outcome_total now = outcome_before_alumni + speedup_dalys; the rest is label/explainer text. The programme branch (fb_people, fb_work_dollars, fb_share_working and friends) is intact.
- Headline: `npx tsx scripts/audit-model.ts federation-of-american-scientists-charityevals` gives 0.3825, the inventory's "after" figure.
- Text: model text and write-up no longer describe the staff-alumni route as counted; no cap or alumni percentage typed in the model; placeholders all name existing rows.

Re-stamped (10 Dec 2026): text and metadata only: leftover staff-alumni wording, route shares, gap names and lists (other reviewers' findings on sibling models). Mechanical: headline unchanged, against 43cce887.

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, against 335485b3.
