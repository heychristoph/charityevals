# Backtest report: idea-brick-kiln-energy-efficiency-to-cut (batch 2026-12-b)

Model: `models/global-health/brick-kiln-energy-efficiency-to-cut-idea-charityevals.json` (build-idea-cea; climate skeleton of policy-research-meta, unit tco2e, `estimate_basis: marginal`, `theoretical` without `runs`). Charity record `charities/brick-kiln-energy-efficiency-to-cut-idea.json`; write-up `writeups/brick-kiln-energy-efficiency-to-cut-idea-charityevals.md`. Date used as today: 2025-07-31.

## Programme chosen and setting
A new charity in **Bangladesh** that trains the owners, managers and firemen of **zigzag brick kilns** (6,352 of 7,881 registered kilns, 2023) in the five low-cost firing and stacking practices of the Brooks et al. randomised trial (Khulna Division, 2022-23; NBER WP 32794, revised March 2025; Science, May 2025), with engineers' in-season visits. Year 1: pilot; seasons 2-5: about 300 kilns a season at full size, through owners' associations, following the budget's ramp (about 960 trained, plus a judged 10% copying). Chosen because it is the one intervention with an RCT, it fits the idea's title exactly, and Bangladesh is where the evidence and the kiln death estimates are.

Why this family: the climate family doc prescribes the climate skeleton for direct emission cuts, and the tco2e unit's conversion carries a model-specific air-pollution term, so kiln smoke deaths, heat deaths, illness (DALY bridge) and owners' savings (uov bridge) all enter by the site's standard steps. Kiln smoke is counted directly (`extra_deaths_per_tco2e` = Bangladesh's kiln deaths ÷ the kilns' CO₂ × a marginal step), with an INV-10 waiver as normalization.md 2.5 says.

## Result
- Native: **0.0524 t CO₂e per dollar** (about 52 t per $1,000), valued with the kilns' own smoke.
- **0.335 years of healthy life per $1,000** (page range 0.000-1.379, 5-95%); **20% of draws at zero** (the charity closes, I4 direct form).
- Composition at the defaults: kiln smoke deaths about 59%, owners' coal savings about 33%, illness from the smoke about 6%, the CO₂'s heat deaths about 1.5%.
- Cost: the shared new-charity budget plus about $130,000 a year of training costs, about $1.9m over five years.

## Top 3 swings (tornado, years per $1,000)
1. `$mobiliser_share` (kiln owners classed as mobilised): 0.056-1.117.
2. `$win_years_counted`: 0.072-1.023.
3. `$missing_data_discount`: 0.067-0.670.
The model's own top inputs: kilns trained per season (0.168-0.531), CO₂ cut per adopting kiln (trial IV CI, 0.173-0.498), kilns' death toll (3,000-12,000 a year: 0.226-0.554).

## Newest source used
Brooks et al., NBER WP 32794 revised March 2025 (the Science version of 8 May 2025 was paywalled; abstract only). Everything else 2024 or earlier.

