# Audit: union-of-concerned-scientists-charityevals, round 5 (scoped verification of the staff-alumni animal-harm fix, commit fef8d8d)
Result: 5.250 years of healthy life per $1,000 before and after (range 0.3946-45.56, 0% of draws at or below zero, as audit-model prints them); cause median 0.2483 (x21.15). Verdict: pass.
Model-sha: 45cc7446d5fe790a9a9c0cce46b61b49fd4d0d1152303a7b0cff814a9e1f3ec3
Rules: 0.12.4
Scope: only the change in commit "Staff-alumni animal harm from unweighted future years": formula correctness, result change, typed prose numbers, story total. No source or scope re-audit.
Preflight: 1 blocking: no `gaps` list (pre-existing, identical on the parent commit and not touched by this change; earlier rounds carried it as a low). Stale generated/ line is out of scope.
Previous round: no open high or medium carried from audit-r4 (the round passed); the plausibility mediums audit-model prints (cause-median ratio) are the earlier rounds' accepted ones and unchanged by this change.

## Change checked
`fb_staff_future_animal_harm` = `-(fb_staff_work_dollars/1e6 * fb_staff_future_per_million * pv_annuity_due(1,$discount_rate,years_of_impact)) * $lives_added * $animal_dalys_per_person_year_world`. The bracket is exactly the formula of `fb_staff_future_dalys` (never_started, so zeroed at weight 0), unweighted. Row ids all exist; sign and unit (DALYs, side_effect added) unchanged.

## Result effect
Animal-harm row at defaults: 0 before -> -3.220 after (healthy years; harm to farmed animals of the staff alumni's kept future). Alumni value before the cap 35,027.63 -> 35,027.15; outcome before alumni 114,733; capped at 34,419.94 (0.3 x 114,733), absorbed. Result: 5.250 years of healthy life per $1,000 unchanged to the displayed digits (tiny moves in the 4th-6th digit of the joint low-high or the 95th percentile at most). Expected: the harm is under 0.1% of the future-years term, and the 0.3 alumni cap absorbs it where it binds.

Typed prose numbers: the write-up and row explainers quote the result, route shares and alumni share; none quotes the animal-harm row or an alumni value to a precision this changes, and the result is unchanged, so none is stale. The story still totals (preflight has no story or prose line).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | structure | gaps | No `gaps` list (where preflight blocks, as on the parent commit); not introduced by this change. | preflight, same on HEAD~1 | Add a `gaps` list or [] (builder's). | none |

## Sources checked
None re-fetched: scoped round, no source changed.

## Drivers
Unchanged by this fix; see the previous round.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline unchanged, against 61efceb0.
Re-stamped (9 Dec 2026), rule ai-cut-wording: AI cut explainers: Rethink's cut without its backfire step (wording of rule ai-harms-healthy-years). Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, against 027fa773.
