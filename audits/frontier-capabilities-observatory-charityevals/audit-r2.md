# Audit: frontier-capabilities-observatory-charityevals, round 2 (scoped verification of round 1)
Result: 5.991e-4 daly/$ = 0.60 years of healthy life per 1,000 dollars (range 0.000–6.46, 19% of draws at or below zero, as audit-model prints them: the page's); cause median 1.90 (×0.32).
Verdict: pass
Model-sha: 0c54904cc26f3fe11c3fec332f3b2ee66e7ad7a1d2d7b0b0effa6d6943f97d25
Rules: 0.5.11
Scope: unchanged from round 1. This is an idea (theoretical, no runs): our version of the source's programme, which is high-compute elicitation and "now vs. then" comparisons on cyber offence, autonomous agents and AI R&D, briefed to US decision-makers. The budget is five years, $5.41M. This round checks only round 1's high and medium findings, the fix commit a82aa0cc, and anything the fix broke.
Preflight: passes. Its only line is a low: generated/distributions.json is out of date. The worktree holds a fresh, uncommitted simulation, and audit-model's page range comes from it. audit-model reports 0 lint and invariant findings.
Previous round (audit-r1.md: 1 high, 2 medium, 6 low):
- H1 (counterfactual misses CAISI and is applied to all the work alike): **resolved**.
- M2 (uptake lowered for thin evidence, and its ends restated the chance of staying small): **resolved**.
- M3 (Palisade and CivAI counted in both the counterfactual and the attribution): **resolved**.
- Lows 4–8: fixed as proposed. Low 9 (the simulation) is the owner's step.

Owner rule on power concentration (2026-12-02): met. ai_misuse_spend_share counts only cyber-offence demonstrations. Nothing in the model, the write-up or the charity record puts coups, secret loyalties or power grabs into the misuse share. The page lists the power-concentration example under other initiatives, not this one.

## Round-1 findings checked

| R1 # | Severity | Status | Check |
|---|---|---|---|
| 1 | high | resolved | The fix takes option (a). Two ranged judgments are added: `ai_misuse_counterfactual_adj` at 0.35 (0.2–0.6) and `ai_misalignment_counterfactual_adj` at 0.55 (0.3–0.8). `ai_counterfactual_adj` is now their mix, weighted by `ai_misuse_value_share`. That new row is the cyber part's share of w_ai's value (deaths × value_per_death × dalys_per_death_value + future), from the added rows `ai_misuse_deaths_per_million` and `ai_misuse_future_per_million`, which follow the template's ai_deaths/ai_future formulas at the misuse preset. At the defaults it computes 0.976, which gives counterfactual_adj 0.3548 (scratch evaluation of the rows). A per-part counterfactual weighted by value is the right algebra: Σ vᵢcᵢ = V × Σ(vᵢ/V)cᵢ. The other AI adjustments are common to both parts. The draws are recomputed per draw, so they stay correlated. CAISI is named in the misuse explainer, in the write-up's list (now item 1) and in the summary. What the observatory adds beyond CAISI is stated: speed, publishing for Congress and the public, and larger inference budgets. The boundary with the independent AI auditors idea (R1 low 5) is added to the `ai_counterfactual_adj` explainer and to the write-up. Sources re-checked: the NIST GLM-5.3 page (17 Sept 2026) says GLM-5.3 "lags the capability level of the U.S. frontier by about four months" (see low 1 on the quote's wording). The Kimi K3 joint UK AISI/CAISI cyber assessment (23 July 2026) is verified. The pre-deployment agreements with Google DeepMind, Microsoft and xAI (NIST, 5 May 2026; Axios, CIO Dive) are verified. |
| 2 | medium | resolved | `research_uptake_adj` is 1 (0.4–1.2). Its ends are defined per unit of work at a running observatory: AI Digest, with no briefings reported, is the low end; Palisade, "cited repeatedly by members of Congress", is the high end. The explainer says that staying small is `scale_share_if_running` and that thin evidence is the shared missing-data discount, not a lower best guess. The write-up's uncertainty paragraph now says thinness widens the range. It no longer gives a "six times" span. |
| 3 | medium | resolved | `ai_attribution_share_shared` is 0.88 (0.7–1). Its explainer keeps only the task suites others built (Inspect, public CTFs, METR's and Epoch's benchmarks). It says Palisade, CivAI and CAISI are "in the counterfactual only". Adopters (officials, labs) stay under mobiliser_share. |

Effect of the three fixes together: 0.76 × (1/0.9) × (0.88/0.8) × (0.3548/0.55) = 0.60, matching audit-model's 0.5991.

## New findings (from the fixes)

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | ai_misuse_counterfactual_adj `source.quote` and explainer | (a) The quote "with a lag of approximately four months" is not on the page. The page says GLM-5.3 "lags the capability level of the U.S. frontier by about four months". The number is right; the wording is not verbatim. (b) The explainer lists "DeepSeek V4 Pro about eight months, April 2026" as an example of CAISI's cyber-capability assessments. CAISI's DeepSeek V4 Pro evaluation (published 1 May 2026) is a general capability evaluation across its benchmarks, not a cyber assessment. | nist.gov/news-events/news/2026/09/caisis-assessment-zais-glm-53-cyber-capabilities (fetched); nist.gov/news-events/news/2026/05/caisi-evaluation-deepseek-v4-pro (search) | (a) Set the quote to "lags the capability level of the U.S. frontier by about four months". (b) Write "and evaluates others' general capabilities the same way (DeepSeek V4 Pro about eight months behind, May 2026)", or drop that example. Give the Kimi K3 joint cyber assessment as the second cyber example. | none |
| 2 | low | normalization | ai_misuse_value_share | The explainer says the row is weighted "as w_ai weights the branch", but it is not. In w_ai the engine weights ai_future_dalys (marked `never_started`) by $never_started_weight, which is 0 by default. The new rows `ai_misuse_future_per_million` and `ai_future_per_million` enter this formula unweighted. So the value share is 0.976 where w_ai's own split is 0.980. | scratch evaluation: with the future terms 0.9758, without 0.9797; counterfactual 0.35485 vs 0.35406 | Multiply both future terms in the formula by `$never_started_weight` (or mark `ai_misuse_future_per_million` `never_started` if the engine applies the weight in formulas), so the share follows the reader's setting as w_ai does. | −0.2% (0.599 → 0.598) |
| 3 | low | presentation | story.questions.ai_misuse_counterfactual_adj | The question is inverted. "How much of its cyber demonstrations would government evaluators and others show decision-makers anyway?" labels a slider whose value (35%) is the share no one else would show. A reader would read 35% as "shown anyway", and moving the slider up would raise the result. The question it replaced had the right sense. It is low only because the row is not among the page's five questions at the default settings: its share of the uncertainty is 1.5%, ninth, and pickDrivers stops at five. If a reader's settings brought it in, it would mislead (a medium under story.md). | src/components/ModelLayers.tsx Question (the label is the story question, the value is the row's); uncertainty drivers computed at the defaults | Write "How much of its cyber demonstrations would no one else show decision-makers now?" | none |
| 4 | low | source | ai_misalignment_counterfactual_adj `source` | The source is the Palisade fundraiser's "briefed dozens of policymakers". That passage is about briefing reach, not about how much of the autonomy and progress work METR and Epoch already cover, which is what the row judges. | row source vs explainer | Cite METR's time-horizon measurements (or Epoch's Benchmarking Hub) with a quote showing that per-model autonomy and progress series are published. | none |

Checked without a finding:
- The unused branches' evidence, counterfactual and attribution rows are now 1 (0.5–1), "unused", as the template says. The seven zero rows are `observed` 0, citing the programme as defined, with the bio exclusion pointing to "Biological uplift demos" (R1 low 6).
- The write-up's "more than three times across the range" for the mix matches the tornado: ai_misuse_spend_share 0.258–0.940, 3.6×. Its "about one draw in five" matches 19%. Its "almost all of the result" matches the value share of 0.98.
- No lint or invariant findings on the changed model (audit-model, Findings 0).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| ai_misuse_counterfactual_adj (quote) | nist.gov/news-events/news/2026/09/caisis-assessment-zais-glm-53-cyber-capabilities | verified number, quote not verbatim | "lags the capability level of the U.S. frontier by about four months" (17 Sept 2026); new low 1 |
| ai_misuse_counterfactual_adj (explainer) | nist.gov/news-events/news/2026/07/uk-aisi-caisi-preliminary-assessment-kimi-k3s-cyber-capabilities | verified | joint UK AISI/CAISI assessment, 23 July 2026: "Kimi K3 performs significantly below the most recent frontier cyber-capable models" |
| ai_misuse_counterfactual_adj (explainer) | NIST CAISI agreements with Google DeepMind, Microsoft, xAI (5 May 2026; Axios, CIO Dive coverage) | verified by search | pre-deployment and post-deployment testing agreements |
| ai_misuse_counterfactual_adj (explainer) | nist.gov/news-events/news/2026/05/caisi-evaluation-deepseek-v4-pro | verified by search, wording | about 8 months behind the frontier, but a general evaluation, not a cyber one; new low 1 |
| research_uptake_adj, ai_misalignment_counterfactual_adj | Palisade 2026 fundraiser (LessWrong) | verified in round 1 | quotes unchanged |

## Drivers
1. ai_catastrophe_chance (shared slider): 0.046–5.99 (32% of the uncertainty)
2. @catastrophe.ai_misuse_catastrophe_cut_per_million (shared Rethink preset): 0.083–5.75 (26%)
3. mobiliser_share (shared): 0.10–2.00
4. win_years_counted (shared): 0.13–1.83
5. missing_data_discount (shared): 0.12–1.20

The model's own judgments are ai_misuse_spend_share (0.26–0.94), research_uptake_adj (0.24–0.72) and ai_misuse_counterfactual_adj (0.35–1.01). Each now names its reference class. The cyber counterfactual is anchored on CAISI's and AISI's published per-model cyber assessments. What would most improve the model: a count of how often CAISI and AISI publish cyber assessments, and how soon after release, which would place the cyber counterfactual within its 0.2–0.6 range.

Peers (for the owner, never in site text): 0.60 against a cause median of 1.90 (×0.32). It is about 25× METR (0.024). As in round 1, the gap comes from ai_misuse_cost_share (0.33) at the shared misuse preset. The lower cyber counterfactual narrows it.

Re-stamped (2 Dec 2026): Round-2 lows fixed: CAISI quote verbatim, DeepSeek V4 Pro marked a general evaluation, ai_misuse_value_share weights the future through a never_started row (ai_misuse_future_dalys) as w_ai does, the cyber counterfactual's story question turned to the share no one else would show, ai_misalignment_counterfactual_adj cites METR's time-horizon page; the boundary with independent AI auditors names Illinois' Artificial Intelligence Safety Measures Act and the EU's General-Purpose AI Code of Practice. Mechanical: headline 0.5991 → 0.5977 (−0.22%), 8 rows changed, against a82aa0cc.

Re-stamped (3 Dec 2026): Steelman route audit (2026-12-03): routes list added from an independent route audit; missed routes sized in gaps; values unchanged. Mechanical: headline 0.5977 → 0.5977 (+6.7e-14%), 5 rows changed, against 43e90d06.

Re-stamped (3 Dec 2026): Value-preserving lows and route-note updates (staff-alumni sizes redone); headline unchanged. Mechanical: headline unchanged, against origin/main.
