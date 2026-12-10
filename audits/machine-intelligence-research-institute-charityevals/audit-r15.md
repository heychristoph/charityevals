# Audit: machine-intelligence-research-institute-charityevals, round 15 (scoped verification)
Result: 0.02858 years of healthy life per 1,000 dollars, equal to round 14's (`npx tsx scripts/audit-model.ts machine-intelligence-research-institute-charityevals` prints it).
Verdict: pass
Model-sha: c771376d29ff097e51138097bc13da551496e3e0357e3c9671566576736ebce6
Rules: 0.16.0
Scope: round 14's high (preflight shared-fact on capabilities_dollars_per_dollar) and the builder's waiver (commit 5a55bccc); headline; preflight; any new high or medium.

| # | Severity | Row/line | Finding | Fix | Effect on result |
|---|---|---|---|---|---|
| 1 | resolved | capabilities_dollars_per_dollar | Round 14 #2: preflight passes (no blocking problem). The waiver holds: the row is MIRI's own push (early writing on AGI, a present halt argument; 0 to 5), not the policy-research push of @catastrophe.capabilities_per_dollar_policy (0.02 to 3); only the best guess 0.3 coincides. No other shared fact (capability, safety evals, monitoring) describes this work. | none | none |

Checks:
- Headline 0.02858 equals round 14's; the commit did not touch this model's file.
- Preflight: passes; one non-blocking medium pair with securebio-charityevals on the same row (a different organisation's own judgment, same 0.3 and a different explainer), left to the builder.
