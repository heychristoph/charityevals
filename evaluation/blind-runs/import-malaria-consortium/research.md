# Research log: malaria-consortium-the-life-you-can-save-blind (import-cea, blind)

Retrieved 2026-12-01.

## Sources read
1. https://www.thelifeyoucansave.org/evaluation-hub/malaria-consortium/ (WebFetch). Page metadata last modified 2025-12-08.
   No CEA figures on the page; links "View the Spreadsheet":
   https://docs.google.com/spreadsheets/d/1g2qHBb1TxxV-v04fvtHZlpcetPl0UHtv/edit (file "4 TLYCS Malaria Consortium - Cost-effectiveness analysis", an .xlsx stored in Drive, rtpof=true)
   Main Evaluation Document https://docs.google.com/document/d/1-lOGgfWk7_EFjlia3xhzPkVCczCmJiIpaZqAe4zPcvA
   Quality of Evidence Form https://docs.google.com/document/d/1ebwFciJlagBXC8xTAWXjf38Db0a8E0auQrl7jd9AEXo
   Organizational Quality Form https://docs.google.com/document/d/1pt40VKid10Nv1bSchiKAtJ6wsjp7g10KC6ZHCa-uYSw
2. Sheet, edit URL (WebFetch): renders only the first tab, "South Sudan - LLINs" (cost per DALY 98, undiscounted 46). Tab bar labels seen: South Sudan, Nigeria, Cambodia, Ethiopia.
   Not the tab this task imports (task: emergency response, Ethiopia).
3. Downloading the xlsx failed: curl to docs.google.com and to the googleusercontent export redirect -> proxy "CONNECT tunnel failed, response 403";
   WebFetch of export?format=xlsx returns "[binary data]". sheet-dump.py therefore not usable (needs the file). Formulas are NOT available:
   every formula below is reconstructed from the cached values and checked to reproduce them to full precision.
4. Ethiopia tab via gviz: https://docs.google.com/spreadsheets/d/1g2qHBb1TxxV-v04fvtHZlpcetPl0UHtv/gviz/tq?tqx=out:json&sheet=Ethiopia&headers=0
   (raw values at full precision; row numbers = gviz row index, which skips nothing above the first data row as far as can be told;
   column B is typed numeric by gviz so text cells in column B (year, country, programme name, description) come back null).
   Also read as CSV (tqx=out:csv&sheet=Ethiopia) for formatted values.

### Ethiopia tab, cached values (gviz JSON, column B unless noted; gviz row index)
r4 Total target population 1709099
r5 Reduction in malaria incidence 0.12529999999999997 (=r36-r40 i.e. 0.4522-0.3269)
r6 Reduction in case fatality rate 1e-4 (=r38-r42, 0.0001-0)
r7 Reduction in hospital admission 0.009000000000000001 (=r37-r41, 0.028-0.019)
r8 Number of cases averted 214150.10469999994 (=pop*r5)
r9 Number of death averted 21.415010469999995 (=cases averted*CFR reduction)
r10 Number of admission averted 1927.3509422999996 (=cases averted*0.009)
r11 DALYs averted from mortality 456.1397230109999 (=deaths*21.3)
r12 DALYs averted from morbidity 234.37579922888452 (=YLD admission+YLD cure)
r13 Total DALYs averted 690.5155222398844
r14 Total costs 155033
r15 Costs per DALY averted (US$) 224.517762464059  <- bottom line (discounted)
r16 Costs per DALY averted without discounting 159.12825948970243 (=155033/(deaths*34.55+234.3758))
r26 Total target population 1709099; r31 list of outcome indicators 1709099
r36-38 Baseline indicators 1..3: 0.4522, 0.028, 1e-4 ; r40-42 endline: 0.3269, 0.019, 0.0
r48 LE at 2.5 years 65.95 (not used by any result); r49 LE at 25 years 34.55; r50 LE discounted 21.3 (typed; = PV of 34.55 yrs at 3%, annuity-immediate, 21.33 -> rounded 21.3)
r51-r65 detailed calc repeating the above: r56 "YLD" (actually YLL) 456.1397; r58 admissions averted 1927.35, C58 comment "We assume that the hospitalized cases to be severe with 4 days of hospital stay. Source."
r59 YLD admission 2.817871965570677 (=admissions*DW severe*4/365); r60 YLD cure 231.55792726331384 (=cases*0.0281907215*14/365)
r61 Total DALY 690.5155222398844; r62 cost capital 12028; r63 recurrent 143005; r64 total 155033; r65 cost per DALY 224.517762464059
r67 DW severe 0.133411519; r68 mild 0.005786497; r69 moderate 0.050594946; r70 "Assumed the malaria gets cure in 14 days" 0.0281907215 (=AVERAGE(mild, moderate))
Text cells in column B (year, country, programme name, description) not readable through gviz (column typed numeric).

