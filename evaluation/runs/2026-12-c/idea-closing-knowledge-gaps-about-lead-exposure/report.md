# Backtest report: closing-knowledge-gaps-about-lead-exposure-idea (batch 2026-12-c)

Skill: build-idea-cea (blind run, today = 2024-08-31). Model:
`models/global-health/closing-knowledge-gaps-about-lead-exposure-idea-charityevals.json`; charity record
`charities/closing-knowledge-gaps-about-lead-exposure-idea.json`; write-up
`writeups/closing-knowledge-gaps-about-lead-exposure-idea-charityevals.md`; audits `audits/audit-r1.md`,
`audits/audit-r2.md` (copies in `audits/closing-knowledge-gaps-about-lead-exposure-idea-charityevals/`).

## Programme chosen and setting

The incubator's write-up was off limits, so the programme is **our own version, named as ours** in the
summary and write-up: a small research charity that, one country at a time, runs a survey of young
children's blood lead where no nationally representative survey exists, traces where the lead comes from
(targeted testing of spices, cookware, cosmetics and household items, building on Pure Earth's 2021-23
product screening, plus questionnaires and isotope work), and hands a large, removable, non-paint source to
the food safety or standards authority to remove. Why this version: it is the route with documented
results (Bangladesh turmeric 2019-21, Georgia spices 2018-22). Setting: South Asia and sub-Saharan Africa;
eight candidate countries weighted by births (Pakistan, Nigeria, Ethiopia, Tanzania, Uganda, Kenya, Ghana,
Nepal). Family `policy-research-meta` (research adopted), direct-idea success split (its output stops if it
closes), `estimate_basis: marginal`, `credit: "research"` with the government and producers under
`$mobiliser_share`.

Chain: five-year budget (about $1.83M) → 5 country studies hoped (2-9) × scale share if running (0.70) →
50% where a large removable source is found × 3.0M births a year → children's BLL (shared 5 µg/dL) ×
source's share 20% × shared IQ per µg/dL → earnings (shared GiveWell chain), plus adults' heart-disease
deaths averted (shared lead death toll per birth × age-structure ratio 0.18) → × p(government removes it)
30% × discounted `$win_years_counted` after a 4-year wait → evidence 0.7 × counterfactual 0.75 ×
(attribution 0.4 × mobiliser 0.3) × implementation 0.5 × success step 0.93 × missing data 0.5.

## Result

- Native: **0.006512 units of value per dollar** (uov).
- **2.55 years of healthy life per $1,000**, range (5-95%, the page's) **0.000-21.5**; **22% of draws at
  zero** (the new charity closes). About 78% of the value is children's later earnings, 22% adults' deaths.
- Before the audit: 4.64 (range 0-47.5).

## Top 3 swings (tornado, years per $1,000 at the input's low / high end)

1. `$mobiliser_share` (shared slider): 0.42 - 8.49
2. `$win_years_counted` (shared slider): 0.55 - 7.77
3. `$discount_rate` (shared slider): 9.81 - 0.97

The model's own top inputs: `source_share` 0.64 - 5.73, `p_success` 0.85 - 5.09, `countries_hoped` and
`implementation_adj` 1.02 - 4.58.

## Newest source used

Lu et al. (2024), blood lead of children and pregnant women in Bihar (Vital Strategies), Environmental
Research, July 2024 (in `counterfactual_adj`); Forsyth et al. (2024), South Asia turmeric, Science of the
Total Environment, 23 July 2024, is in the research notes only. One later edition: World Bank WDI population,
crude birth rate and 65+ for 2022, **2026 release** (no pre-cutoff edition fetched; UN WPP 2024 would have
been available; auditor estimates under 2% effect), logged as a later edition.

## Audit rounds

| Round | High | Medium | Low | Verdict |
|---|---|---|---|---|
| 1 (full, opus) | 1 | 2 | 12 | fix |
| 2 (scoped verification, opus) | 0 | 0 | 4 | pass (stop rule met) |

Round 1: high, `evidence_adj` at 1 (I had first tried an IQ-specific validity row, which INV-13 rejected as
re-answering the shared IQ fact, then set 1) → now 0.7 (0.4-1); medium, Pure Earth's screening of 7 of 8
candidate countries missing from credit → `attribution_share_shared` 0.4 (0.2-0.7) and texts; medium,
`births_per_country` range was a single country's → 1.4M-4.5M. Lows fixed: four citation errors (Forsyth
2019 title, Sargsyan not Hore, LEEP quote, Georgia sources cited to Ruadze), data-gap wording, wait 3.5 → 4
years, cookware persistence (low end of cohorts 0.5), adult-death lag in gaps. Round 2 lows: two wording
lows fixed value-preserving and the receipt re-stamped by hand (headline unchanged, Model-sha efcf8763…);
the stale `generated/distributions.json` low remains (running `scripts/summaries.ts` did not clear it); the
owner note (evidence_adj typed in three lead models could be one shared fact) left for the owner.

## Facts, assumptions, proposals added

- Facts: none (all lead figures read from facts/lead.json, givewell_shared, death_ages, moral_weights,
  new_charity, meta).
- Assumptions: none.
- Proposal: `.claude/skills/build-cea/templates/proposals/2024-08-31-idea-rows-research-adopted-reach.md`
  (idea-rows has no `reach_factor_into` for a policy-research-meta idea whose output is the change it triggers).
- `scripts/beneficiary-countries.ts`: OURS entry added. The idea list (`inventory/ideas-*.md`) does not exist
  in the sandbox, so no row was updated.

