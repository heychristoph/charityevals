# Audit: consultants-for-impact-charityevals, round 4
Result: 0.05296 uov/$ = 1.037 years of healthy life per 1,000 dollars (range 0.1385–5.686, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.6664 (×1.556). Verdict: pass.
Model-sha: 6157050966691e638c234f93d7855d92b01a2f7ae2cf4d397daa20d982852876
Rules: 0.8.0
Scope: unchanged from rounds 1 to 3. One chain for the whole project to the 57 transitions of 2025, set against 2024's spending (in 2025 prices) and 2025's, blended by the advice lag. No programme is missing.
Preflight: pass. The only line is a low: generated/distributions.json is stale, which is expected. The round-3 `peer-mention` medium is gone.
Previous round: r3 (0 high, 1 medium, 2 low). All three findings are resolved. No number changed: the result, range and tornado are the same as round 3's.

Round-3 findings, one line each:
- R3-1 (medium, the write-up names another charity's model): **resolved.** The "How this model was checked" paragraph now says "and fixes to labels and explanations that did not describe this charity". Preflight no longer flags it.
- R3-2 (low, releases_2024's reason for the high end): **resolved.** The explainer now says "up to $450,000 if restricted gifts beyond Open Philanthropy's grants were spent and not seen in these figures". This matches the source note and no longer overlaps with spend_outside_releases_share.
- R3-3 (low, the next-dollar note's wording): **resolved.** The note now says "0.6 is kept, a little below that", which no longer says 0.6 is inside 0.65–0.7. The reason it gives is weak (finding 1).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | @next_dollar.consultants_for_impact (note) | The new last sentence repeats "2023 spending, which isn't published" from the clause before it. It also gives that uncertainty as the reason for a best guess below the computed range. Uncertainty widens a range; it doesn't lower a best guess. The note's real reason for going lower is already earlier in it: the plan to reach "thousands more" means wider campaigns to consultants less ready to move. | facts/next_dollar.json `consultants_for_impact`, the note's last sentence. | End the note with "…; 0.6 is kept, a little below that, because reaching 'thousands more' means wider campaigns to consultants less ready to move." | none |

## Sources checked
None. No number changed this round, and no new source was cited.

## Drivers
The drivers are unchanged from round 3: `mobiliser_share` (0.144–5.05), `missing_data_discount` (0.175–2.49), `career_forgone_pay` (0.26–2.33), the shared career defaults (0.35–2.07 and 0.44–1.89), and `@next_dollar.consultants_for_impact` (0.52–2.07). The best improvement is still a published split of the transitions by cause, or the counterfactual survey.

The sanity check, as the page shows it: 1.04 years per $1,000, range 0.14–5.7, never at or below zero. Nothing would look odd to a donor, and no high or medium finding is open.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline 1.038 → 1.029 (−0.88%), 10 rows changed, against the tree before the rule.
