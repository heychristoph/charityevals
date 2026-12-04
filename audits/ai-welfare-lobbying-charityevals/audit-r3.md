# Audit: ai-welfare-lobbying-charityevals, round 3
Result: −1.265e-6 daly/$ = −0.00127 years of healthy life per 1,000 dollars (range −0.542–0.617, 55% of draws at or below zero, as audit-model prints them: the page's); cause median 0.737 (×−0.0017). Verdict: fix needed.
Model-sha: 67ebe033ed4b304418fb43d59605cbab73e204aa5b0322440b571018fb1dd8d7
Rules: 0.8.0
Scope: unchanged from rounds 1 and 2. An idea (theoretical, no runs): lobbying Google, OpenAI, Microsoft, Meta, xAI and Mistral to adopt an exit option, a welfare evaluation per release and preserved weights, plus government work. A dollar is a dollar of the first five years' budget, $1.794M.
Preflight: pass (preflight-r3.txt). The medium `range` on p_ai_can_feel is waived as an owner constraint (fixed 10%). The `simulation` lows are real ranges, but safety_effect_share's ×463 is inflated by finding 1. The `generated` low (simulation out of date) is still open.
Previous round: 1 (high, users' growth) resolved · 2 (medium, three sentences) resolved · 3 (medium, harm_rise anchor) resolved · 4 (medium, draw-share sentence) resolved as asked, but its replacement sentence is wrong once finding 1 is fixed (folded into finding 1) · 5 (low) superseded by the signed branch.

The owner constraints are taken as given: fixed 10%, brain-size weighting, growth projections, no sliders, and the catastrophic-risk cause on the rights-advocacy template.

Checked and holding:
- **R2 #1.** users_growth_to_effect (judgment, `positive`, 2×, 1.3–3.5×) multiplies human_harm_dalys_per_year once. human_harm_dalys is now 5.15 DALYs (2.58 × 2). The AI gain is 101.69 × 0.02509 × 1.13 = 2.88, so outcome_total is −2.27. Its swing is −0.00026 to −0.0034 per $1,000. That is about the 8th widest, though the page's tornado (ordered by log swing) leaves it out of the top 10.
- **R2 #2.** All three sentences are right now.
  - Whole-person weighting: 1 / 0.0016 = ×625 on the gain, giving about 1,800 DALYs against a harm of 5.15. "Several hundred-fold, harm small beside it" holds.
  - The 10% chance: the gain is 28.8 × p, so it equals the harm at p ≈ 0.18. "About a fifth" holds. Rerun: p = 0.2 gives +0.00034, and p = 0.05 gives −0.0021.
  - harm_rise: the harm equals the gain at 0.0005 × 2.88 / 5.15 = 0.00028, or 56% of the best guess. "About half" holds.
  - The harm_rise explainer no longer gives a break-even fraction.
- **R2 #3.** The arXiv 2503.17473 abstract is verified: "No significant effects were detected from experimental conditions … participants who voluntarily used the chatbot more … showed consistently worse outcomes". The explainer's reading matches it.
- **Safety branch, signs.** A positive share is good and is added in outcome_total. Its −2% to +2% swing is symmetric about the base (±0.584 per $1,000 now).
- **Safety branch, side-effect weighting.** Only safety_effect_share carries `side_effect: "added"`, and safety_dalys reads it untagged, so the slider weighs it once (2.16).
- **Safety branch, success step.** success_adj (0.929) is applied once. safety_dalys is outside total_adj and outside (1 + unmodelled_benefits_adj), so it takes no attribution, implementation or missing-data step of this model's.
- **Safety branch, missing-data step.** `destination_reads: ["cause:ai"]` reads the portfolio with its members' missing-data steps: #cause:ai is 0.0314 with it and 0.0629 without (slider 1). With no own missing_data_adj on the branch, the step counts once. A stand-in read without the step on the branch would have skipped it.
- **Bookkeeping.** The two gaps entries are gone. Both routes are `modelled` with the shared rows. Every `{{row:…}}`, `{{low:…}}` and `{{high:…}}` in the write-up and summary names an existing row.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | units | safety_dalys (and the summary's and write-up's range sentences) | `#cause:ai` returns the AI-safety portfolio's result per dollar in **units of value** (model.ts modelResult: "its bottom line per dollar in common units (units of value)"), not healthy years. safety_dalys multiplies it as if it were DALYs per dollar, so the branch is overstated ×$uov_per_daly (×51.06 at the defaults). The prose built on it is then wrong. The summary says the range "from {{low}} to {{high}} … is almost all the AI-safety effect", and the write-up says it "sets almost all of the range" and that "the result's range … is almost all that effect". After the fix, the harm to people sets the low end, and the safety effect only about ±0.011. The precedent is threat-modeling-institute-charityevals: it reads `#cause:climate` as `climate_value_per_dollar` ("units of value / $") into uov_bridged, which divides by $uov_per_daly. | Scratch evaluation: #cause:ai = 0.03143 UoV/$. The portfolio's grant-weighted mean of its six members' headlines is 0.615 years per $1,000 = 0.03143 / 51.06 × 1000, and bottomLine's common ÷ native is 51.06. At safety_effect_share = 0.01, safety_dalys = 0.01 × 1,794,000 × 0.03143 × 0.929 = 524 "DALYs" (should be 10.3). Scratch copy with the fix, through audit-model: page range −0.542–0.617 → **−0.062–0.013**, draws ≤0 55% → 64%, safety_effect_share swing ±0.584 → ±0.0114. harm_rise_from_protections is the top driver again (+0.0016 to −0.027). | Set safety_dalys to `safety_effect_share * cost_total * #cause:ai / $uov_per_daly * success_adj`. Explainer: "… × the AI-safety portfolio's value per dollar (#cause:ai, live, in units of value) over the shared value of a healthy year ($uov_per_daly) …". Regenerate the simulation (`npx tsx scripts/summaries.ts`). Then rewrite from the new range. Summary and write-up Summary: "Its range, from {{low}} to {{high}} per $1,000, comes mostly from the guessed harm to people at the low end and the AI-safety effect either way: the figure is mostly uncertainty." Write-up drivers: replace "sets almost all of the range, either way" with "moves the result about as far as the harm to people, either way". The "at 1% either way larger than the welfare gain and the harm together" sentences still hold after the fix (10.3 against 2.88 + 5.15) and can stay. | none on the figure (best guess 0). The range shrinks about 10× and the safety swing 51×. |
| 2 | medium | presentation | safety_effect_share explainer; write-up "AI safety, either way" | Both call the AI-safety benchmark "the median of the site's AI-safety models, read live". `#cause:ai` is the portfolio in assumptions `portfolios.ai`: Redwood Research, FAR.AI, GovAI, Epoch AI, IAPS and MATS, weighted by Coefficient Giving's 2025 grants (normalization.md 2.8). That is 0.615 years per $1,000 at the defaults, far from a median of the site's AI-safety models. A reader would misjudge the size of the ±2% range by an order of magnitude. Site text should also not name a median. | ranking.ts causeFigure; assumptions/default.json portfolios.ai. Members' headlines: 0.025, 0.413, 2.31, 0.029, 1.83, 2.66 per $1,000. | In both places, write "a dollar to the AI-safety charities the site ranks, weighted by the largest AI-safety funder's 2025 grants (#cause:ai, read live)", and drop "median". | none |
| 3 | low | presentation | summary; write-up Summary | "a harm of about the same size to people … a little larger at the defaults": after R2 #1 the harm (5.15) is 1.8× the gain (2.88). | Row values above. | "less a harm to people nearly twice its size at the defaults". | none |
| 4 | low | presentation | write-up routes table | The first two routes say "about a tenth" each, but `routes` gives 0.3 each. | model JSON routes. | After finding 1, set both from the corrected sizes (gain about 3, harm about 5, safety about 10 each way at ±1%) and match the table to the JSON. | none |
| 5 | low | source | users_growth_to_effect | The cited OpenAI sensitive-conversations page has none of the anchors (400M → 800M weekly, Gemini 450M → 900M monthly). Round 2's #7 says the same of users_targeted, still open. | Round 2 page check. | Cite OpenAI's DevDay statement (6 October 2025, 800M weekly) and Google's I/O 2026 post (900M monthly), as in round 2's #7. | none |
| 6 | low | presentation | harm_rise_from_protections explainer | The RCT also reports that "higher trust and social attraction towards the AI chatbot are associated with higher emotional dependence". That is the direction a welfare framing could push, and the explainer leaves it out. | arXiv 2503.17473 abstract. | Add one clause saying so, and that it is why the range runs to 0.5%. | none |
| 7 | low | presentation | write-up "How many AIs" | Round 2's #6 is still open: "grown to today at the trend below" is attached to world_tokens_per_second, which isn't grown. | Formulas. | Move the phrase to the person_equivalents_now sentence. | none |
| 8 | low | presentation | generated | The simulation is out of date (preflight). | preflight-r3.txt | Run `npx tsx scripts/summaries.ts` after finding 1. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| harm_rise_from_protections | arxiv.org/abs/2503.17473 | verified | n=981, four weeks. "No significant effects were detected from experimental conditions". Heavier voluntary use goes with worse outcomes. |
| safety_effect_share | anthropic.com/research/end-subset-conversations | verified | "it has broader relevance to model alignment and safeguards"; "rare, extreme cases of persistently harmful or abusive user interactions" |
| safety_dalys (#cause:ai) | assumptions/default.json portfolios.ai; src/engine/model.ts modelResult | checked | Units of value per dollar (finding 1). Grant-weighted portfolio, not a median (finding 2). |
| users_growth_to_effect | openai.com/index/strengthening-chatgpt-responses-in-sensitive-conversations/ | unsupported (low) | The growth anchors are not on this page (finding 5) |
| others | as in rounds 1–2 | unchanged | |

## Drivers
After finding 1's fix (scratch copy):
1. harm_rise_from_protections: judgment, now anchored on the RCT. Sets the sign: +0.0016 to −0.027 per $1,000.
2. safety_effect_share: signed judgment with no direction anchor, ±0.011.
3. share_time_distressed: judgment.
4. params_per_model: judgment (brain-size measure).
5. compute_growth_per_year: estimate (Epoch, verified), widened past 2030.

users_growth_to_effect and share_users_at_risk come next. What would most improve the model is a measured effect of welfare framing on users' beliefs and reliance, since that sets the sign.
