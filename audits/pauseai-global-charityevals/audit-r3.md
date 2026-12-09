# Audit: pauseai-global-charityevals, round 3 (scoped verification: staff-alumni family rule)

Result: 0.04585 (was 0.0369, +24.2%); alumni 19.5%; uncapped 24% of the rest, cap does not bind (the only model of the ten where uplift matters: 0.03 -> 0.0396, 0.25 -> 0.0480) years of healthy life per $1,000. Verdict: pass (no high or medium; four lows).
Model-sha: 65d6af58c9828bafff77114f1c33019a63c5dddd5c22080da2eb3b027d0daa0a
Rules: 0.10.1
Scope: only the change since the last passing audit: the staff-alumni rule of 9 December 2026 (docs/normalization.md; facts/catastrophe.json staff_* and alumni_cap_share; templates/proposals/2026-12-03-catastrophic-risk-staff-alumni.md, adopted). `git diff origin/main` on the model and its write-up. No source or scope re-audit.
Preflight: run on the model as it is now (one model at a time). 1 blocking, pre-existing and not in the diff: INV-4 hazard_harm_share. Lows: four lint range lines, distributions.json out of date. None of these lines is in the diff; they are pre-existing and out of scope for this round (they do mean the model fails a full preflight until fixed).
Previous round: round 2.

## Checks
- People 0.22 (cost_total $214k x 1.0 / 250k / 2.5); fb_cost_share 35% not taken out (organisers trained are fb_people, other people); alumni_value is uncapped here (3.20 vs cap 30% x 13.19 = 3.96), so the uplift 10% and the 4-year wait carry the result. Route text, write-up (about a fifth) and story consistent apart from the route share.
- Result change: 0.0369 -> 0.04585 (+24%), alumni 20% (19.5%) as in the notes.
- Shared facts added for the rule (staff_years_per_person, staff_share_working, staff_years_until_effect, alumni_cap_share): all four are judgments with ranges; McAleese's field-growth post fetched (about 1,100 FTEs in 2025, 300+100 in 2022: verified); GovAI report: 60% verified, 'a third' is not in the cited pages (finding below).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | routes | routes (alumni route share) | Share is 0.23 but alumni_share is 19.5% (the write-up says 'about a fifth'; the notes say 20%). The other routes were scaled by 0.77 instead of 0.805. The 23% is the cap case. | verified in this tree | Set the route to 0.195 and rescale the other shares by 0.805 (sum stays about 1.02, as before). | none |
| 2 | low | write-up | Biggest uncertainties, 'Spending' | 'about 6% up at the low end, about 7% down at the high end': with the route the model gives +4.8% at EUR 130,000 and -5.5% at EUR 280,000 (alumni staff scale with spending; without the route +6.0% / -6.8%). | verified in this tree | Change to about 5% up and 5% down. | text only |
| 3 | low | formula | alumni_value | min(alumni_value_uncapped, alumni_cap_share * outcome_before_alumni) has no max(0, .) round the base, which the idea models have. If a draw's base value is negative the route would add to the loss (cap x a negative). A 2,000-draw simulation here has 0% of draws at or below zero, so no effect now. | verified in this tree | outcome_before_alumni -> max(0, outcome_before_alumni) in the template and the model. | none now |
| 4 | low | shared fact | staff_share_working (facts/catastrophe.json) | The fact's note says GovAI's alumni 'credit its fellowship with about a third of their later impact' and cites GovAI Annual Report 2025 pp. 11-12. Fetched: the report has the 60% (p. 11) but no 'a third'; that figure is in GovAI's 2024 Form 990 Part III, as govai-charityevals' fb_share_working explainer says. The input itself is a judgment (0.10), so no effect on the result. | verified in this tree | Cite the 990 Part III for the third and the Annual Report only for the 60%; add the quote. | none |
