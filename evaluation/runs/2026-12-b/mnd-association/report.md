# Backtest report: mnd-association (batch 2026-12-b)

## Bottom line

Two models, one per family, as build-cea asks for a charity whose work spans families.

| Model | Role | Native unit | Years of healthy life per $1,000 | Page range (5–95%) | Joint low–high (every input at its end) |
|---|---|---|---|---|---|
| `mnd-association-charityevals` (care, support, volunteering) | main | daly/$ 4.814e-6 | **0.00481** | 0.0031 – 0.0090 | 0.00047 – 0.145 |
| `mnd-association-charityevals-research` (research and campaigning) | second | daly/$ 3.628e-8 | **0.0000363** | −0.00026 – 0.00064 (10% of draws ≤ 0) | −0.000047 – 0.368 |

Weighted by spending (47% / 53%), the charity as a whole comes to about 0.0023 years per $1,000; the care model's grants carry it.

The care result is small because the people helped have the NHS and benefits already, and money buys less wellbeing in a UK household; 74% of it is the support grants on the log-income scale. The research model is close to zero. The research itself is small (MND is a small burden for the research money spent on it, and few advances have come), and one campaign takes away about half of it: Prescribe Life pushed for NHS access to tofersen, and the drug's expected NHS cost (about £35,000 a patient-year at a price NICE could accept, netted as public money under normalization 2.20) is far larger than the patients' gain. Round 1 netted it at list price (£200,000), which made the model negative (−0.00012); round 2 argued that the cost only counts in the world where NICE recommends the drug, which needs a lower price (£50,000), and round 3 brought it to its own anchor (£35,000).

## Canonical rows (defaults)

| Row | Care model | Research model |
|---|---|---|
| program_spend | $15,862,894 | $17,783,502 |
| overhead_ratio | 1.288 | 1.288 |
| cost_total | $20,436,089 | $22,910,399 |
| evidence_adj (outcome-weighted, for reading) | 0.484 | 0.700 |
| counterfactual_adj | 0.947 | 1 |
| attribution_share_shared | 0.957 | 0.0108 |
| attribution_share | 0.957 | 0.00325 |
| missing_data_adj | 0.590 | 0.5 |
| total_adj | 0.156 | 0.00113 |
| unmodelled_benefits_adj | +0.12 (−0.05 to +0.35) | +0.10 (−0.10 to +0.35) |
| dalys_direct | 0 | 337.9 (before adjustments) |
| uov_bridged | 192.5 | 3.68 (gains 8.14, NHS cost −4.45) |
| dalys_from_uov | 83.7 | 1.600 |
| wellbys_bridged | 37.0 | 0 |
| dalys_from_wellby | 2.41 | 0 |
| outcome_total | 98.4 | 2.375 |
| dalys_per_dollar | 4.814e-6 | 1.037e-7 |
| staff_cost_share / salary_gap | 0.34 / 0.10 | 0.17 / 0.10 |
| donor_cost_share | 1 (resource shares off) | 1 |
| marginal_vs_past_average | n/a (unit_cost) | 0.35 (`@next_dollar.mnd_association`, published 1) |
| dalys_per_donor_dollar | 4.814e-6 | 3.628e-8 |

Branches of the care model (share of outcome_total): support grants 74%, care centres 9%, helpline/visitors/children 2.5%, welfare benefits (net of taxpayers) 1.8%, unmodelled share 11%. Research model: research +3.83 healthy years, tofersen patients +0.09, NHS cost of tofersen −1.94, unmodelled +10% of the gross gain (+0.39).

## Year and estimate basis

- Year modelled: 2024 (year to 31 December 2024, audited accounts). The 2025 accounts were received by the Charity Commission (16 October 2026) but could not be downloaded.
- Care model: `estimate_basis: unit_cost` (2024 costs over 2024 output).
- Research model: `estimate_basis: past_average`, with `marginal_vs_past_average` reading a new shared fact `@next_dollar.mnd_association` = 0.35 (0.15–0.65; room 0.5 × use 0.7 × run 1.0: unrestricted reserves £42.1m against a £22.8m policy maximum).

## Programmes and funding weights

`charities/mnd-association.json`: programme spending $33,646,396 (2024).

| Line | Accounts | Spending ($) | Weight | Model |
|---|---|---|---|---|
| care-and-support | care and care centres £11,263k + volunteering £1,159k | 15,862,894 | 47% | mnd-association-charityevals |
| research-and-campaigning | research £10,737k + campaigning and awareness £3,189k | 17,783,502 | 53% | mnd-association-charityevals-research |

No programme of a tenth or more of spending is left out. Within the lines, the campaigning and awareness spending other than Prescribe Life (most of the £3.2m, about 9% of charitable spending) has no chain and sits in the research model's unmodelled share (see below).

## Audit rounds

Each round was a fresh subagent using audit-cea, given only the model path, the blind rules and the findings path. Findings are in `audits/`.

