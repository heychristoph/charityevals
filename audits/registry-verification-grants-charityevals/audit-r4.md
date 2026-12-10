# Audit: registry-verification-grants-charityevals, round 4 (scoped verification of the staff-alumni animal-harm fix, commit fef8d8d)
Result: 0.005686 years of healthy life per $1,000 before and after (range 0.000-0.07057, 22% of draws at or below zero, as audit-model prints them); cause median 0.3017 (x0.01885). Verdict: pass.
Model-sha: 06ecccc82436fe65e36487b82e13c8cdb2b4894dbab59c553f9581eb65dd4153
Rules: 0.12.4
Scope: only the change in commit "Staff-alumni animal harm from unweighted future years": formula correctness, result change, typed prose numbers, story total. No source or scope re-audit.
Preflight: pass (no blocking line)
Previous round: no open high or medium carried from audit-r3 (the round passed); the plausibility mediums audit-model prints (cause-median ratio) are the earlier rounds' accepted ones and unchanged by this change.

## Change checked
`fb_staff_future_dalys` is now `never_started`; `alumni_dalys_before_adj` takes the animal harm from the unweighted years: `... + fb_staff_future_dalys - (fb_staff_work_dollars/1e6 * ai_future_per_million * pv_annuity_due(1,$discount_rate,years_of_impact)) * $lives_added * $animal_dalys_per_person_year_world`. Same PV annuity, same $ and per-million inputs as the future-years row, so the harm is the unweighted version of the same quantity. Replaces the old `fb_staff_future_dalys * (1 - lives_added*animal)` which would have scaled the harm by the never-started weight once the row is weighted.

## Result effect
Animal-harm row at defaults: 0 before -> -54.1 (inside alumni_dalys_before_adj, 12,998.9 -> 12,944.8) after (healthy years; harm to farmed animals of the staff alumni's kept future). Alumni value before the cap 4.397 -> 4.397; outcome before alumni -; capped at 4.397; change absorbed. Result: 0.005686 years of healthy life per $1,000 unchanged to the displayed digits (tiny moves in the 4th-6th digit of the joint low-high or the 95th percentile at most). Expected: the harm is under 0.1% of the future-years term, and the 0.3 alumni cap absorbs it where it binds.

Typed prose numbers: the write-up and row explainers quote the result, route shares and alumni share; none quotes the animal-harm row or an alumni value to a precision this changes, and the result is unchanged, so none is stale. The story still totals (preflight has no story or prose line).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| - | - | - | - | No finding. | - | - | - |

## Sources checked
None re-fetched: scoped round, no source changed.

## Drivers
Unchanged by this fix; see the previous round.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline unchanged, 1 row changed, against 61efceb0.
