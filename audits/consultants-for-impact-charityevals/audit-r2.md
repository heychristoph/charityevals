# Audit: consultants-for-impact-charityevals, round 2
Result: 0.05334 uov/$ = 1.045 years of healthy life per 1,000 dollars (range 0.143–5.63, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.666 (×1.57). Verdict: fix needed.
Model-sha: 910969b8297b3f6e2c7622ad4ad32c7398d89714b9efbe447b1d85dbc96be476
Rules: 0.8.0
Scope: unchanged from round 1. One chain for the whole project: career conversations, talent matching, workplace groups and outreach, one funnel to career transitions, with no split published. The 57 transitions of 2025 are set against a blend of 2024 and 2025 spending. Cost = (0.5 × $351,314 + 0.5 × $924,328) × 1.05 = $669,687. charities/consultants-for-impact.json (one line of $924,328, 2025) still matches Rethink Priorities' note 3. No programme is missing.
Preflight: pass. The only line is a low: generated/distributions.json is stale, which is expected.
Previous round: r1 (2 high, 7 medium, 6 low). The two highs and seven mediums are resolved. One new medium came from the F2 fix (finding 1 below).

Round-1 findings, one line each:
- r1-1 (high, next dollar): **fixed.** facts/next_dollar.json `consultants_for_impact` is now {0.15, 0.30, 0.6}: room 0.5, use 0.6, run 1.0. The June 2026 brief's "$5.9M in funding from Coefficient Giving" was verified today. The 2024 arithmetic from RP's notes is in the note. The row explainer, write-up and charity summary are updated.
- r1-2 (high, advice lag): **fixed.** `releases_2024` and `advice_lag_share` were added. total_expenses blends them as proposed, and the gap entry is dropped. It introduced finding 1 (prices) and two stale texts (finding 2).
- r1-3 (medium, cause split as point weights): **fixed.** facts/meta.json now has `cfi_transitions_share_catastrophic` {0.45, 0.6, 0.75} and `cfi_transitions_share_global_health` {0.1, 0.2, 0.35}. Both are judgments anchored on the p. 9 chart, the 19-of-57 referral count and the named employers. value_destinations and prior_dollar_value read them, with the renormalisation kept. The global health share is now 8th in the tornado (0.71–1.42).
- r1-4 (medium, forgone pay): **fixed.** The figure is worked as a mix: ⅓ × $100,000 + ⅔ × $15,000 ≈ $43,000 → $40,000. There are anchors on both sides (Poets&Quants MBB pay; BLS 2025 median $101,860; UK AISI pay scales), and the range ends are tied to the mix. bls.gov and poetsandquants.com still return 403, and web.archive.org reset the connection. The figures agree with round 1's search results. The homepage's Deloitte logo and "101 Countries" were verified.
- r1-5 (medium, write-up): **fixed.** The mobiliser's share is now in the chain line and is the first driver (0.15–5.1, matching the tornado's 0.145–5.09). "About four fifths" from global health is right: a scratch run with the global health term set to 0 gives 0.207, so global health is 80% of 1.045. Every driver's spread in the write-up matches the tornado.
- r1-6 (medium, gap share): **fixed.** It is now share 0.02 of result, and the note says "about 1–3%".
- r1-7 (medium, wrong charity's source): **fixed.** Both zeros now cite CFI's 2025 Impact Report, p. 8. The quote "Instead, we saw 57 people" was found in the PDF.
- r1-8 (medium, copied labels): **fixed.** The program_spend explainer and the cost_total label are rewritten for this charity. program_expenses' label is now stale in a new way (finding 2).
- r1-9 (medium, priority_role_share anchor): **fixed.** It now has a numbered floor (19 of 57 through 76 partners' rounds) and a list of named destinations. The excluded group is defined by employer type ("whose work doesn't serve those causes"), and 80% is kept as a judgment.
- r1-10 (low): fixed. Both rows are `observed`.
- r1-11 (low): fixed. The About page (fetched today) says the CEO "facilitated over 100 career transitions to high-impact roles at organizations including the Clinton Health Access Initiative, Anthropic, …". The fact's note now quotes the homepage correctly.
- r1-12 (low): fixed. RP's Special Projects page says "Fees for new projects are typically around 14%" (fetched today).
- r1-13 (low): fixed. `routes` lists five routes, each with a decision. They match round 1's list.
- r1-14 (low): kept at 0. The reason is in the priority_role_share explainer and the gap (1–3%). This is acceptable.
- r1-15 (low): fixed. The story says "supports one consultant's move".

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | normalization | total_expenses (releases_2024) | 2024's spending, in 2024 dollars, is blended with 2025's without the shared price index. Convention 8 says several years' spending goes into one year's prices × `@cpi.<iso3>_<Y> / @cpi.<iso3>_<year>`. Convention 11 says a past average's cost is in one year's prices. The sibling 80,000 Hours model does exactly this for its own lag term (`report_lag_share * spend_2022 * @cpi.usa_2025 / @cpi.usa_2022`). The amount is tiny. It is filed as a medium, not under section 6's "any breach of section 2", because the effect is under 1%. It is still the site's one way and should be fixed this round. | templates.md Conventions 8 and 11. facts/cpi.json usa_2024 143.857, usa_2025 147.642 (ratio 1.0263). 80000-hours-charityevals `program_spend` formula. | Set total_expenses to `(advice_lag_share * releases_2024 * @cpi.usa_2025 / @cpi.usa_2024 + (1 - advice_lag_share) * restricted_released_2025) * (1 + spend_outside_releases_share)`. In the releases_2024 explainer, add "in 2025 prices by US consumer prices (facts/cpi.json)". | Cost +0.7% ($669,687 → $674,538). Result 1.045 → about 1.038 (−0.7%). |
| 2 | low | presentation | careers_changed (explainer); program_expenses (label) | Two texts left stale by the F2 fix. careers_changed says "counting them against 2025's spending leaves the result a little low (in gaps)", but the lag is now modelled and the gap is gone. program_expenses is labelled "Program expenses (all programs), 2025 (US$)", but it now carries the blended cost ($669,687), not 2025's $924,328. | Model rows; `gaps` has no lag entry. | careers_changed explainer: "The year's transitions into the causes its hiring rounds cover, against the spending that bought them (2024's and 2025's, blended by advice_lag_share)." program_expenses label: "Program expenses behind the 2025 transitions, all programs (US$)". | none |
| 3 | low | sensitivity | releases_2024 | The low end of $340,000 sits below the arithmetic ($351,314). The stated reason, small gifts not seen, can only raise 2024's spending. The other route to a lower figure, part of the June 2024 grants booked in 2025, is ruled out by 2025's implied inflow of about $6,000 (1,573,145 + inflow − 924,328 = 654,817). | RP notes 2023–2025. | Set low to $351,314, or explain what could make it lower. | under 0.1% |
| 4 | low | presentation | facts/meta.json `cfi_transitions_share_catastrophic`, `cfi_transitions_share_global_health` | Unlike their sibling facts (`cfi_catastrophic_share_ai` and almost every other entry), neither has an `explainer`. The reasoning sits only in `source.note`. | facts/meta.json lines 1651–1689. | Add a one-sentence explainer to each, e.g. "Of the career transitions Consultants for Impact counts, the share into catastrophic-risk (global health and development) work: 60%, from 45% to 75% (20%, 10% to 35%), our judgment anchored on its 2025 hiring rounds." | none |
| 5 | low | source | @next_dollar.consultants_for_impact (use 0.6) | The "use" factor's 1.7× marginal-to-average ratio compares 2024 and 2025 costs without the lag the model now applies. On the lagged basis it depends on 2023 spending, which is not given. At a 2023 spend of $200,000–250,000 the ratio is about 0.65–0.7. That is inside the 15–60% range's spread, so the best guess stands. | Arithmetic: blended 2025 basis $637,821 for 57; blended 2024 basis 0.5 × 2023 spend + 0.5 × $351,314 for about 36. | In the fact's note, add "on the lagged cost basis the ratio is about 0.65–0.7; 0.6 kept". | none at 0.6; +8–17% if use were 0.65–0.7 |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| @next_dollar.consultants_for_impact (room) | consultantsforimpact.org/archive/monthly-brief-jun-2026 | verified | "Now, backed by $5.9M in funding from Coefficient Giving, we're ready to scale that impact to reach thousands more." It is hiring three more staff, which fits planned growth. |
| releases_2024 | RP audited FS 2023 and 2024, note 3 | verified (round 1) | $209,064 (end 2023) and $1,573,145 (end 2024). The arithmetic 209,064 + 1,715,395 − 1,573,145 = 351,314 is right. |
| transitions_2025, units_affected_per_year, money_moved | 2025 Impact Report PDF | verified | p. 8: "members transitioned …", "Instead, we saw 57 people"; p. 9: "19 people found their next high-impact role". |
| careers_backfire_share, priority_role_share (Anthropic) | consultantsforimpact.org/about | verified | The CEO's profile names Anthropic among destinations. |
| spend_outside_releases_share (fee) | rethinkpriorities.org/our-services/special-projects/ | verified | "Fees for new projects are typically around 14%". |
| career_forgone_pay (mix inputs) | consultantsforimpact.org (homepage) | verified | Deloitte, BCG, Accenture, McKinsey and Bain logos; "2500+ Members 101 Countries represented". |
| career_forgone_pay (pay anchors) | bls.gov OOH and OEWS; poetsandquants.com; web.archive.org copies | unreachable (403; archive reset) | The row is a judgment, and the figures match round 1's search results ($101,860 for 2025; MBB base about $190,000). An archived copy would firm them up but is not blocking. |
| cfi_transitions_share_* (facts) | 2025 Impact Report p. 9 | verified (round 1) | Hiring-round chart 60/20/12/5 and the 167 rounds / 76 partners quote. |

## Drivers
1. `mobiliser_share`: shared slider (judgment), 0.145–5.09.
2. `missing_data_discount`: shared slider, 0.18–2.50.
3. `career_forgone_pay`: own judgment, 0.26–2.35. It is now anchored as a mix. The share of members at the largest US and UK firms (⅓) is the open input.
4. `@meta.career_counterfactual_share_default` (0.35–2.09) and `@meta.career_years_stayed_default` (0.44–1.90): shared defaults.
5. `@next_dollar.consultants_for_impact`: an estimate, 0.52–2.09, now consistent with the 2026 funding.

The global health share of transitions (0.71–1.42) is 8th and the advice lag (0.85–1.35) is 12th. Both are now ranged. The model's own joint low–high is 0.100–4.81.

What would most improve the model is unchanged from round 1: a published split of its transitions by cause, or its counterfactual survey. Either would replace the two judgments it owns that matter most.

Peers: 1.57× the catastrophic-risk median (0.666), within the 10× band. The gap to the 80,000 Hours sibling narrowed with the next-dollar fix. The rest is explained row by row in round 1 (destination mix, forgone pay).

Sanity check, as the page shows it: 1.05 years per $1,000, range 0.14–5.6, never at or below zero. Four fifths of it comes from global health careers. The write-up says so, and it follows from the shared rule that values careers at their causes' live figures. Nothing else would look odd to a donor once finding 2's two stale texts are fixed.
