# Audit: darkweb-ai-misuse-briefings-charityevals, round 1
Result: 7.594e-5 daly/$ = 0.0759 years of healthy life per 1,000 dollars (range 0.000–0.8514, 20% of draws at or below zero, as audit-model prints them); cause median 0.3944 (×0.1925). Verdict: fix needed.
Verdict: fix needed
Model-sha: 023d187fc167946f7b418e854c2a7e7ee6692ea207ac52edc96890b9cb4db6c8
Rules: 0.10.1
Scope: theoretical idea (no accounts): a confidential-briefings variant of the owner's dark-web AI-capability monitoring idea, a small US team over five years (about $2.3M by the builder's note), alternative to darkweb-ai-misuse-monitoring-charityevals (not additive; both say so).
Preflight: 2 blocking lines (rows 1-2 below); lows: stale waivers, generated/distributions.json out of date, prose-typed fb_staff_years_per_person.
Previous round: none (new model).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | normalization | employer_cost_load | Typed 1.25 (1.2–1.4) equals the shared @forecasting_org.oncost_factor (1.25, range 1.15–1.4); preflight INV-4 blocks. Its explainer claims it is read from facts darkweb_ai_misuse.employer_cost_load, which does not exist. | preflight INV-4 | Set formula "@forecasting_org.oncost_factor" (range from the fact, 1.15–1.4); rewrite the explainer; remove the waiver lines for the typed pairs in src/engine/normalization-waivers.json. Same fix in the public model if it types it. | under 1% (best guess unchanged; range widens slightly) |
| 2 | high | normalization | employer_cost_load | Same line as shared-fact check (blocking). | preflight shared-fact | As row 1. | as row 1 |
| 3 | medium | missing-route / comparability | misuse_counterfactual, open_weight_counterfactual, write-up "Closest existing work" | Competitor scan (Sep–Dec 2026): Flashpoint's monthly AI Threat Report (Dec 2026 edition: 17.4M illicit-AI posts in October, up 97% on September, forums, marketplaces and messaging) (thejournal.com, 8 Dec 2026); Sekoia's public AI Threat Watch tracker (ai-threat.watch, updated 9 Dec 2026, 434 entries, RSS); GTIG's Nov 2026 report on illicit "LLM mixer" storefronts (secondary source; original not found). None is named in the counterfactual or the "about eight recurring series" count, though they are recurring series on exactly these markets read by the same recipients. | fetched thejournal.com and ai-threat.watch | Add these to the counterfactual explainer and write-up count (about eleven), say none tests tools against baselines (the model's remaining gap), and lower misuse_counterfactual best from 12% to 9% (range 3–30%) unless the builder shows these do not reach the labs. Verify the GTIG item against the vendor post. | about −10% (markets 0.12→0.09 is −25% on 70% of the weighted work) |
| 4 | medium | source | detection_uptake_adj | Top-10 driver (0.2–1.1). Its source quote (Anthropic: ransomware sold for $400–1,200) says nothing about labs acting on outside findings; the explainer's own anchor is "no anchor beyond the public version's 0.6", and 0.65 > 0.6 is argued with no evidence, for the variant the owner did not pitch (not a favourable-to-owner error, but unanchored). | fetched Anthropic page: quote present, irrelevant to uptake | Anchor on a checked reference: labs' own reports that they act on third-party threat intelligence (e.g. OpenAI's or GTIG's reports naming outside sharing) and state the count; otherwise set best to 0.6 (the public version, one consistent value) and say there is no anchor. | −8% if set to 0.6 |
| 5 | low | presentation | programme_share | Row cancels (cost_total = total_expenses); its METR 990 source is irrelevant to the built budget. | formula | Drop the row or note that it only splits overhead. | 0 |
| 6 | low | sensitivity | owner_run_share | 0.1 FTE of owner time to direct a 2.4 FTE team after year 1 looks light for a founder-director; in kind, counted. | cost rows | Raise best to 0.15 (range 0.05–0.3) or give the reference. | about −1% |
| 7 | low | presentation | hazard_harm_share | −1% leakage item has no anchor; the −9% vs −24% gap to the public version is the main lever between the alternatives. | explainer | State a reference class (reported leaks of restricted threat-intelligence sharing) or widen the best guess to −12%. | about −3% |
| 8 | low | presentation | generated, waivers, prose | Generated files stale; two waivers match nothing; fb_staff_years_per_person typed as "2.5" in prose. | preflight lows | Run npx tsx scripts/summaries.ts; remove stale waivers; use {{row:fb_staff_years_per_person}}. | 0 |

## Routes (my list)
Labs/institutes act on ground truth (modelled, 47%); staff alumni (modelled, family rule); police and platforms (catch-all); institutes calibrate studies (catch-all); defenders (left out, gone with open data, ok); public/journalists (left out, not available); information value (left out, ~1%); harms: leak, false reassurance, test purchases, prompts, signposting (catch-all, each under 2%); hiring pool (left out). Missed: none above 10%. Easy version (public series) is modelled as the alternative. Nothing counted twice (one misuse cut; alumni capped, not added on top of the same later work).

## Alumni (2026-12-09 rule)
Applied correctly: counterfactual uplift share 10% (3–25%), valued at the model's own misuse mix, owner's time excluded from staff, wait discounted, capped at 30% (10–50%) of other routes; cap binds (alumni 22.7× others uncapped), result ×1.30 = 0.0584→0.0759 as the rework note says. No double cut: fb_counterfactual_adj (replacement) and uplift are different questions, and both are moot while the cap binds; success enters once (scale_share_if_running on people, success_adj on the total, as for the main route). No finding.

## Owner conflict check
Owner time counted in kind at engineer fair value (0.3 yr build, 0.1 yr run), no fee, outside review costed; licences and compute costed. The owner's planning assumptions (automation 40–90%, best 70%) are inside ranges and the "mostly automated" pitch is the high end. Best guesses are not favourable: this variant's result is below the public one. Only row 4 is an unevidenced favourable-leaning judgment (small).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| catastrophe_relevant_share | cxotoday.com Halcyon | verified | "did not find any evidence ... fully autonomous attacks"; 4,000 posts, 77 Telegram channels, 20 forums, five markets, Oct 2025–May 2026; under 50 to about 1,400 ads/month |
| misuse_counterfactual | same | verified | "four categories of AI-as-a-service" present; supports the market description, not the 12% (judgment) |
| detection_uptake_adj | anthropic.com Aug 2025 | verified, irrelevant | $400–1,200 quote present; see row 4 |
| hazard_harm_share | theregister.com WormGPT 4 | verified | headline "$220" lifetime access |
| wages | bls.gov | unreachable | HTTP 403 to the fetcher; builder's note says fetched; ask for an archived copy (low) |
| shared facts | facts/catastrophe.json, forecasting_org.json | read | alumni facts as the rule states |

## Drivers
1. ai_catastrophe_chance (slider) and the shared misuse cut per million (shared; sourced). 2. mobiliser_share (slider). 3. win_years_counted (slider). 4. missing_data_discount (shared). 5. catastrophe_relevant_share (judgment, Halcyon anchor, range 2–30%). Own-row drivers: detection_uptake_adj, misuse_counterfactual (judgments; best improvement is anchoring uptake and updating the counterfactual for the monthly Flashpoint and Sekoia series). Result is 0.19× the cause median; the gap is explained by the relevance and counterfactual rows, not an error.