| Round | Model | High | Medium | Low | Result after the round's fixes |
|---|---|---|---|---|---|
| 1 | care (`audit-r1.md`) | 2 | 2 | 8 | 0.00597 → 0.00481 |
| 1 | research (`audit-r1-research.md`) | 1 | 1 | 7 | 0.000069 → −0.000120 |
| 2 | care (`audit-r2.md`) | 0 | 0 | 6 | pass; two write-up lows fixed |
| 2 | research (`audit-r2-research.md`) | 1 | 1 | 4 | −0.000120 → 0.0000236 |
| 3 | research (`audit-r3-research.md`) | 0 | 1 | 4 | 0.0000236 → 0.0000363 (medium fixed after the round; no round 4 allowed) |

What changed:
- Round 1, care: grants valued at the shared in-kind rates by kind (a new split of the £3.24m from the impact report; 0.82 of face value), the summary's comparison with other help removed (high); ONS Family spending anchor for the recipients' consumption and an NHS reference-cost anchor for clinic cost (medium); also the double-counted statutory item, remaining life 16 years, patients per centre 150, centre grants observed at £1.269m, helpline wording.
- Round 1, research: the NHS cost of tofersen netted as public money won (2.20) (high); NICE's 19 November 2026 draft guidance against tofersen (p_success 0.3 → 0.1, wait 2 → 3 years) (medium); reference-class rows, a field-rate anchor for p_success, sources and wording (low).
- Round 2, research: the NHS cost taken at a price NICE could accept, not list price (high, £200,000 → £50,000); the unmodelled share applied to the gross gain so it isn't turned into extra harm when the net is negative (medium); NICE quotes, early-access note, duplicate bullet.
- Round 3, research: the price set to its own anchor, £35,000 (£20,000–£60,000) (medium, fixed after the round), beneficiaries split corrected to 98% world / 2% UK (low).
- Lows left open: `generated/*.json` out of date (summaries.ts can't run without git); the £1.2m of equipment, adaptations and services is valued at the goods rate (services' rate would add about 2%); the high end of recipients' consumption is argued, not quoted; the NHS clinic unit cost is from 2015/16; the NICE source URL is the project page, not the draft document. audit-model's "far-below" peer check (medium, mechanical) stays on both models; the auditors explained it (UK household money on the log scale; MND's small burden per research dollar).

## Sources that could not be accessed

- MND Association 2025 annual report and accounts: filed but not downloadable from the Charity Commission register on 1 December 2026; the 2024 accounts were read from the filed copy (opencharities mirror of the register filing).
- mndassociation.org returned 403 to automated fetches for most pages; the 2024 impact report PDF was read; news pages only through search snippets (e.g. April 2026 tofersen update: Biogen supplies the drug free in early access).
- NICE tofersen appraisal (GID-HST10062): the project page and documents returned 403 to my fetch tool and a direct download was blocked by the environment. The round-1 auditor saved the draft guidance text into the sandbox (`audits/scratch/nice-draft.txt`), and I took the quotes (1.1 "should not be used", 2.3 list price £16,674 a vial, 3.21 commercial offer) from that copy. A search-engine summary claimed NICE found tofersen "fails to meet HST criterion 1"; unverified and not used (the project page, read by the round-2 auditor, shows the HST route was confirmed on 27 November 2024).
- IHME GBD Results tool (interactive, not fetchable): the MND burden came from Park, Kim and Song (2022), GBD 2019; age shares of MND deaths in high-income countries are a judgment from GBD 2021 analyses (abstracts).
- ONS national life tables (Excel) not opened; remaining life at the ages of MND deaths taken from ONS summary figures in search results.
- ONS Family spending 2024/25 bulletin read only through its summary figures (average £676.60 a week, poorest fifth £407.30).
- Glover et al. (2014) and the NEJM VALOR paper were not fetched in full; quotes rely on abstracts and published figures.

## Blind-rule incidents

1. `docs/normalization.md` section 2.10 (inside the sandbox) prints SoGive's past-average figures for "Motor Neurone Disease Association (research part)" in its worked table. I and both round-1 auditors read past it while reading the rules; it was not used or compared with anything. The sandbox's redaction missed it.
2. Both round-2 auditors once ran the sandbox's `scripts/fetch.sh` without an output path, and it saved a download (an ONS page; NICE's project page) to its default folder `/tmp/charityevals-fetch/`, outside the sandbox and scratch. Neither read the file there; both re-fetched into the sandbox. The script's default output folder sits outside the blind boundary; it should default inside the working tree.
3. No search snippet showed an evaluator's figure for this charity. No other incident.

## Skill and template issues

