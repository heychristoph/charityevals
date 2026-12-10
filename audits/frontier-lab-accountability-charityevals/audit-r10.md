# Audit: frontier-lab-accountability-charityevals, round 10 (scoped verification)
Result: 0.926 years of healthy life per $1,000 (equal to round 9's; `npx tsx scripts/audit-model.ts frontier-lab-accountability-charityevals` prints it).
Verdict: fail (0 high, 1 medium)
Model-sha: 6338a9225053774dc61d59a9001ca7a0b8bf27fb8a65527853185a24da438349
Rules: 0.16.0
Scope: round 9's high (preflight shared-fact on capabilities_dollars_per_dollar) and the builder's waiver (commit 5a55bccc); headline; preflight; any new high or medium.
Previous round: round 9 (Verdict: fail).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | resolved | preflight | capabilities_dollars_per_dollar | Round 9 #1: preflight passes (no blocking problem); the waiver is in the file. | none | none |
| 2 | medium | one consistent way | capabilities_dollars_per_dollar | Preflight no longer blocks. The waiver (src/engine/normalization-waivers.json, commit 5a55bccc) is true as far as it goes: the row is not policy research and its range (0.02 to 5) differs from the policy fact's (0.02 to 3). But the row's explainer is almost word for word the explainer of the shared fact @catastrophe.capabilities_per_dollar_safety_evals ("Tests and audits of model behaviour help developers fix product failures ... most of the work only reports, so the push is small"; 0.5, 0.05 to 8), which eight other eval and audit models read. So the row is a template row replaced by a typed number: the wrong fact was waived, the right one was not read. | Read @catastrophe.capabilities_per_dollar_safety_evals in capabilities_dollars_per_dollar (or, if this work really pushes less than behaviour testing, say in the explainer why and keep the waiver pointed at that fact); remove the policy-fact waiver, rerun preflight. | 0.3 becomes 0.5 (range 0.05 to 8): the capabilities harm rises, the result falls. |

## Checks
- Headline 0.926 equals round 9's: the commit changed only the waivers file for this model.
- Preflight: passes; remaining lines are non-blocking mediums (a pair with securebio-charityevals on the same row, same answer as #2; team_size_at_scale = 5 against ai-first-faster-grant-review-charityevals, a different idea's own team) and lows.
