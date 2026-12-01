# Research log: New Incentives, GiveWell CEA (September 2026), blind import

Date: 2026-12-01. Runner: backtest session (batch 2026-12-b).

## Sources read
- https://www.givewell.org/how-we-work/our-criteria/cost-effectiveness/cost-effectiveness-models
  - curl and the web-fetch agent got an Incapsula bot-check page / empty text; rendered with headless Chromium (Playwright) instead.
  - Page: "Updated: September 2026"; licence line "Creative Commons Attribution-Noncommercial-Share alike 3.0 United States License"; "As of May 2026, our bar for funding programs is 6x our benchmark."
  - Link "New Incentives' conditional cash transfers to increase infant vaccination" -> https://docs.google.com/spreadsheets/d/1mTKQuZRyVMie-K_KUppeCq7eBbXX15Of3jV7uo3z-PM/edit?gid=1266854728
- The sheet, exported as xlsx (scripts/sheet-dump.py; cached values and formulas). Tabs: Key, Main CEA, Aggregation across vaccines, Treatment effect, Disease burden, Vaccine coverage, Vaccine efficacy, LeverageFunging, Inputs, GBD estimates, Simple CEA, Confidence intervals, Sensitivity analysis.
  - Main CEA rows 1–264, columns H (overall) and I–AV (40 state columns: 9 current states I–Q: Bauchi, Gombe, Jigawa, Kaduna cohort 17, Kano, Katsina, Kebbi, Sokoto, Zamfara; 31 prospective R–AV).
  - Main CEA!I4:Q4 (final, x benchmark): Bauchi 20.04, Gombe 10.02, Jigawa 18.18, Kaduna c17 9.00, Kano 12.61, Katsina 16.81, Kebbi 29.04, Sokoto 38.58, Zamfara 31.33. Prospective 1.08–5.19.
  - Chosen column: K (Jigawa), the median of the nine current states (18.18x).
  - Inputs rows 8–331 (column H and K, source column AX, notes AY) read in full for the rows the Main CEA reads.
  - Treatment effect rows 8–84 (H84 = 0.33303 taken as a leaf: RCT effect aggregated across doses, self-report adjusted).
  - Aggregation across vaccines rows 30–74 (K36 baseline coverage 0.5449, K38 baseline year 2021.5, H39 -5%/yr, H40 2026, K41/K42).
  - Disease burden rows 175–212 (K184 etc. taken as leaves via Main CEA cached values).
  - LeverageFunging rows 4–100, column K and H: modelled in full.
  - Confidence intervals rows 1–41 (Jigawa = columns L/M/N): ±20% cost, ±15% counterfactual coverage, ±35% U5 VPD mortality, ±20% efficacy, ±60% post-5 mortality, ±100% developmental, ±50% consumption, ±55% supplemental adjustments, grantee-level −0.119/−0.021, funging ±70%.
  - Sensitivity analysis rows 1–41: Monte Carlo 25th/75th of the final estimate pulled by IMPORTRANGE from sheet 1nwX2eN6U7q1zldAEEm5NVBnGH1NGsNxM6VVwFMf1TJg (not opened). Jigawa row 25: see report.
- World Bank API, PA.NUS.FCRF Nigeria 2023–2025 (https://api.worldbank.org/v2/country/NGA/indicator/PA.NUS.FCRF?format=json&date=2023:2026): 2025 = 1,518.38 NGN/USD, 2024 = 1,478.97. No 2026 value; the sheet's 1,165 (CBN, 2026) kept.
- IRS yearly average currency rates page: no Nigeria row.

## Numbers taken (Jigawa column K unless H)
Every input row in the model JSON cites its cell in `source.cell`; values are the sheet's cached values. Key ones:
- Grant 1,000,000 (Inputs!H8); cost per infant 16.26 (Inputs!H11); repeat enrolment 10.72% (Inputs!H12) -> 18.2126.
- Baseline coverage 0.54488 ('Aggregation across vaccines'!K36), year 2021.5 (K38), -5%/yr (Inputs!H80), mid-year 2026 -> counterfactual 0.63869.
- RCT effect 0.33303 ('Treatment effect'!H84), IV -12% (Inputs!H236).
- U5: p 0.0272367 ('Disease burden'!K184), share vaccinated in GBD 0.44729 (Agg!K74), efficacy 0.55084 (Agg!K63).
- 5–14: 0.0022647 (DB!K229), 0.25310 (Agg!K107), 0.53289 (Agg!K95). 15–49: 0.0087317 (DB!K273), 0.095191 (Agg!K138), 0.16855 (Agg!K126). 50–74: 0.029971 (DB!K318), 0.045949 (Agg!K169), 0.081753 (Agg!K157).
- Indirect deaths 0.75 (Inputs!H241); mortality/incidence ratio 1 (H242); death discount 0.5% (H245); years 10/32.5/62.5 (H246–248).
- Income ratio 0.30647 (Inputs!H251, from GW's SMC CEA), adj 0 (H252).
- Consumption: 298 NGN travel (H255), 67.72% no cost (H256), 6 visits (H257), 6x1,000 + 5,000 NGN (H258–264), 1,165 NGN/USD (H265), household 6.7 (H266), baseline consumption $285.92 (H267).
- Moral weights 116.25262 / 133.7 / 103.58571 / 42.44 (H272–275); 1/ln2 (H277); benchmark 0.00333 (H282).
- Grantee-level: 0,0,0,0,-0.02,0,-0.05,0 (H288–297). Intervention-level: 0.06, 0.007, -0.05, 0.2, 0.05, 0, 0.06, 0.125, 0.036, 0.04, -0.02, -0.04, 0.035 (H300–312); post-programme K313 = 0.
- Leverage: govt $34.286, Gavi $28.638 per child (H318–319); P(govt replaces) 0.1 (K322); 1/0 still occurring (H325–326); CF value govt 0.005057, Gavi 0.007 (H329–330).
- Bottom line: Main CEA!K241 0.0605311 UoV/$, K242 18.1775x benchmark.

## Blind-rule notes
- No The Life You Can Save pages, no charityevals pages, no other copy of the repo were read. No search engine was used, so no other evaluator's figure for New Incentives appeared.
- Facts in the sandbox labelled "(removed for a blind run)" (givewell_common: completion bonus 5000, RCT dose effects, P(govt replaces) 0.1) were read as shared facts with the same numbers as the sheet.
