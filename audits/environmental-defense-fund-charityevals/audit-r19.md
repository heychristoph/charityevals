# Audit: environmental-defense-fund-charityevals, round 19 (re-verification of rule reform-speedup)
Result: 0.0009228 years of healthy life per $1,000 (unchanged). Verdict: pass.
Model-sha: 237ad2b0862ade08ddc00818b64328958669265fe9e4f5eb9dd3c95f73cef83d
Rules: 0.14.3
Scope: re-verification of the reform-speedup fixes (`git diff 8014f440..HEAD` on the model, write-up and scripts/beneficiary-countries.ts). Not an import. Write-up line 15 reads the years from {{row:years_of_impact}} (climate_policy 4, 1 to 10); summary and write-up opening use {{row:tco2e_per_donor_dollar}} (exists). Preflight: only `gaps`, also on main.
Previous round: r18 (fail): its medium and low are resolved.

| Severity | Finding | Fix |
|---|---|---|
| low | Summary: 'the shared years a won reform counts'. | Write 'the years a won climate policy counts'. |
