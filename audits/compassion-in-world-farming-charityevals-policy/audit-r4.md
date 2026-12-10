# Audit: compassion-in-world-farming-charityevals-policy, round 4 (verification of rule reform-speedup)

Result: 0.002617 years of healthy life per $1,000 (main 0.001941, +35%: the move is the rule's, animal_laws (5 -> 7 years)). Verdict: pass
Model-sha: 8c14d14d95cf0ae43ae5b4b52c5d1e2472f62e10076a30169060b256889dac13
Rules: 0.15.1
Scope: Scoped verification of rule reform-speedup (rules 0.15.0/0.15.1, docs/normalization.md 2.9). `git diff 95314ddc..HEAD` on the model and write-up: `years_of_impact` reads `@reform_speedup.animal_laws`, explainer reworded; nothing else; write-up not changed. The kind fits: hen cage and sow crate bans (England, EU) are animal laws. Not an import, so the evaluator-view check does not apply; `scripts/check.ts` passes (model valid). Preflight: passes, no blocking line.
Previous round: r3 (pass); no open high or medium to re-check, so this round checks the rule's change only.

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | low | text | write-up line 11 | "for the years a won law counts (the site's one figure)": the figure is now the animal-law one (7 years, 2 to 15). | Say "the animal-law years (@reform_speedup.animal_laws)". |

Re-stamped (10 Dec 2026): England cage-ban attribution now reads the shared england_cage_ban pool in facts/coalition_credit.json (same values as the typed judgments it replaces); headline unchanged. Mechanical: headline unchanged, against 8b6a06ab.