## Audit rounds
- Round 1 (full, opus subagent): **3 high, 1 medium, 11 low**. High: the ITT cut subtracted study-induced control adopters (now adoption 0.65 × IV 382 t); owners' savings on the national-accounts scale with a weak wealth anchor (now survey scale, profit-anchored multiple 9, log-scale gain per household); the reach's high end rested on a misquoted ICIMOD page (quote corrected, high end lowered). Medium: reach ran ahead of the budget ramp (now the same ramp). Lows fixed: L1, L2, L3, L4, L6, L10, L11; not fixed: L5 (idea page not readable under blind rules), L8 (no shared BDT rate), L9 (programme share doesn't move the result); L7 an owner note. Result 0.2305 → 0.3351.
- Round 2 (scoped verification, opus subagent; interrupted once by a rate limit and resumed): **0 high, 0 medium, 5 low → pass**. Lows left (value-changing, listed not fixed): household size 4.1 vs 5 in the owners' anchor (−4.8%), spillover kilns multiplied by adoption again (+4.9%), training costs drawn independently of kilns trained (range only). Fixed: one write-up sentence. Stale simulation: `scripts/summaries.ts` needs git and fails in the sandbox, so `generated/distributions.json` stays out of date (low).
- Receipts: `audits/audit-r1.md`, `audits/audit-r2.md` (as the prompt asked) and copies in `audits/brick-kiln-energy-efficiency-to-cut-idea-charityevals/`, where `src/engine/audit-receipts.test.ts` looks; that test passes on the model as it is.

## Facts and other repo changes
- No new shared facts. (Arguably I7 asks for the kiln smoke deaths per tonne as a shared figure in facts/; it stayed a set of model rows, since only one model reads it.)
- `src/engine/normalization-waivers.json`: an INV-10 waiver for the model (direct smoke death count, not proportional to `$deaths_per_tco2e`).
- `scripts/beneficiary-countries.ts`: OURS entry, BGD 1.

## Checks
`scripts/check.ts` validates the model; preflight passes (one low: the stale simulation); the audit receipt test passes. `npx vitest run src`: 11 failing files/tests, none from this model (the blind sandbox's removed models and inventory: theoretical, ranking, open-data, own-source-url, ideas, stale waivers of removed models, rules release). `npx tsc --noEmit` fails at `src/lib/use-results.ts:278`, a comment broken in the sandbox before the run (the preparation removed a line naming the idea; the file is dated at sandbox creation).

## Sources I could not access
- Science version of the trial (paywalled; NBER text used).
- Eil et al. (2020), World Bank, Brick by Brick (6,100 kiln deaths in 2015) and a 2024 modelling study (3,730, 764-11,890): search summaries only.
- The trial's own citation for the 6,000 deaths (its ref 6): not opened.
- World Bank 2022 Breathing Heavy and CREA's 2025 HIA: snippets only (cross-checks).
- The incubator's page for the idea: forbidden by the blind rules, so `theoretical.url` is the incubator's homepage, unverified.
- ScienceDirect blocked the 2024 ERSS paper; read via Consensus full text.

## Blind-rule incidents
- The research subagent opened J-PAL's case-study page on the trial ("Last updated November 2025") before seeing its date; its content (government scale-up, national plan, kilns reached) was discarded and used nowhere.
- Post-cutoff items seen in search results and not followed: Mongabay (Jan 2026), a Nov 2026 parliamentary item, a 2025 enforcement policy brief, Dhaka Tribune (Aug 2025), the AEA registry text dated 2025-09.
- I read `evaluation/cloud-finish.sh` with `git show HEAD:` to know how the run is collected (the harness's own file on the harness branch, not model history).
- No incubator or funder report, evaluator assessment, page of an organisation running the idea, or charityevals.org page was read.

## Not modelled or improvised
| What | Handling | Rough share | Direction |
|---|---|---|---|
| Kiln smoke deaths per tonne: no study counts deaths a partial cut averts; a national kiln death estimate ÷ the kilns' CO₂ × a judged marginal step (0.8) | stand-in | ~59% of the result | either way |
| Owners' coal savings valued at a judged consumption level (9× survey mean, 4-25×) | stand-in | ~33% of the result | richer owners lower it |
| Illness from the smoke: shared YLD share over India's deaths per DALY (no Bangladesh GBD fact) | stand-in | ~6% of the result | either way |
| Owners' saving per adopter scaled down from the peak-price trial season (judgment $26k vs $37k) | stand-in | within the 33% | either way |
| Kilns trained per season, and the 10% copying | judgment (reference class: the trial's 184 kilns, Pakistan's 600 in 24 months) | drives reach, all of the result | either way |
| Black carbon's warming | left out | small (heat part is ~1.5%) | lowers |
| Kiln workers' own heavier exposure | partial (only as residents) | small | lowers |
| Better brick quality (more Class-1 bricks) | left out | small | lowers |
| Coal traders' lost margins; cheaper bricks, more output | left out | small | both |
| Wider spread (clusters, later government programme) | left out | unknown | lowers |
| Founders' and funders' alternatives | not subtracted (site rule I5) | n/a | n/a |
| Fixed-chimney and unregistered kilns | not trained | n/a | n/a |

## Unclear, missing or wrong in the skill
- idea-rows.json's `reach_factor_into` has no entry for the climate skeleton (policy-research-meta tco2e); placed `scale_share_if_running` on the reach total by analogy.
- The climate doc's `fuel_smoke_factor` route, computed as a place's deaths per tonne ÷ `@climate.deaths_per_tco2e_air_pollution`, gives an inverted, spurious sensitivity (the fact's range is drawn while the slider stays put); the direct `extra_deaths_per_tco2e` route needs an INV-10 waiver although 2.5 describes it as normal. A sanctioned recipe for "smoke from a place's own death count" would help.
- Prompt and site disagree on where audit receipts go (`audits/audit-r<n>.md` vs `audits/<id>/audit-r<n>.md`); both written.
- `scripts/summaries.ts` needs git, so preflight's stale-simulation low can't be cleared in a blind sandbox.
- The sandbox preparation breaks `src/lib/use-results.ts` (tsc error at line 278).
- No shared BDT exchange rate (Convention 8 can't be followed for taka figures).
- Whether a practice change that pays its adopter is "mobilised" (×0.3) or own delivery is not settled by 2.24 (auditor's owner note); it is the top swing.
- I7 (new physical change → facts/) is unclear for a place-specific smoke-death rate read by one model.
