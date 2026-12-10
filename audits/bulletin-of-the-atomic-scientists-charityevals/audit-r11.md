# Audit: bulletin-of-the-atomic-scientists-charityevals, round 11 (scoped verification of rule no-staff-alumni)
Result: 4.153 years of healthy life per 1,000 dollars (before the rule: 5.399, per inventory/rule-changes/no-staff-alumni.md; `npx tsx scripts/audit-model.ts bulletin-of-the-atomic-scientists-charityevals` prints 4.153).
Verdict: pass
Model-sha: 5bb1b33c82ea226b27ec605254ae5d8a14c0c77b8be0d281e1fc1982eb9472fb
Rules: 0.16.0
Scope: the rule's row removals and formula edits and the text of commits 1aa73caf (rule) and 43cce887 (text), against the model at the last round's commit (round 10); no source or scope re-audit.

| # | Severity | Row/line | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|
| - | - | - | No open high or medium. | - | - | - |

Checks:
- Diff: structural diff of the model JSON against the last round's commit: only the staff-alumni rows were removed (fb_staff_*, fb_years_until_effect and the wait discount where they were the staff's, alumni_* and, where present, alumni_cap_k, w_al and its al_* rows); the formulas that carried the staff term lose exactly that term; every other row is unchanged except label, explainer and route/gap/story/summary text. No value, range or other formula changed. No dangling row references; the staff-only shared facts are no longer read.
- Headline: `npx tsx scripts/audit-model.ts bulletin-of-the-atomic-scientists-charityevals` gives 4.153, the inventory's "after" figure.
- Text: routes, gaps, story, summary and explainers say staff careers are left out and the cap is gone; no typed stale result or alumni percentage in the model; every {{row:...}} / {{range:...}} placeholder in the model and write-up names an existing row (checked by script).
- Typed numbers the rewrite changed, re-run with /tmp/tools/ovr.ts: Long-run value 18.13 (write-up "about 18"); years slider 1 to 20: 0.897 to 12.68 ("0.90 to 13"); nuclear catastrophe cut at its range ends: 0.8995 to 36.69 ("0.90 to 37"; matches the audit-model tornado). The "95% / 3% / 1%" shares were of the result before the route and are unchanged.
- Preflight blocking (high gaps: no gaps list) is pre-existing: the model had no gaps list at the last round and this change adds none; not counted against this round, as in round 10. Also medium shared-fact (capabilities_dollars_per_dollar typed in two models), pre-existing.

Re-stamped (10 Dec 2026): text and metadata only: leftover staff-alumni wording, route shares, gap names and lists (other reviewers' findings on sibling models). Mechanical: headline unchanged, against 43cce887.

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline 4.153 → 4.153 (+0.00019%), 13 rows changed, against 335485b3.
