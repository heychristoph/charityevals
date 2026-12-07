# Audit: high-impact-professionals-charityevals, round 2
Result: 0.1436 uov/$ = 2.81 years of healthy life per 1,000 dollars (range 0.642–12.8, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.324 (×8.67). Verdict: fix needed (one medium: `npm run check` fails on the write-up).
Model-sha: 9921588fee7bec2fc244dc0ce007e0457c6364b68d3c8bc79d96f36bf4f6b5f4
Rules: 0.9.0
Scope: unchanged since round 1. One chain covers the Impact Accelerator Program, Career Impact Track, Talent Directory and Pledge Club. Cost is 2025 spending, our estimate of $150,000 ($120,000–200,000). Reach is 53 transitions and 18 10% Pledges plus 50 Trial Pledges. charities/high-impact-professionals.json matches.
Preflight: pass (/tmp/cea/preflight-r2.txt: one low, generated/distributions.json stale).
Previous round: 1 (high) resolved; one part is left as a low (finding 1 below). 2 (medium) resolved. 3 (medium) resolved. 4 (medium) resolved.

This is a scoped round-2 verification of commit 50721fca, covering round 1's highs and mediums and anything new those changes introduced. All figures come from scratch runs of src/engine compute at the defaults (/tmp/cea/r2scratch/run.ts). Outcome is 44,878 units of value: careers about 35,800 (80%) and pledges 9,077 (20%). The route shares (careers 0.74, pledges 0.19, side benefits 0.05) match.

**Round 1, finding 1 (high, pledges): resolved.** Checks made:
- `value_destinations` is character-for-character the same as giving-what-we-can-charityevals' formula (checked by string comparison).
- `prior_dollar_value` is `@meta.prior_vs_cash * #givedirectly`.
- `money_moved = pledge_money_moved = pledge_caused_donations * pledges_missing_data_adj * gwwc_credit_share`, with `gwwc_credit_share = @meta.shared_credit_donor_side` (0.5).
- The separate pledge set and `pledge_gh_share` are gone. The careers branch no longer reads `moved_dollar_value`, so nothing is counted twice.
- value_destinations is 0.386 units of value per dollar.

The GiveWell split is only half carried over (new finding 1 below). Round 1's fix text claimed that copying `value_destinations` brings the whole split, and that was wrong. Giving What We Can applies the split in two places: it takes `givewell_shared_moved × (1 − givewell_credit_share)` out of `money_moved`, and it reweights the mix in `value_destinations`. Only the reweighting was copied. Applying the missing part moves the result by −3.4%, which makes it a low.

**Round 1, finding 2 (medium, employer value): resolved.** `career_employer_value` now reads the named modelled employers live, equally weighted within each cause:
- Global health is the average of GiveWell (charityevals), Malaria Consortium (GiveWell's), GiveDirectly, Respira Health and LEEP.
- Catastrophic risk is the average of MATS, Epoch AI, FAR.AI and SecureBio.
- Animals is The Humane League and climate is the climate portfolio.
- The causes are weighted by `@meta.hip_transitions_share_*`, normalised so field-building takes the share-weighted average.

All nine ids resolve. The row is 0.206 (round 1's 0.413). `hip_catastrophic_share_ai` is removed from facts/meta.json and is referenced nowhere. Counting GiveWell once, not twice, is a defensible weighting with no count per employer, and the explainer says so.

**Round 1, finding 3 (medium, summary wording): resolved.** The write-up now says "The result rests mainly on its low cost …". There is no other comparison of results. But see new finding 2: the new pay sentence trips the comparison check.

**Round 1, finding 4 (medium, forgone pay): resolved.** `career_forgone_pay` is now a model judgment, $20,000 ($5,000–$45,000), anchored on two sources:
- GiveWell Research Analyst pay: Tier 1 $105,800, Tier 2 $95,900. This is verified through the GiveWell posting's copies (Scribd, Greenhouse) and search results. givewell.org itself returns only an Incapsula challenge page to this environment.
- BLS management analysts' median: $101,860, May 2025. Verified through search results on the BLS OOH page.

Both ends of the range are argued: near parity at the low end, and senior private-sector roles giving up $40,000–60,000 at the high end. The row is now the third driver (1.13–5.62). Two things are missing, both lows (new finding 3): the explainer gives no weights for the mix that yields $20,000, and the BLS figure has no URL of its own in the row's source.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | double-counting | money_moved (pledge_money_moved); value_destinations explainer; pledge_own_effect explainer; write-up "Audit" paragraph | **The GiveWell split is half applied.** Giving What We Can's model takes GiveWell's credit out of the dollars (`money_moved = caused_donations − givewell_shared_moved × (1 − givewell_credit_share) − …`). It also takes those dollars out of the mix (`value_destinations`' "− (1 − s) × …" numerator and "/ (1 − (1 − s) × share)" denominator). Here only the mix was copied, so every pledged dollar is counted, but each is valued as a dollar with GiveWell's part already removed. Round 1's fix text was wrong to say that the copy brings "the GiveWell split included". **The text is stale in two places.** The `pledge_own_effect` explainer still says "the two shares together stay well under the whole", which round 1 asked to rewrite now that `gwwc_credit_share` does the split. And the write-up's Audit paragraph says "All were fixed". | giving-what-we-can-charityevals rows `money_moved`, `givewell_shared_moved`, `givewell_shared_share`, `value_destinations`. Scratch run: money_moved 81,513 → 67,645. | Set `money_moved` to `pledge_money_moved * (1 - (1 - @meta.shared_credit_donor_side) * (@meta.gwwc_moved_2023_24_global_health_funds + @meta.gwwc_moved_2023_24_against_malaria_foundation + @meta.gwwc_moved_2023_24_malaria_consortium_smc + @meta.gwwc_moved_2023_24_malaria_consortium + @meta.gwwc_moved_2023_24_helen_keller_intl + @meta.gwwc_moved_2023_24_new_incentives) / (@meta.gwwc_donations_2023_24_pledge + @meta.gwwc_donations_2023_24_other))`. Giving What We Can's `givewell_shared_share` is written out because it reads only shared facts. Do this through a `givewell_shared_share` row copied word for word and a `givewell_credit_share = @meta.shared_credit_donor_side` row, as in Giving What We Can's model. Rewrite the pledge_own_effect explainer's last-but-one sentence to: "The credit for these pledges is shared with Giving What We Can (gwwc_credit_share)." | 2.81 → 2.72 (−3.4%) |
| 2 | medium | presentation | write-up, "Pay given up" bullet | **`npm run check` fails (exit 1, the only problem in the repo).** The sentence "A US professional near the median for management analysts ($101,860) …" matches the comparison lint's "near the median" pattern (src/engine/lint.ts COMPARISON_PATTERNS). The text is about a wage median, not the site's median, so it is not a real comparison. But the check is the gate, and this sentence was added for round 1's finding 4. | `npm run check`: "✗ writeups/high-impact-professionals-charityevals.md compares with others ("near the median")". The fix wording was tested against `comparisons()` and returns no hit. | Reword to "A US management analyst on the median pay ($101,860) moving to a research role at GiveWell ($95,900 to $105,800) gives up little; …". Use the same wording in the `career_forgone_pay` explainer for consistency (model explainers are not flagged today). | none (text) |
| 3 | low | sensitivity | career_forgone_pay | The anchors are sourced, but $20,000 is not shown as arithmetic from them. The sibling Consultants for Impact row shows its mix weights. The Europe sentence ("non-profit pay sits further below private-sector pay") has no source. The BLS figure is only in the note, with no URL. | Row explainer and source; consultants-for-impact-charityevals `career_forgone_pay`. | State the mix in the explainer, e.g. "about a third leave senior private-sector roles (≈ $50,000 given up), two thirds move near parity (≈ $5,000): ≈ $20,000". Add the BLS OOH URL (https://www.bls.gov/ooh/business-and-financial/management-analysts.htm) to the note. Either cite a source for the European pay gap or drop that clause. | none at the best |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| career_forgone_pay (destination pay) | givewell.org/about/jobs/research-analyst | verified (secondary) | givewell.org serves only an Incapsula challenge page to this environment. The same posting is on Greenhouse (job-boards.greenhouse.io/givewell) and Scribd ("GiveWell JD Research Analyst"), per search results: "Tier 1 (San Francisco Bay Area or New York City): $105,800" ($92,000 base + $13,800 retirement cash) and Tier 2 $95,900. The builtin.com posting gives $105K–116K. |
| career_forgone_pay (pay before) | bls.gov/ooh/business-and-financial/management-analysts.htm | verified (search results) | "$101,860" median annual wage, May 2025 (May 2024 was $101,190). bls.gov refuses direct requests here. This matches the Consultants for Impact model's source. |
| value_destinations | giving-what-we-can-charityevals.json | verified | Formula identical character for character. |
| gwwc_credit_share | facts/meta.json `shared_credit_donor_side` | verified | best 0.5. |
| hip_transitions_share_* (note) | 2025 and 2024 reports (/tmp/cea/hip-pdf) | verified in round 1 | Family Empowerment Media is dropped and the 28/8 counts are consistent across the four facts. |

## Drivers
1. `$mobiliser_share` (slider, 0.41–12.9): shared.
2. `$missing_data_discount` (slider, 0.50–6.39): shared, applied to both branches.
3. `career_forgone_pay` (judgment, 1.13–5.62): now anchored on GiveWell and BLS pay. Stating the mix would make the best value traceable (finding 3).
4. `@next_dollar.high_impact_professionals` (estimate, 1.17–5.57): sourced in round 1.
5. `@meta.career_counterfactual_share_default` and `@meta.career_years_stayed_default` (shared judgments, 1.32–5.06 and 1.52–4.66).

The most useful improvements:
- Reword the one sentence so `npm run check` passes (finding 2). This alone clears the round.
- Finish the GiveWell split in `money_moved` (finding 1, −3.4%).
- Show the forgone-pay mix (finding 3).
