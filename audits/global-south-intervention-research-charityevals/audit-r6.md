# Audit: global-south-intervention-research-charityevals, round 6
Result: 5.847e-5 uov/$ = 1.145e-3 years of healthy life per 1,000 dollars at the best guesses. The page's range, as audit-model prints it, is 2.431e-4–4.772e-3, with 0% of draws at or below zero. audit-model's `storedDistribution` re-simulates with the current src/engine/montecarlo.ts, so this range is fresh. The stale generated/distributions.json, which preflight flags as a low, is not read here. A scratch `simulate` (3,000 draws, nothing written) gives a mean of 1.90e-3, 1.66× the figure. Cause median 0.001225 (×0.93). Verdict: **fix needed** (1 medium).
Model-sha: 499eeab39dda74db4cd6c3df712bb3d1b8590d1990e6ff5401a901639d205d32
Rules: 0.8.0
Scope: A scoped verification (round 2 or later) of the fixes for round 5's high and medium, on the strongest model because the fix touched every branch's years of use (a top driver). It also checks for new problems those fixes or the shared I11 changes introduced. The idea model's scope is unchanged: one five-year budget of $1.824M, with the exploration at `@new_charity.exploration_extra_cost_desk` ($30k). There are three candidates (regions_, funders_, trials_) valued by the shared moved-money rows. No accounts, as is right for an idea.
Preflight: pass (no blocking line). Its two lows are the stale generated/distributions.json and usage.json; run `scripts/summaries.ts` when merging. audit-model: no lint finding, no invariant breach, only the existing low on spread. `npx vitest run src/engine/normalization.test.ts`: 103/103 pass, so the waivers still hold. headlines.ts: 0.00114508.
Previous round:
- r5 #1 (high, studies' use cut at the end of year five): **resolved.** Each `<b>_years_used_discounted` is now the formula round 5 prescribed, guarded with `if(<b>_years_used > 0, …, 0)`. The discounted years are regions 5.542, funders 5.685 and trials 4.956, as computed in round 5, and the headline is ×2.27. The "Use after the fifth year" gap is gone. The explainers, route note, labels and write-up are updated. The builder's check against foundational-animal-welfare-research holds: its `studies_reported_share` also credits no study reported after year five (I1). The fix introduces one new medium (#1 below).
- r5 #2 (medium, the simulation never drew the candidate ranked last): **resolved centrally** (commit 0d116b49). `plan()` adds the drivers of a copy with every `*_pick_weight` at 1/n, and a test exists in montecarlo.test.ts. Checked in a scratch `sampleDraws`: 29 inputs are now drawn, against 23 before. They include every funders_ input (the funders version is the one now ranked last at the best guesses), `@new_charity.exploration_extra_cost_desk`, `@new_charity.exploration_delay` and `@new_charity.pick_accuracy`.

Shared I11 changes, checked on this model with no finding:
- `exploration_extra_cost` reads `@new_charity.exploration_extra_cost_desk`. Desk is right: the candidates are research programmes.
- `exploration_delay` reads `@new_charity.exploration_delay`. It is added once to each branch's wait, and each branch's own wait counts from the pick.
- `failure_cost_share` includes `exploration_extra_cost` (0.5439).
- The pick weights are I11's three-branch form. At the best guesses they are trials 0.7, regions 0.3 and funders 0. `informed_money`, `evidence_adj` and `counterfactual_adj` are pick-weighted averages, never sums.
- No text calls the figure the per-draw expected value. The summary, the write-up's Summary and "The pick", and the explainers for `pick_accuracy` and `informed_money` all say the figure weights the candidates as the best guesses rank them and that the simulation ranks them again in each draw.

The write-up's numbers, checked in scratch variants (3,000 draws, mean in years per $1,000):

| Variant | Figure | Simulated mean |
|---|---|---|
| Model as built | 1.145e-3 | 1.896e-3 |
| Oracle (pick_accuracy 1) | 1.238e-3 | 2.276e-3 |
| Coin toss (0.5) | 1.083e-3 | 1.672e-3 |
| Trials only | 1.238e-3 | 1.412e-3 |
| Regions only | 9.28e-4 | 1.200e-3 |
| Funders only | 9.25e-4 | 1.129e-3 |

So "about 1.4 times betting on randomised trials alone" (1.34) and "about 0.8 times the oracle's" (0.83) hold, and so does "exploring is worth more than betting on any one version". The run shares are verified too: trials 40%, regions 31% and funders 29% over 3,000 draws.