1. **No recipe for life extended by months in high-income care.** The care-centre branch (multidisciplinary clinics, +0.4 years of survival) had no template row pattern: valuing months gained late in a terminal illness needs remaining life at the age of death, a quality weight and the by-age value of a death. I improvised (gain ÷ remaining life × value of a death × quality) and wrote a proposal: `.claude/skills/build-cea/templates/proposals/2026-12-01-life-extended-by-months.md`.
2. **Normalization 2.20 vs 2.24 for a drug the NHS adopts.** 2.24 defers "adopters' costs behind adopted research" and "other wins"; 2.20 nets "public money a model's work wins". A campaign that gets the NHS to pay for a drug fits both. I first deferred it under 2.24; the auditor applied 2.20, which flips the research model's sign. The rules should say which governs public payment for a medicine a campaign wins, and whether the cost is counted as taxpayers' money (log scale) or as health displaced at the NHS threshold, which would count it larger.
3. **A shared fact was typed in a model.** Macmillan's `uk_payer_multiple` (1.1, 0.85–1.5) had no shared fact. I added `@public_funds.uk_tax_payer_multiple` and pointed Macmillan's row at it (INV-4 flagged the copy once the fact existed).
4. **INV-4 false positive on reference rows.** A `ref_lag_years` input of 15 (Glover's lag) is flagged as a copy of `@tobacco.quit_lag_years`; I used the chain's own lag, as Cancer Research UK's model does. The waiver route needs editing an engine file; a per-row waiver in the model would be easier.
5. **summaries.ts needs git.** It fails in the sandbox (not a git repository), so `generated/distributions.json` and `generated/usage.json` stay out of date and preflight keeps two low lines.
6. **One model path in the case prompt, two families in the skill.** The prompt names one model; the skill says each family gets its own model. I built both (main = care, the largest accounts line) and the preflight requires a write-up for each.
7. **In-kind rule wording.** It was unclear whether grants a charity pays to individuals for named needs (equipment, adaptations, respite, bills) are "cash" or "in kind"; the round-1 auditor applied the in-kind rates by kind, which cut the grant branch by about 18%. The glossary could say grants restricted to a purpose count as in kind.
8. **Peer mentions in explainers.** The reference-class pattern in Cancer Research UK's rows invites comparing chains ("as Cancer Research UK's is"), which preflight then flags as a peer mention. The family reference could say how to phrase the check without naming peers.
9. **facts format:** `format: "count"` is not valid in facts files (`integer` is); the schema error doesn't say which values are allowed.

## Not modelled or improvised

Shares are of the charity's 2024 charitable spending (£26.3m) or of the model's result at the defaults.

| Item | Model | Handling | Rough share |
|---|---|---|---|
| Carers' and families' wellbeing | care | catch-all (`unmodelled_benefits_adj`) | most of the care model's +12% unmodelled share (about 11% of its result) |
| Information resources (78,854), 135 support groups, education for 1,400+ professionals | care | catch-all | part of the +12%; perhaps 5% of spending |
| Regional care staff's practical help getting equipment and care | care | partial (only helpline, benefits advice, visitors and children's support have branches) | part of £4.8m of direct care costs (~18% of spending); small part of the result |
| Clinics' effect on quality of life (only survival modelled) | care | catch-all | part of the +12% |
| Statutory services doing less because grants exist | care | partial (only in `grant_counterfactual_adj` 0.8) | the grant branch's 20% cut |
| Care-centre survival gain valued by an improvised recipe (gain ÷ remaining life × value of a death × 0.6 quality) | care | stand-in | 9% of the care result; £1.27m (5% of spending) |
| Helpline, visitors, children's support valued as a fraction of the COMMEND ACT trial effect | care | stand-in (judged fractions of one RCT) | 2.5% of the care result |
| Patients per centre (150) and NHS clinic cost per patient (£2,500) | care | judgment, no data | sets the Association's 12% share of the clinics |
| Grant recipients' consumption (80% of UK mean) | care | judgment anchored on ONS | top driver of 74% of the care result |
| Campaigns other than Prescribe Life (MND Guarantee, NI winter fuel, APPG) and awareness work | research | catch-all (`unmodelled_benefits_adj` +10%) | most of £3.2m (~10% of spending); about +10% of the research model's gross value |
| Healthcare research, research nurses, UK MND Research Institute, biobank | research | stand-in (same burden-share chain as drug research) | perhaps a fifth of £10.7m (~8% of spending) |
| Private investment drawn in (Trace Neuroscience, UNC13A) | research | catch-all | in the +10% |
| NHS cost of tofersen | research | netted as taxpayers' money on the log scale (stand-in for health displaced), at a judged recommendable price of £35,000 (£20,000–£60,000) a patient-year | −1.94 healthy years against +3.92 gross: takes away about half of the research model's gain |
| Industry's share of world MND research spending ($0.4–1.5bn of $1.3bn) | research | judgment, no source totals it | sets the Association's 1.1% share of the field |
| Ages of MND deaths in high-income countries (6% / 36% / 58%) | both | judgment from GBD 2021 abstracts (IHME tool not reachable) | values every death in the research model and the clinics' gain |
