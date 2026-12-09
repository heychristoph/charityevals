# Audit: compassion-in-world-farming-charityevals-other, round 10 (re-verification of rule reform-speedup)
Result: 0.0000964 years of healthy life per $1,000 (r9: 0.000131; the move is the per-branch kinds). Verdict: fail.
Model-sha: 790c93c9f46229b4962c454ad99c1c8a307acd76d88e88910a6ddb4be79d80d4
Rules: 0.14.3
Scope: re-verification of the reform-speedup fixes (`git diff 8014f440..HEAD` on the model, write-up and scripts/beneficiary-countries.ts). Not an import. Kinds per branch are right and complete: fish laws and octopus ban read years_of_impact (animal_laws 7); corporate fish policies and the benchmark's broilers and hens years_pledges (5, discounted 4.63); UK diet work years_diet_companies (institutional_food 4, 3.78); END.IT and UN years_un (social_policy 5, 4.63); meals_credited reads the diet and UN rows; no bare discounted_years in a pledge, diet or UN row; explainers reworded. Preflight passes. The result composition the fix moved is not updated (finding 1).
Previous round: r9 (fail): its medium (wrong kind) and low (one-figure text) are resolved; line 48's history sentence keeps one past-tense mention, fine.

| Severity | Finding | Fix |
|---|---|---|
| medium | beneficiaries (and note) and write-up line 29 quote the old composition. From the rows (zeroing each branch, chicken-equivalent days): benchmark about 52% (note: 60%), octopus 16% (11%), fish 11% (16%), UK diet 15% (10%), END.IT and UN 6% (3%); the paragraph lists them as 'UK diet, octopus, END.IT and UN, fish', which is now octopus, UK diet, fish, END.IT and UN. The 'about a seventh' for climate and health holds (15%). | Re-run the shares and set `beneficiaries` in the model and scripts/beneficiary-countries.ts to about world 0.58, ESP 0.18, GBR 0.15, GRC 0.05, TUR 0.03, ITA 0.01 (check by the same split), the note to 52/6/16/11/15, 'more than half' to 'about half', and the order in write-up line 29. |
| low | Write-up line 11: 'for the same years a won change counts after a wait' in the diet sentence. | Write 'for the years that kind of change counts'. |
