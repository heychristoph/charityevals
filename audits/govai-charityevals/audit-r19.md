# Audit: govai-charityevals, round 19 (scoped verification of rule no-staff-alumni)
Result: 3.173 before -> 2.995 years of healthy life per $1,000 after the rule (range 0.2217 - 28.87, 0% of draws at or below zero); the headline equals the "after" figure in inventory/rule-changes/no-staff-alumni.md.
Verdict: pass
Model-sha: a6d26357f8fdefe2d12802a3e6d4f12616398b84699bb94e752a0a3864afe62a
Rules: 0.16.0
Scope: rule no-staff-alumni (commits 1aa73caf, 43cce887) only: the model diff since the last round, the headline, and model text and write-up for any description of the staff-alumni route as counted. Lows are notes.
Previous round: round 16 (Verdict: pass).

| # | Severity | Row/line | Finding | Fix | Status |
|---|---|---|---|---|---|
| 1 | low | write-up | lines 29, 55 | Branch shares (training 79%, research 14%, Code 7%) predate the rule and were not recomputed; the rule does not move them (no model row of those branches changed). | Recheck at the next full round. | open (note) |

## Checks
- The model diff since the last audit round's commit is the rule's only: the fb_staff_*/alumni_* rows (and the shared-fact wait/discount rows used by them alone) removed, the staff terms and alumni_cap_k taken out of the formulas that carried them, and wording; no other value or formula changed. The participants branch (fb_people, fb_work_dollars, fb_credit_share, fb_attribution_share and friends) is intact.
- Headline from `npx tsx scripts/audit-model.ts govai-charityevals`: 2.995, equal to the inventory's after figure.
- Every {{row:...}} and {{range:...}} placeholder in the write-up names a row that exists in the model (checked mechanically); no fb_staff_* or alumni_* id is left in the model text or write-up.
- Typed numbers the rewrite introduced were checked against the engine where there are any.
- The "generated/distributions.json out of date" preflight line is the regeneration step after the rule, not a model finding.

Re-stamped (10 Dec 2026): text and metadata only: leftover staff-alumni wording, route shares, gap names and lists (other reviewers' findings on sibling models). Mechanical: headline unchanged, against 43cce887.

(Renumbered from round 17 when merging main's rule reform-speedup, whose rounds 17-18 came first.)
