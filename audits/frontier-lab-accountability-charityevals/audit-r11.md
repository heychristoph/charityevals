# Audit: frontier-lab-accountability-charityevals, round 11 (scoped verification)
Result: 0.9184 years of healthy life per $1,000 (down from round 10's 0.926, as the builder reported; `npx tsx scripts/audit-model.ts frontier-lab-accountability-charityevals` prints it).
Verdict: pass (0 high, 0 medium)
Model-sha: 2326645f9dccee9396db1eac9fa22b686f1069b1e3dcda90360aa3a5cc222d1f
Rules: 0.16.0
Scope: round 10's medium (capabilities_dollars_per_dollar typed 0.3) and the builder's fix (commit 462bb197); headline; stale typed figures; preflight; any new high or medium.
Previous round: round 10 (Verdict: fail).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | resolved | one consistent way | capabilities_dollars_per_dollar | Round 10 #2: the row now has formula @catastrophe.capabilities_per_dollar_safety_evals (0.5, 0.05 to 8, judgment, NickLaing 2026) and no typed value; its explainer names the fact and the work (rating or reviewing laboratories' practices helps fix product failures, a small push). Fits: same kind of work as the tests and audits the fact describes. The two policy-fact and pair waivers for this model are removed from src/engine/normalization-waivers.json. | none | none |

## Checks
- The commit changed only this row in the model and removed the waivers; nothing else in the model changed.
- Headline 0.9184 matches the audit-model output.
- No stale typed figure: no old headline (0.926 or its rounding) appears in the model text or writeups/frontier-lab-accountability-charityevals.md; the write-up reads the row by {{row:capabilities_dollars_per_dollar}}; no typed 0.3 or 0.02 to 5 tied to this row remains.
- Preflight: passes (no blocking line). Remaining: lows (a stale MIRI pair waiver, generated files to refresh with scripts/summaries.ts, a simulation note on the new fact); the non-blocking medium team_size_at_scale pair with ai-first-faster-grant-review-charityevals is unchanged from round 10 (a different idea's own team) and not caused by this change.

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, 1 row changed, against 462bb197.
