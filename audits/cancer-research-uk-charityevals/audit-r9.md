# Audit: cancer-research-uk-charityevals, round 9 (verification of rule reform-speedup)

Result: 0.0008858 years of healthy life per $1,000 (main 0.0007424, +19%: the move is the rule's, health_laws (5 -> 7 years), advocacy branch only). Verdict: fail
Model-sha: 089d6db03fa7dc1e1cd9767ef7955729259969d05e253dc5092c983a7b4f3f77
Rules: 0.14.3
Scope: Scoped verification of rule reform-speedup (rules 0.14.2/0.14.3, docs/normalization.md 2.9). `git diff 95314ddc..HEAD` on the model and write-up: `adv_years_of_impact` and two text mentions now read `@reform_speedup.health_laws`, explainer says "for this kind of reform"; nothing else; write-up not changed. The kind fits: the advocacy branch credits the smokefree-generation law (a health law); research and information read no reform years. Not an import, so the evaluator-view check does not apply; `scripts/check.ts` passes (model valid). Preflight: blocking lines `gaps` and `shared-fact share_burden_averted_per_research_year`, both also on main (neither row is in the diff).
Previous round: r8 (pass); no open high or medium to re-check, so this round checks the rule's change only.

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | medium | text (stale) | summary (and write-up if it repeats it); `beneficiaries`, `beneficiaries_note` | Summary says "per dollar the policy work does about twenty times as well as the research, but it is 3% of the spending". From the rows (credited illness plus credited units of value, per pound of the branch's spend: research 7.5e-7, policy 5.8e-5): about 78 times now, 58 times on main, so it was already off before this rule, which widens it (the advocacy branch is the only one reading the 7 years). The beneficiaries note says research 57% / UK 43% of the result; from the rows research is about 27%, policy about 63%, information about 10% (main: policy 52%). | Replace "about twenty times" with "about eighty times" (or drop the number); set `beneficiaries` to world 0.27 / GBR 0.73 and the note to "research (27% of the result at the defaults, spread by world population), UK tobacco policy and UK cancer information (73%)". |
