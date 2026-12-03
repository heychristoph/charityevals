# Audit: ai-readable-animal-data-charityevals, round 3
Result: 0.0217 ced/$ = 2.48e-6 years of healthy life per 1,000 dollars (range -3.03e-6 to 3.76e-5, 31% of draws at or below zero, as audit-model prints them: the page's); cause median 2.20e-4 (×0.011).
Verdict: pass
Model-sha: fb02b1ae042d871c83c2cedd68f6b00297850f0e7ff63606a495658224c88b5b
Rules: 0.5.11
Scope: unchanged from rounds 1 and 2. An idea model: our US version of Sentient Futures' 2027 residency idea, opening welfare certification and product data to AI shopping agents, counting shoppers' egg and chicken purchases (plus procurement agents as a catch-all). No accounts. A scoped verification of round 2's one medium (N1), the fix commit 2107a025, and anything the commit broke.
Preflight: pass, no blocking lines (scratchpad preflight-ai-readable-animal-data.txt, written 22:47:05, after the fix commit at 22:46:38). The medium lint line on `implementation_adj` is the confirmed false positive (settled; its lint fix is now filed in proposal 2026-11-29-corporate-pledges-kept-exemption.md). Two lows: generated/distributions.json and usage.json out of date (summaries.ts not run, as instructed).
Previous round:
- N1 (extra animals implied by the chicken leakage left out unsized while they set the sign): **resolved.** Left out under the settled owner decision, and now sized and filed as the fix asked: the `gaps` entry gives about 0.24 extra chickens per switch at about 6 kg CO2e (about −3e-5, −3.3e-5 with remaining suffering, about −4e-6 at 5% extra birds; these match round 2's scratch runs of −2.84e-5, −3.26e-5 and −3.95e-6), the other view (inputs shared across tiers), and calls it the largest effect not counted. `summary` and `story.sentence` name both left-out effects as able to turn the result negative, the extra chickens as the larger. The write-up says it in the Summary, What drives the result and What isn't modelled. Proposal .claude/skills/build-cea/templates/proposals/2026-12-01-leakage-extra-animals.md is filed with both options and a recipe; its list of affected models matches every reader of `cage_crate_market_leakage_share` in models/ (8, this one included) plus `se_chk_leakage_share`.
- Round 2's lows, checked though they don't reopen a round: L1 done (proposal extended); L2 done (`platform_lag_years` 1, 0.5 to 2, and `platform_years_until_effect = min(years_until_effect + platform_lag_years, years_counted)`); L3 and L4 done (wording); L5 done (both gallery quotes verified below); L6 done for round 2.

What the commit changed in the numbers: at best values nothing (2.5 + 1 = 3.5 years, the old platform wait), so the result is the same 2.477e-6; the range moved slightly (−2.91e-6 to 3.98e-5 before, −3.03e-6 to 3.76e-5 now) because the platform wait is no longer drawn on its own. The cap at `years_counted` (5) binds only when the hosted wait is near its top and the lag near its; it keeps the platform part a change adopted within the budget's years (idea-rows.md I1). `min()` is supported by the engine and used by other models. `hosted_years`, `wait_discount` and the canonical `years_until_effect` (2.5) are unchanged. No new high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L1 | low | sensitivity | `platform_lag_years` | The new judgment names no anchor for its size ("platforms adopt after the data exists and has users"). Not a driver (absent from the tornado). | row explainer | Add an anchor to the explainer, e.g. the time from Open Food Facts' or a certifier's open data to a retailer or app taking it in, or "anchored on platform integration cycles of about a year (our judgment)". | none at best |
| L2 | low | presentation | write-up "How this model was checked" | Ends at round 2; stale once round 3 closes. | write-up | Add: "The third round (audit-r3.md) confirmed the fixes and found no high or medium problem." | none |

## Sources checked
New source claims in the fix commit.

| Row | URL | Status | Note |
|---|---|---|---|
| `platform_share`, `platform_lag_years` | https://www.sentientfutures.ai/residency/ | verified (page fetched, scripts/fetch.sh, status 200) | the idea's details in the page data: "Collect and structure the data, and work with publishers to keep it accessible" |
| `years_until_effect` | https://www.sentientfutures.ai/residency/ | verified (same fetch) | "Find the largest welfare-relevant datasets, who holds the rights, and whether crawlers and agents can reach them"; the slug `ai-readable-animal-data` and title "Build animal data that AI can find and use" are on the page |

## Drivers
- Unchanged from round 2. Top of the tornado, all shared: `chicken_vs_person`, `daly_per_sad`, `deaths_per_tco2e`, `discount_rate`, `mobiliser_share`; the climate and suffering weights decide whether the hens add or subtract.
- The model's own drivers are judgments on the reach chain: `ai_purchase_share`, `share_reached`, `chk_share_not_yet_compliant`, `chk_welfare_seeking_share`.
- Larger than any of them and left out by the settled decisions: the extra animals the leakage implies, then the breeds' extra emissions, both now sized and filed as site-wide proposals. Settling those would do most for this model; then a test of food-shopping agents with and without certification data.

Re-stamped (1 Dec 2026): round 3 lows: wording anchor on platform_lag_years (values unchanged). Mechanical: headline unchanged, against 2107a025.

Re-stamped (3 Dec 2026): Steelman route audit (2026-12-03): routes list added from an independent route audit; missed routes sized in gaps; values unchanged. Mechanical: headline unchanged, against be7e6b48.
