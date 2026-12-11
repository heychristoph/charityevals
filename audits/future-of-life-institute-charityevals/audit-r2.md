# Audit: future-of-life-institute-charityevals, round 2

Result: 3.465e-4 daly/$ = 0.347 years of healthy life per 1,000 dollars (range 0.023–3.04, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.453 (×0.76). Verdict: pass.
Model-sha: 6b6ea75e8c2181e72aa9672df3569fd1850f680e20b6893c8c4119bef32b0a0b
Rules: 0.17.0
Scope: a scoped verification (round 2, strongest model, since the fixes touched top-5 drivers: `@reform_speedup.*` and `@next_dollar.future_of_life_institute`). It covers round 1's 3 highs and 3 mediums, the changes made for them, and any new high or medium those changes introduced. The model's scope is unchanged from round 1: every programme of FLI's 2024 Form 990 (grantmaking and prizes $8.86M, outreach $3.94M, policy $3.05M; total $17,399,051), and round 1 checked it.
Preflight: pass. `npx tsx scripts/summaries.ts` was re-run by this audit (exit 0). Preflight then reported "passes (no blocking problem)". One low line remains, "simulation is out of date", because other agents edit shared files while the simulation runs. It is not blocking, and the page has a stored range.
Previous round: 1 resolved; 2 resolved; 3 resolved; 4 resolved; 5 resolved; 6 resolved. Lows 7 and 9 were done. Low 8 was partly done (see below).

| # | Round 1 | Severity | Status | Evidence (this round) |
|---|---|---|---|---|
| 1 | No stored simulation; `{{low}}`/`{{high}}` blocking | high | resolved | The simulation is stored (`summaries.ts` exit 0, run by this audit). Preflight has no blocking line. audit-model prints the page's range, 0.023–3.04. |
| 2 | Every branch read `@reform_speedup.catastrophic_policy` | high | resolved | `years_of_impact` = `@reform_speedup.other` (5). The `ai_`, `bio_` and `nuclear_discounted_years`, `fb_deaths_averted`, `fb_future_dalys` and `future_animal_harm` rows read it. `pol_discounted_years` = `pv_annuity_due(1, $discount_rate, @reform_speedup.catastrophic_policy) * (1+$discount_rate)^-pol_years_until_effect` = 2.72; `nuclear_discounted_years` = 4.28. The explainers state the split (normalization.md 2.9). Scratch: `years_of_impact` at 3 gives 0.221, so the fix raises the result by about 57%, as round 1 predicted. The shared template `.claude/skills/build-cea/templates/catastrophic-risk.json` still has the merged row. That is a note for the template's owner, not a finding on this model. |
| 3 | Next-dollar use ignored the closed nuclear programme | high | resolved | facts/next_dollar.json `future_of_life_institute`: use 0.4 (0.4–0.7), the band's floor. The note cites the programme page ("Status: Funds allocated") and the 2025 grants page (8 grants, $7.08M, none nuclear, verified in round 1). Value 0.14 (0.054–0.51) = 0.35 × 0.4 × 1.0. `marginal_vs_past_average` reads it (0.14). The write-up and summary give the reason. |
| 4 | `svcf_nuclear_share` assumed an even three-year payout | medium | resolved | Now a formula: `(grant_svcf - svcf_ai_published - svcf_cip)/grant_svcf` = 0.638. `svcf_ai_published` is observed at $694,160 (Encode $250,000, Tarbell $150,000, The Elders $294,160; round 1 verified these on the 2024 grants page). `svcf_cip` is a judgment, $200,000 ($50k–$800k), anchored on Encode and Tarbell. The explainer cites the 2023 return (object 202521139349301937). Scratch: at the old 0.35 the result is 0.256. |
| 5 | `ng_evidence_adj` judgment without a reference class | medium | resolved | 0.6 (0.2–1.2). The explainer quotes the RFP ("rather than on mitigation") and anchors on the site's rows for nuclear communications (0.6) and arms-control policy work (0.8). Scratch: at 0.8 the result is 0.444. |
| 6 | Summary, write-up and `routes[].share` misstated where the result comes from | medium | resolved | Scratch zeroing confirms the builder's shares. Nuclear research grants give 83% (0.058 without them, against 0.347). Nuclear outreach gives 7.2% (0.322 without it). The EU AI Act gives 3.1% (0.336 without it). `ng_spend` ($2.40M) is 15% of programme spending, which matches the write-up's "about a seventh". `nuclear_cost_share` is 16.6%. The summary and the write-up's "What drives the result" now match these shares. `routes[].share` sums to 1.0, and the outreach note splits it into nuclear, AI and pandemic parts. No comparison with other charities or a median appears in the summary or write-up. |

No new high or medium was introduced. Checked:
- the new rows' domains and kinds (`svcf_ai_published` observed, `svcf_cip` a ranged judgment with an anchor, `svcf_nuclear_share` a formula that stays a share across `svcf_cip`'s range, 0.40–0.70);
- the `pol_` years chain;
- the next-dollar arithmetic;
- the write-up's "How this model was checked" ("lowered the result by about a tenth": 0.387 → 0.347, −10.5%);
- the tornado, which matches "Biggest uncertainties" (the nuclear cut per $1M, `mobiliser_share`, `missing_data_discount`, `@next_dollar`, `@reform_speedup.other`).

