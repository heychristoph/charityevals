# Audit: project-drawdown-charityevals, round 20 (scoped verification of the merge of rules no-staff-alumni/talent-to-labs with reform-speedup)
Result: 0.002419 years of healthy life per $1,000 (receipt basis 0.002047; audit-model prints 0.002419, range 3.150e-4 to 0.01641, 0% of draws at or below zero).
Verdict: pass (0 high, 0 medium)
Model-sha: 3b31f146f4ca59ee3c84181f5c7146f13db4290a37608fb8b03865adb4c236a8
Rules: 0.17.0
Scope: the text of the merged model (summary, beneficiaries_note, explainers) and writeups/project-drawdown-charityevals.md against the merged values, after the builder's text edits (/tmp/merge-fix/project-drawdown-charityevals.md).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | preflight | corp/inv/pub_methane_share, gaps | Four blocking lines (three retyped methane shares, no gaps list) were also blocking at round 19 and the merge did not touch them (pre-existing). | Read @diet_effects.methane_share and add gaps in the model's own next round. | none |
| 2 | low | shares | write-up "What drives" | Zeroing each branch gives funders 77.1%, companies 16.3%, investors 5.9%, public 0.6% (the builder's 13.7%/7.1% are another method); the text's "about three quarters", "about a fifth" for companies and investors together (22%) and "public under 1%" hold either way. | none needed | none |

Checks:
- Typed claims against the engine: the giving branch is 77% of the result (about three quarters), the three other branches 22.8% (under a quarter), the public 0.6% (under 1%); no draw at or below zero (audit-model); an ordinary climate dollar 1.55e-5 against 5.24e-4 for the portfolio (3%, "a few per cent"); @meta.prior_vs_cash 0 gives +2.4%, 3 gives -4.7% ("moves it little").
- The tornado's top inputs in order (mobiliser_share, missing_data_discount, species_existence_value, phil_share_followed, next dollar, discount_rate) match the write-up's list.
- The old "thin, can turn negative, more than half the draws positive" wording is gone from the outcome_total explainer, beneficiaries_note and write-up; the years sentence names the shared fallback figure (@reform_speedup.other, 5 years, 1 to 12) and row years_of_impact reads it.
- No staff-alumni route and no win-years slider described.
