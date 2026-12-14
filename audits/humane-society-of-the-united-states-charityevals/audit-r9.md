# Audit: humane-society-of-the-united-states-charityevals, round 9 (re-verification of rule reform-speedup)

Result: 0.00034 years of healthy life per $1,000 (check.ts 3.359e-4; main 3.5e-4, the fur share 0.45 -> 0.36).
Verdict: pass
Model-sha: 13a3796106e8e417326999c21a19473b65dac8b55889a3c4191e744859c96860
Rules: 0.15.1
Scope: Re-verification of r8: `git diff 8014f440..HEAD` on the model (fur share and declawing explainer) and beneficiary-countries.ts (not this model's entry). Fur share best 0.36 recomputed: mean of 0.86^(4+t), t=0..6, = 0.364, so it matches the 7 years of animal_laws (range 0.25 to 0.7 kept); declawing text says 7 years and the 75% is stated as re-judged, unchanged. Composition quoted in the write-up still matches the rows (owners' life satisfaction 51%, animals' pain 31%, rabies and other deaths 18%; fur still the largest animal branch). Audit-model 0 findings; preflight: gaps and two shared-fact lines, all on main.
Previous round: r8 (fail: medium stale text); resolved.

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | low | stale text | write-up line 19 | 'then the neutering, the puppy-mill decline and the dog meat bans' lists the branches in the wrong order: pain days spared are dog meat 170k, neutering 125k, puppy mills 116k (fur 2,054k first; not changed by the fix). | Line 19: 'then the dog meat bans, the neutering and the puppy-mill decline'. |

Re-stamped (14 Dec 2026): source.url moved to the charity's page: this model now leads it (coverage rule, rules 0.19.6). Mechanical: headline unchanged, against origin/main.
