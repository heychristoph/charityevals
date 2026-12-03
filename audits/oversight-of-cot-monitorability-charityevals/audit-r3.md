# Audit: oversight-of-cot-monitorability-charityevals, round 3
Result: 9.255e-6 daly/$ = 0.00926 years of healthy life per 1,000 dollars (range 0.000–0.0829, 18% of draws at or below zero, as audit-model prints them: the page's); cause median 0.802 (×0.0115). Verdict: pass.
Model-sha: 53e8db3608e33073144bd8609e3ce8c59a20e12d5c86d65d352d119a943e9056
Rules: 0.7.1
Scope: unchanged from rounds 1 and 2. This is an idea model of the source's measurement-and-audit core: a public monitorability suite run on about 15 frontier reasoning models a year, reviews of system-card claims and reports on the companies' monitoring practice. The source's training studies and model organisms are left out. A dollar is a dollar of the first five years' budget, about $5.82M. Round 3 is a scoped verification of commit c1fef695, the only change to the model, write-up and inventory since round 2. That commit adds one signed harm row, `goodhart_harm_share` −5% (−15% to 0), for the public suite becoming a training target. The row came from section 3 of an independent route review (pr76-pr71.md), anchored on Baker et al. (2025). The row is a sign-side share of modelled value, so this round ran on the strongest model.
Preflight: pass. One low: the simulation is out of date (finding 3). audit-model raises a medium `far-below` (×0.0115 of the cause median, which moved to 0.802 with merges from main). Round 1 traced the cause to Rethink's misalignment preset, a survivable-catastrophe cut of 2.7e-7 per $1M. That trace stands, so it is not a finding. audit-model also raises a low `spread` (2,018×), which the summary states.
Previous round: round 2 had no open high or medium. Its one low (simulation and checked-section wording) was handled in e939e3b7 and is not re-opened.

**The change, verified.**
- *Arithmetic.* The outcome formula now multiplies by (1 + 0.05 − 0.01 − 0.015 − 0.05) = 0.975 instead of 1.025. That is ×0.951, and the result moved from 0.00973 to 0.00926 (×0.951). The range's 95th percentile moved from 0.097 to 0.083. The row is not in the top 12 of the tornado. At its −15% end the result falls about 10%, and at 0 it rises about 5%.
- *Sign and schema.* The row is `domain: signed`, `side_effect: added`, with low ≤ best ≤ high ≤ 0. It has the same shape as `speedup_harm_share` and `hazard_harm_share`. Its gap entry is `catch-all` with a note naming the row, the same handling as the hazard gap. The write-up's side-effects list uses the live token `{{row:goodhart_harm_share}}`, and its What isn't modelled bullet names the new harm. Baker et al. is added to Sources.
- *Separate from the hazard row.* `hazard_harm_share` covers what published stress tests and monitoring writing teach models and others. The new row covers optimisation pressure that the public scores themselves create. These are different mechanisms, so the two rows do not double count.
- *Separate from the gain route.* `eval_uptake_adj` counts the companies keeping monitorability (no training against chains of thought), which the outside measurement encourages. The new row counts the opposite effect of the same measurement. Netting the two is the site's way of handling a gain and a harm from one mechanism.
- *Size.* The row is a judgment, and the explainer says no source sizes it. Baker et al. anchor the mechanism under direct, heavy optimisation against a monitor. A public suite exerts weaker and more indirect pressure, and the companies state policies against direct training on chains of thought. So −5% is a reasonable best guess. The ends are named: −15% if a company tunes training to the public scores, 0 if there is no effect. It is a small share next to the template's −10% to −30% for clearly riskier work.
- *Mitigations claimed.* "Google DeepMind's Gemini 4 Argon report" (avoids training against monitors): Kaufman and Westover quote the report: "Because we avoid training directly against our monitors or using monitor outputs to filter training data" (Argon p. 84). The claim holds as sourced through that post, which is already in the write-up (see finding 2 for the citation). "OpenAI's policy against grading chains of thought": OpenAI's May 2026 investigation (already the source of `years_of_impact`) treats such grading as an accident to detect and fix, which supports the claim.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | double-counting | goodhart_harm_share; unmodelled_benefits_adj | Part of the new harm overlaps with the false reassurance already counted. The goodhart explainer says "A score that looks good would then hide the loss the charity exists to catch". `unmodelled_benefits_adj` already takes about −3% for "false reassurance, where a 'monitorable' verdict helps a company justify a deployment it should not make". A verdict that is wrong because of training pressure is one way that happens. The overlap is at most a point or two. | the two explainers | Add to the goodhart explainer: "This row counts the loss of faithfulness that training pressure from the public scores causes. A 'monitorable' verdict then used to justify a deployment stays in unmodelled_benefits_adj's false reassurance (−3%)." Keep both values. | none at the point, or at most +1–2% if a point were moved |
| 2 | low | source | goodhart_harm_share (explainer) | The explainer cites "Google DeepMind's Gemini 4 Argon report" for avoiding training against monitors. The write-up says "we did not read the report itself", and the quote reaches the model only through Kaufman and Westover. That post also notes an auxiliary reward that was computed over chains of thought in early RL runs, which weakens the mitigation. | Kaufman and Westover (November 2026), fetched this round | Write "(Google DeepMind's Gemini 4 Argon report, p. 84, as quoted by Kaufman and Westover, who note an early auxiliary reward over chains of thought)". | none |
| 3 | low | presentation | generated/distributions.json; inventory; write-up "How this model was checked" | Preflight finds the simulation out of date. The write-up says "Audit round 3 is pending", and the inventory says "audit round 3 pending". | preflight; write-up; inventory/ideas-2026-11.md | Run `npx tsx scripts/summaries.ts`. Replace "Audit round 3 is pending." with "Audit round 3, a scoped verification, found it sound, with no high or medium finding." Set the inventory status to "audit round 3 passes". | none on the point; the page's range is 0.000–0.0829 once regenerated |

**Checked and not new findings.**
- *The misuse-share sentence.* The write-up says the 1% misuse share "roughly doubles the result against a share of zero". It still holds: the tornado gives 0.00474 at 0 against 0.00926 at 1% (×1.95).
- *Write-up text.* The new text uses live tokens. "about -5% (-15% to 0)" in the checked section describes the row and matches it. The write-up makes no comparison with a charity, a median or peers.
- *Route review's other rows.* Section 3's other routes are already modelled or are catch-alls. The one positive route left out, staff moving on to labs and AI security institutes (about +3%), is small, and the review leaves it out. Under fix-don't-flag, a route of that size left out is not a high or medium.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| goodhart_harm_share (source), write-up | https://arxiv.org/abs/2503.11926 | verified (fetched this round) | The abstract contains "agents learn obfuscated reward hacking, hiding their intent within the CoT", under high optimisation pressure from a CoT monitor in training. The authors (Baker, Huizinga, Gao, Guan, Madry, Zaremba, Pachocki, Farhi and others) are OpenAI researchers, so "OpenAI found" is fair. |
| goodhart_harm_share (explainer, mitigation) | https://www.lesswrong.com/posts/DjfeRMnLdNumtcKbK/gemini-4-safety-reports-don-t-demonstrate-low-loss-of | verified (fetched this round) | Quotes the Argon report (p. 84): "Because we avoid training directly against our monitors or using monitor outputs to filter training data". It also notes an early auxiliary reward over the CoT (finding 2). |
| goodhart_harm_share (explainer, mitigation) | https://openai.com/safety-alignment/accidental-cot-grading/ | verified (round 1, as years_of_impact's source) | "CoT had accidentally been graded in some RL runs for released models": grading is treated as an accident, consistent with a policy against it. |

## Drivers
Top inputs by tornado:
1. ai_catastrophe_chance (shared slider).
2. mobiliser_share (shared).
3. win_years_counted (shared).
4. missing_data_discount (shared).
5. @catastrophe.ai_misuse_catastrophe_cut_per_million (shared, Rethink Priorities).

The model's own drivers are:
- eval_uptake_adj: 0.0028–0.0231.
- ai_misuse_cost_share: 0.0047–0.0273.
- ai_counterfactual_adj: 0.0046–0.0170.
- ai_attribution_share_shared.

The new `goodhart_harm_share` is outside the top 12, with a swing of about −10% to +5%. What would most improve the model is unchanged from round 2: a published figure for how much of a frontier company's chain-of-thought monitoring on cyber-capable deployments is aimed at misuse. For the new row, the most useful fact would be any evidence that a company's training choices moved its scores on a public monitorability benchmark without matching gains in faithfulness.

Re-stamped (3 Dec 2026): Round 3 lows: goodhart_harm_share explainer wording (overlap with false reassurance; Argon citation via Kaufman and Westover); values unchanged. Mechanical: headline unchanged, against c1fef695.

Re-stamped (3 Dec 2026): Routes list added (impact-routes.md section 5) with matching gaps entries, and the routes table, chosen version and ceiling check opening the write-up's How the impact would happen; no value or formula changed (any rows counted as changed are the site-wide value-unit rows, value_per_death and kin, rescaled since the audited commit). Mechanical: headline unchanged, against b1ef191d.