## Sources I could not access

- The incubator's own idea report and CEA (forbidden by the blind rules; `theoretical.url` points at the
  incubator's home page, not opened).
- No pre-cutoff per-child cost of a blood-lead survey, MICS lead-module cost, Rapid Market Screening dollar
  budget, XRF price or field pay: the field budget is a judgment.
- Georgia: the size of the children's blood-lead fall (Ruadze 2021 full text) and any population resurvey
  after spice removal; UNICEF Toxic Truth and Five Actions, CGD's call to action, Pure Earth Form 990s, WHO
  and GAHP pages were not read (search summaries only, not used as inputs). PubMed page for Forsyth 2024
  behind a cookie wall (abstract via search; the auditor verified it).
- LEEP's 2021-22 review returned 404 to the auditor (its $281,731 is context in one explainer only).

## Blind-rule incidents

- The research subagent opened one post-cutoff page by mistake (a CGD page on fingerprick blood-lead
  testing, dated 2026-10-12); none of its numbers is used anywhere.
- I read the sandbox's existing charityevals LEEP model's row outline to reuse the site's lead valuation
  chain (BLL × share × IQ → earnings; adult CVD deaths per birth with an age-structure ratio); none of its
  LEEP-specific numbers or its result was used. LEEP's 2020-21 annual review was used for budget only. I did
  not read the GiveWell Pure Earth model in the sandbox.
- Search result lists showed LEEP 2024/2025 reviews, a Pure Earth 2025 report and 2025 CGD pieces; none was
  opened. No organisation that took up this idea was seen.
- Row `retrieved` dates are set to the simulated today (2024-08-31); the actual retrieval was 2026-12-01,
  recorded in the research log.

## What in the skill was unclear, missing or wrong

- **Direct vs meta success form for research ideas**: I4 frames research/talent ideas around money moved
  or careers; a research idea whose output is a policy or source removal fits the direct split, but
  `reach_factor_into` has no policy-research-meta entry (proposal written).
- **INV-13 vs I6 vs sibling models**: I6 says `evidence_adj` carries named validity questions about a study
  whose effect is used, and that shared figures are never shaded; a dedicated IQ validity row was blocked by
  INV-13, and setting `evidence_adj` to 1 drew a high for inconsistency with the site's other lead models
  (0.7). The skill should say where the validity of a shared dose-response goes (one shared fact would be
  cleaner).
- **"Skim a model of the family or intervention"** sits awkwardly with Convention 10 and the blind rules when
  the closest model is of a charity doing adjacent work (LEEP); the skill could say explicitly that reusing
  a sibling's valuation rows (not its numbers) is expected.
- **Dates in a blind run**: the skill doesn't say whether `retrieved`, `published` and `theoretical.checked`
  take the simulated today or the real date.
- **The idea's source URL** is required in `theoretical.url` but can't be opened in a blind run; the skill
  could say what to put there.
- The idea list (`inventory/ideas-*.md`) the skill updates is missing from the sandbox.
- `generated/distributions.json`'s staleness low is not cleared by `scripts/summaries.ts` despite the message
  saying so.

## Not modelled or improvised

| What | Handling | Rough share | Direction |
|---|---|---|---|
| Programme design itself (survey + source tracing + hand-off) | stand-in: our own version, since the incubator's write-up was off limits | whole model | either |
| Research used by funders and other lead programmes to choose where to work (data value beyond the source removed) | left out | unknown; could be large | lowers result |
| Paint found as the main source | left out (paint campaigns would act) | small share of findings | lowers slightly |
| Children's harms other than IQ → earnings (behaviour, schooling, crime, anaemia, child deaths at high exposure) | left out (site's lead convention) | unknown | lowers |
| Adults' lead deaths | partial: world deaths per birth × age-structure proxy (0.18) from 8 candidates, no lag between lower BLL and fewer deaths | 22% of result | proxy either way; no lag raises it by ~a tenth of this channel |
| Adults' illness short of death (hypertension, kidney disease) | left out | unknown | lowers |
| Source's share of a country's child BLL (20%, 5-45%) and chance a large source is found (50%, 25-80%) | stand-in judgments; no study gives either | each a top driver (0.6-5.7 and 1.3-4.1 years) | either |
| Chance a government removes the source (30%, 10-60%) | stand-in judgment on two successes, no denominator | top driver (0.85-5.1) | either |
| Field costs (per-country survey and testing, $130k/yr, 60k-300k) | stand-in judgment; no pre-2024 survey cost found | cost side, ~25% of later-year budgets | either |
| Countries studied (5, 2-9) and births per country (3.0M, 1.4-4.5M) | stand-in judgments anchored on LEEP's first year and World Bank births | reach | either |
| Cookware that stays in kitchens after sales stop | folded into the range of `cohorts_per_year_removed` (0.5-1.3) | -3% to -6% per the auditor | lowers |
| Producers' compliance losses and government enforcement costs | left out (one line in `p_success` explainer) | small | lowers slightly |
| Removals after year five from late studies | left out (I1) | maybe 10-20% of studies | lowers |
| Clinical follow-up of children found with very high BLL | left out | small | lowers slightly |
| Validity of the observational IQ slope and BLL-blood pressure link | catch-all `evidence_adj` 0.7 (0.4-1) over both channels | ×0.7 on the whole result | lowers |
| Pure Earth's prior product screening | folded into `attribution_share_shared` 0.4 | ×0.8 vs 0.5 | lowers |
| Money moved and careers rows | kept at 0 (template branches unused) | 0 | none |
