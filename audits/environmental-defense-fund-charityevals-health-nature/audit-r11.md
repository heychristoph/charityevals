# Audit: environmental-defense-fund-charityevals-health-nature, round 11 (verification of rule reform-speedup)

Result: 0.0004602 years of healthy life per $1,000 (main 0.0003413, +35%: the move is the rule's, health_laws (5 -> 7 years)). Verdict: pass
Model-sha: f11cf888dc9abe763b18d08470de1668dbd42cfb4a6cec9cd7e1347681449270
Rules: 0.14.3
Scope: Scoped verification of rule reform-speedup (rules 0.14.2/0.14.3, docs/normalization.md 2.9). `git diff 95314ddc..HEAD` on the model and write-up: `years_protected` reads `@reform_speedup.health_laws` (one line); write-up not changed. The kind fits: EPA's soot and lead-pipe rules (98% of the result) are health laws; see low 1 for the two small branches. Not an import, so the evaluator-view check does not apply; `scripts/check.ts` passes (model valid). Preflight: blocking lines `gaps` and `shared-fact methane_share`, both also on main (neither row is in the diff).
Previous round: r10 (pass); no open high or medium to re-check, so this round checks the rule's change only.

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | low | kind | `protection_years` (farm emissions, 1.5% of the result), `fish_years` (fisheries, 0.1%) | Both read `years_protected` = health_laws, but a farm-emissions rule is climate policy (4) and fisheries reforms fit no listed kind (`other`, 5). Under 2% of the result. | `protection_years` reads `@reform_speedup.climate_policy`, `fish_years` `@reform_speedup.other`, with their own years rows. |
