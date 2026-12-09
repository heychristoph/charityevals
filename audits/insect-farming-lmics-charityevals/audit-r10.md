# Audit: insect-farming-lmics-charityevals, round 10
Result: 4.863 ced/$ = 0.01290 years of healthy life per 1,000 dollars (range 0.000–0.1812, 21% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001145 (×11.3). Verdict: fix needed.
Model-sha: 559bdbcb121b7c7961f181a7cecd0cba364c8e511669fd7dcdc85d04e67e3ac5
Rules: 0.8.0
Scope: a scoped verification round (audit-cea "Round 2 and later") of an idea model: one new advocacy group that explores Kenya, China and Vietnam (shared field exploration cost $60k and delay 0.25 years) and works in the one it picks. Budget $1.726M over five years. At the best guesses each branch if picked is China 5.19, Vietnam 4.10, Kenya 3.69 ced/$; pick weights China 0.7, Vietnam 0.3, Kenya 0. Checked: round 9's highs and mediums and the builder's changes for them (commit b77805c5), the shared changes since (exploration cost and delay facts, `failure_cost_share`, the simulation drawing every candidate's inputs, pick wording; commits 25f85d67, 0d116b49) and the beneficiary-split commit f7417de9.
Preflight: pass (no blocking line). Lows only: the welfare-range swing, stale generated/distributions.json and usage.json (`summaries.ts` not run by auditors, per the brief; audit-model's range comes from a fresh `storedDistribution`).
Previous round: 1 (high, China branch premise and chance of winning): resolved. 2 (medium, China tonnage high end unverified): resolved. 3 (medium, exploration cost shared-fact pair): resolved.

Effects are each change alone at the point estimate (scratch script over `compute`/`headline`, in-memory overrides; nothing written to the repo).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | normalization | `beneficiaries` (scripts/beneficiary-countries.ts OURS entry) | The split stays KEN 0.34 / CHN 0.33 / VNM 0.33, "split evenly as the pick isn't known". docs/normalization.md ("Where each model's beneficiaries are") fills our builds' field from "stated countries and their branches' shares of the result", and commit f7417de9 (after round 9) moved this model's two closest siblings to that rule: welfare-technology (the I11 reference model) and juvenile-fish-welfare now read "by share of the result at the defaults: the candidates picked at the best guesses". Here Kenya carries no weight at the defaults (`ken_pick_weight` 0), yet holds a third of the beneficiaries. One consistent way breached. | normalization.md l. 1204–1215; f7417de9 diff of scripts/beneficiary-countries.ts; scratch: China 0.7 × 5.189 = 3.633, Vietnam 0.3 × 4.102 = 1.231 of 4.863 ced/$. | In scripts/beneficiary-countries.ts set `"insect-farming-lmics-charityevals": { b: { CHN: 0.75, VNM: 0.25 }, note: "Our idea model, by share of the result at the defaults: the candidates picked at the best guesses, China and Vietnam (Kenya a close third)." }` and run it. | none at the defaults (moves the figure only with `$home_country` on, for readers in Eastern Africa or East and South-eastern Asia) |
| 2 | low | presentation | write-up "Biggest uncertainties" | "If the chance of winning in China is below about 3% (its best guess is 4%), Vietnam comes first and Kenya second." At 3% China is still second (3.89 ced/$ against Kenya's 3.69); Vietnam passes China below about 3.2%, Kenya only below about 2.8%. | scratch: `chn_p_success` 0.03 → China 3.89, Vietnam 4.10, Kenya 3.69; 0.028 → China 3.63. | "Below about 3.2% Vietnam comes first; below about 2.8% Kenya passes China too." | none |
| 3 | low | presentation | write-up "The pick" | "…so China is picked {{row:pick_accuracy}} of the time and Vietnam the rest" reads as how often each is picked. Now that the simulation draws every candidate's inputs, each comes first in about a third of draws (2,000 draws of `sampleDraws`: Kenya 36%, Vietnam 34%, China 31%). The surrounding text is right that the figure shown weights by the best-guess ranking. | scratch simulation | "…so the figure shown weights China at {{row:pick_accuracy}} and Vietnam at the rest; across the simulation's draws each of the three comes first about a third of the time." | none |
| 4 | low | presentation | write-up "What drives the result" | Lists the chance the exploration picks the best candidate (0.5 → −4.5%, 0.9 → +4.5%) but not Vietnam's share slowed, #9 in the tornado (0.15 makes Vietnam first: 0.01257–0.0327). | audit-model tornado; scratch | Replace the pick-accuracy bullet with "how much smaller Vietnam's sector would be if the asks were won, which can put Vietnam first". | none |
| 5 | low | plausibility | audit-model "far-above" (11.3× the cause median) | Row found, as in round 9: the count of larvae (tens to hundreds of billions a year) under the shared BSF SADs and welfare range. Not a model error. Never in site text. | audit-model | none | — |
| 6 | low | generated | generated/distributions.json, usage.json | Stale (preflight). | preflight | Run `npx tsx scripts/summaries.ts` once fixes land (not by auditors). | none |

## Round 9 findings, checked

- **1 (high), resolved.** `chn_p_success` 0.04 (0.005–0.15), anchored on Arts. 5, 10, 16, 17 of the Overseas NGO Law, the MARA May 2025 target, the reference class and the safety frame; source now the CDB translation with an Art. 17 quote (verified). `chn_share_production_slowed` 0.005/0.03/0.06 with the ministry ask dropped, source now Xinhua (quote verified). `chn_years_until_effect` names the two-year rule. China is priced as the version that can legally run there (a Chinese research partner on safety standards for kitchen-waste larvae with city waste bureaus), stated consistently in the summary, write-up China bullet, routes table and gaps (ministry asks listed as left out with the reason). The "3.5×"/"outweighs" claims are gone. Result 0.02736 → 0.01290, as the builder reports and as I reproduce.
- **2 (medium), resolved.** High end 200,000 t as a ranged judgment with reason; "method not stated" and "the Vanke report repeats the same figure" in the explainer and the write-up.
- **3 (medium), resolved.** `exploration_extra_cost` reads `@new_charity.exploration_extra_cost_field` ($20k/$60k/$150k), the right fact for country candidates; it is in `total_expenses` and now in `failure_cost_share`.

## New rows and shared changes

- `exploration_delay` reads `@new_charity.exploration_delay` (0.1/0.25/0.75), added to every branch's wait (`*_wait_discount`). Correct per I11.
- Pick weights: the three-branch form of I11, on each branch's full result in ced. Unchanged and correct. The simulation now draws Kenya's inputs too (ranked last at the best guesses); 15 branch inputs drawn, Kenya's four among them.
- Outputs: `sads_fish`, `sads_black_soldier_fly`, `ced_from_uov` as in round 9; fish and people terms each about 0.1–0.15% of the result, as the write-up says ("under a hundredth").
- Pick wording: the model summary, `pick_accuracy`'s explainer and the write-up's Summary and "The pick" say the figure shown weights the candidates as the best guesses rank them and the simulation re-ranks per draw; none calls the figure the per-draw expected value. (Finding 3 is a wording low on one sentence.)
- Write-up numbers against the model: China about a quarter ahead of Vietnam (1.265×), all three within 1.5× (1.41×), 4% against Kenya's 25%, about one draw in five at zero, result 0.027 → 0.013: all match. The claim that within the ranges Vietnam or Kenya often comes first holds (69% of draws).
- No double counting introduced: the China branch's asks moved from national policy to city standards; the subsidy term remains Kenya-only; the dropped ministry ask is not counted elsewhere.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `chn_share_production_slowed`, `chn_growth_by_effect_years` | https://www.news.cn/fortune/20250504/a7f7115cfa524267b2a7719dbf51a0ff/c.html | verified | "昆虫蛋白饲料、动物源蛋白饲料等非粮饲料资源开发利用产能达1000万吨以上" |
| `chn_p_success`, `chn_years_until_effect` | https://chinadevelopmentbrief.org/reports/the-peoples-republic-of-chinas-law-on-the-management-of-the-activities-of-overseas-ngos-within-mainland-china/ | verified | Art. 17 "The duration of the temporary activities shall not be more than one year."; Art. 10(4) "at least two years outside of mainland China"; Art. 5 "political activities" |
| `chn_p_success` (safety frame) | https://china.huanqiu.com/article/9CaKrnKgDBt | verified | "限制调运、禁止餐厨剩余物喂猪等针对非洲猪瘟传播特点的特殊防控要求" |
| `vnm_wet_larvae_tonnes_per_year` | https://www.mekongcapital.com/?p=30806 (redirects to /our-investment/entobel-2/) | verified | "Dong Nai Plant: Operational since 2019, with a capacity of 1,000 MT of insect meal annually" |
| `gaps` (Indonesia) | https://www.eco-business.com/news/indonesias-fly-guy-finds-grubby-fix-for-jakartas-food-waste | verified | "takes in 5-6 tonnes of food waste per day and produces about 250 kilogrammes of dried larva" |
| IFC 46903, The Investor, Gonyn, fxbaogao | as in round 9 | verified in round 9 | unchanged |

## Drivers

1. `@welfare_ranges.black_soldier_fly_vs_chicken` (shared estimate; ×0.03–×15).
2. `@sad_factors.sads_per_farmed_bsf_larva` (shared judgment).
3. `mobiliser_share`, `win_years_counted`, `daly_per_sad`, `missing_data_discount` (shared sliders).
4. `chn_p_success` (judgment, now anchored on the law, MARA's target and a reference class) and `vnm_share_production_slowed` (judgment; its high end makes Vietnam first, ×2.5).
5. `chn_growth_by_effect_years`, `chn_share_production_slowed` (judgments).

What would most improve the model: a sourced count of Vietnam's larvae output and of how near capacity Entobel runs, since Vietnam is now within a quarter of China and its share slowed is the largest own swing after China's chance of winning.
