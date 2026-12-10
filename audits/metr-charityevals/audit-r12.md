# Audit: metr-charityevals, round 12 (scoped verification of rule no-staff-alumni)
Result: 0.002676 years of healthy life per 1,000 dollars (before the rule: 0.01101, per inventory/rule-changes/no-staff-alumni.md; `npx tsx scripts/audit-model.ts metr-charityevals` prints 0.002676).
Verdict: pass
Model-sha: 88961e32ddab5f7e9dc4a75d2740c06ea25f5b89f0791d3a4bb6531002856cbf
Rules: 0.16.0
Scope: the rule's row removals and formula edits and the text of commits 1aa73caf (rule) and 43cce887 (text), against the model at the last round's commit (round 11); no source or scope re-audit.

| # | Severity | Row/line | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|
| - | - | - | No open high or medium. | - | - | - |

Checks:
- Diff: structural diff of the model JSON against the last round's commit: only the staff-alumni rows were removed (fb_staff_*, fb_years_until_effect and the wait discount where they were the staff's, alumni_* and, where present, alumni_cap_k, w_al and its al_* rows); the formulas that carried the staff term lose exactly that term; every other row is unchanged except label, explainer and route/gap/story/summary text. No value, range or other formula changed. No dangling row references; the staff-only shared facts are no longer read.
- Headline: `npx tsx scripts/audit-model.ts metr-charityevals` gives 0.002676, the inventory's "after" figure.
- Text: routes, gaps, story, summary and explainers say staff careers are left out and the cap is gone; no typed stale result or alumni percentage in the model; every {{row:...}} / {{range:...}} placeholder in the model and write-up names an existing row (checked by script).
- Typed numbers the rewrite changed, re-run with /tmp/tools/ovr.ts: probability slider 0.0038 to 0.5: 0.00020 to 0.0268 (write-up "0.00020 to 0.027"); misalignment cut at its range ends: -0.022 to 0.251 (audit-model tornado, "-0.022 to 0.251"); misuse share 0.10: 0.3734 (write-up "0.373", summary "about 140 times": 0.3734 / 0.002676 = 139.5); Long-run value 0.9028 ("about 0.90"). fb_people is 0.
- Preflight blocking (high gaps: no gaps list) is pre-existing: no gaps key at the last round or now; not touched by this change and not counted against this round (round 11 passed with it).

Re-stamped (10 Dec 2026): text and metadata only: leftover staff-alumni wording, route shares, gap names and lists (other reviewers' findings on sibling models). Mechanical: headline unchanged, against 43cce887.

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, against 335485b3.
