# Audit: consultants-for-impact-charityevals, round 3
Result: 0.05296 uov/$ = 1.037 years of healthy life per 1,000 dollars (range 0.1385–5.686, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.6664 (×1.556). Verdict: fix needed.
Model-sha: db12c6446245ac5ab8ef9f17b4be2a1705862e5dedb89b7e6798de7298caa016
Rules: 0.8.0
Scope: unchanged from rounds 1 and 2. One chain for the whole project (career conversations, talent matching, workplace groups, outreach) to the 57 transitions of 2025, set against 2024's and 2025's spending blended by the advice lag. Cost = (0.5 × $351,314 × 147.642 / 143.857 + 0.5 × $924,328) × 1.05 ≈ $674,560. No programme is missing.
Preflight: pass (no blocking line). One medium lint line, new since round 2 (finding 1 below): `peer-mention write-up: names 80,000 Hours's model or result ("the 80,000 Hours model")`. Two lows: generated/distributions.json and generated/usage.json are stale, which is expected.
Previous round: r2 (0 high, 1 medium, 4 low). The one medium is resolved, and so are all four lows. One new medium came from the write-up's new "How this model was checked" section (finding 1).

Round-2 findings, one line each:
- R2-1 (medium, prices): **resolved.** total_expenses is now `(advice_lag_share * releases_2024 * @cpi.usa_2025 / @cpi.usa_2024 + (1 - advice_lag_share) * restricted_released_2025) * (1 + spend_outside_releases_share)`. It reads the shared index (ratio 1.0263), and its explainer says "in 2025 prices, by the US price index". The write-up's cost line says the same. The result went from 1.045 to 1.037 (−0.8%), as round 2 predicted.
- R2-2 (low, stale texts): **resolved.** The careers_changed explainer now sets the transitions against "2024's and 2025's spending blended by that lag (total_expenses)". The program_expenses label is now "Program expenses (all programs) behind the 2025 transitions (US$)".
- R2-3 (low, releases_2024 low end): **resolved.** The value is {351,314, 351,314, 450,000}, so the low end is now the arithmetic. The high end has a reason, but the reason overlaps with another row (finding 2).
- R2-4 (low, facts without explainers): **resolved.** `cfi_transitions_share_catastrophic` and `cfi_transitions_share_global_health` in facts/meta.json each have a one-sentence explainer that names the anchor and the range.
- R2-5 (low, lagged use ratio): **resolved.** The note on facts/next_dollar.json `consultants_for_impact` now says the lagged ratio is "about 0.65 to 0.7 of the average", with 0.6 kept. The sentence that keeps 0.6 is slightly wrong (finding 3).

Other changes checked:
- The INV-4 waiver in src/engine/normalization-waivers.json, `misleadingness-evaluations-charityevals catastrophe_relevant_share = @meta.cfi_transitions_share_catastrophic`, is a checked false positive. That row is our judgment {0.5, 0.75, 0.9} of the share of misleadingness work that bears on catastrophic risk. It shares 0.75 with the high end of this model's new fact only by coincidence.
- The write-up's driver spreads still match the tornado. The mobiliser's share moves the result from 0.144 to 5.05, and the write-up says "about 0.15 to 5.1". The missing-data discount runs 0.175–2.49, given as 0.18–2.5. Pay given up is ninefold (0.26–2.33). The next dollar is fourfold (0.52–2.07). The global health share is twofold (0.70–1.41). "About 1.04" in the audit-history paragraph matches the live 1.037.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | write-up, "How this model was checked" | The new audit-history paragraph names another charity's model: "fixes to text carried over from the 80,000 Hours model". Site text never names other charities' models or results, except to name an organisation as the source of a figure. Preflight flags this line as a medium (`peer-mention`). | Preflight output; writeups/consultants-for-impact-charityevals.md line 69. | Replace "and fixes to text carried over from the 80,000 Hours model" with "and fixes to labels and explanations that did not describe this charity". | none |
| 2 | low | presentation | releases_2024 (explainer and source note) | The two give different reasons for the $450,000 high end. The explainer says "if its sponsor met some of its costs from other funds", but that is what spend_outside_releases_share already covers ("any cost of the project that Rethink Priorities met from its own unrestricted money"). Read that way, the high end counts those costs twice. The source note gives the reason that does belong to this row: "small gifts not seen in these figures". The arithmetic counts only Open Philanthropy's grants as 2024 inflows, so any other restricted gift would raise 2024's releases. | Model rows releases_2024 and spend_outside_releases_share. | Change the explainer's clause to "up to $450,000 if it received restricted gifts in 2024 beyond Open Philanthropy's grants, which this arithmetic doesn't see". | none on the best guess; the range only (releases_2024 is outside the top 12 in the tornado) |
| 3 | low | presentation | @next_dollar.consultants_for_impact (note) | The note says "0.6 is kept as the best guess within that range", but that range is 0.65–0.7, and 0.6 is below it. | facts/next_dollar.json, the note's last sentence. | Write "0.6 is kept, a little below that, because reaching 'thousands more' means wider campaigns to consultants less ready to move". | none |

## Sources checked
No changed number depends on a new source. The only new input is `@cpi.usa_2024` / `@cpi.usa_2025`, from the shared facts/cpi.json (143.857 and 147.642, as checked in round 2). releases_2024's best guess, $351,314, is the round-1 arithmetic, verified then. The high end is a judgment. No source was fetched this round.

## Drivers
The drivers are unchanged from round 2:
1. `mobiliser_share` (shared slider, judgment): 0.144–5.05.
2. `missing_data_discount` (shared slider): 0.175–2.49.
3. `career_forgone_pay` (own judgment, anchored as a mix): 0.26–2.33.
4. `@meta.career_counterfactual_share_default` (0.35–2.07) and `@meta.career_years_stayed_default` (0.44–1.89): shared defaults.
5. `@next_dollar.consultants_for_impact` (estimate): 0.52–2.07.

The model's own joint low–high is 0.100–4.66. As before, the best improvement would be a published split of the transitions by cause, or the counterfactual survey the CEO cites.

The sanity check, as the page shows it: 1.04 years per $1,000, range 0.14–5.7, never at or below zero. Nothing would look odd to a donor. Once finding 1 is fixed, nothing high or medium remains.
