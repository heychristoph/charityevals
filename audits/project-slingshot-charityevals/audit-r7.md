# Audit: project-slingshot-charityevals, round 7
Result: 0.1839 ced/$ = 0.0004879 years of healthy life per 1,000 dollars (range 0.000–0.004012, 22% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001225 (×0.3984). Verdict: pass.
Model-sha: d4e448ed46fc77f46904b5d94ae1044de65aa2e716515cbafbfd8c13cb8aec4c
Rules: 0.9.1
Scope: A scoped verification (round 7) after rule broiler-fulfilment-2026 (shared `sad_factors.commitment_fulfilment_broiler` 30% (15-50%) lowered to 20% (8-40%)). The model file is unchanged since round 6 (sha confirmed with `npx tsx scripts/audit-receipt.ts`; `git diff` shows no change to the model or write-up), so programmes, year, cost and reach are round 6's.
Preflight: pass (one low: generated/distributions.json is out of date, run `npx tsx scripts/summaries.ts`).
Previous round: round 6 (name-only re-stamp) had no highs or mediums; round 5 passed.

Checks:
- The headline move is the rule's: 0.0005404 to 0.0004879 (-9.7%) matches the rule log. The model reads the fact through `brl_implementation_adj` (formula `@sad_factors.commitment_fulfilment_broiler`, no retyped number), so the move is only the broiler branch (about a quarter of the total) falling by a third.
- Nothing else changed: `git diff` touches no file of this model (model JSON and write-up both unchanged); the other changed rows are downstream of `brl_implementation_adj` (`brl_total_adj`, `brl_outcome`, `branch_sads` and what reads them).
- Old shared figure in prose: the write-up has none (it says "pledges are kept at the site's shared rate"). The model has one, finding 1.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | routes[0] (chicken pledges), `note` | The quick estimate still multiplies by the old shared figure, "× 30% kept". | Model line 195: "× 3% more pledged × 30% kept × 0.64 SADs"; shared figure is now 20%. | In that note change "× 30% kept" to "× 20% kept" and "about a quarter of the total" to "about a sixth of the total"; set that route's `share` to 0.16 and the write-up's "How the impact would happen" table row (24%) to 16%. | None (note text and rough route share; no row reads them). Lows are the builder's and do not reopen a round. |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source changed in this model. The shared fact's new source is the rule's, not checked here. |

## Drivers
Unchanged from round 6 (top of the tornado: diet_changer_share, missing_data_discount, diet_meals_per_changer, @welfare_ranges.fish_vs_chicken, daly_per_sad; all judgments). The fulfilment rate (shared fact, judgment) is not in the top 10.

Re-stamped (8 Dec 2026), rule broiler-fulfilment-2026: wording: explainers and route note quote the lowered shared broiler fulfilment rate (rule broiler-fulfilment-2026). Mechanical: headline 0.0005404 → 0.0004879 (−9.7%), 18 rows changed, against e1305230.
