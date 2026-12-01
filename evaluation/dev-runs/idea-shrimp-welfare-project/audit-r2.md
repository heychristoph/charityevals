# Audit: shrimp-stunning-charityevals, round 2 (scoped verification)
Result: 0.1144 ced/$ = 1.006e-5 years of healthy life per 1,000 dollars (range 0.000–1.844e-4, 20% of draws at or below zero); cause median 5.345e-5 (×0.188). Verdict: pass.
Model-sha: not stamped (audit-receipt.ts not run under the run's machine rules).
Auditor: NOT independent (builder self-review; no subagent tool in this environment).
Preflight: scripts/check.ts: no problem for this model (the 15 portfolio lines are blind-run removals elsewhere).
Previous round:
- #1 (medium, delivery counted twice): resolved. `share_reached` and `animals_per_year` now count shrimp under the commitments; `implementation_adj` lists only delivery shortfalls (harvests run without a unit, skipped batches, failed stuns); write-up "How the model works" and "What drives the result" match. Value unchanged.
- #2 (medium, side effect): resolved. 5% (0–30%), explainer cites I1 and the stunning-only budget. Result 1.054e-5 → 1.006e-5.
- Lows: #4 fixed (source retitled); #3, #5, #6, #7 kept as listed (blind-run limits).
New high or medium introduced by the changes: none (labels and one judgment; no formula changed).
