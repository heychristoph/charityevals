# Audit: darkweb-ai-misuse-monitoring-charityevals, round 3
Result: 7.406e-5 daly/$ = 0.0741 years of healthy life per 1,000 dollars (range 0.000–1.016, 21% of draws at or below zero, as audit-model prints them: the page's); cause median 0.336 (×0.22). Verdict: pass.
Model-sha: c98a563769e47536ee3a3d08df4460cbabe3cfc29872dd80ff14e28746dcc781
Rules: 0.9.0
Scope: a scoped verification of round 2's two mediums and the changes made for them, on the idea as round 2 described it (about 30% of the work on uncensored open-weight models and free Tor-hosted assistants, 70% on the paid market tools; five years' budget unchanged).
Preflight: pass (one low: generated/distributions.json out of date; run `npx tsx scripts/summaries.ts`).
Previous round:
- 1 (medium, `open_weight_relevant_share`, `open_weight_counterfactual`): resolved. Relevance 0.15 (0.03–0.40), anchored on a count (DIG AI: explosives, fraud, abuse material, on a commercial model; Resecurity's fine-tuned open-source models: illegal content; gpt-oss under malicious fine-tuning: below High for bio and cyber; none CBRN or autonomous), parity with the markets' 0.10 plus a stated frontier premium. Counterfactual 0.12 (0.04–0.30) now anchored on a count of four kinds of existing testers, with the share left named (no one tracks which uncensored versions illicit actors use over time). Both cite arXiv 2508.03153 with quotes (the relevance quote is the one round 2 verified; the counterfactual's "we hope that our MFT approach can serve as useful guidance for estimating harm from future open-weight releases" is from the same abstract). Tornado now 0.058–0.108 for relevance.
- 2 (medium, `hazard_harm_share`): resolved. −0.24 (−0.55 to 0); item (5) added (about −4%, free, unpatchable, partly public already, versions and download sources held back at the best guess, the low end assuming not); items now sum to −11 −2 −5 −2 −4 = −24%. New gap and route ("Harm: naming which uncensored open models and assistants work signposts free, unpatchable tools", catch-all), write-up table, "Publishing without advertising" and "The version modelled" say what is held back for the open part. The version route is restated (about −5% against markets alone, kept, with reasons; "since that version does more good" dropped; share 0). Check of that figure: evidence × counterfactual 0.6 × (0.7 × 0.10 × 0.20 + 0.3 × 0.15 × 0.12) = 0.01164 against 0.0120 (−3%), side effects 0.91 against 0.95 (−4%), together about −7% before the smaller test-purchase harm: "about 5%" is a fair quick estimate.

Result moved 0.0845 → 0.0741 (−12%), as round 2 predicted (about 0.074) and as the change notes say.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up | The owner's-pitch paragraph still ends "holds back working prompts until the developer has patched", the market case only; the open part's hold-back (model versions and download sources) appears only further down. Round 2's paragraph reads "now about −4% in {{row:hazard_harm_share}} (was −20%)", which renders as "about −4% in −24% (was −20%)". | writeups/darkweb-ai-misuse-monitoring-charityevals.md lines 25 and 130. | Line 25: add "and, for the open models, model versions and where to download them". Line 130: "now {{row:hazard_harm_share}} (was −20%), about −4% of it for this". | 0 |

No new high or medium: the changes touch only the open part's two shares, the harm share and text; no shared fact or money row changed.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `open_weight_relevant_share`, `open_weight_counterfactual` | https://arxiv.org/abs/2508.03153 | verified (round 2) | both quotes are from the abstract fetched in round 2 |
| `open_weight_effort_share`, write-up | https://www.resecurity.com/en/blog/article/dig-ai-uncensored-darknet-ai-assistant-at-the-service-of-criminals-and-terrorists | verified (round 2) | "ChatGPT Turbo" description now in explainer and write-up |

Other rows unchanged since round 2 keep their status.

## Drivers
1. `$ai_catastrophe_chance` and `@catastrophe.ai_misuse_catastrophe_cut_per_million` (shared): most of the spread; not this model's to change.
2. `$mobiliser_share`, `$win_years_counted`, `$missing_data_discount` (shared).
3. `catastrophe_relevant_share` (0.031–0.181), `detection_uptake_adj` (0.025–0.136), `misuse_counterfactual` (0.034–0.141): anchored on counts except uptake (reasoned).
4. `hazard_harm_share` (0.049–0.094).
5. `open_weight_relevant_share` (0.058–0.108): now anchored.

Peers: 0.22× the cause median, within range; no gap to explain.
