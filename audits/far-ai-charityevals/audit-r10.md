# Audit: far-ai-charityevals, round 10 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: 0.6773 years of healthy life per $1,000 (range -0.1623 - 11.47, 8% of draws at or below zero), unchanged
Verdict: pass
Model-sha: c58ecbf2fbd11d57452c3cecd0ec8176ccdc6cc5b8e28b5dea21b9567389552a
Rules: 0.15.2
Scope: only the previous round's (round 9) open high and medium findings and the changes made for them (`git diff d92c63ef..HEAD -- writeups/far-ai-charityevals.md models/catastrophic-risk/far-ai-charityevals.json`, builder commit b720aea5), plus any new high or medium they introduced. Lows are not re-opened.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium (r9 #1) | write-up | line 18 | Backfire sentence: RESOLVED, now "without its backfire step: this model counts its own harms in healthy years (speedup_dalys)". | - | text only |
| 2 | medium (r9 #2) | write-up | lines 50-52 | Typed sensitivities: RESOLVED, retyped to 0.089 to 6.56, 0.051 to 6.77, 0.27 to 0.97, equal to the engine figures recorded in round 9 (model unchanged apart from an explainer, headline identical). | - | text only |
| 3 | low (r9 #3) | write-up | side effects | Fixed too: safety_washing_share (-3%), hazard_harm_share (-5%) and capabilities_dollars_per_dollar (1.5) now named by placeholder; values match the model. | - | none |

## Checks
- Model diff since round 9 (d92c63ef): one line, the `ai_*_cut_per_million` explainer now says the cut is Rethink's without its backfire step (rule ai-cut-wording); no number, formula or row added or removed. Headline unchanged by audit-model (0.6773 years of healthy life per $1,000).
- Every {{row:...}}, {{low:...}}, {{high:...}} and {{range:...}} placeholder in the write-up names a row of the model.
- No `0.772` and no claim that the result cannot be negative in the write-up (grep).
- audit-model: exit 0, no high finding.
- Round 9 low #4 (template explainer) was the ai-cut-wording change, applied in the one-line model diff.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, against 027fa773.
