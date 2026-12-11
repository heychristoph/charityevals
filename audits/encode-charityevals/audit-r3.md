# Audit: encode-charityevals, round 3

Result: 0.002133 daly/$ = 2.133 years of healthy life per 1,000 dollars (range 0.1021–18.60, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3770 (×5.66). Joint low–high of the model's own ranges (shared figures at their best): 0.005652–73.16. Verdict: pass (0 high, 0 medium open; 1 new low, 1 carried low).
Model-sha: 09385a771856dded3fcebb728fd3113f8e562b4f413862baf48e2f3d807b1b2a
Rules: 0.19.0
Scope: a scoped verification of one change made after round 2 passed (audit-cea "Rounds", round 3): `years_of_impact` now reads `@reform_speedup.other`, and a new `pol_years_of_impact` reads `@reform_speedup.catastrophic_policy` for the two won laws (docs/normalization.md 2.9). Round 2's lows were not re-opened. The programmes and year modelled are unchanged from round 2.
Preflight: pass (0 blocking). One low, `generated/distributions.json` "out of date" (the result moved 2.130 to 2.133); this audit did not regenerate it.
Previous round: round 2 left no high or medium open (its lows N1, N2 are the builder's and were not re-checked).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| R3-1 | resolved (change checked) | normalization | `years_of_impact`, `pol_years_of_impact`, `pol_discounted_years` | Wired as described. `pol_years_of_impact` = `@reform_speedup.catastrophic_policy` (3 years, 1–10, a judgment kept for won catastrophic-risk policy) and is read only by `pol_discounted_years` (`pv_annuity_due(1, $discount_rate, pol_years_of_impact) * (1 + $discount_rate) ^ -pol_years_until_effect`), which feeds the two laws' deaths and future rows (`pol_wins * ... * pol_discounted_years`). `years_of_impact` = `@reform_speedup.other` (5 years, 1–12, the site's fallback for research, field and unlisted kinds) and is read by `ai_discounted_years`, `bio_discounted_years`, `nuclear_discounted_years`, `fb_deaths_averted` and `fb_future_dalys`. No remaining row reads `years_of_impact` for a won law. Both waits stay discounted at `$discount_rate`. | Model JSON; facts/reform_speedup.json (`other`, `catastrophic_policy`). | None | 2.130 to 2.133 (+0.14%) |
| R3-2 | resolved (change checked) | double-counting | `speedup_deaths_added`, `speedup_future_lost` | The speed-up harm reads `ai_discounted_years`, so it follows the advocacy branch to the `other` years, as its explainer says (same years and wait as the work's own AI branch). Harm and benefit stay on one set of years, and the harm is still about 0.2% of the result. | Rows `speedup_deaths_added`, `speedup_future_lost`, `speedup_future_animal`. | None | Included in the +0.14% |
| N3 | low (new) | presentation | write-up, "Round 2: pending." | The sentence under "How this was checked" still says round 2 is pending, though round 2 passed. | writeups/encode-charityevals.md line 84. | Replace with "Round 2 passed with no open high or medium finding; round 3 checked the years-of-impact change." | None |
| N4 | low (new) | presentation | `generated/distributions.json` | Stored simulation is out of date after the 2.130 to 2.133 move, so `{{low}}`/`{{high}}` are from the earlier run. | Preflight low line. | Run `npx tsx scripts/summaries.ts`. | None (about 0.1% shift) |

Changes checked for new highs and mediums. None found.
- Write-up: the new sentence in "How the impact happens" names `{{row:pol_years_of_impact}}` for a law in force and `{{row:years_of_impact}}` for other advocacy and organising; both rows exist and resolve. "Other advocacy and organising" omits the field work the other branches also cover; that is wording, not a finding. The added paragraph's "about 0.1%" matches +0.14%. No comparison with peers, a median or other charities.
- Line 64 ("the years a cut counts" among shared figures) and the drivers still hold: `@reform_speedup.catastrophic_policy` is the fifth driver (0.74–6.22); `@reform_speedup.other` is not in the top 12 of the tornado.
- Signs, the fb rows (`fb_deaths_averted`, `fb_future_dalys`, `never_started` kept on the future row) and the harm row are unchanged apart from the years row they read.

## Sources checked

| Row | URL | Status | Note |
|---|---|---|---|
| `@reform_speedup.other`, `@reform_speedup.catastrophic_policy` | facts/reform_speedup.json | verified | Shared facts: `other` 5 (1–12) judgment fallback; `catastrophic_policy` 3 (1–10) judgment; the fact's note says research and field-building rows read `other`. No external source applies. |

## Drivers

1. `$ai_catastrophe_chance` (shared slider, judgment): 0.162–21.33.
2. `sb53_relative_cut` (judgment, reference class: mine-safety disclosure): 0.253–13.08.
3. `$mobiliser_share` (shared): 0.349–7.13.
4. `$missing_data_discount` (shared): 0.427–4.27.
5. `@reform_speedup.catastrophic_policy` (shared judgment): 0.744–6.22.

What would most improve the model is unchanged from round 2: an outside account of SB 53's co-sponsor split and a published effect size for incident-reporting mandates in a high-hazard industry.
