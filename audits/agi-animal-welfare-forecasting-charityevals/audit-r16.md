# Audit: agi-animal-welfare-forecasting-charityevals, round 16 (scoped verification of the merge of rules no-staff-alumni/talent-to-labs with reform-speedup)
Result: 0.0002877 years of healthy life per $1,000 (receipt basis 0.0009411; audit-model prints 2.877e-4, range -0.001241 to 0.002924, 28% of draws at or below zero).
Verdict: pass (0 high, 0 medium)
Model-sha: 271e0716d3dd93ca157ab5370671b457503681faf51ca54de15df811b31e2646
Rules: 0.17.0
Scope: the text of the merged model (summary, gaps, routes, explainers) and writeups/agi-animal-welfare-forecasting-charityevals.md against the merged values, after the builder's text edits (/tmp/merge-fix/agi-animal-welfare-forecasting-charityevals.md).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | route shares | gaps/routes (wild, research, demoralise shares) | Shares 0.005, 0.011 and 0.002 are about a quarter of the size ratio the table's own convention gives (wild +4% of 39 = 1.6 and research +10% = 3.9 of about 87 absolute units: about 2% and 4.5%). The same mismatch was in the receipt's text (0.003, 0.007 at a +93 route); the builder only rescaled them. Large routes (53%, 31%, 16%, 4%) are right to rounding. | Recompute small routes' shares as size over the sum of absolute sizes (about 0.02, 0.045, 0.005). | none |
| 2 | low | preflight | -- | Only low simulation notes and the stale simulation line; no blocking line (same at the receipt). | none | none |

Checks:
- Values by rowvals/audit-model: informed_money_value 39.1, outside_money_value -26.2, ai_safety_shift_value +13.0, careers_value 0 (3 careers would add 3.3, +13%), moved_dollar_value 3.54e-4 against outside_prior_value 2.08e-3 (ratio 5.9, "about six times"), harm 26.2 against 44.5 gain from the spending changed (0.59, "about three fifths"), gains 57.6 against harm 26.2 ("about twice"). All match the typed text.
- Sign break-evens recomputed: outside_share_from_scenarios 0.0217 (text "about twice, about 2%"), ai_catastrophe_chance 0.153 (text "about 15%, default 5%"). The reverse flow alone cannot flip the sign: the write-up says so.
- 28% of draws at or below zero (audit-model), as typed.
- No staff-alumni route and no win-years slider is described as live: the write-up's "What drives" bullet and the checked section name reform_speedup; "one slider" appears only in the history sentence on the merge. Route 8's "up to about -33%" is a ratio and unchanged.
- Result cited in the summary uses {{result}}; no stale typed result.
