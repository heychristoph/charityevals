# Audit: independent-ai-auditors-charityevals, round 10 (scoped verification)
Result: 1.348 (before the rule: 1.758) years of healthy life per $1,000; equals the "after" figure in inventory/rule-changes/no-staff-alumni.md (`npx tsx scripts/audit-model.ts independent-ai-auditors-charityevals` prints it).
Verdict: pass
Model-sha: d2610a4af823a70352944f2cf3dace53a4920083df375f8398b90be45e2eb4e9
Rules: 0.16.0
Scope: the round 9 highs and mediums and the builder's fix commit 335485b3 (leftover route wording), plus any new high or medium; preflight rerun. No source or scope re-audit.
Previous round: round 9 (Verdict: fail).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| - | none | | | No open high or medium. | | |

## Checks
- Round 9 mediums resolved: the gap is renamed to the route's name, and the write-up's "What isn't modelled" now says not counted. Low note: a model explainer still says staff who go on to other jobs are something "no model of the family counts yet"; say "counts" without "yet".
- Fix commit 335485b3 changed text and metadata only (gap names, table cells, wording, typed Long-run figure); no value or formula changed, and the headline equals the inventory's "after".
- Scan of the model and write-up for the charity's own staff alumni described as counted or capped: none left (participants of its own programmes, where mentioned, still count).
- Preflight: passes (no blocking problem).

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, 1 row changed, against 335485b3.
