# Audit: federation-of-american-scientists-charityevals, round 11 (scoped verification of rule no-staff-alumni)
Result: 0.3825 years of healthy life per 1,000 dollars (before the rule: 0.4972, per inventory/rule-changes/no-staff-alumni.md; audit-model.ts prints 0.3825).
Verdict: pass (0 high, 0 medium)
Model-sha: 1e092bf87d951ba5ce5f69e81b60f60c920ab081682191e0c9c4a08cdc57f280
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