5. Main Evaluation Document, "1 TLYCS Malaria Consortium - Nonprofit Evaluation Form (2025)" via export?format=txt (googleusercontent redirect), read with WebFetch:
   Section 2 Q8 four CEAs: South Sudan LLINs (doc says $84/$39; the live sheet tab now says $98/$46), Nigeria SMC+VAS ($11.27/$4.78), Cambodia (pending), Ethiopia emergency response.
   Ethiopia: community engagement and SBCC, integrated surveillance and epidemic response (early detection, case management), targeted advocacy; 18 high-burden districts in South Ethiopia;
   goal "50% reduction in malaria morbidity and mortality in the target districts"; target pop 1,709,099; cost US$155,033 "from project monitoring data and reports";
   years not stated; funder not stated. Reductions 12.53% incidence, 0.01% CFR, 0.90% admissions. Sources: MacHini et al. 2022 (illness duration), Ferrari et al. 2024 (disability weights).
   Label conflict: the doc's Ethiopia section calls $159 the figure, its Table 1 lists $225 undiscounted/$159 discounted; the sheet labels 225 discounted (uses discounted LE 21.3) and 159 undiscounted (uses 34.55). Sheet labels followed (they match the formulas).
   Benchmark: Ethiopia GDP per capita US$1,011 (2021). MC 2024 expense budget US$90,954,268; >500 staff.
   No counterfactual analysis of MC's funding. GiveWell mentioned only as a funder (no figure seen).

6. Charity's own pages (allowed):
   - https://www.malariaconsortium.org/resources/malaria-emergency-response-in-south-ethiopia (page marked "THIS IS A DEMO"): works with the Ethiopian government in South Ethiopian districts hit by a surge; target 50% reduction in morbidity and mortality; activities community engagement, SBCC, integrated surveillance, epidemic detection and response, advocacy. No dates, funder, cost.
   - https://dp.malariaconsortium.org/malaria-upsurge-in-ethiopia/ : results June 2024 to January 2025 in 18 targeted districts: malaria cases down 29%, hospital admissions due to malaria down 68%. National: "As of September 2024: Ethiopia had recorded more than 4.7 million cases and 409 malaria-related deaths."
   - https://allafrica.com/stories/202512100076.html (republished MC post, 9 Dec 2025): 18-month initiative July 2024 to December 2025, with the Ministry of Health, South Ethiopia Region Public Health Institute, Wolaita Zonal Health Department;
     >1.7 million people; ~900 health extension workers trained in epidemic response; 259 health workers trained (339 health posts, 67 health centres); radio in seven languages; human resource, financial and technical support.
     Wolaita weekly infections fell from 28,000 at the epidemic's peak to fewer than 4,000. "18 districts reported over 308,000 cases in less than a year". Ethiopia ~12.5 million cases in 2024.
   - WebSearch also listed: MC policy brief "Accelerating burden reduction towards malaria elimination", MESA track page; not needed/read.
7. OWID GBD malaria deaths by age for Ethiopia: NOT accessible (curl to api.ourworldindata.org blocked by proxy 403; WebFetch of grapher csv client_error, of grapher page no data, of api failed). Used the shared @death_ages.malaria_ssa_* mix instead (noted as place mismatch).
8. Consensus (allowed per coordinator rule update): search "malaria seasonality Ethiopia transmission season peak ..." :
   Adugna et al. 2024 (Trop Dis Travel Med Vaccines, doi 10.1186/s40794-024-00219-y): "In Ethiopia, the peak malaria transmission occurs between September and December following the June to September long rains"; lowest March-April, Jan-Feb low for vivax.
   Haile et al. 2020 (J Parasitol Res, doi 10.1155/2020/8828670): two seasons, after small rains (May-June) and after main rains (September-December); >20 years most affected.
   Teshome et al. 2026 (Malaria J, doi 10.1186/s12936-026-05873-5): Central Ethiopia, peaks May, June, September, October.
   Use: the sheet's before/after (MC's results period June 2024 to January 2025) compares a minor-season peak month with a low-season month: seasonal fall is confounded.
Search result incidents: none showing another evaluator's figure for MC. The TLYCS evaluation doc mentions GiveWell only as a funder (no figure).
9. Consensus search "effectiveness of malaria epidemic early detection and response in reducing cases": used as reference class for attributable_share:
   Mategula et al. 2025 PLOS GPH (10.1371/journal.pgph.0003751): 30 EWS studies; "The lack of standardized criteria and methodologies limited the evaluation of EWS impact."
   Newby et al. 2023 Malaria J (10.1186/s12936-023-04670-8): "evidence for impact on malaria incidence was weak" (mass test and treat).
   Pradhan et al. 2022 PLoS ONE (10.1371/journal.pone.0265352): Odisha CCMP, DID vs control blocks: MPI +96% during, -47% post; declines in 2 of 4 districts (Dhenkanal -78%, Angul -59% post), not in hyperendemic Kandhamal.
   Aregawi et al. 2025 (Uganda epidemics) read, not used.

## Model built (by hand; formulas reconstructed from cached values)
16 expected values reproduce (check.ts). Evaluator view 4.5 DALYs per $1,000 = 1000/224.52.
Our-view judgments added: cases_scale 0.5 (0.25-1), attributable_share 0.25 (0.05-0.6), lasting_share 0.1 (0-0.4) with lasting_wait_years 1.5 (1-2.5), central_cost_share 0.1 (0-0.2), mc_share_of_resources 0.65 (0.4-0.9, resource shares on only).
Shared: deaths valued by @death_ages.malaria_ssa_* x @moral_weights x $life_value_multiplier; staff pay @staff_pay.share_staff_delivered, gap_local_delivery.
Not done: charities/malaria-consortium.json spending/lines (outside the run's deliverables); scripts/missing-data.ts entry not added (model carries the field; script not run per machine rules).
Audit: no Agent/subagent tool available in this run -> self-audit written to sandbox/audits/audit-r1.md (not independent).
