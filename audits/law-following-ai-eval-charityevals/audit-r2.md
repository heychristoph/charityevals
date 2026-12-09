# Audit: law-following-ai-eval-charityevals, round 2
Result: 2.331e-6 daly/$ = 0.00233 years of healthy life per 1,000 dollars (range 0.000–0.101, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 0.336 (×0.0069). Verdict: pass.
Model-sha: aa82c51935501de0b54edbb1ce73ae6594f8c250e3d63f0d2632afd9bcf4ff4a
Rules: 0.9.0
Scope: an idea model (theoretical, no `runs`), unchanged from round 1: a small US/EU team keeping an open, lawyer-graded benchmark of AI agents breaking laws under instruction and incentive pressure, $4.93M over the five years counted (year one the shared $130k). No charity runs it. Budget checked in round 1 against Palisade Research's and METR's Form 990s.
Preflight: pass (lows only: `ai_misuse_cost_share` moves the result ×29.7 at its high end, which is expected from the misuse preset and discussed under #3 below; generated/distributions.json is out of date, so run `npx tsx scripts/summaries.ts`).
Previous round: #1 (high, double-counting) resolved; #2 (medium, blended catastrophe share) resolved; #3 (medium, misuse share a point 0) resolved; #4 (medium, missing substitutes in the counterfactual) resolved.

Scoped verification (round 2): only round 1's highs and mediums, the changes made for them, and any new high or medium. The fixes touched top-10 drivers (`ai_counterfactual_adj`, `ai_attribution_share_shared`, `ai_misuse_cost_share`, the catastrophe share), so this round was checked on the strongest model. Mechanical: audit-model gives 0.002331. Canonical rows: `attribution_share` 0.15 = 0.5 × mobiliser 0.3, `counterfactual_adj` 0.35, `total_adj` 0.00449. The catastrophe-relevant share is 0.3 × 0.2 + 0.7 × (0.5 × 0.05 + 0.5 × 0.3) = 0.1825, which matches the route note's "about 0.18".

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | — (r1 high, resolved) | double-counting | ai_attribution_share_shared, ai_counterfactual_adj | Resolved. The benchmark authors, Gray Swan AI and the UK AI Security Institute (AgentHarm), and Anthropic's tests now appear only in `ai_counterfactual_adj` as substitutes. The credit denominator holds only the groups campaigning alongside the charity: the Institute for Law & AI's law-following work (judged at $0.5–1M a year) and unpaid co-authors and lawyers, against the charity's ~$1.2M. The explainer cites common-misses 11. The judgment of 0.5 (0.3–0.7) is consistent with that denominator. | Both explainers. Canonical `attribution_share` 0.15. | None. | +67% (as fixed) |
| 2 | — (r1 medium, resolved) | sensitivity | incentive_share, instruction_catastrophe_share, incentive_catastrophe_share, catastrophe_relevant_share | Resolved. The blend is split into three rows: instruction-driven 0.05 (0.02–0.15), incentive-driven 0.3 (0.1–0.5), split half and half by `incentive_share` (0.3–0.7). Each is a ranged judgment with a named anchor (ODCV's Mandated/Incentivized design, agentic misalignment, Unfinished-Bench). The formula is power + instruction + incentive terms, as asked. No new double count: the instruction row's explainer leaves the power-grab carry-over to `power_eval_share`'s part, and leaves the ordinary harm to `unmodelled_benefits_adj`. | Rows and formula. Unfinished-Bench abstract (fetched). | None. | about +10% |
| 3 | — (r1 medium, resolved) | sensitivity | ai_misuse_cost_share | Resolved. It is now a judgment {0, 0, 0.3} with the template's "read either way" reason, matching ai-character-evaluator. The best guess is unchanged. The range now reaches 0.101 because the misuse preset cuts survivable catastrophes much more per dollar. That is the intended effect, and the write-up's "Biggest uncertainties" names it ("the high end raises the result many times over"). | Row. Tornado: 0.00233–0.0691. Write-up line 84. | None. | best unchanged; page range 0–0.018 → 0–0.101 |
| 4 | — (r1 medium, resolved) | source | ai_counterfactual_adj | Resolved. It is 0.35 (0.15–0.65), and the explainer and the write-up's "What exists already" now name Unfinished-Bench, MAC-Bench and Okamoto, Erol and Erol. All three abstracts were fetched and match the descriptions (97 scenarios across 7 organisations, 32.2% → 43.6%; a dynamic compliance benchmark built from legal texts; twelve models as procurement agents under an environmental regulation). | arXiv 2611.17460, 2606.07805, 2608.12323 (fetched). | None. | −22% |
| 5 | low | presentation | write-up ("How this model was checked") | Two problems. It says "Round 2, a check of these fixes, is pending". And "Together these raised the result" sits after the list of lows, which together *lowered* it (the ordinary-harm anchor took `unmodelled_benefits_adj` from +4% to −7%). The high and mediums raised it. | writeups/law-following-ai-eval-charityevals.md line 112. | Say round 2 found no open high or medium. Move "raised the result" to the sentence about the high and mediums (0.00182 → 0.00233), and say the lows' anchoring lowered the ordinary-harm part. | none |
| 6 | low | presentation | unmodelled_benefits_adj | The quick estimate says "against about 13 modelled". The model's healthy years before the −7% are about 12.4 (outcome_total 11.49 ÷ 0.93). The +1% conclusion is unaffected. | audit-model canonical `outcome_total`. | Write "about 12 modelled". | none |

No new high or medium was introduced. The changed rows are each ranged judgments with named anchors. No shared fact was changed. The credit/counterfactual split now follows Convention 2 and common-misses 11. The ordinary-harm re-anchoring (a low in round 1) uses the transfer-gap rule (common-misses 2) and stays far below a fifth, so it needs no branch.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| ai_counterfactual_adj, incentive_catastrophe_share | https://arxiv.org/abs/2611.17460 | verified | "97 scenarios across 7 organizations"; "persistence raised violations … from 32.2% to 43.6%". |
| ai_counterfactual_adj | https://arxiv.org/abs/2606.07805 | verified | MAC-Bench: "transforms unstructured legal texts into executable, contamination-free scenarios", multi-agent compliance under pressure. |
| ai_counterfactual_adj | https://arxiv.org/abs/2608.12323 | verified | "twelve instruction-tuned language models deployed as enterprise procurement chatbots … an environmental regulation"; "financial incentives, managerial demands … each produce large compliance failures". |
| incentive_share, incentive_catastrophe_share | https://arxiv.org/abs/2512.20798 | verified (round 1) | Mandated and Incentivized variations; 0.0% to 62.8%. |
| (other rows) | — | not re-checked | Round 1 checked them. The new low-only sources (FTC, OpenAI sycophancy post, Free Systems, Fordham PDF) belong to round 1's lows and are out of this round's scope. |

## Drivers
1. `ai_catastrophe_chance` (slider, shared): 0.00018–0.023.
2. `ai_misuse_cost_share` (judgment 0/0/0.3, anchored on peers' read-either-way range): 0.00233–0.069.
3. `@catastrophe.ai_extinction_cut_per_million` (shared estimate, Rethink Priorities).
4. `mobiliser_share` and `win_years_counted` (shared sliders).
5. `eval_uptake_adj` and `ai_counterfactual_adj` (judgments, reference classes named).

What would most improve the model: evidence on whether law-following scores are taken up in labs' training. That would narrow `eval_uptake_adj`, or it would come from a real lab's use of EU-Agent-Bench or ODCV-Bench.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
