# Research log: import of HLI's Pure Earth CEA (blind backtest 2026-12-b)

Retrieved 2026-12-01.

## Sources read
1. HLI report page (via web-fetch subagent; three reads at offsets 0, 39848, 139848):
   https://www.happierlivesinstitute.org/report/toxic-cosmetics-a-shallow-evaluation-of-pure-earth-advocacy-against-leaded-cosmetics-in-ghana/
   - Published 26 November 2024 (header; JSON-LD datePublished 2024-11-26). Authors Ben Stewart, Samuel Dupret,
     Joel McGuire, Ryan Dwyer, Michael Plant. No licence stated.
   - Version note: July 2025 correction of the overhead calculation; programme cost $2,093,235 -> $2,150,302,
     cost-effectiveness 108 -> 105 WBp1k.
   - Headline: 105 WBp1k, $9.49 per WELLBY, 14x GiveDirectly (7.55 WBp1k); "could reasonably rise from 105 -> 927 WBp1k".
   - Section 5: meta-analysis of Reuben 2019 (Dunedin), McFarlane 2013 and Galletly 2016 (Port Pirie):
     1 ug/dL lower childhood BLL -> 0.016 SD fewer affective symptoms at ~27 (95% CI -0.203, 0.171), not significant.
   - Section 6.1.1: 9,162,721 under-10s (UN WPP); IHME BLL 4.001; Pure Earth survey of 3,227 children 8.0 ug/dL.
   - Section 4: planned work: 2 years of advocacy and data collection ($300k/yr), 3 years technical assistance and
     enforcement ($400k/yr): "$1.8 million over 5 years"; focus on chilo (kohl eyeliner). Ghana FDA / Ghana Standards
     Authority. Pure Earth's "best currently unfunded opportunity".
   - Left out (stated): adult exposure, mortality/CVD, non-linear dose response, community spillovers; IQ/income
     pathway not modelled.
   - The middle of the page (sections 6.1.2-10) came back only as the fetcher's summaries; every number used is
     taken from the sheet below instead.
2. HLI summary spreadsheet (current, post-July-2025 correction):
   https://docs.google.com/spreadsheets/d/1XN9FHNUv3aqCtRinK9WI1t8kHZZ-0MzAUGwfIFpjuLs (xlsx export, all tabs dumped
   with scripts/sheet-dump.py --cols A:L). Tabs: Ghana Core inputs, Ghana cf yrs analysis, Table 1-3,
   Group guess on lead reduc, (UPPER) Ghana Core inputs, (UPPER) Ghana cf yrs analysis.
3. HLI "calculations for the previous version" sheet:
   https://docs.google.com/spreadsheets/d/1J8PKjZpnYNtuylJYy3il_DOz85jde74wM0GuYuzWSco (dumped; diffed against 2).
   Differences are layout only in the UPPER tab and labels (2022 vs 2023 expenditure label); not imported (superseded).

## Cells taken (sheet 2, tab 'Ghana Core inputs' unless stated)
B3 =(2024-2020)+1 -> 5 years already carried out | B4 2 advocacy years | B5 3 enforcement years | B6 =B3+B4+B5 -> 10
B8 2 SD-years -> WELLBYs (Gallup) | B10 10 exposure end age | B11 0.016 SD | B12 =B11*B8 -> 0.032
B13 27 stabilisation age | B14 63.8 life expectancy (OWID 2021) | B15 =B14-B13 -> 36.8
B17 0.1624 spillover ratio | B18 2 non-recipients per household
B20 0.0942 % from cosmetics (Pure Earth LIM, RMS) | B21 0.7 external sources | B22 =B20*B21 -> 0.06594
B23 4.000656 (IHME) | B24 8.0 (Pure Earth survey) | B25 =AVERAGE -> 6.000328 | B26 =B22*B25 -> 0.3956616283
B27 ='Group guess on lead reduc'!B6 -> 0.3833333333 | B28 =B26*B27 -> 0.1516702909
B30 =9162721*(B10/10) -> 9162721
B32 0.51 replicability | B33 0.75 causal | B34 0.5 generalisability | B35 =product -> 0.19125
B37 300000 | B38 2 | B39 400000 | B40 3 | B41 -> 1800000
B42 8089140 total expenditure 2023 | B43 6771352 programme | B44 -> 1317788 | B45 -> 0.1629082943 | B46 -> 1.194612243
B47 -> 2150302.037 | B48 -> 0.2346794186 | B50 7.55 GD WBp1k
'Ghana cf yrs analysis': B3 =8*(B4+B5)/B6 -> 4 | B5 -> 0.432 | B6 -> 1.1776 | B7 -> 1.6096 | B8 =B7*B3/10 -> 0.64384
  B10 -> 0.09765140006 | B12 -> 0.01867583026 | B14 =B12*B17*B18+B12 -> 0.02474173993 | B16 -> 226701.66
  B18 -> 9.485162291 | B19 -> 105.4278218 | B20 -> 13.96394991
