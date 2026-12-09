# Audit: cancer-research-uk-charityevals, round 10 (re-verification of rule reform-speedup)
Result: 0.0008856 years of healthy life per $1,000 (unchanged). Verdict: pass.
Model-sha: 9b026aa7bb7a405d9a392e5645514daebc52f9c1394fd1ccaf585fb3e56b17f3
Rules: 0.14.3
Scope: re-verification of the reform-speedup fixes (`git diff 8014f440..HEAD` on the model, write-up and scripts/beneficiary-countries.ts). Not an import. Summary and beneficiaries from the rows (credited illness plus credited units of value at 51.06 per DALY): research 27%, policy 63%, information 10%; policy per pound over research per pound 78, so 'about eighty times' holds. beneficiaries world 0.27 / GBR 0.73 and the note match the model JSON and scripts/beneficiary-countries.ts. Preflight: `gaps` and shared-fact lines, both also on main.
Previous round: r9 (fail): its medium (stale 'twenty times', beneficiaries 57/43) is resolved.

| Severity | Finding | Fix |
|---|---|---|
| none open | | |
