# Research log: One Acre Fund, TLYCS CEA blind import (2026-12-01)

## Access
- curl to www.thelifeyoucansave.org and docs.google.com / drive.google.com: refused by the egress proxy (CONNECT 403). sheet-dump.py could not download the xlsx, so no formulas: values only.
- WebFetch works (summarising fetcher). Used it for everything below.

## Sources read
1. https://www.thelifeyoucansave.org/evaluation-hub/one-acre-fund/ (WebFetch). Page last-modified 2025-12-08 (metadata). No CEA figures on the page; links:
   - Main Evaluation Document https://docs.google.com/document/d/1IJGI1XWRFrOlYYLixKboR0zacnyhJbyCJ3Kak6RR6gQ/edit
   - Quality of Evidence Form https://docs.google.com/document/d/1Wi7wqBxBWcZkkTD1sgSvNaExGMAm9Hzxt2A5fkuYrA8/edit
   - Organizational Quality Form https://docs.google.com/document/d/1E6cHLDdGFRDh5SRYUl_6sv-cRgttHTWu9G8dyar30Z4/edit
   - CEA sheet https://docs.google.com/spreadsheets/d/1oXfbssDeql5sDfKIaB4sqORMQXfi-Tk6/edit (title "4 TLYCS One Acre Fund - Cost-effectiveness analysis"; an uploaded xlsx, rtpof=true)
   - Page says the CE figures are "highly approximate".
