# Audit: british-heart-foundation-charityevals, round 4 (scoped verification of the shared field-funding and world-burden figures)
Result: 2.924e-6 daly/$ = 0.002924 years of healthy life per 1,000 dollars (range 5.784e-4–0.01356, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.9356 (×0.0031). Verdict: pass.
Model-sha: 68f99672d59844a8675703dd3b74b312f4a93a135633b973f4ade9541135e89c
Rules: 0.5.1
Scope: only the rows changed in `git diff 6325a445 7913d1eb` (`research_attribution_share_shared`, `disease_dalys_per_year`, the write-up's research bullets), which follow finding 2 of american-heart-association-charityevals round 1. Not a re-audit.
Preflight: pass (lows: generated/distributions.json and usage.json out of date; prose low on a typed "0.3%" in the write-up's history).
Previous round: round 3 passed with lows only. Nothing from it is open at high or medium.

Result before 0.002983 (6325a445, re-run on a scratch copy), after 0.002924 (−2.0%). Page range before 5.826e-4–0.01513, after 5.784e-4–0.01356.

## Checked
- `research_attribution_share_shared` = `research_spend_gbp × @fx.usd_per_gbp_2025 / @cardiovascular_research.world_funding_usd` = 96.2M × 1.3175 / 26bn = 0.49%. It was a typed judgment of 0.5% (0.3%–0.8%) whose explainer worked out the same $127m over $26bn. Its range now comes from the fact's $17bn–$40bn, so 0.75%–0.32%. One consistent way: american-heart-association-charityevals uses the same formula, its research spend over the same fact. The numerators are on one basis: BHF's £96.2m is net awards (£91.9m) plus its own research staff and support (£4.3m), and the AHA's research functional expense is awards plus direct programme staff. Neither includes fundraising or general overhead, which `overhead_ratio` spreads in both. `research_attribution_share` is still × `$mobiliser_share`.
- The fact's range now matches its explainer (4% to 12% of $288bn plus $5-6bn), which fixes the old mismatch with BHF's typed range. The fact is 9th in the tornado (0.004145–0.002117), a judgment with its anchors named.
- `disease_dalys_per_year` reads `@death_ages.cvd_dalys_world` (436,235,460; 400M–470M), the figure and range typed before, so the result does not change.
- No other model reads these two facts. The relabelled `ohca_survivor_share_*` facts keep their values and aren't read by this model. They are read only by the AHA models and american-red-cross-charityevals-biomedical.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | summary; write-up "What drives the result" | The summary still types "(about 0.5%)" for the row, and the write-up types "$17bn to $40bn" for the fact's range. | Model summary; write-up line 64. | Use `{{row:research_attribution_share_shared}}` in the summary. For the range, render it from a reading row (as the AHA model's `world_research_funding`), or drop the figures. | none |
| 2 | low | presentation | write-up "How this model was checked" | The change of the field's figure (shared, −2%) isn't recorded. | Write-up. | Add one line: the share of the field now reads the shared field-funding figure (0.49%, $17bn–$40bn), and the world burden reads the shared GBD figure. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| research_spend_gbp | BHF Annual Report and Accounts 2025-26, p. 109 | unchanged (verified in earlier rounds) | "Research ... (96.2)". |
| @cardiovascular_research.world_funding_usd | shared fact (judgment) | consistent | Explainer and range agree. |
| @death_ages.cvd_dalys_world | ourworldindata.org burden-of-disease-by-cause | unreachable to scripts (OWID 403); same figure as before | 436,235,460; GBD's interval 401–465M. |

## Drivers
Unchanged: `$mobiliser_share`, `$missing_data_discount`, `@cardiovascular_research.share_burden_averted_per_research_year`, `$discount_rate`, `years_brought_forward`. The field's funding is now a shared judgment, 9th.

Re-stamped (28 Nov 2026): Value-preserving lows of the passing round fixed: model figures in the summary and write-up rendered as placeholders, and the audit history brought up to date. Mechanical: headline unchanged, against 7913d1eb.

Re-stamped (29 Nov 2026): years brought forward reads the shared @medical_research.years_brought_forward (same 2/5/15 judgment); no value changed. Mechanical: headline unchanged, against 1eb0f4ce.
