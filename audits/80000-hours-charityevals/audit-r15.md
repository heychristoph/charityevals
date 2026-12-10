# Audit: 80000-hours-charityevals, round 15 (scoped verification)
Result: 0.2644 years of healthy life per 1,000 dollars (as audit-model prints it). Verdict: pass.
Model-sha: 14deb6baf0be52a9d0ddf111b37d46eda0de03df4911edc15d552cf7378952d6
Rules: 0.15.3
Scope: Scoped verification of round 12's medium and low and the builder's fix (commit 5d8d9dd6): the summary against the model, rule talent-to-labs (docs/normalization.md 2.19, last sentences of "AI harms in healthy years"), the new placeholder, and that nothing else changed.
Previous round (r12): fail.

| # | Severity | Row | Finding | Fix |
|---|---|---|---|---|
| 1 | resolved | summary | r12 medium (careers "net of a backfire share") is resolved: the summary now says "less the capabilities work of those it moves into it ({{row:careers_capabilities_share}} of the changes, counted in healthy years)". | none |
| 2 | resolved | careers_capabilities_share | r12 low: the explainer now gives a reference class (MATS: 1.4% of surveyed alumni on capabilities; a general careers service sits above that). | none |

Checks:
1. The summary reads true: careers_value = changes × career_change_value × wait discount × missing-data adjustment × (1 + side benefits) + careers_capabilities_value, a negative term -(changes × careers_capabilities_share × caused share × hire gap × years × $/work-year × safety effort / capabilities investment × multiplier × #cause:ai × mobiliser × wait × missing-data), in healthy years. It matches 2.19 (talent to laboratories, in place of careers_backfire_share). Wording is a little loose ("moves into it") but not false.
2. The placeholder {{row:careers_capabilities_share}} names an existing row (value 5%); {{row:career_forgone_pay}} and {{row:marginal_vs_past_average}} also exist. No "backfire" text remains in the model (no careers_backfire reference).
3. Nothing else changed: the commit's model diff is two lines (summary and that row's explainer). Result is still 0.2644 as in r12; no value, range, formula or kind changed.
4. No new high or medium: the added reference is a text-only change, and the MATS 1.4% figure is cited as a floor, not used as the value.

(Renumbered from round 13 when merging main's rule reform-speedup, whose rounds 12-13 came first.)
