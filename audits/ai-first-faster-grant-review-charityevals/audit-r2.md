# Audit: ai-first-faster-grant-review-charityevals, round 2
Result: 1.446e-4 uov/$ = 0.06287 years of healthy life per 1,000 dollars (range 0.000–0.6544, 22% of draws at or below zero, as audit-model prints them: the page's); cause median 1.128 (×0.056). Verdict: pass
Model-sha: 4558f226ef440883548db4d6e034790dddd85919bebd68fa6a21c8e5f6b95a9a
Rules: 0.5.11
Scope: a scoped verification (audit-cea "Rounds"). It covers round 1's highs and medium (H1–H3, M1) and the changes made for them in 4946f762 and c1580374, plus anything new those changes brought in. Scope, budget and the idea source are as round 1 checked them. The idea is still line 29 of the owner's copy (scratchpad/pages/cg-incubation-ideas.md). The fixes did not touch the version modelled.
Preflight: pass. The output postdates both fix commits. Its two lows are the generated simulation and usage files, which are out of date because summaries.ts was not run, at the caller's request. audit-model's range comes from its own run.
Previous round: audits/ai-first-faster-grant-review-charityevals/audit-r1.md (3 high, 1 medium, 9 low; result 0.1348).

## Round 1's highs and mediums

| # | Round 1 finding | Status | What the model does now | Effect |
|---|---|---|---|---|
| H1 | second mobiliser share on the research layer | resolved by owner decision (withdrawn) | The owner withdrew H1: the site applies the mobiliser's share once per model (normalization.md 2.24, INV-22), and NIH is the single mobilised party, both as adopter and as research funder. The text says so correctly. The `mobiliser_share` explainer reads "applied once per model (normalization.md 2.24, INV-22): it covers NIH both as the adopter of the reforms and as the funder of the research they gain, and the universities that carry the reforms out". The write-up's Adjustments bullet says the same in plain words. The changelog says the proposal "was withdrawn, because the site applies the mobiliser's share once per model". The old "Still open from round 1" line is gone. `attribution_share` = `attribution_share_shared * mobiliser_share`, the only row that reads the setting. The headline is linear in s, so INV-22 (b) holds. | none |
| H2 | the credit share had the adopter (NIH, OSTP) in its denominator | resolved | `attribution_share_shared` is now a formula, `group_spend_per_year / (group_spend_per_year + coadvocate_spend_per_year)`, as Convention 2 and 2.24 require. `group_spend_per_year` = `cost_total / years_counted` (≈ $0.67m). `coadvocate_spend_per_year` ($3.5m, $2m–$7m) is written out by group from Forms 990: COGR $1.3m, FDP Foundation $0.47m plus members' volunteer time $0.5m, AAU/APLU/AAMC staff $0.6m, Good Science Project $0.28m, FAS $0.2m, IFP $0.18m. That sums to $3.53m. Share 16.0% (8.7%–25%). Item (5), reformers inside NIH and OSTP, and "the agency itself" are gone from the explainer and the write-up. Both now say that NIH, OMB and OSTP sit under s and that NIH's own initiative is answered by `$win_years_counted`. Sources checked: COGR $2,855,771 (FY2024, CauseIQ, which matches the quoted 2024 figure); FDP Foundation expenses $788k (FY2024, philanthropy.org summary of the 990). COGR's 2025 figure of $3,212,901 was not seen in a search summary (see L2). | 12% → 16.0% (×1.33) |
| H3 | `yield_vs_cardiovascular` 1 contradicted the site's own field yields | resolved | Best 0.5, range 0.15–1.2. The weighting is written out against the site's BHF, ACS, CRUK and March of Dimes research rows: 0.085×1 + 0.154×0.12 + 0.037×1.2 + 0.724×0.5 = 0.51, and the arithmetic checks. The institute weights are NCI $7.22bn and NHLBI $3.98bn, both verified (NIH Office of Budget FY2025 adjustment table, via search), on a program level of about $47–48.5bn. "Cardiovascular is mature (higher)" and the Glover anchor are gone, Azoulay et al. is kept as an upper-end consideration, and the `gaps` note and the write-up's Effect bullet are updated. | ×0.50 |
| M1 | earlier awards counted as 0.66% more research every year | resolved | `months_to_award_saved` and `speed_gain_if_adopted` are deleted, and `research_gain_if_adopted` = `time_gain_if_adopted + cost_gain_if_adopted`. The `gaps` entry "Faster awards" (left out, would raise the result a little) gives the appropriation reason. The summary, "How the impact would happen" and "What isn't modelled" all say the same. Nothing else reads the removed rows. | ×0.85 |

Together with L9 (elasticity 0.5 → 0.4), the result moves from 0.1348 to 0.0629. That matches round 1's projection for H2, H3 and M1 without H1, after allowing for the 16% share that came out of the spending sum (round 1 projected 20% for an equal split).

## New findings from the changes

No new high or medium.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| L1 | low | source | `yield_vs_cardiovascular` source note | The new note keeps "read from search summaries, to check against the page" for the NIH institute figures. NCI ($7,221,241k final; $7,224,159k enacted) and NHLBI ($3,982,345k enacted) are confirmed in the FY2025 adjustment table of the cited Overview of FY 2026 Supplementary Tables. NIH's total is $48.5bn including ARPA-H (CRS R43341, 22 Dec 2025). | Delete "to check against the page" and quote the NCI and NHLBI lines. NICHD can be read from the same table or from "Approp History by IC FY 2020 – FY 2025". | none |
| L2 | low | source | `coadvocate_spend_per_year` | The quote gives COGR "2025 $3,212,901". Search summaries show only FY2024 ($2,855,771, the latest filing CauseIQ lists). | Check the 2025 filing on ProPublica, or use $2.86m (2024). At 40% that is $1.14m against $1.3m, which changes the share by under 1 point. | < 1% |
| L3 | low | template | `attribution_share` | Unlike the template's row, this row has no `"credit": "win"` tag (normalization.md 2.24 patterns table: "the share row carrying `"credit": "win"` or `"research"`") and no explainer. This was already the case in round 1 and the fixes did not introduce it. Preflight does not block on it. | Add `"credit": "win"` and the template's explainer, adjusted to say the one share covers NIH as adopter and research funder. | none |

Other checks, no finding:
- **Co-advocates against implementers.** COGR, the associations and FDP members' working-group time are campaigning alongside the group, so they count as co-advocates' spending (2.24: "co-advocates' and co-deliverers' spending"). The universities' own spending on carrying the reforms out is a different resource and sits under s. Nothing is counted in both places.
- **Monte Carlo.** `attribution_share_shared` now rises with `cost_total`, which partly offsets the cost per dollar. That is right under a resource share.
- **far-below (audit-model medium, explained here as its fix asks).** At 0.063 the result is 0.056× the global-health median. That comes from the rows, not from scope or reach. The credit used is 16% × 30% = 4.8%. The missing-data discount is 0.5, and the success step and the 20% adoption share each cut further. The research dollar is valued with a 17-year lag at half the cardiovascular yield. The policy-research-meta peers' `attribution_share` (0.001–0.3) brackets it.
- **Spread (audit-model low).** The model's own ranges span ×3.4e5. The summary and the "What drives the result" section say the result is mostly uncertainty.
- **Round 1's lows.** Most were fixed in the same commit: L1 (NASFAA and Vanderbilt fact sheet, with the quote), L2 (quotes added), L3 (officers against executive director, 2025 990), L4 (pages "10 (PDF 11)" and "3 (PDF 4)"), L5 (reallocation left only in `implementation_adj`), L6 ("we judge, without a measured comparison"), L7 (the Good Science Project's place), L8 (GAO status note) and L9 (0.4, from 0.2 to 0.7).

