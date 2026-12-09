# Audit: compassion-in-world-farming-charityevals-other, round 12 (re-verification of rule reform-speedup)
Result: 0.0000964 years of healthy life per $1,000 (r11: 0.0000964; unchanged, the fix in b4247927 touched only beneficiaries, their note, the scripts entry and the write-up). Verdict: pass.
Model-sha: 790c93c9f46229b4962c454ad99c1c8a307acd76d88e88910a6ddb4be79d80d4
Rules: 0.14.3
Scope: re-verification of `git show b4247927` against the r11 corrections: `beneficiaries` (world 0.65, ESP 0.12, GBR 0.15, GRC 0.04, TUR 0.03, ITA 0.01, sum 1.00) and `beneficiaries_note` (59/6/10/9/15: benchmark, END.IT and UN, octopus, fish, UK diet) in models/animal-welfare/compassion-in-world-farming-charityevals-other.json; the `compassion-in-world-farming-charityevals-other` entry in scripts/beneficiary-countries.ts (same values and note); writeups/compassion-in-world-farming-charityevals-other.md line 29 (order UK diet, octopus, corporate fish policies with the fish laws, END.IT and UN; "about three fifths" for the benchmark, which r11 allowed). All three match r11's values. The model-sha is the receipt script's output and matches r11's. The headline is carried from r11 because b4247927 changed no field the headline reads.
Previous round: r11 (fail, medium): resolved. The committed beneficiaries, note, scripts entry and write-up line 29 now carry the computed shares and country split.

| Severity | Finding | Fix |
|---|---|---|
| none | No open findings. Committed values match r11's corrected values in the model, scripts/beneficiary-countries.ts and write-up line 29. Line 29 names the fish branch as "the corporate fish policies (the fish laws are a small net harm)" rather than r11's exact phrase "the fish laws and corporate fish policies"; the order and content are as r11 specified, so this is not a finding. | none |
