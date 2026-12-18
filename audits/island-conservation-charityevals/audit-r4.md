# Audit: island-conservation-charityevals, round 4
Result: 5.246e-6 daly/$ = 0.005246 years of healthy life per 1,000 dollars (range 9.58e-5–0.0513, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.00182 (×2.9). Verdict: pass.
Model-sha: aea235c8f2108571e8c72a4772e2c14aea844a9a1f0ae76b3120415ca0973b4b
Rules: 0.19.2
Scope: unchanged from rounds 1–3. All programme spending ($10,409,854 in 2025; 2021–2025 average $8.92M a year in 2025 dollars, $11.15M with overhead) is set against the twelve eradications of 2021–2025, as a `past_average`. Only `@next_dollar.island_conservation` and its text changed.
Preflight: pass. The two low "generated" lines only say summaries are not regenerated. audit-model raises no lint or invariant finding.
Previous round:
- 1 (medium, Alto Velo counted in full in "use"): **resolved.** Alto Velo's 0.18 held species-equivalents are now weighted by w = 0.25 (0.1–0.5) and by the co-lead credit (1/3)/0.4 = 0.83: 0.0375. Its cost is $2.9M × w = $0.73M. The 2027+ horizon is stated, and a search for IC operations of 2027 or later is recorded (none found).
  - The builder extended w to Sonsorol/Merir/Fanna and Niulakita, which are also 2026 operations paid for by grants. Both their benefit (0.0015 raw) and their cost ($5.8M → $1.45M) are weighted, so the extension is consistent with the fix and introduces nothing new. Effect: use 0.19 → 0.21.
  - I re-computed the arithmetic. Held: 0.0375 + 0.75 × (0.012 + 0.022 + 0.0015 × 0.25 + 0.001) = 0.064. Cost: $21.9M + $2.9M + $2.9M + $0.73M + $1.45M = $29.9M, which gives 0.0021 per $1M against the window's 0.0100, so use = 0.21 (set at 0.2).
  - The note's bounds check out: low 0.05 (re-computed 0.051) and high 0.6 (re-computed 0.63). So do the note's side cases: 0.09 without Alto Velo, and 0.55 with Alto Velo slipped and unfunded.
  - The fact is 0.8 × 0.2 × 1.0 = 0.16 (0.03–0.6). The result moves 0.01443 × 0.16 / 0.44 = 0.00525, which matches audit-model.
  - The text was checked against the numbers and matches:
    - the fact's note and explainer;
    - the model's `marginal_vs_past_average` explainer and the summary ("projects a dollar given now pays for (2027 and later)");
    - the write-up's next-dollar bullet, uncertainty bullet ("more than twice as much": 0.55 vs 0.2) and round-3 bullet ("nearly two thirds": −64%).
- 2 (low, write-up said round 3 pending): addressed. The write-up now reports round 3. Lows are not re-opened.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up "How this model was checked" | It says "A fourth round, checking these changes, is pending". | writeups/island-conservation-charityevals.md line 121. | Replace it with: "A scoped fourth round (11 December 2026) confirmed these changes and found no high or medium finding." | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| @next_dollar.island_conservation (Alto Velo, IKI, islet cost) | as in round 3 | verified in round 3 | The fix re-weights these sources' numbers and adds no new number among the top drivers. w (0.25) and the co-lead credit (1/3) are judgments that state their anchors: the 2026 field season, the grant ending in December 2026 and pac_success 0.75 for w; three named leads with no public split for the credit. |
| @next_dollar.island_conservation (Sonsorol, Niulakita 2026 timing) | Island Conservation / SPREP pages cited in the note | not fetched | Low stakes: these operations add 0.0004 of 0.064 held. Their cost weighting moves use by about 0.02. |

## Drivers
Top five (tornado):
1. `$species_existence_value` (the reader's value, 1:1).
2. `@next_dollar.island_conservation`. This is now second. It is an estimate whose room is sourced, whose use is built from named projects and whose w is a judgment.
3. `$missing_data_discount`.
4. `@nature.extinction_change_lasting_vs_100y` (a shared judgment).
5. `flo_invert_risk_removed` (a judgment anchored on Chiba 2010 and McCreless et al. 2016).

The model would gain most from two things:
- a report on whether Alto Velo's 2026 operation was done and who paid for it, which moves use between about 0.09 and 0.55;
- Floreana's confirmation of rodent-free status.

Re-stamped (18 Dec 2026), rule freed-public-money: Funging's freed public money valued at its next use (docs/normalization.md 2.20): public_drawn_in_value, outside the adjustments. Mechanical: headline 0.005246 → 0.00525 (+0.089%), 7 rows changed, against HEAD.
