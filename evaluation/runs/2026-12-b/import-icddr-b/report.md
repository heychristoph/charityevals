# Backtest report: import-icddr-b (batch 2026-12-b)

Task: import the Happier Lives Institute's CEA of icddr,b's Reach Up parenting programme ("Does improving parenting practices in childhood lead to happier adults?", 27 Nov 2024) with the `import-cea` skill, blind.

Files: `sandbox/models/global-health/icddr-b-hli-blind.json`, `sandbox/writeups/icddr-b-hli-blind.md`, `sandbox/charities/icddr-b.json` (spending and lines added), `sandbox/scripts/missing-data.ts` (classification added), `sandbox/audits/audit-r1.md`, `audit-r2.md`, research log `scratch/notes/research.md`.

## Bottom line

| | Figure |
|---|---|
| Evaluator view, HLI's unit | **50.10 WELLBYs per $1,000** (HLI's own figure: 50.12 in Table 6, "50" in the summary and update box; the 0.04% gap is HLI rounding intermediate figures, 6.94 and 21.48) |
| Evaluator view, healthy years | 28.8 years of healthy life per $1,000 (at HLI's pinned 0.575 healthy years per WELLBY) |
| Our view | **0.765 years of healthy life per $1,000** |
| Joint low–high (every input at its end) | −0.0015 to 312 |
| Page range (5–95% of the simulation) | −0.171 to 3.76; 8% of draws at or below zero |

**Expected values: 14 of 14 reproduce** (every formula row of the report's chain: weighted effect 0.225, duration 32.30, 14.54 WELLBYs, spillover per member 2.33, other members 2.98, household 6.93, total 21.47, total adjustment 0.2295, adjusted 4.93, trial and scale averages 657 / 146 / 45.5, cost $98.34, 50.10 WBp1k). None fails.

**Source choice.** HLI's linked sheet has drifted since publication: its CEA tab now gives 56.35 WBp1k (LMIC weight 0.75 instead of the report's 0.5, household 4 instead of 3.98), edits made for HLI's later, unpublished Parenting for Lifelong Health work (a "PLH CEA" tab shares the input tabs). The import reproduces the published report (Tables 5–7) with the sheet's formulas and cells where they still agree ('Tables and CEA', 'Costs (log interpolation)', CEA!B14:B15). Both audit rounds agreed. Not imported: the GiveDirectly benchmark rows (8.17 WBp1k in Table 6, 7.55 in the summary, an inconsistency in HLI's report) and the 6.14× multiple, a comparison not on the estimate's path.

## Steps our view adds after HLI's bottom line (and inside layer E)

Inside layer E (HLI's numbers in `published`, evaluator view unchanged):
- Spillover ratio 16% → 16.24% (shared `@wellby_factors.household_spillover_ratio_psychotherapy`), changed for consistency.
- Household size 3.98 → 4.2 (`@household_size.bangladesh_rural`, DHS 2022), changed for consistency.
- Cost per child at scale $44 / $47 → $61 / $77 (corrected: HLI took the source's scenario that drops programme and facility costs, while the trial costs at the other end of its interpolation include them; Hossain et al. 2025, scenario 1). Cost per child $98.34 → $109.48.
- SD-year to WELLBY conversion reads the shared fact (same 2).
→ our-view WELLBYs per $1,000 about 46.3 (HLI 50.1).

After the native row:
1. Discounting at `$discount_rate` (4%): a one-year wait (the course) then 32.3 flat years: ×0.556.
2. Funging row ×1 (HLI's reason: 86% of icddr,b's revenue restricted).
3. Staff pay below market (off by default: ×1).
4. Conversion at the shared WELLBY rate, 0.0653 healthy years per WELLBY (HLI's implied 0.575 in the evaluator view).
5. Missing data: thin_share 1 → ×0.5 at the default.
6. Estimate age (2024): about ×0.91.
7. Side-effects weight on the household spillover (100% by default: ×1).

## Audit rounds

| Round | High | Medium | Low | Outcome |
|---|---|---|---|---|
| 1 | 1 | 4 | 4 | Charity record had no spending or lines (high); scale costs dropped cost categories; unranged judgments; no funging row; no wait before the benefit. All 9 fixed. |
| 2 | 0 | 0 | 5 | Stop rule met. The five lows (cost wording, Reach Up line note, funging source, write-up drivers, decline-rate range anchor) were also applied. |

Result moved 0.876 → 0.765 between rounds (costs at scale −10%, delivery wait −4%, rural household +1.5%).

## Sources I could not access

- Second sheet linked from the PDF (p. 20), https://docs.google.com/spreadsheets/d/1-kkcLV5TnqyyDcO8kZJguhaDpb6cVi_Fb54rcFMfWGY: HTTP 401 (private). Not on the CEA path.
- icddr,b's website (www.icddrb.org, its financial-reports page and the 2022 accounts PDF linked by HLI): the site returns only a JavaScript shell to curl and to the web-fetch agent. The 2024 annual report was found on icddr,b's DSpace by the round-1 auditor and read with curl.
- HLI's Google Doc memo on funding large NGOs: not read (not part of the CEA).
- Jeong et al. (2023) and other papers HLI cites: not needed.

## Blind-rule incidents

None. No other evaluator's figure for icddr,b was seen by me or either auditor. Nothing outside the sandbox and scratch was read after setup.

## Skill and harness issues

- **The source sheet drifts after publication.** The skill says `expected` = the sheet's cached values, but here the live sheet no longer matches the published report. The skill should say which wins (published report, with the sheet's formulas) and how to tell later edits from the published state (dates, shared input tabs reused by later work).
- **Report figures rounded at intermediate steps** can't be `expected` at the 1e-6 tolerance; the worked examples put the computed value in `expected` and quote HLI's rounded figure in the explainer. The skill could say so.
- **`scripts/summaries.ts` fails in the sandbox** (it runs `git ls-files facts`, and the sandbox has no git repository), so the generated distribution and usage files stay out of date (two low preflight lines). The skill's verify step can't be completed in a blind run.
- **`npm run check` over all models** fails on three pre-existing write-ups that reference models removed from the sandbox (pure-earth-model, sightsavers); not caused by this import.
- **Charity spending when the accounts don't split out the modelled programme**: the skill says "never guess a figure", but a line for the modelled programme needs dollars. I used HLI's own reach × cost (noted on the line). The skill could say this is the expected fallback.
- **A correction of an evaluator's input** (scale costs) is neither "changed for consistency" nor a shared fact; the skill only mentions corrections in passing ("a shared fact, a correction"). A short rule on when a correction from the primary source is allowed in our view would help.
- The skill's GiveDirectly-benchmark handling for HLI sheets (rows comparing with cash) is unstated; I left them out.

## Not modelled or improvised

- **icddr,b's other work** (research programmes other than Reach Up, hospitals, laboratories): left out; about 98% of programme spending ($65.1m of $66.5m in 2024). The model covers a donation restricted to Reach Up, which HLI says is not yet possible.
- **Reach Up's own spending line**: improvised from HLI's reach × cost per child ($1.38m), since the accounts don't split it out; about 2% of spending.
- **The long-run effect itself**: a stand-in for Reach Up in Bangladesh, built from two trials of other home-visiting programmes (Jamaica, South Africa) and four US preschool studies; 100% of the result rests on it (hence thin_share 1).
- **Funging**: a catch-all row at 1 (judgment), 0% of the result at the default.
- **Delivery wait** (1 year, 0.5–2) and **ranges** on the LMIC weight, Reach Up replication adjustment, decline rate, high-income effect, children reached and scale costs: ours, not HLI's; they shape the range, not the central figure (the wait moves it about −4%).
- **Mothers' own depression beyond the household spillover**: partial (inside the 16.24% spillover; HLI calls it conservative). The household spillover is about 34% of the pre-adjustment WELLBYs.
- **Gains in schooling, earnings and health**: left out, assumed to show up in wellbeing (HLI's approach); share of result unknown.
- **icddr,b's push for government delivery**: left out; would raise the result if it succeeds.
- **The GiveDirectly benchmark rows** of HLI's sheet: left out (comparison only, 0% of the result).
