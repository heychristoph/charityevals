# Audit: ai-fish-farmer-advisory-charityevals, round 4 (scoped verification)
Result: 298.9 ced/$ = 0.03412 years of healthy life per 1,000 dollars (range 0.000–0.2491, 22% of draws at or below zero, as audit-model prints them: the page's); cause median 0.0002199 (×155.2). Verdict: pass.
Model-sha: 46e074d1de56c886f4d014eb8d10e39ea709056206682bf3a777f12b01e083ef
Rules: 0.5.11
Scope: round 3's one medium and the changes made in commit daf5de64 (model and write-up), plus any new high or medium those changes brought in. The changes are: `farm_household_size` = `@household_size.india * farm_household_ratio` (new judgment, 1.0, 0.8–1.3); `farmer_consumption_multiple` = `farm_household_consumption_multiple` (new judgment, 12.5, 7.5–25) / `farm_household_size`; and the log taken of the gain each farm achieves (new row `farmer_gain_achieved_per_farm_year` = full-practice gain × `implementation_adj` × `ai_vs_visit_adoption`, with those two taken out of `farmers_total_adj`). The programme is unchanged: a Telugu WhatsApp adviser for Andhra Pradesh carp grow-out farms, 800 farms by year five, four field officers, $1.612M over five years. Lows do not re-open a round. Round 3's low was checked in passing.
Preflight: pass (no blocking line). I re-ran it on this sha and got the same output as preflight-r4.txt. Lows only: generated/distributions.json is missing and usage.json is stale (run `npx tsx scripts/summaries.ts`). audit-model: no invariant violation, no high lint, no household-size lint. Its one medium is "far-above" (×155 the cause's median). That is the farmers' income channel at the default weight of a chicken against a person. Rounds 1 to 3 ruled it right, and this round lowers it (ruling below).
Previous round:
1. (medium) `farm_household_size` typed 5 and copied India's 4.4 as its low end. The consumption multiple assumed the same household of five: **resolved, as asked**.
   - The row now reads `@household_size.india` (4.4, IA2020DHS) × `farm_household_ratio`. Its label says "Household size", so INV-13 and the templates' household-size reference rule now see it.
   - The ratio's anchors check out. The low end, 0.8, is Andhra Pradesh's 3.5 / 4.4 (the quote verified in round 3). The best, 1.0, is 1.257× the state mean, for households holding several hectares. The high end, 1.3, is 5.7 people, as the explainer says.
   - `farm_household_consumption_multiple` is the old 2.5 (1.5–5) × 5 = 12.5 (7.5–25). I re-did its arithmetic. A lessee's $7,370 × 0.8 / $628 = 9.4 and an owner's $15,770 × 0.8 / $628 = 20.1, as stated.
   - `farmer_consumption_multiple` now follows the household: 12.5 / 4.4 = 2.84, matching the explainer's "about 2.8". So the household's consumption is fixed by the farm's income, and its size sets only how many share it. The value is now about proportional to the household, as intended: H × ln(1 + g / (consumption per person × multiple)).
   - The write-up's Farmers bullet and "How this model was checked" are updated.
- Round 3's low (2) is addressed. `farmer_gain_achieved_per_farm_year` = $1,244 × 0.5 × 0.7 = $435 a farm-year. The ln is taken of that, and `farmers_total_adj` keeps only evidence, counterfactual, the farmers' credit, success and missing data. The fish's `total_adj` still carries both practice shares, so nothing is dropped or counted twice. The new explainer's "about 3% below" checks out: $435 / (4.4 × $1,784) = 5.5% of the household's consumption, and ln(1.055) / 0.055 = 0.973.
- The result moved 0.03698 → 0.03412 (×0.923). That is the household (4.4/5 = ×0.88) × the log of the achieved gain (×1.05). By hand, 4.4 × ln(1 + 435.4/7,850) / (0.35 × 5 × ln(1 + 1,244/7,850)) = 0.2374 / 0.2576 = 0.922, which matches the commit message. Nothing else moved.

**Ruling: plausibility after the changes.** The people side is now about 0.034 years/$1k, about 1/100 of GiveDirectly's 3.44 and about 0.36× Heifer's livelihoods branch (0.096). The farmer gain per donated dollar is unchanged, about $0.10. Each person's consumption is about $1,784 rather than $1,570, and the household is smaller. That is still plausible for a visit-backed service to farmers who are better off than the state's mean, and it is the same channel as before. The far-above flag stays right. No new high or medium. One stale phrase is low (finding 1).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `ai_vs_visit_adoption`, `implementation_adj` | Both explainers still end by saying the AI-quality row "multiplies the total adjustment beside implementation_adj". That is now true for the fish only. For the farmers both rows sit inside `farmer_gain_achieved_per_farm_year`, before the log. | `farmers_total_adj` formula (no practice shares); `farmer_gain_achieved_per_farm_year` = `farmer_gain_per_farm_year * implementation_adj * ai_vs_visit_adoption`. | End both explainers with: "For the fish it multiplies the total adjustment beside implementation_adj. For the farmers both shrink each farm's gain before its log is taken (farmer_gain_achieved_per_farm_year)." | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `farm_household_ratio` | https://api.dhsprogram.com/rest/dhs/data?indicatorIds=HC_MEMB_H_MNM&countryIds=IA&breakdown=subnational&surveyIds=IA2020DHS | verified in round 3 (fetched 2026-12-01) | "Andhra Pradesh 3.5". The quote and the URL are the ones round 3 fetched |
| `farm_household_size` | facts/household_size.json `india` | checked | 4.4, IA2020DHS, the site's one figure for India |
| `farm_household_consumption_multiple` | https://www.fao.org/4/i3146e/i3146e.pdf | verified in round 1 (Table 25, p. 67) | Same quote and margins as the old multiple, now for the whole 5-ha household. The arithmetic was re-done above |

## Drivers
1. `$missing_data_discount` (shared) and `crop_lost_to_water_share` (judgment from FAO TP 578): 0.0068–0.068 and 0.0078–0.069 years/$1k.
2. `share_reached` (judgment, anchored on Fish Welfare Initiative's reach).
3. `$uov_per_daly` (shared).
4. `ai_vs_visit_adoption` and `implementation_adj`: judgments, the AI-first idea's own question.
5. `farm_household_consumption_multiple` (judgment from FAO Table 25's margins, 0.017–0.056), with `loss_averted_share` and `averted_loss_margin_share` close behind.

What would most improve the model: any measured mortality or emergency-harvest loss on unadvised Andhra Pradesh carp ponds, to replace the 8% judgment. After that, a survey of carp-farm household size and income in Andhra Pradesh, such as the NSS Situation Assessment Survey's land-class tables, would pin both household rows.

Re-stamped (1 Dec 2026): Round 4's low fixed: the two AI-quality explainers say how they apply to the fish and to the farmers (wording only). Mechanical: headline unchanged, against daf5de64.
