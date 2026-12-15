# Audit: economic-security-project-charityevals, round 7 (re-verification of coverage gap)

Result: 0.0009980 years of healthy life per $1,000 (was 0.0008483). Verdict: pass.
Model-sha: b1e2995d1d4bdb79f06e13f1968bdc1d8640204fd13dd054db447aeef69ec9f3
Rules: 0.19.7
Scope: Coverage re-audit, Dec 2026: the share of spending whose work the model credits, and the cost cut to the modelled work. Changed: rest of the shaping-markets line (anti-monopoly and public-option grants, AI convenings): left-out gap of 15% of spending and `program_spend` times `modelled_work_share` (0.85, 0.8 to 0.9), once; the write-up's "its cost still counted" removed. `git diff 31c33716` on the model and write-up. `scripts/check.ts economic-security-project-charityevals` passes. The headline moves by the factor the cost cut implies (1 / the modelled share).
Previous round: r6 (pass).

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | none | | | Gap entry is left-out, of spending, with share equal to the cost cut at the defaults; the cost is cut once; the branches' effects and dollars are not cut with it; no prose still says the left-out work counts nothing with its cost counted. | |
