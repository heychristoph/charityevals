# Audit: law-following-ai-eval-charityevals, round 4
Result: 1.999e-6 daly/$ = 0.001999 years of healthy life per 1,000 dollars (range 0.000-0.02048, 21% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3010 (x0.0066). Verdict: fix needed.
Verdict: fix needed
Model-sha: 02ec5d1f9e7fffa281f30b634a6379d83c66bf7f971bd39ca1071adfb5cd05e8
Rules: 0.10.1
Scope: unchanged (idea model, theoretical; verification of round 3's fixes).
Preflight: 2 blocking (row 1, one row twice, raised by the new shared file facts/ai_work_benchmark.json), 1 medium (programme_share pair), 2 lows (simulation note, generated/ stale).
Previous round: #1 resolved (fb_share_working reads @catastrophe.staff_share_working); #2 and #3 resolved (the collisions with @forecasting_org are gone); #4 resolved in form (FraudBench and arXiv 2603.18894 named, counterfactual 0.25 to 0.2) but FraudBench is unverified: row 2; #5 resolved; #6 resolved (0.7).

## FraudBench check (second try)
law-ai.org/fraudbench: HTTP 403 again. A search for "FraudBench Institute for Law & AI" returns only unrelated benchmarks (arXiv 2605.08820, multimodal refund-fraud evidence; arXiv 2608.18136, banking agents against adaptive fraud; AuditFraudBench 2606.08345; Fraud-R1 2502.12904), none by the Institute and none on court cases. It stays unverifiable.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | normalization | employer_cost_uplift | Preflight INV-4 and shared-fact: typed 0.25 is a literal copy of @ai_work_benchmark.employer_cost_uplift (0.25). | preflight | Replace the value by `formula: "@ai_work_benchmark.employer_cost_uplift"` (or the site's older shared oncost fact if the owner prefers; one of them), range from the fact, explainer names it | none at best guess |
| 2 | medium | source / presentation | ai_attribution_share_shared, ai_counterfactual_adj (item 7), write-up | FraudBench is stated as fact in ai_attribution_share_shared ("its FraudBench (November 2026, ordinary-law fraud)"), with no hedge, though nothing confirms it exists; items 7 and the write-up hedge ("seen in a search listing, unverified"), which is itself an assertion about a named organisation's product resting on an unconfirmed listing. The 0.25 to 0.2 cut was justified partly by it. | fetch 403; search finds no such Institute page | Remove FraudBench as an asserted fact everywhere (ai_attribution_share_shared, item 7, write-up "What exists already"): say only "the Institute for Law & AI could extend its law-following work to a benchmark" (a possibility, not a product). Keep ai_counterfactual_adj at 0.2 only if the named, verified substitutes (Unfinished-Bench, MAC-Bench, Okamoto et al., arXiv 2603.18894, ODCV-Bench, EU-Agent-Bench) are the stated reason; else restore 0.25 | 0.2 to 0.25: about -20% |
| 3 | medium | normalization | programme_share | Medium shared-fact-pair (0.85 typed here and in ai-consultation-engagement-charityevals; the fixer left it to the orchestrator). Not blocking, but an open medium. | preflight | Add the "shared-fact-pair" waiver "both are new charities' budgets judged from the same young AI-safety organisations' 990s" in src/engine/normalization-waivers.json, or move the figure to a shared fact both read | none |

Alumni rule re-checked after the fb_share_working change: uplift-only 0.10 from the shared fact, cap once, mobiliser_share once; no change. Other rows touched by the fix (ai_grading_share 0.7; explainers) consistent; no typed stale result in the write-up.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| FraudBench | https://law-ai.org/fraudbench/ | unreachable | 403; searches find no such Institute product (see above) |

## Drivers
ai_catastrophe_chance, the shared AI cuts, mobiliser_share, ai_misuse_cost_share, ai_counterfactual_adj, eval_uptake_adj.