2. CEA sheet, tab ROI_estimate, via gviz JSON (https://docs.google.com/spreadsheets/d/1oXfbssDeql5sDfKIaB4sqORMQXfi-Tk6/gviz/tq?tqx=out:json&sheet=ROI_estimate), full-precision v values. Also gviz CSV and the edit page (row numbers: header row 3, Year row 4; sheet row = gviz index + 4; edit page confirmed rows 10, 11, 14, 15, 16, 18, 22, 31).
   Columns: B ORG-WIDE, C Rwanda, D Kenya, E Burundi, F Malawi, G Nigeria, H Tanzania, I Ethiopia, J Uganda, K Zambia, L Comments.
   (values table copied below)
3. Tab "Program Description Info": qualitative table of business units (core, rural retail, market access, trees, extension); no numbers used.
4. Main evaluation document, txt export (docs.google.com/document/.../export?format=txt -> googleusercontent redirect). Title "1 TLYCS One Acre Fund - Nonprofit Evaluation Form (2025)". Numbers: "4x ROI in 2024", 5x threshold for highly cost-effective living-standards programs; annual expenses $239,351,929 (2024); 4.8M farmers/households 2023 at USD 256,390,984 ($53.4/household); core 2.1M, partnerships 3.4M farmers 2024; 26M family members across 4.8M families (2023); "5 years" as primary ROI horizon and "3+ years" persistence mentioned; no discount rate.

## ROI_estimate values taken (gviz v, full precision; sheet row = gviz index + 4)
Columns B..K = ORG, RWA, KEN, BDI, MWI, NGA, TZA, ETH, UGA, ZMB.
- Row 10 target group: 36,014,941.01; 1,976,675; 4,067,734; 2,133,667; 3,784,055; 8,273,396; 3,803,710; 8,579,062; 3,065,607.01; 331,035 (not modelled: descriptive)
- Row 11 reach TOTAL: 5,500,655; 2,886,122; 1,029,861; 382,145; 670,762; 303,813; 99,836; 80,572; 33,871; 12,902
- Row 12 reach CORE: 2,100,043.3; 1,272,098.3; 261,624; 350,598; 142,036; 60,014; -; -; -; 12,902 (country sum 2,099,272.3 != B12)
- Row 13 reach PARTNERSHIPS: 3,400,611.977; 1,614,023.413; 768,237; 31,547; 528,726.305; 243,799.260; 99,836; 80,572; 33,871; - (sums to B13)
- Row 14 women: 0.62 0.58 0.64 0.77 0.60 0.07
- Row 15 start year 2006 2007 2006 2012 2016 2019 2013 2015 2016 2015; row 16 duration 1 everywhere (not modelled)
- Row 18 income TOTAL: 51.09 30.34 90.18 55.76 46.04 98.59 44.77 319.61 52.82 491.31 (typed, 2 dp)
- Row 19 income CORE: 104.51 94.7897 99.8902 99.8045 98.7275 330.5667
- Row 20 income PARTNERSHIPS: 69.8187 22.6212 163.8634 50.3767 38.2330 46.5418 44.7731 319.6108 68.6546 1532.0
- Row 22 cost TOTAL: 11.53 3.66 13.74 4.73 1.75 1.89 33.69 16.72 16.25 53.54
- Row 23 cost CORE: 19.5867 10.3328 68.6239 8.6971 12.2660 2.9115
- Row 24 cost PARTNERSHIPS: 5.4016 3.5845 6.2354 2.6100 0.8964 1.5881 31.8104 16.1682 19.8187 130.8672
- Row 27 farmer cost CORE: - 73.00 190.34 54.52 158.69 293.91
- Rows 29-31 ROI CORE / PARTNERSHIPS / TOTAL: every one = income/cost of its row (26 values, reproduce exactly). B31 = 4.431049436 (displayed "4").
- Inconsistencies: TOTAL rows not population-weighted averages of CORE and PARTNERSHIPS (Kenya total 90.18 below both); sum over countries of reach x cost total = $34.2M vs org 11.53 x 5.5M = $63.4M (org includes unallocated costs).

## One Acre Fund's own sources (charity site, allowed)
- https://oneacrefund.org/sites/default/files/2025-07/2024%20Financial%20Perfomance.pdf (WebFetch): core 2,100,043 farmers, deficit -$41,132,819, impact/farmer $102 ($78 crops + $24 trees), SROI 5.34; Systems Change 3,400,612 farmers, deficit -$19,798,717, impact $63, SROI 11.69; Field Building -$4,760,170; R&D -$9,172,459; Shared Services -$30,770,518 (includes fund development $8.4M); Deficit before fundraising -$103,085,482; Total impact $433,920,975; all-in SROI $4.21.
- https://oneacrefund.org/sites/default/files/2025-05/One%20Acre%20Fund%20and%20Subsidiaries%202024%20AFS.pdf (WebFetch): BDO USA, 30 Apr 2025. Programme services $220,981,355; M&G $8,525,558; fundraising $9,845,016; total $239,351,929 (p. 6, 8). Revenue from sales to farmers $130,836,596; contributions $125,574,512; COGS $95.2M + 4.2M + 6.1M.
- https://www.thelifeyoucansave.org/evaluation-hub/ : licence CC BY-NC 4.0.

## Literature (Consensus search, allowed by coordinator mid-run)
- Query "One Acre Fund randomized evaluation smallholder farmers input loans training maize yield profit Kenya".
- Deutschmann, Duru, Siegal, Tjernstrom 2024 JDE (doi 10.1016/j.jdeveco.2024.103409): RCT western Kenya, yields +26%, output +24%, profits +18%.
- IDinsight 2018 Teso RCT report: maize yield +~34%, maize+bean profit +~20%; no difference between former clients and never-clients (no persistence); quasi-experimental (propensity score) estimates somewhat larger than experimental.

## World Bank (for BDI/NGA baselines; not added as facts)
- PIP API https://api.worldbank.org/pip/v1/pip?country=NGA&... : 2022 consumption mean 4.1566 (2021 PPP/day). BDI: 2020 mean 2.6171.
- WDI v2 API (SI.SPR.PCAP for BDI/NGA): empty; NE.CON.PRVT.* for NGA/BDI: server error. So no price level/growth for them; left out of the baseline weights (12% of farmers).

## Blind-rule log
- No GiveWell page, sheet or search result read. Search results seen: only oneacrefund.org, globalgiving, propublica, charitywatch, impala, philanthropy.org listings (not opened except the two One Acre Fund PDFs). No other evaluator figure seen.
- Did not read /root/.ccr/README.md (outside sandbox; the attempt was denied by the permission classifier before reading).

## Commands run
preflight.ts, check.ts, audit-model.ts (with --exclude) only; python -I build.py in scratch. Not run: scripts/missing-data.ts (entry added by hand), summaries.ts.
