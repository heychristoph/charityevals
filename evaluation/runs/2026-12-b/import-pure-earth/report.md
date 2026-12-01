# Backtest 2026-12-b: import-pure-earth (HLI's Pure Earth CEA, blind import)

Model: `models/global-health/pure-earth-hli-blind.json` (id `pure-earth-hli-blind`, charity `pure-earth`, owner `hli`).
Write-up: `writeups/pure-earth-hli-blind.md`. Audits: `audits/audit-r1.md`, `audits/audit-r2.md`. Research log:
`scratch/notes/research.md`. Charity record: `charities/pure-earth.json` (spending and lines added).

## Bottom line

- **Source's own unit and view:** 105.43 WELLBYs per $1,000 (evaluator view, `wellbys_per_1000`), the same as HLI's
  figure: "105 WBp1k" ($9.49 per WELLBY, 13.96× GiveDirectly at 7.55), sheet 'Ghana cf yrs analysis'!B19 =
  105.4278218. This is the corrected July 2025 sheet; the November 2024 original said 108. Evaluator view in healthy
  years: 60.6 per $1,000, using HLI's pinned 0.575 healthy years per WELLBY.
- **Our view:** **1.13 years of healthy life per $1,000** (0.03816 WELLBYs per $, headline from the engine).
  - That figure uses the stored, stale simulation for the risk factor. `scripts/summaries.ts` can't run in the sandbox
    because it is not a git repository. The round-2 auditor's fresh simulation puts the final model at about 0.90.
  - Joint low–high with shared assumptions at their defaults: **0.0035 – 29.1**.
  - The model's own ranges alone: 0.068 – 9.6.
  - Every input at its end at once: −0.0000014 – 10,000.
  - The page's 5–95% range is 0.000 – 6.9, with 37% of draws at or below zero. Most of those are the one-off chance
    the campaign fails.
- **`expected` values:** 34 of 34 reproduce (check.ts, evaluator view). They cover every formula row of the main tabs
  and HLI's upper case (926.68 WELLBYs per $1,000).

## Standard steps our view adds after HLI's bottom line (at the defaults)

Several steps run inside layer E: the row holds ours, `published` holds HLI's.

