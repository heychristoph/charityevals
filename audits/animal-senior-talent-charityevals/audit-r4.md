# Audit: animal-senior-talent-charityevals, round 4 (scoped verification of round 3's fixes and the shared I11 changes)
Result: 3.367e-5 uov/$ = 6.595e-4 years of healthy life per 1,000 dollars (range 1.119e-4–0.003370, 0% of draws at or below zero, as audit-model prints them). generated/distributions.json is stale (not regenerated, as instructed); a scratch simulation of the current model with the current engine (`storedDistribution`, the summaries path, nothing written; /tmp/reaudit-animal-senior-talent-charityevals/page.ts) puts the page at about **5.23e-4** (best guess × 0.794), range 8.9e-5–2.68e-3. Cause median 0.001225 (×0.54). Verdict: **pass**.
Model-sha: c2fd4283ee2ccfe329edcb41adbc997dd2034961ffa72477a88e44c518758aba
Rules: 0.8.0
Scope: unchanged from round 3. An idea model (build-idea-cea I11, explore then pick) of AIM's "talent meta-charities" problem, with three candidate fellowships: industry operators (US and Europe), the Global South, and food and agriculture executives. One budget of $1.824M over five years. The exploration now reads `@new_charity.exploration_extra_cost_desk` ($30k). Desk is the right shared figure for a talent programme. The delay reads `@new_charity.exploration_delay` (0.25).
Preflight: pass. The only lines are lows: generated/distributions.json and usage.json are stale. audit-model reports one low (spread 1102×, and the summary says so). The story holds (`scripts/story.ts <id> --check`). `headlines.ts` gives 0.000659505, which matches the builder's stated 6.595e-4.
Previous round: M1 (medium) is **resolved** on the model side. Round 3 had no high finding.

## M1: what the figure shown is

- **The text.** The write-up's "The pick" now says the figure shown weights the versions as the best guesses rank them. It adds that the per-draw ranking "raises the average but not, under the site's current method, the figure shown". "Not the best version's value" is gone. The summary (model and write-up), the `pick_accuracy` explainer and the three `*_pick_weight` explainers say the same. None of them claims the page is the per-draw expected value. This matches idea-rows.md I11 and the shared `@new_charity.pick_accuracy` explainer. Whether the page should credit the exploration gain is the owner decision already raised; it is not re-raised here.
- **The size of the gain.** I re-measured it on the current model and engine, with the same seed and the default N. Per-draw ranking gives a simulated mean of 1.273 × the best guess. A scratch copy with the weights fixed at 0.7/0/0.3 gives 1.016×. So g = 1.25. "How this model was checked" says "about 1.2", which is fine.
- **The page level.** As round 3 found, the page is slightly lower with ranking than with fixed weights (5.23e-4 against 5.53e-4). The new text describes this correctly: ranking raises the average, not the figure shown.

## The fixes' new rows and the shared changes, checked