'Group guess on lead reduc': B3 Ben 0.5 | B4 Joel 0.2 | B5 Samuel 0.45 | B6 average 0.3833333333
'(UPPER) Ghana Core inputs': B17 0.4 | B25 =max(B23,B24) -> 8 | B26 -> 0.52752 | B27 0.93 | B28 -> 0.4905936
'(UPPER) Ghana cf yrs analysis': B3 8 | B8 1.28768 | B10 0.6317275668 | B12 0.1208178972 | B14 0.2174722149
  B16 1992637.23 | B18 1.079123688 | B19 926.6778321 | B20 122.7387857

## Blind-rule incidents
- The HLI report links GiveWell's 2021 Pure Earth incubation-grant page (and its counterfactual section). Not followed,
  not used. No other evaluator figure for this charity seen.
- The fetcher also listed LEEP's Malawi paint CEA and Porterfield's Bangladesh turmeric sheet as links in the report;
  not read (not needed: HLI's 8-year counterfactual is typed into cell 'Ghana cf yrs analysis'!B3).

## Charity accounts (for charities/pure-earth.json and the gaps note)
- Pure Earth financial statements page: https://www.pureearth.org/financial-statements/ (via web-fetch subagent).
- FY2024 audited consolidated statements (Blacksmith Institute, Inc. d/b/a Pure Earth and Consolidated Entities):
  https://www.pureearth.org/wp-content/uploads/2025/07/Blacksmith-Institute-Inc-Pure-Earth-and-Consolidated-Entities-FS-2024.pdf
  (pdftotext of the saved copy). p.6 statement of activities: 2024 Program 6,162,554; Administration 922,365;
  Fundraising 712,266; total operating 7,797,185. 2023 comparatives: Program 6,771,352, total 8,089,140 (match HLI's
  B42/B43). p.22 consolidating statement 2024: Program by entity: Blacksmith Institute, Inc. 5,509,317; Blacksmith
  Initiative UK 0; Blacksmith Initiative Mexico 653,237; Ireland 0. Branches in Ghana, Philippines, India, Indonesia,
  Bangladesh, Georgia, Colombia, Peru, Kyrgyzstan (note 1). No split by programme or country.
- FY2023 audited statements (https://www.pureearth.org/wp-content/uploads/2024/07/Blacksmith-Institute-Inc.-Audited-FS-FY-2023.pdf):
  p.6 functional expenses 2023 (Program 6,771,352 incl. subgrants 1,315,858, lab fees 235,554). Read for the check only.
- ProPublica org page 134075779: 2023 Form 990 total expenses $7,015,280 (not used; audited statements preferred).

## Audit round 1 (audits/audit-r1.md): 2 high, 1 medium, 10 low. Changes made:
- High 1: added an `ours` section `income` (children's IQ -> later earnings) with shared facts @lead.iq_points_per_ug_dl,
  @lead.years_exposure_to_working_age, @givewell_shared.wage_gain_per_iq_point / resource_sharing_multiplier /
  long_term_benefit_years, $uov_per_ln_consumption, and a judged overlap 0.8 (0.5-1); enters via wellbys_from_uov.
- High 2: reduction_share reads our best guess 0.55 (0.2-0.93), HLI's 0.3833 in published; external_sources_adj 0.75
  (0.6-0.85), HLI's 0.7 in published. Reference class (Bangladesh ~100%, Georgia 86%, Malawi paint 65%) and HLI's
  "to be conservative" / "still conservative" wording as quoted by the round-1 auditor from HLI's write-up s6.1.2-6.1.3.
- Medium 3: effect_sd range ours, signed, -0.005 to 0.05.
- Lows done: story text and questions; footnote 25% vs sheet 20% noted; missing-data bullet in the write-up;
  source.published back to 2024-11-26; remaining_work_share row with range 0.3-1.
- Lows not done: 9 (age band of 9,162,721: not checked, kept HLI's); 11 (2024 overhead: kept HLI's 2023 in layer E);
  12 (line coverage: owner note); 13 (summaries.ts cannot run: the sandbox is not a git repository).
