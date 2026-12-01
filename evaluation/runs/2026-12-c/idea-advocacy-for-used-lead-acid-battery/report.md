# Backtest report: idea-advocacy-for-used-lead-acid-battery (batch 2026-12-c)

Skill: build-idea-cea (blind, today = 2025-02-28). Model: `models/global-health/advocacy-for-used-lead-acid-battery-idea-charityevals.json` (family policy-research-meta, direct idea: success split into survival 80% and scale share). Charity record `charities/advocacy-for-used-lead-acid-battery-idea.json`, write-up `writeups/advocacy-for-used-lead-acid-battery-idea-charityevals.md`.

## Programme chosen and setting

The idea list gives only the title, so the version is ours: a new charity in **Bangladesh** campaigning for (a) the long-pending amendment (drafted 2018, "under review" in 2021) of the 2006 used lead-acid battery (ULAB) rules, with licensing and a battery makers' take-back duty, and (b) Department of Environment inspections and closures of informal smelters, targeted by blood lead and soil surveys (the Ghana 2023 pattern). Why Bangladesh: the best-documented informal sector (over 1,100 informal operations, over a million people at risk, about half the industry's lead from informal recyclers), rules that exist but are not enforced, and the best before/after evidence (Kathgora). India was the main alternative.

Chain: people near sites (1M, 0.5–2M) × births per person → children born a year near the sites × scale share if running → × value per child per year without smelting [IQ kept = 2.73 × −ln(1 − 0.35) on the log-linear Lanphear slope, valued as earnings (GiveWell shared chain) × cohorts per win year × an evidence step; plus older adults' lead CVD deaths scaled from the world's lead deaths per older adult × a judged risk ratio] × p_success (0.3, single event) × discounted win years × adjustments (counterfactual 0.6, attribution 0.4 × mobiliser share, implementation 0.25, success step, missing-data) + the compliance saving/cost of moving informal tonnage (35,250 t lead × 0.35 moved × net cost −$100/t, valued on Bangladeshi consumption).

## Result

- Native: 4.525e-5 units of value per dollar (uov/$).
- **0.0181 years of healthy life per $1,000** (best-guess chain, audit-model); page range (5–95%) **0.000 – 1.19**; **79% of draws at or below zero** (76% exactly zero: the charity closes or no rule is won; about 3% negative from the net cost). The auditor reports the page headline with the stored simulation at the default long-shot setting as about 0.0030.
- About 55% of the best-guess result is the battery trade's saving (licensed smelters recover lead that backyard furnaces lose); the result is zero at a net cost of about $82 a tonne of lead. Adults' heart-disease deaths are about a fifth of the health benefit.
- Cost counted: $1,698,000 over five years (shared new-charity figures plus $90,000 a year of own costs).

## Top 3 swings (tornado, years per $1,000)

1. `@compliance_costs.bgd_ulab_formalisation_net_cost_usd_per_tonne_lead` (−300 … +250): 0.038 … −0.017 (sets the sign).
2. `$mobiliser_share` (0.05 … 1): 0.0030 … 0.060.
3. `$win_years_counted` (1 … 20): 0.0039 … 0.055.
(Next: missing-data discount, p_success, discount rate.)

## Newest source used

Pure Earth blog, "Bangladesh Steps Up Efforts to Combat Lead Pollution: A Pivotal Agreement", dated **20 February 2025** (MoU of 21 January 2025); found by the round-1 auditor. Its live page shows a 2026 modification date and no pre-cutoff archive exists; the quote used ("the formalization of the informal battery recycling sector") matches the January 2024 grant report's content. Otherwise newest: Pure Earth audited financial statements 2023 (July 2024), UN WPP 2024 (July 2024), Pure Earth Global Lead Program report (January 2024).

## Audit rounds

- Round 1 (opus, full): **2 high, 2 medium, 6 low**. Highs: credited work Pure Earth is already funded (FFEM €839k, FCDO £304k) and mandated (Jan 2025 MoU) to do → counterfactual 0.8→0.6, attribution 0.6→0.4; net cost per tonne typed in the model at $0 against its own reasoning → shared fact at −$100 (−300…+250). Mediums: "in expectation" wording; wrong explanation of zero draws. Lows fixed: evidence step moved to the children's branch, new tonnage-moved share, two source notes, summaries re-run; `theoretical.url` left (blind).
- Round 2 (opus, scoped verification): **0 high, 0 medium, 4 low** → pass (Model-sha 041ed792…541f9, unchanged since). Open lows: stored simulation flagged out of date by preflight even after `scripts/summaries.ts`; tonnage moved and exposure ended drawn independently; write-up "How this model was checked" (filled in after the round, write-up only); `theoretical.url`.

Checks: `npx tsx scripts/check.ts <id>` all models valid; preflight passes (lows only). `npm run check`, vitest and tsc were not run in full.

## Facts added