Other claims, all checked against the model:
- "About a third ahead": 6.32e-5 against 4.74e-5 uov/$.
- "Half a per cent behind": 0.27%.
- "Under 1% of the region's spending a year": $288k, $280k and $376k.
- The money drawn into the Global South is about 4%. Recomputed: raising funders' informed money by 15% makes funders the runner-up, a 3.5% gain.
- The beneficiaries arithmetic matches its note (for example BRA 0.6 × 0.1907 + 0.4 × 0.34 = 0.2505), and the OURS entry in scripts/beneficiary-countries.ts matches the model.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | normalization / sensitivity | `regions_`, `funders_` and `trials_years_used_discounted` (the after-year-five term); write-up "The money changed" | **After year five, studies count at half the per-study rule the text cites, and that half is an unranged point judgment.** Studies come out evenly from first use, so by the end of year five the stock is at twice the years' average share. Counted per study, each for `$win_years_counted` from its first use (I1/Convention 3, as foundational-animal-welfare-research counts each study), the after-year-five use is 2s·(W − Y/2). The model counts s·(W − Y/2). The explainer gives a reason: part of each anchor's use is the charity presenting its results, which the counted budget no longer pays for. That is a judgment worth up to +57% (the per-study count), but it is hidden in the formula with no row, no range and no anchor. So neither the tornado nor the simulation sees it. The write-up's "as in the site's other research ideas, each study counts for … years from its first use, so the studies then inform the same share as on average before" reads as the per-study rule, but the model counts half of that rule. | Scratch, the after-term ×2 (per study): headline 1.145e-3 → 1.801e-3 (+57%). Scratch with the row below (0.5, 0.25–1): headline unchanged; page range 2.399e-4–5.168e-3 (p95 +8%); 9th in the tornado (8.21e-4 – 1.80e-3). | Add `post_budget_use_share` (section reach, judgment, domain share, 0.5 with range 0.25–1). Its explainer should say: "each published study's use after year five, as a share of its use while the charity presented it; the anchors' informed money (Animal Ask's partner advice, Rethink Priorities' commissioned work) includes presenting; 1 = the per-study count of foundational-animal-welfare-research." Multiply each after-year-five term by `2 * post_budget_use_share`. In the three explainers and the write-up, say the stock after year five counts at about half the per-study count because the charity no longer presents it, with the row as the uncertainty. | headline 0 at 0.5; +57% at the per-study end; page p95 +8% |
| 2 | low | presentation | `research_side_effects` explainer | It still says "its findings' use after the fifth year isn't counted at all". That is stale since r5 #1. | the row's explainer against `<b>_years_used_discounted` | Replace it with "its studies' use after the fifth year is counted in each version's years of use (`<b>_years_used_discounted`)". | none |
| 3 | low | presentation | gaps and write-up "Studies first used after the fifth year" | "Would raise the result a little, the trials version most" is unsized. Studies started in each version's last lag before year five report after it. That is about 1.5/4.75 ≈ 30% of the field tests, 1.25/4.75 ≈ 25% of the embedded studies and 2.5/4.75 ≈ 50% of the trials bought. The rule's exclusion is right (I1, as in foundational's `studies_reported_share`), but "a little" understates it. | the three `<b>_years_until_first_use` against the years from the pick | Write: "about a quarter to a third of the field tests and about half of the trials the budget buys report after year five and, by I1, are not counted". | none |
| 4 | low | comparability | `beneficiaries`, `beneficiaries_note`, OURS entry | Three conventions are in use across the I11 models. This model splits by how often the simulation runs each version (0.3/0.3/0.4). Its reference model welfare-technology and juvenile-fish-welfare split by each version's share of the result at the defaults. insect-farming-lmics splits evenly. One way is needed. | the beneficiaries notes of the nine I11 models | Follow the reference model: share of the result at the defaults, trials 0.757 and regions 0.243 (0.7 × 6.32 against 0.3 × 4.74). Otherwise, if the owner prefers the run shares, apply them to every I11 model. | none on the headline (distance slider only) |

Not re-raised: whether the page should show the exploration gain (an owner decision already raised), and r5 #8 (the shifted-money prior, shared 2.8, owner).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `regions_share_informed`, `funders_share_informed` (r5 #4 citation) | https://rethinkpriorities.org/wp-content/uploads/2025/11/Rethink-Priorities-2025-Results-2026-Plans-and-Funding-Needs.pdf | verified | p. 29, "Achievements in 2025": "Enabled major funders to more confidently deploy almost $10 million in grants toward EU farmed animal welfare advocacy". |
| `<b>_years_used_discounted` (r5 #1) | foundational-animal-welfare-research-charityevals `studies_reported_share`, `discounted_years`; build-idea-cea I1 | verified | Each study counts `$win_years_counted` from its use; studies reported after year five are not credited. |
| shared exploration facts | facts/new_charity.json `exploration_extra_cost_desk` (30k, 10k–80k), `exploration_delay` (0.25, 0.1–0.75), `pick_accuracy` (0.7, 0.5–0.9) | read, not this model's to source | |
| `funders_share_of_spending`, `gs_farm_animal_spending`, Animal Ask anchors | as in r5 | verified in r5, unchanged | |

## Drivers
1. Shared: `mobiliser_share`, `missing_data_discount` and `win_years_counted`, which now also sets every version's years of use after year five. `daly_per_sad` and `chicken_vs_person` enter through the portfolio read live.
2. `gs_farm_animal_spending`: a judgment on a verified anchor.
3. `trials_share_changed` and `trials_share_informed_home`: judgments (trials now lead at the best guesses).
4. The after-year-five use share: implicit at half the per-study count (finding 1).
5. `@new_charity.fixed_costs_at_scale`: a shared estimate.

What would most improve the model: make the after-year-five share an explicit ranged row (finding 1). After that, Stray Dog Institute's 2026 survey for the size of the pool.
