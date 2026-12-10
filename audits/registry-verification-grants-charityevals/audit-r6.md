# Audit: registry-verification-grants-charityevals, round 6 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: -0.02894 years of healthy life per $1,000 (range -0.06267 to 8.750e-4, 87% of draws at or below zero).
Verdict: pass
Model-sha: 54f281e0e7bb2cabc139f1618bcb6251ae0854abb167c061e763a3c5809d52a0
Rules: 0.15.2
Scope: only round 5's high and medium findings and the changes made for them (`git show b720aea5 -- writeups/registry-verification-grants-charityevals.md`, `git diff d92c63ef..HEAD` on the model and write-up), plus any new high or medium they introduced. Lows are notes.
Previous round: round 5 (Verdict: fail).

| # | Severity | Category | Row | Finding / status | Fix | Resolved |
|---|---|---|---|---|---|---|
| 1 | medium (round 5) | write-up/model | writeup lines 41 and 81 | Faster deployment split into its own row (healthy years, {{row:capabilities_dollars_per_dollar}}); line 81 now says the hazard share and the capabilities push in healthy years. | - | resolved |
| 2 | medium (round 5) | write-up/model | writeup line 9 | Line 9 now says the best guess is below zero because speeding deployment costs more than the record gains. Checked: the engine gives speedup_dalys -124.4 (capabilities_dollars_per_dollar 1), result -0.02894, matching the text. | - | resolved |

## Checks
- The model diff since d92c63ef is the ai-cut-wording explainer change on the AI cut row only; no number changed.
- Every {{row:...}} and {{range:...}} placeholder in the write-up names a row that exists in the model (checked mechanically).
- Typed numbers the fixes introduced were checked against the engine (`audit-model`, `_rowvals.tmp`) where there are any; the headline above is audit-model's.
- Grep of the write-up for the removed speed-up share, "adds about", and "backfire included": nothing stale left except as listed above.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, 1 row changed, against 027fa773.