- `facts/lead.json`: `iq_points_per_ln_bll` (2.73; 0.8–3.72; Lanphear 2005), `ulab_smelting_stop_bll_drop_share` (judgment 0.35; 0.15–0.6), `ulab_adult_risk_vs_world` (judgment 0.15; 0.03–1).
- `facts/bangladesh.json`: `births_2023` 3,489,953, `population_2023` 171,466,986, `older_adults_2023` 10,836,498 (UN WPP 2024).
- `facts/compliance_costs.json`: `bgd_ulab_formalisation_net_cost_usd_per_tonne_lead` (judgment −100; −300 to +250).
- `scripts/beneficiary-countries.ts`: OURS entry BGD 1. No idea list (`inventory/ideas-*.md`) exists in the sandbox, so no row was updated.

## Not modelled or improvised

| Part | Handling | Rough share |
|---|---|---|
| Battery trade's net cost/saving of formalisation | Stand-in: no regulator or study costs it; a shared judgment from the recovery gap (informal 50–90% vs >98%) and the VAT wedge | about 55% of the result at the best guess; sets the sign above ~$82/t |
| Adults' heart-disease deaths | Stand-in: world lead deaths per older adult × judged risk ratio (no site dose-response published) | about 9% of the result (a fifth of the health benefit) |
| Fall in children's blood lead when smelting stops (soil stays) | Stand-in: judged shared figure from abandoned-vs-active site comparisons and smelter emission cuts | scales the whole health benefit (45% of result) |
| Share of exposure a won rule ends, net of relocation and formal smelters' own emissions | Catch-all judgment (implementation_adj 0.25) | multiplies the whole result |
| Workers' own exposure (~10,000, mostly young men) and their take-home dust | Partial: only in the adults' average ratio | perhaps +10% if counted |
| Children's harms beyond IQ/earnings (anaemia, behaviour, acute poisoning deaths) | Left out | raises the result somewhat (unknown) |
| Soil contamination prevented beyond the win years | Partial: carried in cohorts_per_win_year (1, 0.6–2) | raises the result if larger |
| Acid, plastics and livestock poisoning near sites | Left out | small |
| Remediation of abandoned sites; diffusion of rules to other countries | Left out (not the programme) | none modelled |
| Budget | Shared new-charity figures plus a judged $90k/yr own costs; programme share anchored on Pure Earth's 82% | does not move the result much |
| Charity's share beside Pure Earth's funded programme | Judgments (counterfactual 0.6, attribution 0.4) | multiplies the whole result |

## Sources I could not access

- PubMed page for Lanphear 2005 (bot check): used the Europe PMC REST abstract.
- UNEP/Pure Earth 2020 Bangladesh ULAB assessment (wedocs.unep.org) and UNCTAD pages: 403; used ESDO/UNEP 2021, which cites them.
- IHME GBD results and some PMC pages (blocked): no Bangladesh-specific lead death count; used the shared world figure scaled by age structure.
- CGD blog on blood lead test costs and Bangladeshi job postings: search snippets only, not used as sources.
- The incubator's own write-up of the idea: not read (blind rule), so `theoretical.url` points to the site's own page.

## Blind-rule incidents

- Research subagent: opened two 2026 pages by mistake (a CGD policy paper, March 2026, and a Stanford GSB working paper); nothing taken, the CGD copy deleted. Saw but did not open several post-cutoff search results (Pure Earth 2024 annual report, 2025–26 news). Consensus returned some 2025 papers after the cutoff; ignored.
- Builder: opened an Oeko-Institut publication page dated 26 March 2026 before seeing its date; nothing taken (the May 2016 Oeko PDF was used instead). A web-search summary mentioned a 2026 CGD paper on formal plants' non-compliance; not opened or used.
- Round-1 auditor: opened an SMEP project page "last updated 17 November 2026" before seeing its date; not used. The Pure Earth blog (20 February 2025) shows a 2026 modification date on the live page; no pre-cutoff archive.
- Facts read whatever their date (shared facts rule). The OWID grapher CSVs serve WPP 2024 (published July 2024) as a current rendering.
- No incubator report on this idea, no organisation that later took it up, and no charityevals.org page was read. The LEEP charityevals model in the sandbox was read for its row structure only (lead valuation chain); none of its LEEP data was used.

## Skill: unclear, missing or wrong

- policy-research-meta has no `reach_factor_into` entry in idea-rows.json; the builder has to choose where `scale_share_if_running` goes (here `units_affected_per_year`), and whether a compliance row also takes it (it does here).
- No recipe for a compliance cost that is a real-resource saving netted against a tax wedge (normalization 2.21 assumes a regulator's analysis exists); the round-1 auditor read 2.21 as requiring even a judged figure to live in facts/compliance_costs.json, which the skill could state explicitly.
- Idea-rows' direct split plus a `single_event` p_success makes about 76% of draws exactly zero; audit-model's headline omits the long-shot factor (2.18), so its printed figure (0.018) differs from the page's (about 0.003). The skill could say which figure to report.
- The prompt says to give auditors "only the model path, rules and findings path", while build-cea step 4 also passes the write-up and preflight output, and a verification round needs the previous findings and the changes; I passed the previous findings and a change list in round 2.
- `scripts/preflight.ts` keeps flagging the stored simulation as out of date after `scripts/summaries.ts` runs.
- The skill's step 0 asks to update `inventory/ideas-*.md`, which is absent from the sandbox.
