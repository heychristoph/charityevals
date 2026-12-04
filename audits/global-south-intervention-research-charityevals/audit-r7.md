# Audit: global-south-intervention-research-charityevals, round 7
Result: 5.847e-5 uov/$ = 1.145e-3 years of healthy life per 1,000 dollars (range 2.399e-4–5.168e-3, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001225 (×0.93). Verdict: **pass**.
Model-sha: d33c7f883e11bfa2bfc22fb922256a8ee2ebec132bd6741ba818d53cb2a57f80
Rules: 0.8.0
Scope: A scoped verification (round 2 or later) of the fix for round 6's one medium (commit 2dbd9a51), on the strongest model because the fix touches every version's years of use, a top driver. It also checks whether that fix introduced a new high or medium. The idea's scope is unchanged from round 6: one five-year budget, three candidates (regions_, funders_, trials_) valued by the shared moved-money rows, and no accounts, as is right for an idea.
Preflight: pass (no blocking line). There are two lows: the stale generated/distributions.json and usage.json. Run `scripts/summaries.ts` when merging; it was not run here. headlines.ts: 0.00114508. audit-model: no lint or invariant line.
Previous round:
- r6 #1 (medium, after-year-five use an unranged point judgment hidden in the formula): **resolved.**
  - The fix adds `post_budget_use_share` (section reach, `judgment`, domain share, 0.5 with range 0.25–1). The explainer names the anchor round 6 asked for: foundational-animal-welfare-research's per-study count at 1, and the anchors' informed money including the charity presenting its results.
  - The after-year-five term of each `<b>_years_used_discounted` is now multiplied by `post_budget_use_share / 0.5`, which is the prescribed `2 * post_budget_use_share`.
  - At the best guess the headline is unchanged (1.145e-3). At the high end, the per-study count, it is 1.801e-3 (+57%). Both match round 6's scratch.
  - The row is 9th in the tornado (8.206e-4 – 1.801e-3). The simulation now draws it, and the page range moved to 2.399e-4–5.168e-3, exactly round 6's scratch prediction.
  - The three explainers and the write-up's "The money changed" now say that after the fifth year each study counts at {{row:post_budget_use_share}} of the per-study count, from a quarter to all of it, because the charity no longer presents it.

New problems from the fix: no high or medium.
- **Units and mechanics.** At the share's high end of 1, the after-term is 2s·(W − Y/2). That is the per-study total, so no study is counted beyond its own `$win_years_counted`. A negative W − Y/2 (`win_years_counted` at its low of 1) is clamped to 0 by `pvAnnuityDue`, so the multiplier cannot turn it into a negative.
- **Double counting and pick mechanics.** The share multiplies only the after-term, once per branch. The pick-weighted averages and the side-effect row are untouched.
- **Write-up numbers.** These come from live row tokens and need no change.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | `post_budget_use_share` | The cited source is the idea's own listing: Ambitious Impact's August 2026 post, quoting "frontier problems rather than fully-scoped solutions". The quote is verified on the page, but it says nothing about how much a study is used once its authors stop presenting it. The row's real anchors are in its explainer. | fetched https://ambitiousimpact.substack.com/p/aims-first-ever-dedicated-animal (status 200), quote present | Point `source` at the anchor the explainer names: the Animal Ask 5-year retrospective (forum.effectivealtruism.org/posts/hRxenYjXnGyhLzXEx), on its advising partners. Alternatively, mark the row a judgment with no source URL, following the model's other judgment rows. | none |
| 2 | low | presentation | `regions_`, `funders_` and `trials_years_counted` explainers | Each says "The use of its studies after the fifth year is counted in the next row". The next row is now `post_budget_use_share` (for regions), not `<b>_years_used_discounted`. | the row order after commit 2dbd9a51 | Write "is counted in `<b>_years_used_discounted`". | none |
| 3 | low | presentation | `<b>_years_used_discounted` explainers | "So this is the lower way to count the stock" no longer fits, because the share now spans up to the full per-study count. | the explainer text against the new row's range | Replace that sentence with "At the best guess this is the years' average share; `post_budget_use_share` ranges it from half that to the per-study count." | none |

Not re-opened: r6's lows #2 (stale `research_side_effects` explainer, still stale), #3 (unsized "a little" in gaps and the write-up) and #4 (beneficiaries convention). Those are the builder's to fix. The owner decisions (exploration gain on the page; the shifted-money prior) are not raised again.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `post_budget_use_share` | https://ambitiousimpact.substack.com/p/aims-first-ever-dedicated-animal | verified (quote), not the anchor | A judgment. The anchor (foundational's per-study count) is checked in r6. See finding 1. |
| everything else | as in r6 | unchanged | |

## Drivers
1. Shared: `mobiliser_share`, `missing_data_discount` and `win_years_counted`; `daly_per_sad` and `chicken_vs_person` through the live portfolio.
2. `gs_farm_animal_spending`: a judgment on Stray Dog Institute's verified $35.8M.
3. `trials_share_changed` and `trials_share_informed_home`: judgments.
4. `post_budget_use_share`: a judgment, now ranged and visible (9th).
5. `@new_charity.fixed_costs_at_scale`: a shared estimate.

What would most improve the model: Stray Dog Institute's 2026 survey for the size of the pool.

Re-stamped (4 Dec 2026): Pick weights of three candidates from a unique rank, ties to the first listed (Codex review of PR 106); values at the defaults unchanged. Mechanical: headline unchanged, against HEAD.

Re-stamped (4 Dec 2026): Name-only change: the short name the Ideas page lists the idea by (at most 45 characters, main's rule), chosen to cover every version the model explores; no formula, value or other text changed. Mechanical: headline unchanged, against HEAD.
