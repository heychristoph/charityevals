# Audit: insect-farming-lmics-charityevals, round 16 (verification of rule reform-speedup)

Result: 0.039 years of healthy life per $1,000 (check.ts, our view); the evaluator view is not touched (own model, no imports). Verdict: pass.
Verdict: pass
Model-sha: b25e79b0f38b2f4a18fb565ab7fd4e23de65fe6b097802b7c7ad3e5ce639933c
Rules: 0.15.1
Scope: `git diff 95314ddc..HEAD` on the model and write-up (only years_of_impact now read @reform_speedup.animal_laws; explainers reworded), kind fit, text quoting the years or the slider, preflight.
Previous round: round 15; its open findings are not re-opened (scoped).

## Checks
- Diff: only the rule's change; nothing else changed. Kind: subsidies and donor programmes not started: animal_laws is the nearest kind (a low: no kind covers farm-sector subsidy; the fix would be a new kind, not a change here).
- Preflight: no blocking line beyond those the untouched model rows already gave on main (gaps/routes lists, shared-fact lines, out-of-date simulation); none is from this rule.

No findings.

Re-stamped (18 Dec 2026): Four typed figures (a larva's wet mass, survival to harvest, fish per larva replaced, catch response) moved to facts/insect_farming.json and read from there, so the EU insect farming idea reads the same figures; values, ranges, sources and the result unchanged. Mechanical: headline unchanged, against HEAD.

Re-stamped (18 Dec 2026): The typed half in share_of_rearing_lived (the share of the rearing a larva that dies before harvest lives) now reads the shared fact insect_farming.dying_larva_share_of_rearing_lived (0.5, range 0.25 to 0.75), as the EU insect farming idea does; best guess and the result unchanged. Mechanical: headline unchanged, against HEAD.