Lows left to the builder (they do not reopen a round):

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| L1 | low | source | `pol_attribution_share_shared` (AITopics mirror) | `scripts/fetch.sh https://aitopics.org/doc/news:249BB6E9` returned HTTP 200 with an empty body here, so the new quote is still unverified by this audit. The row is not a top-10 driver (the AI Act is 3% of the result). | Add a web.archive.org snapshot of the mirror or of the politico.eu article to `source.note` once one exists. | None |
| L2 | low | normalization | `@next_dollar.future_of_life_institute` use high 0.7 | The note's own arithmetic puts use at 0.27–0.48, yet the range's high is 0.7. | Set the high to 0.5 (still in the band), or say in the note why 0.7 stays. | High end of range only |
| L3 | low | presentation | generated/distributions.json | Preflight still says the simulation is out of date after this audit's run, because others edit shared files concurrently. | Re-run `npx tsx scripts/summaries.ts` at merge time. | None |

## Sources checked

| Row | URL | Status | Note |
|---|---|---|---|
| `svcf_ai_published` | https://futureoflife.org/grant-program/2024-grants/ | verified (round 1) | Encode $250,000; Tarbell $150,000; The Elders $294,160; sum $694,160. |
| `svcf_nuclear_share` (2023 return) | IRS 2025_TEOS_XML_04A.zip, object 202521139349301937 | verified (round 1) | No SVCF grant; CAF America $292,264 for Teesside, UQAM and IIASA. |
| `@next_dollar.future_of_life_institute` use | https://futureoflife.org/grant-program/nuclear-war-research/, https://futureoflife.org/grant-program/2025-grants/ | verified (round 1) | "Status: Funds allocated"; 8 grants for $7.08M, none nuclear. |
| `ng_evidence_adj` | https://futureoflife.org/grant-program/nuclear-war-research/ | verified (round 1) | "rather than on mitigation". |
| `pol_attribution_share_shared` | https://aitopics.org/doc/news:249BB6E9 | unreachable (empty body) | L1. |

## Drivers

1. `@catastrophe.nuclear_catastrophe_cut_per_million` (shared estimate): 0.086–2.95.
2. `$mobiliser_share` (slider): 0.056–1.16.
3. `$missing_data_discount` (slider): 0.069–0.69.
4. `@next_dollar.future_of_life_institute` (estimate, this charity's): 0.134–1.26.
5. `@reform_speedup.other` (shared judgment): 0.085–0.72.

Next in line: `ng_evidence_adj` (own judgment, now anchored; 0.152–0.638). Two things would most improve the model, as in round 1. (1) FLI's 2024 grant ledger, giving the SVCF split and the Collective Intelligence Project's amount. (2) FLI's word on whether nuclear consequences research continues.
