# Audit: ai-liability-insurance-mandate-charityevals, round 6 (scoped verification of the combined model after merging main: rules reform-speedup and ai-harms-healthy-years)

Result: 7.748e-6 ced/$ = 0.007748 years of healthy life per 1,000 dollars (range -0.2464 - 0.1070 years per $1,000, 92% of draws at or below zero); main's audited 0.01243 before the merge.
Verdict: pass
Model-sha: 0b9d31cf4dcbc9c75293f777fe9ce0bf1906a11ec7d3632818caad55787c9c45
Rules: 0.15.4
Scope: `git diff 027fa773 HEAD` (main's audited version) and `git diff e5f6d88c HEAD` (this branch before the merge) on the model and write-up.

## Checks
- Against main: the only model change is the years row (`@reform_speedup.catastrophic_policy` in place of `$win_years_counted`) and its explainer wording. Main's harm rows (capabilities_dollars_per_dollar, the speedup_* chain with success_adj, speedup_dalys added in the outcome row, speedup_harm_share removed) are intact; the write-up was identical to main's.
- Against the branch before the merge: the differences are exactly main's rule.
- The move: 0.01243 to 0.007748 is -38%, the years 5 to 3 (the result is linear in the years and the speedup harm uses ai_discounted_years from the same row).
- Kind: a won AI policy, catastrophic_policy (3 years), fits.

## Findings
| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | writeup/model | route table note | The catch-all harm route note and the write-up's route table still read "-5% (-30% to 0)", the typed share of value of the removed speedup_harm_share. | Fixed in this round by raw string replacement: both now read the row and range ({{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work ({{range:capabilities_dollars_per_dollar}}), counted in healthy years). | none |

## Checks of text
- No typed old result figure, "the site's one answer", backfire wording about the AI cut or `speedup_harm_share` remains in the write-up, summary or explainers. The typed ranges left (2% to 25% chance of enactment, 10% to 100% missing data, 3% to 25%, 10% to 50%) match the model's rows.
- audit-model: exit 0, no high; Model-sha is after the fix.

No high or medium finding.
