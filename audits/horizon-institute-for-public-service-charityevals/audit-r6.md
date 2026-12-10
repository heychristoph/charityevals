# Audit: horizon-institute-for-public-service-charityevals, round 6 (scoped verification of the staff-alumni animal-harm formula fix)
Result: 1.177 years of healthy life per $1,000, unchanged from before the fix (HEAD~1 model gives the same at four figures). Verdict: pass.
Model-sha: 765ee919b8443951d6d66f43395b75efa4ce98db2a030ca7233041259a379a0e
Rules: 0.12.4
Scope: the one change since the last passing audit (commit "Staff-alumni animal harm from unweighted future years"): fb_staff_future_animal_harm now reads the unweighted future years. No source or scope re-audit.
Preflight: passes, no blocking line; lows: generated/distributions.json out of date, typed 3.9% in the routes table (pre-existing).

Checks:
- Formula: -(fb_staff_work_dollars / 1e6 * fb_staff_future_per_million * pv_annuity_due(1, $discount_rate, years_of_impact)) * $lives_added * $animal_dalys_per_person_year_world is exactly the body of fb_staff_future_dalys (never_started) without the never-started weight, times the shared animal suffering per person-year; sign negative, tagged side_effect added. Right.
- Result change: none at four figures. alumni_value = min(alumni_value_uncapped, alumni_cap_share * outcome_before_alumni), and the cap binds, so the larger harm cannot move the result.
- Prose: write-up reads alumni figures through {{row:...}} (no typed number of the harm row); nothing made stale.
- Story: result and rows unchanged, so the story still totals.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline unchanged, 1 row changed, against 61efceb0.
