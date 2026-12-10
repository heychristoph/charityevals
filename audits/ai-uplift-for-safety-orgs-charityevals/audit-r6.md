# Audit: ai-uplift-for-safety-orgs-charityevals, round 6 (scoped verification of round 5)
Result: 1.690e-4 daly/$ = 0.169 years of healthy life per 1,000 dollars (range −0.058–2.886, 30% of draws at or below zero, as audit-model prints them: the page's). Verdict: pass.
Model-sha: e1381ad8618b48e6e9a562922a170fa70bdcaff71eb743504115d000ca7d9c71
Rules: 0.9.0
Scope: unchanged from round 5 (idea model: a vendor-neutral coaching programme for about 41 AI-safety organisations over five years, staggered uplift trial).
Preflight: passes (no blocking line). Two lows: `fb_share_working` swing past zero (by design), and the stored simulation is out of date (L1, carried).
Auditor: independent. Scoped to round 5's findings (0 high, 0 medium) and the one change since: `hazard_harm_share` best −0.05 to −0.06 with matching text.

Previous round: no open high or medium. Lows L1 and L2 stay the builder's.

The change:
- `hazard_harm_share` best is −0.06 (range −0.15 to 0 unchanged). Its explainer derives −5% (the FAR.AI anchor, the larger of the two anchors, since a breach would expose several organisations at once) plus about −1% for the measurement's records store, and now states "−6% (the −5% anchor plus the records store)". The value matches its reasoning.
- The catch-all note (line 188), the route-table note (line 340) and the write-up route table all say −6% and "down to −15%". No other place in the model or write-up still states −5% for this row (the other −5% hits are the unrelated "5%" misuse figure and the fb_share_working note).
- Effect on result: 0.1708 to 0.1690, −1.1%, as the change notes expect. The row feeds only the final formula's `(1 + … + hazard_harm_share)` factor, so there is no other path. The sign is unchanged. No shared fact was changed.

No new high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L1 | low | normalization | generated/distributions.json | Preflight reports the stored simulation as out of date (carried from round 5; the change also moved the result). | Preflight: "simulation is out of date". | Run `npx tsx scripts/summaries.ts` just before merging. | Range only. |
| L2 | low | presentation | `ai_misuse_spend_share` | Carried from round 5: the explainer halves twice in words and calls the 12% high end "somewhat above the field's share at its high end", but the shared high end is 15%. | Row explainer; facts/catastrophe.json. | Reword as in audit-r5 L2. | None. |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| hazard_harm_share | none (judgment) | n/a | Value, explainer, catch-all note, route note and write-up agree at −6%. |

## Drivers
Unchanged from round 5: `fb_share_working` (−0.062 to 0.500), `ai_catastrophe_chance`, the shared misuse cut per million, `mobiliser_share` and `win_years_counted`, then `fb_work_years`, `orgs_per_year`, `fb_evidence_adj`.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
