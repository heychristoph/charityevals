# Audit: breeding-for-welfare-charityevals, round 7
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 5 on main, renumbered.)
Result: 5.332 ced/$ = 0.01414 years of healthy life per 1,000 dollars (range 0.000–0.3954, 90% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001187 (×11.91). Verdict: fix needed.
Model-sha: 0934661448fc577af6ae971c7ffc22cf46bc3b1734b69129be45051a01dbb845
Rules: 0.9.1
Scope: round 5, a scoped verification of rule broiler-fulfilment-2026 (inventory/rule-changes/broiler-fulfilment-2026.md; `git diff`): the shared fact `sad_factors.commitment_fulfilment_broiler` lowered from 30% (15–50%) to 20% (8–40%). The programme and every other row are as in round 4 (a new charity getting a broiler breeder to select for welfare).
Preflight: 2 blocking (`npx tsx scripts/preflight.ts breeding-for-welfare-charityevals`): no `gaps` list and no `routes` list (findings 1 and 2); lows: generated/distributions.json out of date (run `npx tsx scripts/summaries.ts`) and a prose hit that is a false positive (see finding 4). audit-model: one medium, far above the cause median (finding 5).
Previous round: round 4 (a name-only re-stamp, no findings): nothing open.

Checked, no finding:
- The model's diff against HEAD is one line, the explainer of `implementation_adj` (now "our judgment of 20%, from 8% to 40%, below ACE's 30% after the 2026 withdrawals"). Its formula is still `@sad_factors.commitment_fulfilment_broiler`; no value, range, formula or other row changed.
- The headline move is the rule's, applied as it says: 0.02122 → 0.01414 is −33.4%, and 0.2 / 0.3 = 0.667. The result is linear in this one fact, so nothing else moved. The tornado reads the fact at 0.08–0.40.
- The write-up (writeups/breeding-for-welfare-charityevals.md) has no 30%, 15% or 50% and states the rate only through `{{row:implementation_adj}}` or as "the shared rate", so it follows the fact. Version 0.9.1 is in audits/versions.json.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | structure | model | Blocking preflight line: no `gaps` list (templates.md, Convention 14). Present since the 3 Dec rule change; not caused by this rule. | preflight output | Add `"gaps"`: every programme, outcome or cost the model leaves out or carries in a catch-all, with its share and direction, or `[]` if none. | none |
| 2 | high | missing-route | model | Blocking preflight line: no `routes` list (build-cea references/impact-routes.md). Same origin. | preflight output | Add `"routes"`: every route by which the idea does good or harm, sized and decided (modelled, catch-all, left-out or ruled-out). | none until a route is added |
| 3 | low | presentation | `share_not_yet_compliant` (model line 364) | Its explainer states the old shared rate as the shared one: "with the shared fulfilment rate (about 30%) they move about 1 to 2 billion birds to slower-growing breeds, 2% to 7% of the roughly 26 billion birds counted here." | line 364 | Replace with "with the shared fulfilment rate (about 20%) they move about 0.6 to 1.2 billion birds to slower-growing breeds, 2% to 5% of the roughly 26 billion birds counted here." (3–6 bn × 0.2 = 0.6–1.2 bn; ÷ 26 bn = 2.3%–4.6%). The 97% (92%–99%) value stays consistent (3% moved). Better still, write the rate as a row reference instead of a typed figure. | none |
| 4 | low | presentation | write-up line 50 | Preflight prose lint "types row implementation_adj as 20%": a false positive, a history sentence ("lowered from 20% to 10%") about the commitment chance. | writeup line 50 | Optional: say "from one in five to one in ten". | none |
| 5 | medium | plausibility | result | audit-model: 11.9× the median of the ranked animal-welfare models (0.00119); round 3 read ×6.0. The model file is unchanged since round 3 except its name and this explainer, so the rise comes from shared figures, not from this rule (which lowers it). Not traced in this scoped round. | audit-model output | Trace in a full round: compare intermediates (`sads_per_donor_dollar`, `ced_per_donor_dollar`) with the closest broiler model and name the shared figure that moved; say why in the audit, not in the summary. | not computed |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `commitment_fulfilment_broiler` (shared) | https://thefern.org/2026/11/unbuilding-the-chicken-of-tomorrow/ | not fetched | The fact is a shared one changed by the rule, outside this model's scope; the rule log carries its sourcing. |

## Drivers
Top of the tornado: `mobiliser_share`, `win_years_counted`, `sads_per_broiler_welfare_selection_per_generation`, `daly_per_sad`, `missing_data_discount` (all judgments). The shared fulfilment rate is seventh. What would most improve the model: the `gaps` and `routes` lists, then tracing finding 5.