1. **Years a won rule counts:** `$win_years_counted` replaces HLI's 8 years brought forward. It is 5 at the default
   (HLI's 8 is in `published`). HLI's half credit to the remaining work stays, so `cf_years` goes from 4 to 2.5.
2. **Best guesses in place of HLI's stated conservative case** (audit round 1):
   - Share of cosmetics lead removed: 0.65 chance of success, drawn as a single event, × 0.84 removed if it works,
     giving 0.546. HLI's reviewers' average is 0.383 (in `published`).
   - Exposure from outside the home: 25% (the adjustment is 0.75). HLI's 30% (0.7) is in `published`.
   - With 1 and 2, layer E in our view is 100.6 WELLBYs per $1,000 instead of 105.4.
3. **Discounting at `$discount_rate`:** HLI doesn't discount. The factor is 0.249 = wait of 5 years (0.822) × the
   years exposure is lower (0.926) × when in life the wellbeing gain arrives (0.328).
4. **Children's later earnings (added, audit round 1):** IQ points kept → earnings, using the site's shared lead and
   earnings facts and a judged 80% not already in HLI's wellbeing effect. It enters through `wellbys_from_uov`:
   0.102 WELLBY-equivalents per $, against 0.025 from the discounted wellbeing gain. It is about 80% of our figure.
5. **Credit for mobilised resources:** `$mobiliser_share` 0.30 (`mobilised: true`). Ghana's regulators enforce the
   rules and businesses switch. No compliance-cost analysis exists, which the explainer says.
6. **Staff pay:** `donor_cost_share` (1 at the default, because credit by share of resources is off).
7. **Side effect:** the household spillover is split out as a `side_effect: added` row (weight 100% at the default).
8. **Conversion and model-level factors:**
   - WELLBY → healthy years at `$daly_per_wellby` 0.0653 (HLI-pinned 0.575 in the evaluator view).
   - Missing data: thin share 1 × 0.5.
   - Estimate age: published 2024-11-26.
   - Distance weight (beneficiaries GHA).
   - Risk factor.
9. `estimate_basis: marginal` (HLI estimates the next $1.8 million of planned work), so there is no next-dollar factor.

## Audit rounds

- **Round 1:** 2 high, 1 medium, 10 low.
  - High: children's IQ and earnings left out, although the site values the same blood-lead change through earnings.
  - High: our view took HLI's self-described conservative case where a best guess was possible.
  - Medium: no range on the wellbeing effect.
  - All three were fixed, along with 6 of the lows: story text and questions, the footnote/sheet mismatch, a
    missing-data bullet, `published` date, and a range on the credit split.
  - Lows left: the age band of the 9.16 million children (not checked; HLI's figure kept), the 2024 overhead rate
    (HLI's 2023 figure kept in layer E), line coverage (owner note), and the stale simulation (can't run in the sandbox).
- **Round 2:** 0 high, 1 medium, 3 low. The stop rule (no high) was met.
  - Medium: the chance of failure was folded into an average.
  - I applied the medium after the audit, exactly as the auditor specified: a single-event 0.65 × 0.84 if it works.
    This change was not re-audited.
  - Lows fixed: the write-up's uncertainties now name the earnings inputs.
  - Lows left: the earnings wait reads the shared 17 years from exposure, while the wellbeing timing uses the model's
    age 5 (+7% if aligned), and the stale simulation.

## Not modelled or improvised

| What | Handling | Rough share |
|---|---|---|
| Pure Earth's other programmes: toxic sites, spices, mercury, other countries' branches, the Mexican entity | Left out (`gaps`). The line pattern still ties this model to the whole $5.5M Blacksmith Institute line, because the accounts have no finer split | The project is $1.8M over 5 years, about 6% of 2024 programme spending ($6.16M). About 94% of spending is unmodelled |
| Adults' heart disease and deaths from lead | Left out (HLI's lower-bound choice) | Unknown. Lead's deaths are mostly adult cardiovascular disease, so this could be large relative to the result |
| Adults' and pregnant women's own use of chilo | Left out | Unknown; probably modest |
| Community spillovers (crime, schooling) | Left out | Unknown |
| Other effects of lost IQ (schooling, health) | Left out; earnings only (`partial`) | Unknown |
| Children's earnings | Added by us with a judged 0.8 overlap with HLI's wellbeing effect (stand-in judgment) | About 80% of our result |
| Chance the project fails | Stand-in: our judged 0.65 single event × 0.84 (HLI folds it into a 38% average guess) | Drives 37% of draws to zero or below |
| Timing of benefits | Improvised discount structure: a 5-year wait, the brought-forward years as an annuity, and the lifetime gain split into HLI's triangle (weighted at 2/3 of age 27) and rectangle (age 27 to 63.8), from age 5 | ×0.249 on the wellbeing part |
| Compliance costs of the cosmetics rules | Left out: no regulatory impact analysis exists. Lead-free kohl is reportedly available | Probably small |
| Co-funders (Open Philanthropy's $500k RCT with a cosmetics component; UNICEF and the Ghana Health Service as partners) | Not in a resource-share row; it only matters with credit by share of resources on | 0 at the defaults |
| Wellbeing effect size | HLI's 0.016 SD. Our range of −0.005 to 0.05 is a judgment; HLI's 95% CI of −0.203 to 0.171 is not used | About −2% through the risk factor |

## Sources I could not access, or read only in part

- The middle of HLI's report page (sections 6.1.2–10) came back only as the fetcher's summaries. Every number was
  taken from the sheet instead, and the round-1 auditor re-read those sections and quoted from them.
- Pure Earth's Lead Impact Model is not public (HLI had private access).
- Pure Earth's 2023/24 annual report PDF was over the fetch size limit.
- ProPublica's XML returned 403. The audited statements' PDFs were read with pdftotext from the saved copies.
- `scripts/summaries.ts` fails in the sandbox ("not a git repository"), so `generated/` is stale. Preflight reports
  this as low only.

## Blind-rule incidents

- HLI's report links GiveWell's 2021 Pure Earth incubation-grant page and mentions a GiveWell policy counterfactual
  and spice CEA. Neither the builder nor the auditors followed them.
- The shared facts the model reads (`@givewell_shared.*`) cite GiveWell sheets as their sources. Only the fact rows
  were read.
- No other evaluator's figure for Pure Earth was seen or used.
- No git history, and nothing outside the sandbox or scratch, was read after setup.

## Skill notes: unclear, missing or wrong

- **Conservative-only sources.** import-cea says "where an evaluator gives a best guess and other cases, our view
  takes the best guess". It doesn't say what to do when the evaluator's only central figure is self-described as
  conservative (HLI here, "a lower bound"). Round 1 rated taking it as-is high. A rule ("treat a stated conservative
  base case as the low end and judge a best guess") would make imports consistent.
- **Outcomes the evaluator leaves out.** import-cea §5 says an outcome neither models goes in `gaps`, but one
  consistent way plus shared facts for the same physical change (blood lead → IQ → earnings) led the auditor to
  require adding it. The skill should say which rule wins. It moved the result about 5×, so this choice dominates the
  backtest comparison.
- **Model-level discounting of lifetime WELLBY streams.** There is no recipe for this (a ramp then a plateau over
  decades), so I improvised one. A shared helper would help.
- **`source.published` for a corrected sheet.** The skill says "the sheet's own date", which is ambiguous when the
  evaluator corrects the sheet later (July 2025) but the estimate is from November 2024. I first used 2025-07, and
  round 1 recommended 2024-11-26.
- **Line coverage.** A planned-project import inside an undivided accounts line claims about 89% coverage. There is no
  rule for this.
- **summaries.ts can't run in the blind sandbox** (it needs git), so the page's risk factor and range stay stale.
