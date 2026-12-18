# Audit: international-rescue-committee-charityevals-resettlement, round 7 (scoped verification)

Result: 0.0005241 years of healthy life per $1,000 (range 2.452e-4 – 0.001219, as audit-model prints it); headline 0.000437 → 0.0005241 (+20%), matching the inventory. Verdict: **pass** (0 high, 0 medium, 3 low).
Model-sha: 780d89f5bf621c841f1dfad8a381f203af7dd9563328c8c6ef12b5ddac286adf
Rules: 0.8.2
Scope: rule double-counting-2026-12 (6427708d, docs/normalization.md 4 December 2026: 2.10, 2.12, 2.24; build-cea templates Convention 5). Rows changed: svc_evidence_adj (judgment 0.7 → formula 1).
Previous round: round 6 passed (no open high or medium).

## Checks

- **Only the rule's change.** One evidence row changed; svc_total_adj, svc_uov, svc_dalys_from_uov and the headline are derived.
- **Reason was "no trial of the IRC's services".** The remark that studies of US agencies show early employment varying with agency and local labour markets is context for why no controlled effect exists, not a named study whose validity is doubted: acceptable (low).
- **Headline** matches the inventory (0.0005241).
- **Preflight.** The only blockers are the `gaps` list and (low) the out-of-date simulation; the model has no `gaps` field at 6427708d~1 either, so it is pre-existing, not this change's. audit-model exits with no high finding from the change.

Re-stamped (18 Dec 2026), rule freed-public-money: Funging's freed public money valued at its next use (docs/normalization.md 2.20): public_drawn_in_value, outside the adjustments. Mechanical: headline 0.0005564 → 0.0005877 (+5.6%), 6 rows changed, against HEAD.
