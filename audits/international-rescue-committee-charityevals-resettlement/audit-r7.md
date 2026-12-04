# Audit: international-rescue-committee-charityevals-resettlement, round 7 (scoped verification)

Result: 0.0005241 years of healthy life per $1,000 (range 2.452e-4 – 0.001219, as audit-model prints it); headline 0.000437 → 0.0005241 (+20%), matching the inventory. Verdict: **pass** (0 high, 0 medium, 3 low).
Model-sha: 2410b26d4cd2e233b341fe8799635dd9c420c8fec5941046f4f7ef347cc85b42
Rules: 0.8.1
Scope: rule double-counting-2026-12 (6427708d, docs/normalization.md 4 December 2026: 2.10, 2.12, 2.24; build-cea templates Convention 5). Rows changed: svc_evidence_adj (judgment 0.7 → formula 1).
Previous round: round 6 passed (no open high or medium).

## Checks

- **Only the rule's change.** One evidence row changed; svc_total_adj, svc_uov, svc_dalys_from_uov and the headline are derived.
- **Reason was "no trial of the IRC's services".** The remark that studies of US agencies show early employment varying with agency and local labour markets is context for why no controlled effect exists, not a named study whose validity is doubted: acceptable (low).
- **Headline** matches the inventory (0.0005241).
- **Preflight.** The only blockers are the `gaps` list and (low) the out-of-date simulation; the model has no `gaps` field at 6427708d~1 either, so it is pre-existing, not this change's. audit-model exits with no high finding from the change.
