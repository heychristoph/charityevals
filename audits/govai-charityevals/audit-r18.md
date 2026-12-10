# Audit: govai-charityevals, round 18 (scoped verification of the combined model after merging main: rules reform-speedup and ai-harms-healthy-years)

Result: 1.978 years of healthy life per $1,000 (audit-model.ts, our view; main's audited 3.173 before the merge).
Verdict: pass
Model-sha: 6883a0386df1787bc48cbd74dd62eeea3c0ef72f3ef92e1ddd1a0d77d28b92eb
Rules: 0.15.4
Scope: `git diff 027fa773 HEAD` (main's audited version) and `git diff e5f6d88c HEAD` (this branch before the merge) on the model and write-up.

## Checks
- Against main: the only model change is the years row (`@reform_speedup.catastrophic_policy` in place of `$win_years_counted`) and its explainer wording ("The site's answer for this kind of reform"). Main's harm rows (capabilities_dollars_per_dollar, the speedup_* chain, speedup_dalys in outcome_total, speedup_harm_share removed, the cut explainer without the backfire step) are intact; the write-up is identical to main's.
- Against the branch before the merge: the differences are exactly main's rule (rows above, write-up sentences on the cut "without its backfire step" and on speeding up AI counted in healthy years).
- Kind: a won AI governance policy, catastrophic_policy (3 years), fits (round 15).
- The move: 3.173 to 1.978 is -38%, the years 5 to 3 (3/5 = 0.6 on a result linear in the years; the speedup harm uses ai_discounted_years from the same row, so it scales alike).
- Text: no typed years, old figure, "the site's one answer", `$win_years_counted` or backfire wording about the AI cut left in the write-up, summary or explainers (the remaining "backfire" mentions are the nuclear and biosecurity cut rows, which main kept, and the threat-models side effect's "typical project's backfire" wording, unchanged on main).

No high or medium finding. No fix needed.
