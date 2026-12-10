# Audit: ai-incident-investigations-charityevals, round 8 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: 0.4297 years of healthy life per $1,000 (range 0.000 - 4.779, 24% of draws at or below zero), unchanged from round 7
Verdict: pass
Model-sha: 381cddef107f948dfbaea64e800f61ec38015e7cb6e714b2d956256b902da54a
Rules: 0.15.2
Scope: only the previous round's (round 7) open high and medium findings and the changes made for them (`git diff d92c63ef..HEAD -- writeups/ai-incident-investigations-charityevals.md models/catastrophic-risk/ai-incident-investigations-charityevals.json`, builder commit b720aea5), plus any new high or medium they introduced. Lows are not re-opened.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium (round 7 #1) | writeup | line 56 | Typed old result "0.249 to 0.323": RESOLVED. Now "the result is {{result}} years of healthy life per $1,000 with it"; alumni_cap_share is 0.3 so "about 30%" holds. | - | text only |
| 2 | low | writeup | line 27 | Table row "Harm: dramatic reports advertise capabilities ... in a catch-all, -2%, in the harm share" still describes the capabilities push as a share; it is now capabilities_dollars_per_dollar (lines 45 and 70 are right). Not introduced by the edits; a low. | Reword the cell to point to {{row:capabilities_dollars_per_dollar}} in healthy years. | none |

## Checks
- Model diff since round 7 (d92c63ef): one line, the `ai_*_cut_per_million` explainer now says the cut is Rethink's without its backfire step (rule ai-cut-wording); no number, formula or row added or removed. Headline unchanged by audit-model (0.4297 years of healthy life per $1,000).
- Every {{row:...}}, {{low:...}}, {{high:...}} and {{range:...}} placeholder in the write-up names a row of the model.
- No `0.772` and no claim that the result cannot be negative in the write-up (grep).
- audit-model: exit 0, no high finding.
- The write-up also dropped "its chance of backfiring included" from the Effect bullet: consistent with the rule.
- Placeholder {{result}} is valid.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, 1 row changed, against 027fa773.
