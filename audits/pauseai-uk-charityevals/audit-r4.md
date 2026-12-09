# Audit: pauseai-uk-charityevals, round 4 (scoped verification: staff-alumni family rule)

Result: 0.06011 (was 0.04624, +30.0%); alumni 23%; uncapped 38% of the rest, cap binds years of healthy life per $1,000. Verdict: pass (no high or medium; two lows).
Model-sha: 3fe69145aa2820a8dc9f19e8579c60e38c931ce89b2db7e69133b2c0ed0bee4f
Rules: 0.10.1
Scope: only the change since the last passing audit: the staff-alumni rule of 9 December 2026 (docs/normalization.md; facts/catastrophe.json staff_* and alumni_cap_share; templates/proposals/2026-12-03-catastrophic-risk-staff-alumni.md, adopted). `git diff origin/main` on the model and its write-up. No source or scope re-audit.
Preflight: run on the model as it is now (one model at a time). 1 blocking, pre-existing and not in the diff: INV-4 hazard_harm_share. Lows: four lint 'range' lines, distributions.json out of date. None of these lines is in the diff; they are pre-existing and out of scope for this round (they do mean the model fails a full preflight until fixed).
Previous round: round 3.

## Checks
- Same twelve rows as Redwood, outcome_before_alumni keeps backlash_harm_share. People 1.06 = cost_total x (1 - 0) / $250k / 2.5 (spending only; organisers trained are fb_people, a different stream: the fb_cost_share 30% is not taken out, which is conservative here as the staff are the ones who run the training). Routes: alumni route 0.23 = alumni_share 23.1%; other shares scaled; sum 1.011 (was 1.015). Write-up sentences agree; its 'spending +7% / -4%' still holds (7.2% / -3.8%); 'about three quarters' for 3% misuse not re-run.
- Result change: 0.04624 -> 0.06011 (+30%) as in the notes.
- Shared facts added for the rule (staff_years_per_person, staff_share_working, staff_years_until_effect, alumni_cap_share): all four are judgments with ranges; McAleese's field-growth post fetched (about 1,100 FTEs in 2025, 300+100 in 2022: verified); GovAI report: 60% verified, 'a third' is not in the cited pages (finding below).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | formula | alumni_value | min(alumni_value_uncapped, alumni_cap_share * outcome_before_alumni) has no max(0, .) round the base, which the idea models have. If a draw's base value is negative the route would add to the loss (cap x a negative). A 2,000-draw simulation here has 0% of draws at or below zero, so no effect now. | verified in this tree | outcome_before_alumni -> max(0, outcome_before_alumni) in the template and the model. | none now |
| 2 | low | shared fact | staff_share_working (facts/catastrophe.json) | The fact's note says GovAI's alumni 'credit its fellowship with about a third of their later impact' and cites GovAI Annual Report 2025 pp. 11-12. Fetched: the report has the 60% (p. 11) but no 'a third'; that figure is in GovAI's 2024 Form 990 Part III, as govai-charityevals' fb_share_working explainer says. The input itself is a judgment (0.10), so no effect on the result. | verified in this tree | Cite the 990 Part III for the third and the Annual Report only for the 60%; add the quote. | none |
