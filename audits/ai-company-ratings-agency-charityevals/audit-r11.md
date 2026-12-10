# Audit: ai-company-ratings-agency-charityevals, round 11 (scoped verification)
Result: 0.1394 years of healthy life per $1,000 (down from round 10's 0.1469, as the builder reported; `npx tsx scripts/audit-model.ts ai-company-ratings-agency-charityevals` prints it).
Verdict: pass (0 high, 0 medium)
Model-sha: 74ee3d237e3d60f10a04c405b4e724cb7162631ebd1e0e7aa7bcbc6a7df55c5d
Rules: 0.16.0
Scope: round 10's medium (capabilities_dollars_per_dollar typed 0.3) and the builder's fix (commit 462bb197); headline; stale typed figures; preflight; any new high or medium.
Previous round: round 10 (Verdict: fail).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | resolved | one consistent way | capabilities_dollars_per_dollar | Round 10 #2: the row now has formula @catastrophe.capabilities_per_dollar_safety_evals (0.5, 0.05 to 8, judgment, NickLaing 2026) and no typed value; its explainer names the fact and the work (rating or reviewing laboratories' practices helps fix product failures, a small push). Fits: same kind of work as the tests and audits the fact describes. The two policy-fact and pair waivers for this model are removed from src/engine/normalization-waivers.json. | none | none |

## Checks
- The commit changed only this row in the model and removed the waivers; nothing else in the model changed.
- Headline 0.1394 matches the audit-model output.
- No stale typed figure: no old headline (0.1469 or its rounding) appears in the model text or writeups/ai-company-ratings-agency-charityevals.md; the write-up reads the row by {{row:capabilities_dollars_per_dollar}}; no typed 0.3 or 0.02 to 5 tied to this row remains.
- Preflight: passes (no blocking line). Remaining: lows (a stale MIRI pair waiver, generated files to refresh with scripts/summaries.ts, a simulation note on the new fact).

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, 1 row changed, against 462bb197.
