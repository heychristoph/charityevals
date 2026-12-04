# Audit: ai-welfare-lobbying-charityevals, round 4
Result: −1.265e-6 daly/$ = −0.00127 years of healthy life per 1,000 dollars (range −0.0621–0.0129, 64% of draws at or below zero, as audit-model prints them: the page's); cause median 0.737 (×−0.0017). Verdict: pass.
Model-sha: f594aa28e81a4d38e5324bf92e68b03ff5356c065aecf2c19de9315cb8e08980
Rules: 0.8.0
Scope: unchanged from rounds 1–3. This is an idea (theoretical, no runs): a charity that lobbies Google, OpenAI, Microsoft, Meta, xAI and Mistral to adopt an exit option, a welfare evaluation per release and preserved weights, and works with governments. A dollar is a dollar of the first five years' budget, $1.794M.
Preflight: pass (preflight-r4.txt, re-run unchanged). The medium `range` on p_ai_can_feel is waived as an owner constraint (fixed 10%). The `simulation` lows are real ranges on a net near zero. The `generated` low is a tool disagreement, not a stale file: `npx tsx scripts/summaries.ts --check` passes, and the stored quantiles match audit-model's range (see low 4).
Previous round: 1 (high, units) resolved · 2 (medium, benchmark wording) resolved · lows 3, 6 and 7 resolved · low 5 mostly resolved (see low 3) · low 4 aligned with the JSON (see low 2) · low 8, see low 4.

The owner constraints are taken as given: fixed 10%, brain-size weighting, growth projections, no sliders, and the catastrophic-risk cause on the rights-advocacy template.

Checked and holding:
- **R3 #1 (units).** safety_uov = `safety_effect_share * cost_total * #cause:ai * success_adj` (UoV, effect section), and safety_dalys = `safety_uov / ($uov_per_daly)` (bridges section). outcome_total adds safety_dalys outside total_adj and (1 + unmodelled_benefits_adj). At the defaults, safety_uov and safety_dalys are 0 and outcome_total is −2.27. In a scratch run at safety_effect_share = 1%, safety_uov is 523.9 UoV and safety_dalys is 10.26 DALYs ($uov_per_daly 51.06), matching round 3's expected 10.3.
  - The page's range, −0.0621 to 0.0129, and its 64% of draws at or below zero match round 3's scratch fix exactly. The safety swing is now −0.0127 to +0.0102.
  - No INV-2b violation. Other models also add their own rows to the bridges section (the-bail-project-charityevals-advocacy, innocence-project-charityevals), so a second bridge row is an accepted form.
  - The checks report no invariant violation, and `npm run check` reproduces the figure.
- **Prose after the fix.**
  - Summary and write-up range sentence: "comes mostly from the guessed harm to people at the low end and the AI-safety effect either way". This holds. The low end (−0.062) is a joint draw past harm_rise's alone (−0.027), and the safety effect is the only input that swings far both ways.
  - Drivers: "moves the result about as far as the harm to people, either way". This holds: a 0.023 swing against 0.029.
  - "At about half the best guess the harm equals the AI gain" holds: 0.00028 / 0.0005 = 56%.
  - "Even at 1% either way larger than the welfare gain and the harm together" holds: 10.26 against 2.88 + 5.15 = 8.03.
  - "(51 times too large in its range)" in the checked section is right.
- **R3 #2 (benchmark).** The safety_effect_share explainer and the write-up now say "the site's AI-safety portfolio, six AI-safety charities weighted by Coefficient Giving's 2025 grants". This matches assumptions/default.json `portfolios.ai`: Redwood, FAR.AI, GovAI, Epoch AI, IAPS and MATS, from Coefficient Giving's 2025 grants. Neither text says "median".
- **New sources.** The Google I/O 2026 quote is verified (below), and so is the Gemini app's 400M monthly a year earlier. The RCT's trust–dependence finding is in the write-up's harm bullet, as round 3 asked. "Grown from the May 2026 count to today" now sits on person_equivalents_now, which carries the growth term.
- **Nothing new broke.** No peer, median or average is mentioned (preflight peer check passes). Every `{{row:…}}`, `{{low:…}}` and `{{high:…}}` resolves (check.ts passes). The charity record is unchanged and still matches the idea.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | safety_dalys explainer | The explainer is the template's boilerplate ("The bridge from UoV into healthy years (docs/normalization.md 2.6): fixed, don't edit."). A reader of the row can't tell it is the AI-safety branch's own bridge. | Model JSON row 69. | "The AI-safety value (safety_uov) in healthy years, by the shared value of a healthy year (docs/normalization.md 2.6)." | none |
| 2 | low | presentation | routes (shares and route 2's note) | The shares (0.3, 0.3, 0.03, 0.01, 0.4, 0.4) add up to 1.44. impact-routes.md step 2 asks for each route's share of the sum of absolute sizes. Route 2's note, "At the best guesses about the size of the AI gain", understates the harm: it is 1.8× the gain (5.15 against 2.88). | Row values at the defaults; at ±1% the safety effect is about 10.3. | Treat the safety branch as one size, about 10 at ±1%, split over its two directions. Then: gain 0.15, harm 0.3, each safety direction 0.27, training 0.02, government 0.01, roughly. Match the write-up table ("about a sixth", "about a third", "about a quarter each way"). In the note write "At the best guesses nearly twice the AI gain, so it decides the sign." | none |
| 3 | low | source | users_targeted, users_growth_to_effect | Both rows' `source.url` is Google's post, which verifies 900M (Gemini). OpenAI's 800M weekly (DevDay) and the "about 400 million weekly users in February 2025" in users_growth_to_effect have no link. | Fetched page (below). | Add the DevDay link (openai.com/devday or a dated report of the 6 October 2025 keynote) to the explainers. For February 2025, cite OpenAI's statement then, or drop the figure and keep October 2025 against Gemini's year. | none |
| 4 | low | presentation | generated | Preflight still reports the simulation "out of date", but `summaries.ts --check` passes, and the stored quantiles (−0.06211…0.01291, zero 0.635) are audit-model's. The two tools disagree, and the model is not stale. | preflight-r4.txt, re-run at 13:18; summaries --check exit clean. | Nothing for the model. Report the preflight/summaries mismatch to whoever owns scripts/preflight.ts (`sameJson` against the stored entry). | none |
| 5 | low | presentation | write-up "What drives the result", first bullet | The bullet lists the years counted and AI's growth first, saying they "multiply the reach". They multiply the harm to people too, so the net effect is small: win_years_counted moves the result only −0.00059 to +0.00006, 11th in the tornado. compute_growth_per_year is 5th. | Tornado. | Move the bullet after the harm and safety bullets. Add "they scale the harm to people as well, so they move the net result less than the reach". | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| users_targeted, users_growth_to_effect | blog.google/innovation-and-ai/sundar-pichai-io-2026/ | verified | "Last year at I/O, the Gemini app had 400 million monthly active users. Today, we’ve surpassed 900 million, more than doubling in a year." The same page has "over 3.2 quadrillion per month" (google_tokens_per_month). |
| users_targeted (ChatGPT 800M weekly) | none given | unlinked (low 3) | Named in the source title only. |
| safety_uov (#cause:ai) | assumptions/default.json portfolios.ai | checked | Six members, Coefficient Giving 2025 grants. Read in UoV and bridged by $uov_per_daly. |
| harm_rise_from_protections, safety_effect_share, compute_growth_per_year | as in round 3 | unchanged | Verified in rounds 1–3. |

## Drivers
1. harm_rise_from_protections: a judgment anchored on the OpenAI–MIT RCT. It sets the sign: +0.0016 to −0.027 per $1,000.
2. safety_effect_share: a signed judgment with no anchor for its direction, −0.0127 to +0.0102.
3. share_time_distressed: a judgment, −0.0026 to +0.0052.
4. params_per_model: a judgment (the brain-size measure), −0.0025 to +0.0052.
5. compute_growth_per_year: an estimate (Epoch, verified), widened past 2030, −0.0028 to +0.0022.

What would most improve the model is still a measured effect of welfare framing on users' beliefs and reliance, since that sets the sign. Next would be any evidence on whether welfare asks crowd out safety asks with the same companies.
