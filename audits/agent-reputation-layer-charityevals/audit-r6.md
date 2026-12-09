# Audit: agent-reputation-layer-charityevals, round 6 (scoped verification)
Result: 1.428e-5 daly/$ = 0.01428 years of healthy life per 1,000 dollars (range 0.000–0.1721, 21% of draws at or below zero, as audit-model prints them: the page's); cause median not re-read this round. Verdict: pass.
Verdict: pass (0 high, 0 medium)
Model-sha: 4b6497a808b7adbefccfceba61cafc85dad4885533dae041b48c57adcfe2c56a
Rules: 0.10.1
Scope: unchanged (new US nonprofit, five years, about $3.7M).
Preflight: pass (low: stale generated/distributions.json).
Previous round: medium 1 (competitors): resolved (Mastercard, SecureAuth, AgentDossier, TrustScoreAgent, AIR paper, ROGUE-AI, Orca named in both counterfactual explainers, uptake_adj; misuse_counterfactual 0.20 to 0.15 (0.05-0.40), autonomous 0.30 to 0.25; result 0.0189 to 0.01428, in line with the predicted -15% to -25%). Medium 2 (one rule for the pair): resolved by the sibling (see registry-verification-grants-charityevals r2: record_leverage deleted, both value at own spend; this model's write-up states the rule).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up route table, "Alternative version" row | Says the owner's "perhaps a fifth of the budget" comes to "about half by our build-up". The sibling's live cost is now $3.35M against this model's $3.69M (about 90%). | cost_total of both | Reword to "about nine tenths by our build-up (the host's in-kind work charged)", or use the sibling's cost token. | none |

## Checks of the fixes
- alumni_adj = missing_data x success x leverage x mobiliser_share (the family rule); auto_share 0.6 (0.3-0.85) with the 63% anchor and its limits stated; waiver pair removed; typed 2.5/10%/30% now tokens; "round 2 pending" text gone.
- Template ids (finding 4 of r5) left as they were: low, not re-opened.

## Drivers
`ai_catastrophe_chance`, the shared misuse cut, `mobiliser_share`, `win_years_counted`, `catastrophe_relevant_share`.
