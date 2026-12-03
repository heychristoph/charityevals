# Audit: reliability-tracker-charityevals, round 3
Result: 7.214e-5 daly/$ = 0.0721 years of healthy life per 1,000 dollars (range 0.000–0.699, 19% of draws at or below zero, as audit-model prints them: the page's); cause median 0.802 (×0.090). Verdict: fix needed.
Model-sha: 4d26356f74eb81733571e12e4698c7c8f492f2877c73d36b9455054773ba1226
Rules: 0.7.1
Scope: a scoped verification of the change since round 2 (commit 878817fe: the model, the write-up and the idea row in inventory/ideas-2026-11.md). Promises, the source's third class of statement, are now scored. The change follows section 4 of the independent route audit (steelman/routes/pr76-pr71.md). It adds `promise_item_share` 0.25 (0.10–0.35), `promise_misuse_share` 0.25 (0.15–0.40) and `promise_cf` 0.20 (0.10–0.35). It renames the old rows to `prediction_misuse_share`, `prediction_cf_misuse` and `prediction_cf_misalignment`, and turns `misuse_claim_share`, `ai_cf_misuse` and `ai_cf_misalignment` into item-weighted mixes. The budget is unchanged. The idea and its version are otherwise as in rounds 1 and 2: Forethought's "Reliability tracking", narrowed to people who shape decisions about AI, an Amsterdam-based new charity on the shared five-year budget rows.
Preflight: pass. The only line is a low one: generated/distributions.json is out of date.
Previous round: round 2 passed with no high or medium. Round 1's high and three mediums stay resolved. One caveat: round 1's medium 3 (a misuse share defined over a different base from the one the chain applies it to) comes back in part for the new promise share; see finding 1.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | source | promise_misuse_share | **The anchor sits above every count, and the base is mixed.** This row carries the change's gain: promises supply 0.0625 of the 0.0775 misuse share, and 70% of the misuse items' counterfactual-weighted value. Its 25% rests on design anchors: the frameworks' thresholds are about half misuse, and FLI's practice indicators about a quarter. It is then halved "because many promises tracked are not about safety". No count was made, although the same row family counts predictions from tracker data (round 1's fix). The one promise dataset the model cites gives far less. Of SiPoly's 161 promises, none is about weapons, cyber or bio safeguards. Two are borderline, both from EO 14110: agencies' assessments of AI risks to critical infrastructure, and developers' reporting of red-team results. That is 0–2 of 161 (0–1.2%), 0–2 of the 35 catastrophe-relevant promises (capabilities, AGI timelines, risk and safety; 0–6%), and 0–2 of the 15 risk-and-safety promises (0–13%). None of the Seoul commitments the Seoul Tracker grades is specific to misuse; they are "red line" risk evaluation policies in general. **The base:** the halving step defines the share over all promises, products included. But `misuse_claim_share` and `ai_misuse_cost_share` are applied to the catastrophe-relevant items, and `catastrophe_relevant_share` (0.6) already removes product items. Round 1's medium 3 fixed this same mismatch for predictions. The write-up's claim that "promises about misuse safeguards are far more common than predictions about misuse attacks" fails on SiPoly's own data: 0–2 of 161 promises against 2–3 of 211 catastrophe-relevant predictions. | SiPoly claims API (pages 1–9, 404 items: 243 predictions, 161 promises), retrieved 3 December 2026, our count: 106 promises are tagged products, 15 risk-safety, 20 capabilities, 1 agi-timelines. Seoul Tracker page (WebFetch, 3 December 2026). ai-company-ratings-agency's `misuse_rating_share` explainer: 7.5 of 31 catastrophe-relevant FLI indicators, counting half of each framework indicator. | Define the row over catastrophe-relevant promises (label: "Catastrophe-relevant promises: share about weapons, cyber or bio safeguards"). Drop the halving for non-safety promises, which `catastrophe_relevant_share` already applies. Anchor it on counts: SiPoly's catastrophe-relevant promises (0–2 of 35, 0–6%) and its risk-and-safety ones (0–2 of 15, 0–13%); the eight Seoul commitments, none specific to misuse. Make FLI's 24% the high anchor, for a tracker that itemises each framework threshold as a promise. Best 0.12, range 0.04–0.30. In the write-up, replace "promises about misuse safeguards are far more common than predictions about misuse attacks" with the counts, and recheck "Much of the result comes from the misuse items, mostly companies' promises" at the new value. | 0.072 → 0.051 (−29%) at 0.12. At 0.15: 0.056 (−23%). At 0.10: 0.048 (−34%). |
| 2 | low | sensitivity | promise_item_share | The range's high end (0.35) sits below its one counted anchor: SiPoly, 161 of 404 items, 40% (verified). The explainer gives a reason for the lower best guess (SiPoly's promises are mostly product promises, and our tracker centres on predictions), but the high end should still reach the anchor. | SiPoly API count, above. At 0.40 the result is 0.092 (+27%). | Set high to 0.45 and add "SiPoly's 40% as the high end's anchor, for a tracker scoring promises as fully as SiPoly". | none at best; the range widens |
| 3 | low | structure | ai_cf_misuse | Formula divides by `misuse_claim_share`. With `promise_item_share` and `prediction_misuse_share` both at 0 (a reader's override, outside the ranges), it is 0/0. The result then becomes NaN: our run gives NaN for `ai_counterfactual_adj` and the headline. | Engine run with those two inputs at 0. | `if(misuse_claim_share > 0, <current formula>, prediction_cf_misuse)`. The same guard for `ai_cf_misalignment` against `misuse_claim_share` = 1. | none at defaults |
| 4 | low | presentation | gaps, overlap entry; promise_cf explainer | "That change is counted once here, through promise_cf, which takes the existing promise trackers out" reads as if `promise_cf` netted the sibling ideas. It nets the running trackers. The sibling ideas are left un-netted by I8, as the next sentence says. | Model text. | Write "The tracker's scores of AI companies' promises end in the same change as the ratings agency's and frontier lab accountability's work. Neither runs, so neither is netted (I8). The running promise trackers are netted through promise_cf." | none |
| 5 | low | source | promise_cf | The Seoul Tracker page does not state "launched February 2025" (it shows the commitments' 10 February 2025 deadline), and it does not mention Watchtower. Both are plausible, but the cited page does not support them. | WebFetch of https://www.seoul-tracker.org/ (fetch.sh: HTTP 403), 3 December 2026. | Cite the Midas Project's page for Watchtower and the launch date, or write "graded against the 10 February 2025 deadline". | none |
| 6 | low | structure | generated/distributions.json | Preflight low: the stored simulation is out of date. | Preflight. | Run `npx tsx scripts/summaries.ts`. | none |

## Verification of the change

- **Arithmetic: correct.** At the defaults, from the engine:
  - `misuse_claim_share` = 0.75 × 0.02 + 0.25 × 0.25 = 0.0775.
  - `ai_cf_misuse` = (0.75 × 0.02 × 0.35 + 0.25 × 0.25 × 0.20) / 0.0775 = 0.229.
  - `ai_cf_misalignment` = (0.75 × 0.98 × 0.50 + 0.25 × 0.75 × 0.20) / 0.9225 = 0.439.
  - `ai_counterfactual_adj` = 0.252 (healthy-years weights: misuse 12,920, misalignment 1,554).
  - The result is 0.0721, as the route audit expected (0.072).
  - The nesting is exact: with `promise_item_share` at 0, the model gives 0.03976, round 2's result to four digits, with misuse 0.02 and counterfactuals 0.35 and 0.50.
  - The mixes weight by items, then by healthy years in `ai_counterfactual_adj`, the same two-stage way the family weights its branches. No factor is applied twice.
- **Double counting: none found within the model.**
  - The budget is fixed and promises take the place of predictions (weights sum to 1).
  - Promises sit inside the one `tracker_uptake_adj` and the one AI branch, with no second branch.
  - SiPoly is netted in both counterfactuals, each for its own item class.
  - **Sibling ideas:** ai-company-ratings-agency and frontier-lab-accountability are unfounded ideas, never summed or netted against this one (I8). Their counterfactuals net the same running organisations: FLI's index and the Midas Project in the ratings agency's 0.25/0.20; METR, Epoch and the security institutes in frontier lab accountability's 0.45/0.60. `promise_cf` 0.20 nets FLI, the Midas Project and SiPoly, consistent with the ratings agency's figures for the same graders. The write-up says neither idea is netted, and the idea row names the overlap.
  - Low 4 is wording only.
- **promise_cf (0.20, 0.10–0.35): anchored.** Verified on the cited pages:
  - FLI grades nine companies, in editions of November 2024, July 2025, December 2025 and July 2026 ("about twice a year").
  - The Seoul Tracker grades sixteen signatories as Fulfilled, Partial or Unfulfilled.
  - SiPoly has 161 promises, scored kept, partly kept or broken.
  - Low 5 covers two unsupported details.
- **promise_item_share (0.25): anchored.** The Forethought quote is verified. SiPoly's 40% is verified. See low 2 for the range.
- **Write-up and idea row:**
  - They describe the change, use live placeholders, and compare with no peer or median.
  - They mark round 3 as pending, which the builder updates after this round.
  - One sentence fails (finding 1).

## Sanity check

The page shows 0.072 years per $1,000, a range of 0–0.70, and 19% of draws at zero (the new charity closing). It is ×0.09 the cause median, a gap round 1 traced to the misalignment preset and that is not tuned toward. The +81% from scoring promises comes almost entirely from valuing 25% × 25% of items at the misuse preset, the route audit's own diagnosis. That makes `promise_misuse_share` the row to get right, and the counted data put it well below 25% (finding 1). After the fix the result is about 0.05, still above round 2's 0.040, because counted misuse promises remain and `promise_cf` is low.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| promise_item_share | https://www.forethought.org/research/concrete-projects-in-agi-preparedness | verified | "classifies them (factual claims, predictions, promises)", in the Reliability tracking paragraph. |
| promise_item_share | https://sipoly.si/wp-json/sipoly/v1/claims (pages 1–9) | verified | 404 items: 243 predictions, 161 promises (40%). Of the promises, 146 are by organisations and 15 by people. |
| promise_misuse_share | same API | not consistent with 25% (finding 1) | 0 clear and 2 borderline misuse-safeguard promises (EO 14110 critical-infrastructure risk assessments; developers' reporting of red-team results). 35 promises are catastrophe-relevant and 15 risk-and-safety. |
| promise_misuse_share | models/catastrophic-risk/ai-company-ratings-agency-charityevals.json | verified | `misuse_rating_share` 0.24 (0.13–0.37), from 7.5 of 31 catastrophe-relevant FLI indicators. These are practice indicators, not promises. |
| promise_cf | https://www.seoul-tracker.org/ | partly verified | fetch.sh returned 403; read with WebFetch. 16 companies; Fulfilled 6, Partial 4, Unfulfilled 6; a Feb 10, 2025 deadline. Neither the launch date nor Watchtower appears on the page (low 5). |
| promise_cf | https://futureoflife.org/index | verified | "nine leading AI companies on 37 indicators spanning six critical domains". Four editions, November 2024 to July 2026. |

## Drivers
1. `$ai_catastrophe_chance` (shared slider, judgment): 0.0055–0.72 across its range.
2. `@catastrophe.ai_misuse_catastrophe_cut_per_million` (shared estimate): 0.020–0.59. The misuse share's leverage runs through it.
3. `mobiliser_share` and `win_years_counted` (shared): 0.012–0.24 and 0.016–0.22.
4. `tracker_uptake_adj` (judgment, the model's largest own driver): 0.019–0.115.
5. `promise_cf` (judgment, 0.051–0.104) and `promise_misuse_share` (judgment, 0.056–0.096). The second is the change's lever.

What would most improve the model: count the catastrophe-relevant promises a tracker would score, from SiPoly, the Seoul Tracker and the frameworks' itemised commitments, as round 1 did for predictions (finding 1).
