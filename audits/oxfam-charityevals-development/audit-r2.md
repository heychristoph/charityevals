# Audit: oxfam-charityevals-development, round 2
Result: 7.466e-4 uov/$ = 0.325 years of healthy life per 1,000 dollars (range 0.120–0.978, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.911 (×0.356). Verdict: pass.
Model-sha: 1d2ae4dbf6dfab74b0596f94c7d0bae1d5c54ec44eaf9519df2d3f2810bfde5a
Rules: 0.5.1
Scope: unchanged from round 1. This is Oxfam GB's development line, £110.6m (development `dollars` 141,236,200 = £110.6m × 1.277), for the year to 31 March 2025, in two branches: livelihoods (55%) and rights and governance (45%). The overhead ratio now leaves the WFP's donated food off both sides, as in the humanitarian model: (£269.5m − £24.2m) / (£239.0m − £24.2m).
Preflight: pass (one low: generated/distributions.json out of date). audit-model: no lint findings.
Previous round: #1 medium resolved; #2 medium resolved. The round-1 lows were also acted on:
- #3: the counterfactual asks only the displacement question;
- #4: the summary names reach as the first uncertainty, and the dollars are `{{row:program_spend}}`;
- #6: the missing-data explainer gives judged reach only.

Scoped verification of each change:

- **#1 (reach from Oxfam GB's own count)**: resolved.
  - `households = dev_people_reported * liv_people_share / people_counted_per_household`. Here `dev_people_reported` = 9.21m − 8.05m = 1.16m (shared facts, verified in round 1), and `liv_people_share` = `liv_share`, with a reason given.
  - `people_counted_per_household` is a ranged judgment, 2.5 (1–4.5), anchored on Oxfam GB's sex-disaggregated individual count (p. 6). Oxfam publishes no counting rule; I searched again and found none, and WFP counts every household member.
  - `liv_cost_per_household` ($304) is now the cross-check against the shared $80–500.
  - The result moves 0.403 → 0.325 (−19%), as round 1 predicted (0.323).
- **#2 (story)**: resolved.
  - The per-household op now carries only the livelihoods' share of `result`. A total of the livelihood years follows, then a separate `+` op for "the work on women's rights and accountable government", then `result|y`, as docs/story.md asks.
  - The sentence names the governance dollars separately.
  - `npx tsx scripts/story.ts --check` holds.

No new high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | sensitivity | `people_counted_per_household` | The range's top (4.5, "the household size if it counts every member") is above the model's own `household_size` (4.16). At 4.5, Oxfam would be counting more people per household than live in one. | Row explainer; `household_size` = avg of five shared sizes = 4.16. | Set the high end to the household size (4.2), or write the explainer's "about 4.5" as "about 4.2, `household_size`". | high end 0.255 → about 0.262 (+3% on that end only) |
| 2 | low | presentation | generated/distributions.json | The simulation is out of date (preflight). | Preflight low line. | Run `npx tsx scripts/summaries.ts`. | none |

## Main model and ids

The builder made development the charity's main model (page `/oxfam`, its own write-up) while keeping the ids `oxfam-charityevals` (humanitarian, now `/oxfam/oxfam-charityevals`) and `oxfam-charityevals-development`. This is consistent with the rules, and no id or URL needs to change:

- **How the site picks the main model.** src/engine/ranking.ts `primaryModel` takes, for charityevals' own models, the part with the largest `lines[].dollars` "whatever order the files load in". src/lib/data.ts `modelUrl` gives that model `/<charity>` and every other `/<charity>/<id>`. With the WFP food out of the humanitarian line (as Convention 2 requires), development's $141.24m exceeds humanitarian's $127.44m, so the site itself makes development the main model. The id has no say in this.
- **build-cea.** Step 0 lists the main programme first, and step 3 names the first model `<charity>-charityevals` and puts the `source.url` of the main model at `https://charityevals.org/<charity>`. Those are build conventions. The engine's comment on `primaryModel` explicitly allows a `-<program>` sibling to become main.
- **Precedent.** union-of-concerned-scientists has the same arrangement: main `union-of-concerned-scientists-charityevals-climate` at `/union-of-concerned-scientists`, write-up under the bare id. Renaming ids would break history, audit receipts and existing links for no gain.
- **Source URLs.** Development's `source.url` is `https://charityevals.org/oxfam`. Humanitarian's is `/oxfam/oxfam-charityevals` and campaigns' is `/oxfam/oxfam-charityevals-campaigns`. Each matches `modelUrl`.
- **Write-ups.** check-model.ts requires a write-up for the main model or for the charity's first model. `writeups/oxfam-charityevals-development.md` exists, and the humanitarian write-up remains.
- **Cross-links.** The links between the write-ups (`/oxfam`, `/oxfam/oxfam-charityevals`, `/oxfam/oxfam-charityevals-campaigns`) point at the right pages.
- **Fragility.** If a later year's humanitarian line exceeds development's, the main page flips to humanitarian automatically. Its `source.url` and the write-ups' "main model" wording would then need updating, though the ids would not.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| dev_people_reported (@oxfam.people_supported_2024, humanitarian_people_2024) | https://www.oxfam.org.uk/documents/1077/Oxfam__GB_Annual_Report_2024-2025.pdf | verified | p. 6: 9.21 million, 8.05m (round 1) |
| people_counted_per_household | none (judgment) | judgment | No published Oxfam counting rule found (web search); the anchor (individual, sex-disaggregated count) is in the AR p. 6 |
| charities/oxfam.json development line | same | verified | £110.6m × 1.277 = 141,236,200 |

## Drivers
1. `$missing_data_discount` (slider).
2. `$uov_per_daly` (slider).
3. `people_counted_per_household` (judgment, 0.560–0.255). The one number Oxfam GB could settle by stating its counting rule.
4. `@aid_value.development_vs_cash` (shared judgment).
5. `gain_ratio` (observed, Fuller 2017, verified in round 1).

Peers: 0.325 is ×0.36 the cause median, inside the 10× band. The gap is the small measured gain and both branches being thin. Sanity check: the page shows 0.32 (0.12–0.98), with no draws at or below zero. Nothing odd.
