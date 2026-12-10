# Audit: 80000-hours-charityevals, round 14 (scoped verification of rule talent-to-labs)
Result: 0.2644 years of healthy life per 1,000 dollars (as audit-model prints it). Verdict: fail.
Model-sha: Model-sha: d9d2c49c682ab6ed4979af3af3cd873a674a65f31430c0b7fd83aa09579ab282
Rules: 0.15.3
Scope: Scoped verification of rule talent-to-labs (rules 0.15.3, commit 0ef6b27d, docs/normalization.md 2.19), which moved the headline 0.2418 → 0.2644. Checked: the move is the rule's and nothing else changed; the new rows and shared facts; the write-up paragraph; leftover backfire text.
Previous round (r11): pass.

| # | Severity | Row | Finding | Fix |
|---|---|---|---|---|
| 1 | medium | summary | The model summary still says the careers are "net of a backfire share for roles that speed up AI". That share no longer exists; the harm is now careers_capabilities_value, in healthy years. | Replace with "less the capabilities work of the people it moves into AI laboratories' capabilities roles, counted in healthy years". |
| 2 | low | careers_capabilities_share | 5% (1% to 15%) has no reference class, only "publishes no split". | Add a reference such as the share of its job board listings at laboratories that are not safety roles. |

Checks:
1. The move is the rule's: the model diff removes careers_backfire_share, adds careers_capabilities_share and careers_capabilities_value, and edits careers_value (backfire term out, + careers_capabilities_value in) and its explainer; the story block differs only in formatting. Nothing else changed.
2. careers_capabilities_value: 182 changes × 5% × 0.4 caused × 0.3 hire gap × 4.63 discounted years × $1M = $5.1M of capabilities investment; × 3e9/725e9 × multiplier 3 = about $63k of safety work lost, × #cause:ai × mobiliser_share 0.3 × wait discount × missing-data discount = -395 against careers_value 64,125 (0.6%). Same unit and dollar value as career_change_value (pay × years × career_employer_value, both with career_counterfactual_share and mobiliser_share, the wait and the missing-data discount). Sign negative. Matches MATS's speedup_safety_dollars_lost chain.
3. Shared facts: capabilities_dollars_per_work_year $1M ($0.4M to $5M), sourced to Levels.fyi pay (a laboratory pays at most what it expects the work to add, so pay is a floor-ish proxy: plausible); capabilities_hire_counterfactual_share 30% (10% to 60%), judgment, reasoned (deep applicant pools). Both acceptable as best guesses.
4. Write-up paragraph "Talent to AI laboratories" reads true against the rows. The audit-history sentence on line 63 mentions the backfire as a past finding only (fine).

(Renumbered from round 12 when merging main's rule reform-speedup, whose rounds 12-13 came first.)
