# Audit: securebio-charityevals, round 14 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: 2.831 years of healthy life per $1,000 (range 0.3679 to 17.50, 0% of draws at or below zero); 2.775 at round 13, the intended +2%.
Verdict: pass
Model-sha: 20ef8b55df9313903f7c841734dee097fdda4c8d1b89e5be5e0b99b0895420df
Rules: 0.15.2
Scope: only round 13's high and medium findings and the changes made for them (`git show b720aea5 -- writeups/securebio-charityevals.md`, `git diff d92c63ef..HEAD` on the model and write-up), plus any new high or medium they introduced. Lows are notes.
Previous round: round 13 (Verdict: fail).

| # | Severity | Category | Row | Finding / status | Fix | Resolved |
|---|---|---|---|---|---|---|
| 1 | medium (round 13) | write-up/model | speedup_harm_share and writeup line 41 | Model: speedup_harm_share best 0 (low -0.01, high 0), explainer rewritten to say the VCT push is counted by capabilities_dollars_per_dollar and speedup_dalys; the row stays in outcome_before_alumni at 0. Line 41 now says the push is counted in healthy years, not as a share. Headline moves 2.775 to 2.831 (+2.0%), as predicted. Lows 2 and 3 also fixed (line 22, "about 27"). | - | resolved |

## Checks
- The model diff since d92c63ef is the speedup_harm_share value and explainer (d082a5b4) and the ai_deaths_per_million explainer (ai-cut-wording).
- Every {{row:...}} and {{range:...}} placeholder in the write-up names a row that exists in the model (checked mechanically).
- Typed numbers the fixes introduced were checked against the engine (`audit-model`, `_rowvals.tmp`) where there are any; the headline above is audit-model's.
- Grep of the write-up for the removed speed-up share, "adds about", and "backfire included": nothing stale left except as listed above.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, against 027fa773.
