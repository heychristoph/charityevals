# Audit: fish-welfare-initiative-charityevals, round 2
Result: 0.3076 ced/$ = 0.001820 years of healthy life per 1,000 dollars (range 1.429e-4–0.01673, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001145 (×1.59). Verdict: pass.
Model-sha: b2a303d1a3eebf07851f396f1474e609473eacade5e6478afdb9cbf7faeb77d7
Rules: 0.15.3
Scope: unchanged from round 1 (the farm programme, calendar 2025, Form 990 line 4c plus its share of 4d, × overhead: $163,195). Round 2 is a scoped verification on the strongest model, because the fixes touched top drivers (days spared, the young share, the farmers' value) and added a branch.
Preflight: pass. One low line: generated distributions out of date (run `npx tsx scripts/summaries.ts`). audit-model: no lint finding.
Previous round: 1 high (uncounted episodes): resolved. 2 medium (counted_fish_value_vs_growout): resolved. 3 medium (young_fish_share): resolved. 4 medium (days_averted_per_fish): resolved. Lows 5–8 fixed; 9 needed nothing; 10 (learned-practice years) and 11 (giving routes) not done. Lows don't block.

Where the result comes from now: counted fish 69%, milder episodes 17% (fish 11%, farmers 6%), counted farmers 14% (mild_share_of_result 0.171, farmers_share_of_result 0.197). It moved from 0.001539 to 0.001820 (+18%). That is about what round 1 predicted from findings 1–4 together: +28% from days, −26% from value and young share, +10–25% from the uncounted episodes.

## Previous round, checked

| # | R1 severity | Row | Status | Check |
|---|---|---|---|---|
| 1 | high | mild_ branch | resolved | It is a modelled branch now, not a note. Its reach comes from the charity's own ratio. The full 2025 M&E report (fetched as text) says Figure 3 "divides the total instances counted by the total number of out-of-range measurements", so the denominator is every out-of-range reading, resolved or not. 5 readings per counted one × 0.82 back in range by day 3 (the trial) − the counted one ≈ 3.1, so best 3 is right. The branch reads the counted chain's adjustments (counterfactual 0.79, implementation 0.75, credit, missing data, the side effect), so the 17% that come back on their own are taken off once, as for the counted episodes. Fish per episode 0.8 × 89,000: Table 9 (Eluru's 138 ponds) × Table 7 densities × the report's pond sizes (grow-out 27 acres, breed-out 9) gives about 84,000–96,000 in an average pond, depending on the rearing and nursery pond sizes the text export lacks, so 0.8 is a little low (low finding 1). 1 day at severity 1 is the charity's Short class (≤3 days, recovery included) less the 2–3 days before the fix works. That is the same rule the counted branch uses (the algorithm's duration, less the fix lag and the recovery), and the shared per-day figure is defined on dawn oxygen below 3 mg/L, which is where these readings sit. Farmers' gain: justified, and not double counted. It uses the same chain, its own episodes, its own pond's fish (0.8 × 89,000) and value mix (0.45, the pond's ~44% grow-out), and 3% of the year's water losses per episode (a tenth of a severe one's 30%, about the ratio of the fish's SADs per episode, 1/15). implementation_adj appears once, inside the gain, as for the counted episodes, and the log step is taken per episode. Summed over the programme, the losses credited are (19 × 0.30 + 57 × 0.03) / 138 ponds ≈ 5% of a pond's yearly water losses, so no pond-year is credited with more than its losses. |
| 2 | medium | counted_fish_value_vs_growout | resolved | 0.25 (0.15–0.4). The arithmetic is 0.21 × 1 + 0.79 × 0.05. Table 2 (1,043,000 breed-out, 260,000 rearing, 352,000 grow-out) is verified in the full report, and the KVAFSU seed prices are as cited in round 1. The explainer's ₹115 for a grow-out carp matches crop_value_usd_per_fish ($1.32). |
| 3 | medium | young_fish_share | resolved | 0.6 (0.35–0.8) = 0.16 + 0.63 × 0.7, from Table 2. The brood-fish sentence is gone, and Table 7's densities are cited as juvenile stocking. |
| 4 | medium | days_averted_per_fish | resolved | 10 (4–20). It is anchored on the duration algorithm: 87% of fish Long, about 18 days at the class middles (0.87 × 20 + 0.13 × 8 ≈ 18.4), less about 3 days to the fix and about 5 of recovery. The explainer says why it follows the algorithm over the sheet's intuition-based classes, and it names WG-MUR1. The write-up and gaps were updated to 4–20. |

Low fixes checked: the per-day fact's note now reads 0.245 × 3/24 + 1.2/24 = 0.0806 ≈ 0.08 (value unchanged); the Nellore retraction is in `gaps` (share 0.03); the write-up wording (a)–(d) is fixed; the unit-cost evidence is in the explainer (59 farms added in 2025).

## New findings (round 2)

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | mild_fish_per_episode_vs_counted | The rows' own arithmetic gives about 84,000–96,000 fish in an average Eluru pond: grow-out 76 × 27 acres × 2,470 = 5.07M; breed-out 44 × 9 × 9,685 = 3.84M; rearing 12 × 2–3 acres × 48,447; nursery 6 × 1–3 acres × 148,916; over 138 ponds. That is 0.95–1.07 of a counted episode's 89,000, not "roughly 80,000" (0.8). | Full 2025 M&E report, Tables 7, 9 and "Farm Sizes" (Table 11 itself is not in the text export). | Read Table 11's rearing and nursery pond sizes and redo the sum. On these numbers, set best 0.95 (0.5–1.1). | +4% at 1.0 |
| 2 | low | sensitivity | mild_episodes_per_counted | The high of 5 is past what the ratio allows. With 5 out-of-range readings per counted one, at most 4 others exist, and only if all came back in range. Repeat follow-up readings of one unresolved episode (the report: "we follow-up until water quality improves") also sit in the denominator, which points below 3 (about 2.2–3.1). | M&E report, Follow-Ups section and Figure 3 caption. | Set the range to 1.5–4. Say in the explainer that repeat readings of unresolved episodes pull it down. | none at best (range only; −3% at 2.5) |
| 3 | low | presentation | mild_days_averted_per_fish | The explainer cites the trial's 17% back in range by day 3 as if it supports a short episode. But the trial covered every out-of-range reading (mostly these milder ones), and 83% of control readings were still out of range at day 3, so it argues for longer, not shorter. The best guess of 1 day rests on the charity's Short class, applied the same way as the counted branch. That is consistent, but the explainer should say so. | outcome-evaluation-results post; the counted branch's explainer. | Reword: "1 day, the charity's Short class (≤3 days, recovery included) less the 2–3 days before the fix works, as for the counted episodes; the trial's control farms (most readings still out of range on day 3) put the high end at 3." | none (1 → 2 would be +11%) |
| 4 | low | presentation | generated/ | The preflight low line says distributions are out of date. | preflight. | Run `npx tsx scripts/summaries.ts` before merging. | none |

No new high or medium. The mild branch adds 17% of the result. Its top swing (days spared 1 → 2) is +11%, and its other inputs ±3–6% each.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| mild_episodes_per_counted | https://docs.google.com/document/d/1au0G8GlTHVSMN9TeWhC-3dwpM82MnXDHUQDD5pzgaTQ (txt export) | verified | "On average, 20% of water quality improvements were counted as fishes helped"; Figure 3: "divides the total instances counted by the total number of out-of-range measurements"; corrective actions 100%, implemented 97% Jan–Sep (68% Oct–Dec, Table 1) |
| mild_fish_per_episode_vs_counted, mild_fish_value_vs_growout | same | verified (inputs) | Table 9: Eluru grow-out 76, breed-out 44, rearing 12, nursery 6 (138); Table 7 averages as quoted; "grow-out farms are ~27 acres on average in Eluru"; breed-out 9 acres. The sum gives about 0.95–1.07, not 0.8 (low 1) |
| counted_fish_value_vs_growout, young_fish_share | same | verified | Table 2: Breed-Out 10, 1,043,000; Rearing 3, 260,000; Grow-Out 11, 352,000; "We estimate to have helped 352,000 fishes on grow-out farms" |
| days_averted_per_fish | Impact Counting Process doc (1ldRCUll…) | verified (round 1) | Unchanged source; the arithmetic was re-checked |

## Drivers
1. `@welfare_ranges.fish_vs_chicken` (shared): ×0.20 to ×6.2.
2. `$missing_data_discount` (shared; the branch is thin, rightly).
3. `@sad_factors.sads_per_carp_day_poor_water_averted` (shared judgment).
4. `$mobiliser_share` (shared).
5. `days_averted_per_fish` (judgment; reference class: the charity's duration algorithm and classes): 4–20 → ×0.58 to ×1.69.

What would most improve the model is unchanged from round 1: follow-ups past day 3 on control episodes, and the life stage of the fish per episode.