## Sources checked (this round)
| Row | URL | Status | Note |
|---|---|---|---|
| yield_vs_cardiovascular | officeofbudget.od.nih.gov … Overview of FY 2026 Supplementary Tables.pdf | verified via search summary | NCI $7,221,241k; NHLBI $3,982,345k (FY2025) |
| coadvocate_spend_per_year | projects.propublica.org/nonprofits/organizations/521847000 (COGR) | partly verified | FY2024 $2,855,771 (CauseIQ); 2025 not seen (L2) |
| coadvocate_spend_per_year | projects.propublica.org/nonprofits/organizations/270451666 (FDP Foundation) | verified via search summary | expenses $788k, FY2024 |
| mobiliser_share text | docs/normalization.md 2.24, INV-22 | verified | one row reads the setting; the result is linear in s |

## Drivers
1. `mobiliser_share` (shared, 0.05–1) → 0.0105–0.21.
2. `@cardiovascular_research.share_burden_averted_per_research_year` (shared) → 0.0105–0.21.
3. `$win_years_counted` and `$missing_data_discount` (shared).
4. `yield_vs_cardiovascular` (0.15–1.2) → 0.019–0.15.
5. `p_success` (5–40%) → 0.016–0.13, and `admin_cut_if_adopted` (4–30%) → 0.021–0.16.

Spread: on the model's own ranges, with shared figures at their best, the result runs from 3.8e-5 to 12.8.

Re-stamped (3 Dec 2026): Steelman route audit (2026-12-03): routes list added from an independent route audit; missed routes sized in gaps; values unchanged. Mechanical: headline unchanged, 7 rows changed, against c1580374.
