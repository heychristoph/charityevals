# Audit: palisade-research-charityevals, round 2

Result: 0.001170 daly/$ = 1.170 years of healthy life per 1,000 dollars (range 0.0330–13.67 as audit-model prints the page's, 0% of draws at or below zero; the model's own ranges jointly 0.0131–13.6); cause median 0.3825 (×3.06). Verdict: pass (no open high or medium).
Model-sha: 1e32b168ba58a5c9f6f46d3147a76827b980eef730775fd4290de1a703cba2f9
Rules: 0.17.0
Scope: a scoped verification (round 2, strongest model, since the fixes touched a top-5 driver's neighbour `@reform_speedup` and the misuse share that sets the level) of round 1's two highs and two mediums and the changes made for them, plus any new high or medium they introduced. Programme and year unchanged from round 1: Palisade Research's one programme on its 2024 Form 990 ($1,327,260 of $1,508,831). Read in full: every row the fixes touched (`years_of_impact`, `research_misuse_share`, `ai_misuse_cost_share`, `outreach_misuse_share`, `research_share`, `ai_evidence_adj`, `regulation_grounding_share`, `hazard_harm_share`, `pol_deaths_per_year`, `pol_future_per_year`, `marginal_vs_past_average`), the summary, routes, gaps, the whole write-up, and `facts/next_dollar.json` `palisade_research`.
Preflight: pass (0 blocking). One low line: "palisade-research-charityevals's simulation is out of date" in generated/distributions.json, which stays after `npx tsx scripts/summaries.ts` ran to exit 0 in this round; other agents regenerate the same file on the shared tree, so the merge's regeneration fixes it. `scripts/check.ts` shows no failure for this model (the round-1 `{{low}}`/`{{high}}` failures are gone).
Previous round: 1 (high, `{{low}}`/`{{high}}` blocking) resolved; 2 (high, `years_of_impact` reading `catastrophic_policy`) resolved; 3 (medium, `research_misuse_share`) resolved; 4 (medium, write-up years and slider wording) resolved.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | resolved (r1 high 1) | presentation | summary, write-up | Preflight has no blocking line; `scripts/check.ts` prints the model with no ✗ line, so `{{low}}` and `{{high}}` render. | Preflight run this round; check.ts output "palisade-research-charityevals 1.170e-3 daly/$ ... 1.2 years/$1k". | None. | None |
| 2 | resolved (r1 high 2) | normalization | `years_of_impact` | Now `@reform_speedup.other` (5, 1–12), with an explainer that names pol_wins 0 and normalization.md 2.9. The tornado shows `@reform_speedup.other` 1–12 → 0.253–2.47. The speedup harm reads the same discounted years, so the good and the harm move together. | Model row; facts/reform_speedup.json `other` (low 1, best 5, high 12); audit-model. | None. | +60% (as round 1 computed) |
| 3 | resolved (r1 medium 3) | plausibility | `research_misuse_share` | Now 0.4 (0.25–0.6), with the explainer round 1 gave: misuse alone = Badllama 3, BadGPT-4o, Biollama; aimed at both (misalignment cuts) = CTFs, honeypot, backdoors, specification gaming; deception half; anchored on the return's Part I framing and the research page's topics. `ai_misuse_cost_share` = 0.75 × 0.4 + 0.25 × 0.4 = 0.40. The write-up's "How the model works", the summary's examples (hacking no longer listed as misuse) and the route notes ("about 30% of the spending", "about 60%") match. Route shares checked by their quick estimates: misuse value ≈ 0.8 of the gross, research 0.75 of it, so 0.55 × 0.6 ≈ 0.33 (0.34 listed), 0.27 (0.26), outreach 0.2 (0.2). | Model rows; routes; audit-model tornado (`research_misuse_share` 11th, 0.84–1.61). | None. | −22% |
| 4 | resolved (r1 medium 4) | presentation | write-up | "How the impact happens" now reads "{{row:years_of_impact}} years (a shared figure for research, 1 to 12)", and the last uncertainty bullet says the discount rate is a shared slider and the years a shared figure with a range. The typed "1 to 12" matches the fact's range, and the builder notes that the `{{range:}}` placeholder fails on a row that reads a fact. The "15% to 71%" typed for the next dollar matches the fact (0.149–0.709). | Write-up; facts/reform_speedup.json; facts/next_dollar.json. | None. | None |
| 5 | low (new, not blocking) | presentation | generated/distributions.json | The stored simulation (5%–95% about 0.044–18.2, median 0.78) does not match audit-model's page range for the current model (0.033–13.7). This is the stale-simulation low line, caused by concurrent regeneration on the shared tree. | Preflight low line; distributions.json entry. | Run `npx tsx scripts/summaries.ts` once at merge, when no other agent is writing generated/. | None on the best guess |

The changes for round 1's lows (5–10) were read and introduce no high or medium. `hazard_harm_share` is now the whole information-hazard harm at −5% (−20% to 0). `regulation_grounding_share` is now 0 (0 to +10%), a best guess at the low end of a stated range, with the overlap with route 1 explained. The pol_* rows read the AI area's yearly figures. `research_share`'s explainer now includes the management contractor and the conferences. The unverified Coefficient Giving figures are dropped from the next-dollar note, and the value is unchanged at 0.35 (0.149–0.709). The summary's list of swings matches the top four of the tornado. The write-up's "How this model was checked" records round 1 and the move from 0.98 to 1.17, as other write-ups do.

## Sources checked

| Row | URL | Status | Note |
|---|---|---|---|
| `years_of_impact` | facts/reform_speedup.json `other` | shared | 5 (1–12), "fallback for rows not yet given a kind"; research reads `other` by normalization.md 2.9. |
| `research_misuse_share`, `outreach_misuse_share` | https://palisaderesearch.org/research; 990 Part I | verified in round 1 | The outputs, dates and Part I quote are unchanged from round 1's verification; only the classification changed. |
| `@next_dollar.palisade_research` | 990 2024 (2025 batch 11B); https://survivalandflourishing.fund/2025/recommendations | verified in round 1 | The note now cites only the verified figures. |

## Drivers

1. `$ai_catastrophe_chance` (shared slider): 0.089–11.7.
2. `@catastrophe.ai_misuse_catastrophe_cut_per_million` (shared estimate): 0.143–11.4.
3. `$mobiliser_share` (shared slider): 0.177–3.95.
4. `ai_evidence_adj` (judgment 1, 0.3–3, anchored on the NTIA citation of the 2023 Badllama paper, briefings and coverage): 0.336–3.55.
5. `$missing_data_discount` (shared slider): 0.234–2.34. After these come `@reform_speedup.other` (0.253–2.47) and `@next_dollar.palisade_research` (0.498–2.37).

What would improve the model most is unchanged from round 1. The first is a dated record of a decision that rests on the 2024 demonstrations, which would anchor `ai_evidence_adj`. The second is Palisade's own split of its spending by project, which would replace the judged misuse share. The 2025 return will move the work toward loss of control.
