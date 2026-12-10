# Audit: the-nature-conservancy-charityevals, round 9 (re-verification of rule reform-speedup)
Result: 2.693e-4 years of healthy life per 1,000 dollars (range 7.949e-5 - 0.001073, 0% at or below zero).
Verdict: pass
Model-sha: 08dc25ab90f7e6ff565dcf9a7055c32424547ecbd33542c01e53e43abc2380a5
Rules: 0.15.1
Scope: `git diff 8014f440..HEAD` on the model, the write-up and scripts/beneficiary-countries.ts (reform-speedup fixes). Text only: the summary and the write-up's two passages now give Para "over a third", PRANA "about a third", Chaco soy "about an eighth", Ecuador "about a sixteenth". Rows (credit zeroed in turn): Para 36.1%, PRANA 34.9%, Chaco 13.3%, Ecuador 6.2%; species 25.6% ("over a quarter"). Preflight at HEAD against main (95314ddc): identical, no blocking line main does not show.
Previous round (r8): medium 1 (stale): resolved. No new finding.

## Findings
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up, "The biggest swings" | "At 4 healthy years a species the result is about seven tenths of the default's; at 50,000, about 40 times it": the tornado gives 0.74 and 33 (0.73 and 35 on main). | species_existence_value 2.004e-4 / 0.008894 vs 2.693e-4 | "about three quarters ... about 30 times". | none |

## Sources checked
No sourced number changed.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main (#130-#132) into the reform-speedup branch: both sides' changes combined. Mechanical: headline 0.0002693 → 0.003677 (+1.3e+3%), 34 rows changed, against 7628e504.
