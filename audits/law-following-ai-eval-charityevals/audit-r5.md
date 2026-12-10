# Audit: law-following-ai-eval-charityevals, round 5
Result: 1.999e-6 daly/$ = 0.001999 years of healthy life per 1,000 dollars (range 0.000-0.02048, 21% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3010 (x0.0066). Verdict: pass.
Verdict: pass
Model-sha: 2575f86b19b86744292a555b3e3d15cd5bc89713d1b7b8e0ec78039d97a8a5ff
Rules: 0.10.1
Scope: unchanged (idea model, theoretical; verification of round 4's fixes).
Preflight: passes (no blocking); one medium (programme_share 0.85 shared-fact pair with other models, a family-wide pre-existing matter out of scope this round, recorded as low #2), two lows (simulation note, generated/ stale).
Previous round: #1 resolved (employer_cost_uplift no longer blocks; preflight passes); #2 resolved (FraudBench is gone from the model and the write-up; the Institute for Law & AI appears only as a possible extender to a benchmark, netted for benchmarks only in ai_counterfactual_adj and kept out of the credit share; the 0.2 now rests on the named substitutes Unfinished-Bench 2611.17460, MAC-Bench 2606.07805, Okamoto et al. 2608.12323 and arXiv 2603.18894, as the explainer states); #3 resolved for the ai-consultation-engagement pair by waiver (the remaining preflight medium is against other models and is family-wide).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | simulation | ai_misuse_cost_share | Preflight note: alone over 0.00-0.100 it moves the result x1.00 / x10.6; confirm it is a share of a remainder, not a year. | preflight | Keep if intended; state in the explainer that it is a judged share | none |
| 2 | low | normalization | programme_share | Pre-existing, family-wide: 0.85 typed in many models (ai-fish-farmer-advisory, ai-pledge-accountability, animal-*, alt-protein etc.); one shared fact would serve all. Out of scope this round. | preflight | Move to a shared fact read by all, or waive per pair, in a family-wide pass | none |

New problems from the fixes: none. No "FraudBench" string remains in the model or write-up; the counterfactual explainer's reasoning (verified substitutes, 8% to 55%) matches the value; staff-alumni rule unchanged; no typed stale result.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| Unfinished-Bench, MAC-Bench, Okamoto et al., arXiv 2603.18894 | arxiv.org | not re-fetched | the fixer states fetched and read; named with ids in the explainer; none is a top-5 driver |

## Drivers
ai_catastrophe_chance, the shared extinction and catastrophe cuts, mobiliser_share, win_years_counted, ai_misuse_cost_share (all judgments or estimates; the shared cuts are estimates).

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline unchanged, 1 row changed, against 61efceb0.
