# Audit: silkworm-welfare-charityevals, round 3
Result: 636.8 ced/$ = 0.0727 years of healthy life per 1,000 dollars (range 0.000–0.535, 18% of draws at or below zero, as audit-model prints them: the page's); cause median 0.000220 (×331). Verdict: **pass** (no open high or medium).
Model-sha: 68d9abd6043b0d5c29c83ad2daa9b34ad378ef532cb650384a599f1bc322e5ed
Rules: 0.5.12
Scope: a scoped verification (audit-cea "Rounds"): round 2's one medium (N1) and the changes made for it, plus round 2's lows L1–L3 as the builder fixed them (checked, not re-opened), and whether the new text introduced any new high or medium. Text-only changes: every value, the headline (636.8 ced/$, 0.0727) and the tornado are as in round 2.
Preflight: pass (no blocking line; run at 22:28:49, after the model's and write-up's last change at 22:28:40). Its one low, generated/distributions.json out of date, is expected (this build leaves generated/ alone). audit-model: the same two mediums as round 2, far-above (331×, explained by the rearers' income, round 2's Drivers) and spread (686,937×; the summary says the range is wide), neither new.

Figures (scratch copy of scripts/audit-model.ts that calls `compute` at the defaults and with `chicken_vs_person` = 0.332, Rethink Priorities' chicken median as the site's assumptions file carries it; nothing written to the repo):

| | default (`chicken_vs_person` 0.0001) | RP chicken (0.332) |
|---|---|---|
| `ced_silkworm` | 0.0239 | 0.0239 |
| `ced_from_uov` | 636.8 | 0.1335 |
| `silkworm_share_of_result` | 0.00375% | 15.2% |
| headline (years per $1,000) | 0.0727 | 0.0597 |

Previous round:
- N1 (medium, the silkworms' share at Rethink Priorities' chicken weight): **resolved**. Summary: "with Rethink Priorities' weight for a chicken it is about a seventh"; write-up Summary: "the silkworms' share is about a seventh". The model gives 15.2% (1/6.6), nearer a seventh (14.3%) than a sixth (16.7%): right. Gap note "How much silk and how many silkworms the practices lead to": "well under 0.01% of the result" at the defaults (0.00375%, and half of it for the silk-output effect: right) and "about a fourteenth of the result" at RP's chicken weight (half the silkworm side is 7.6% of the result, 1/13.2; "about a fourteenth" is half of "about a seventh" and within rounding of it: right). No "quarter" or "eighth" for the split remains in the model or write-up (grep).
- Round 2's lows, as fixed (not re-opened):
  - L1 (write-up "What isn't modelled", silk-output effect): now "The directions offset; at most about half the silkworm side either way, which is nothing at the default weights." Agrees with the gap note and the figures above.
  - L2 (`implementation_adj`): now "a survey of rearers in Tamil Nadu names disease and inadequate technical guidance among their main constraints" with the IJZAB 2025 DOI: matches the paper (Tamil Nadu only; round 2's Crossref check). "0.7 x 0.8 = 55%" rounds 0.56 down, as in round 2; not a finding.
  - L3 (`variable_costs_later_years`): now "some $35 a year, about $140 over the four years, for each of the rearer families brought in by year five". $100,000 ÷ (0.02 × 139,000 = 2,780 families) = $36 a year at full size: right. The four-year figure assumes full size every year; see new low R1.

Rest of the text against the model (checked because the changes touch the split): summary and write-up name the chicken-against-person weight as the main reason and the silkworm weight (0.002 ÷ 0.332 = 0.6% of a chicken, facts/welfare_ranges.json) as the lesser one: right. `rearers_gain_uov`'s "almost all of the result" at the default chicken weight: right (99.996%). "About a fifth of their larvae" (`baseline_disease_mortality` 0.2), "about {{row:years_until_effect}} years" (3), "about five days of illness at about twice a broiler's average day" and "about twelve more days" (facts/sad_factors.json): unchanged and consistent. No other sentence states the split.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| R1 | low | units | `variable_costs_later_years` | "about $140 over the four years" per family takes the full $100,000 in each of years 2–5; the model spends it at the shared growth (`later_year_budget = (fixed_costs_at_scale + variable_costs_later_years) * later_years_scale_share`, 0.8), so the four years' variable spend is about $320,000, about $115 a family. | formulas; 4 × 0.8 × 100,000 ÷ 2,780 = $115 | "some $35 a year at full size (about $115 over the four years, as the charity grows into it), for each of the rearer families brought in by year five". | none (text) |
| R2 | low | presentation | `gaps` "How much silk and how many silkworms the practices lead to" | "The directions offset and none is sized: up to about half the silkworm side either way…" says it is not sized and then sizes it. | gap note | "The directions offset and are not modelled; their size is at most about half the silkworm side either way: …" (or drop "and none is sized"). | none |
| R3 | low | source | `cocoon_price_inr_per_kg` | Round 2's L4, carried: Rs 480 (360–650) rests on the CSB Ramanagara averages as a search summary gives them, unverified here; the explainer says so. | explainer | When reachable, cite the CSB table itself (monthly average CB reeling cocoon price, Ramanagara, 2024–25) as the row's source. | Rs 360–650: ×0.75–1.35 of the people side |

## Sources checked
No source changed in this round. `implementation_adj`'s IJZAB 2025 survey (https://doi.org/10.55126/ijzab.2025.v10.i04.011) now cited for Tamil Nadu only, as round 2 verified it (Crossref abstract: "Constraints encountered by the sericulture practicing farmers during silkworm rearing in Tamil Nadu"). `cocoon_price_inr_per_kg`'s CSB table: still via search summary (R3).

## Drivers
Unchanged from round 2 (no value moved): `$win_years_counted`, `$missing_data_discount`, `share_reached`, `$uov_per_daly`, `baseline_disease_mortality`, then `disease_deaths_averted_share`, `implementation_adj`, `net_gain_share`. Peers: 331× the animal-welfare median, from the rearers' income (round 2's Drivers); a note for the audit only, not for the summary or write-up.

Re-stamped (1 Dec 2026): Round 3's receipt carried a fingerprint that matches no saved version; the audited model is commit 84a038b9 (unchanged since round 3 began). Re-stamped after two explainer wordings from round 3's lows (R1 per-family cost over four years, R2 gap note); no value moved. Mechanical: headline unchanged, against HEAD.