- **INV-12 stays exact.** `careers_net_effect` is 1 + shared backfire + side effects + `food_backfire_extra` × (w_food · n_food · cf_food · pay_food) / (careers_changed · cf · pay). Its denominator equals Σ w·n·cf·pay, so `careers_value` is exactly Σ w_b × b_careers_value. The numbers check: 75.897 = 0.7 × 81.687 + 0.3 × 62.386. The pick ranking reads each version's own `<b>_uov_if_picked`, and the food version's includes its extra backfire ✓.
- **Relative factors (round 3's low 2).** At the best guesses they reproduce the old values: 0.45, 0.55, 0.50 and 0.45 ✓. The `min(1, …)` clamps never bind inside the stated ranges; the most is 0.65 × 1.3 = 0.845 ✓. Their domains are positive multiples, and none is a point value on the path ✓.
- **`food_backfire_extra`.** It is signed, in the main chain, on the food version only. Its anchor is AAC's survey quote, which I fetched and which is verbatim. It is not double counted: the shared backfire's explainer no longer names the industry-capture risk ✓.
- **`failure_cost_share`.** It includes `exploration_extra_cost`: 0.5439 = (130k + 30k + 2 × 416k)/1.824M ✓.
- **Exploration cost and delay.** Both read the shared facts. `career_start_wait_years` no longer counts the three months, so the delay is counted once ✓.
- **montecarlo.ts.** The south version, ranked last at the best guesses, now has its inputs drawn. The page factor (0.794) is about what round 3 measured (0.79), so the change has no adverse effect.
- **Quick estimates in the text.** These all reproduce from the rows: industry 10 × 0.5 × 35k × 0.4 = 70; food 6 × 0.55 × 40k × 0.45 × 0.9 = 53.5; south 15 × 0.45 × 15k × 0.5 = 50.6; tech and finance 43; late-career 35 (25–100); search 40. One sub-figure does not reproduce (low 1).
- **Indian pay conversions.** At `fx.usd_per_inr_2025` (0.0114767), ₹16.75 lakh = $19.2k, ₹11.05 lakh = $12.7k and ₹22.55 lakh = $25.9k ✓.
- **Never-started lives and species shares.** Not applicable (a careers idea with no species step).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `gaps` "Versions considered…", route "high earners", write-up | The upper estimate for tech and finance, "up to about 76 at 45% kept and 35% caused", doesn't follow from the stated $60,000. 6 × 0.45 × $60k × 0.35 = 57; 76 needs about $80k of pay given up. | Arithmetic. | Write "up to about 76 at 45% kept, $80,000 given up and 35% caused" in the gap, the route note and the write-up. | none |
| 2 | low | source | write-up "Sources" | The list still has "US Bureau of Labor Statistics, Occupational Employment and Wages, May 2024 (read from a search summary; the page was not reachable…)". Nothing in the model cites it now, and the May 2023 food-manufacturing page and the May 2025 OOH pages replace it. Michael Page's Brazil guide is still "from a search summary, to check". | grep: no `oes/2024` in the model. | Drop the May 2024 BLS entry. Read Michael Page's Guia Salarial 2026 from the page or mark it as a search summary in the explainer only. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `food_backfire_extra` | https://forum-bots.effectivealtruism.org/posts/PSZwciNjojHFAvyLq/effective-animal-advocacy-bottlenecks-surveys | verified | "Finding mission-aligned people who are qualified and have the gravitas to sit at the table with corporate executives, and will also work within our salary bands" is very difficult. The "$25,000 or more" passage was also re-read; the gap's restatement is right. The main forum host returned 429. |
| `south_career_forgone_pay` | https://www.salary.com/research/in/nonprofit-executive-director-salary | verified | As of April 22, 2025: median ₹16,75,318; 25th percentile ₹11,04,985; 75th percentile ₹21,93,087. |
| `south_career_forgone_pay` | https://www.salary.com/research/in/operations-director-salary | verified | Median ₹22,55,432 (25th percentile ₹20,73,676). |
| `food_career_forgone_pay` | https://www.bls.gov/oes/2023/may/naics3_311000.htm | verified | WebFetch (fetch.sh gets 403): 11-3061, hourly median $60.20, mean $64.23, annual mean $133,610. |
| gap: tech and finance | https://www.bls.gov/ooh/management/financial-managers.htm, …/computer-and-information-systems-managers.htm | verified | WebFetch: $166,570 and $175,140, May 2025. |
| nearby work | https://www.ahimsafellowship.org/ | verified | "eight months" (spelled "eigth" on the page); PFA Public Policy Foundation; MFA India's CEO among the voices; HSI India staff among the fellows. |
| `exploration_extra_cost`, `exploration_delay`, `pick_accuracy` | facts/new_charity.json | shared | Reading shared facts is never a finding. |

## Drivers
Unchanged from round 3: `$mobiliser_share` 43% of the spread and `$missing_data_discount` 25% (both shared), then `$win_years_counted`, `$daly_per_sad` and `$discount_rate`, all shared. The first own inputs are the industry version's share caused, pay given up and fellows. All are judgments anchored on AAC's placements and ICAP ratios, Faunalytics and BLS pay. The relative factors tie the other versions to these anchors.

What would most improve the model: the owner's decision on crediting g (1.25 here), and an anchor for the share kept that is specific to senior placements.

Re-stamped (4 Dec 2026): Pick weights of three candidates from a unique rank, ties to the first listed (Codex review of PR 106); values at the defaults unchanged. Mechanical: headline unchanged, against HEAD.

Re-stamped (4 Dec 2026): Name-only change: the short name the Ideas page lists the idea by (at most 45 characters, main's rule), chosen to cover every version the model explores; no formula, value or other text changed. Mechanical: headline unchanged, against HEAD.
