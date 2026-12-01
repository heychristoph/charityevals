# Research log: SoGive deworming CEA, Deworm the World (Evidence Action), blind import

Run date 2026-12-01. Model id evidence-action-sogive-blind.

## Access
- `curl` to docs.google.com: refused by the agent proxy (HTTP 403, connect_rejected). Not retried or routed around.
  The sheet was read with the WebFetch tool instead: Google Visualization (gviz) JSON for raw values
  (full precision), the CSV export (via the redirect Google returned) for the sheet's row layout, and
  single-row gviz `range=` probes to pin row numbers. Formulas are NOT available this way (gviz/CSV give
  values only): every formula in the model is reconstructed and proved by reproducing the cached values.
- scripts/sheet-dump.py could not run (needs the xlsx download from docs.google.com, blocked).

## Sources read
1. EA Forum post, "Economic losers: SoGive's review of deworming, and why we're less positive than GiveWell",
   https://forum.effectivealtruism.org/posts/kwBoqZcHwo7Dhut94/economic-losers-sogive-s-review-of-deworming-and-why-we-re-1
   (dated Aug 8, 2022). Numbers: SoGive 6-10x cash "varying by charity"; GiveWell 12-19x (GiveWell's figure,
   not used, not followed); replicability: GiveWell 13%, SoGive 8.6% after economic losers, 7.2% after other
   factors; drug resistance SoGive -7.7%; HIV +3%; "£23-£40 ... equivalent to doubling someone's consumption for
   one year". Links listed in the post to 1jW1y9nb27... (GiveWell's 2022 deworming sheet) were NOT opened
   (blind rule: GiveWell's sheets about Evidence Action).
2. SoGive sheet 1jMzMHzilvceamu5UzyKdG_eZ8IJ5-6WOBs2nmZGeozE ("SoGive Deworming Cost-Effectiveness Analysis
   (adapted from GiveWell model 2022 v1)"). Tabs: Start here; Moral weights and discount rate; Summary Table;
   Deworm the World (gid 472531943); END Fund; SCI Foundation; Sightsavers; GiveDirectly; Value of
   counterfactual spending by other actors; Supplemental intervention-level adjustments.
   - Start here (edit URL via WebFetch): index of tabs, colour code (blue input, green pulled, black calc).
   - Deworm the World: gviz JSON, all 166 non-empty rows x columns B-H (Kenya, Pakistan, Lagos, Oyo, Ogun,
     Rivers, Cross River (Nigeria)); CSV export for row numbers (A2 holds a two-line cell: CSV line numbers are
     row+1); probes A7, A103:B200, A200:C221, A204:B212, A204:B205, A213, A217, A218:B219 confirm rows.
     Row map: 7 treatment effect 0.109; 8 coverage T 0.75; 9 coverage C 0.05; 10 ToT 0.1569361457058527;
     11 replicability 0.07195919720110318; 12 years adj 0.9; 13 extra years 2.41; 14 annual 0.0042173025523426;
     16 discount 0.04; 17 years until 8; 18 benefit 0.003081541666526604; 19 duration 40; 21 PV
     0.06343194771463498; 23 sharing 2; 25 adjusted 0.12686389542926996; 29-34 allocation and cost shares;
     38 donation; 39 total spending; 40 share to children; 41 worm burden; 42 PV x worm; 43 1.4427; 44 uov/yr;
     45 cost per child; 46 children; 47 % children; 51 aggregate adj; 55-61 initial results; 66-82 charity-level
     adjustments; 86-88 after; 95-105 intervention-level items; 108 total; 112-114 after; 119-125 cost per
     treatment by payer; 128-133 expenditure by payer; 136-137 up/downstream; 140-142 counterfactual values;
     145-147 scenario probabilities (0.2, 0, 0.8); 150-152 fraction still happening; 156-168 changes in funding;
     171-184 uov from those changes; 187-201 counterfactual uov; 204-207 net non-philanthropic; 209-212 net
     philanthropic; 213 overall; 217 total; 218 uov per philanthropic dollar; 220 multiple; 221 % change.
     Every cached value is copied into `expected` (gviz raw values, full precision).
   - Summary Table (gid 710402423), column B = Deworm the World (D = SCI, matching the SCI model's
     0.020247904958900862): B2 cost per year of treatment 0.7724383015593996; B3 GBP per USD 0.75; B4
     0.5793287261695497; B5 worm burden 0.1169991770105856; B6 multiple 9.213462407234303; B7 uov per
     philanthropic $ 0.030906872348458743 (bottom line); B8 $ per uov 32.35526353898012; B9 £ per uov
     24.266447654235087; B10 1; B11 £ per year of doubled consumption 24.266447654235087. (Rows from the post's
     link "range=A6:E6" = multiples.)
   - GiveDirectly tab: all values (gviz); probes A30:B50, A50:B90, A66:B80, A81:B89, A84:B88 give rows:
     50-52 wastage (0, 0, 0.03), 53 total; 56-57 M&E (0,0), 58; 61-63 (0, 0, 0.05), 64; 66 factor 0.92;
     70 multiple after charity-level 0.9433962264150944; 78-81 PPP -0.07, developmental 0.05, morbidity 0.04,
     child mortality 0.04; 83 total 1.06; 87 total uov 335.4533939834717; 88 uov/$ 0.003354533939834717 (the
     cash figure every multiple divides by); 89 multiple 1. Initial multiple 1.0254306808859721 (row 45 by
     the tab's layout, not probed).
   - Moral weights and discount rate (gviz): SoGive Mar 2022 column: doubling consumption 1; under-5 malaria
     death 116.9; 5+ 83.1; ln(consumption) 1.4426950408889634; discount 0.017+0.009+0.014+0+0 = 0.04.
   - Supplemental intervention-level adjustments (gviz, 29 rows): deworming items E (size) x L (strength /10)
     = M: direct health 0.06x0.5=0.03; HIV 0.05x0.6=0.03; affluence -0.05x0.5; mortality 0.05x0.7=0.035;
     anaemia 0; investment 0.2x0.5=0.1; non-income 0.4x0.1=0.04; drug resistance -0.0773852742 (SoGive's own
     drug-resistance model, overriding E x L); unprogrammed -0.35x0.4=-0.14; lower-priority areas -0.025; GE 0.
     Cash: PPP -0.07, developmental 0.05, morbidity 0.04, child mortality 0.04.
   - Value of counterfactual spending tab: not re-read; the worked example (SCI model, same sheet) carries its
     rows and they reproduce the DtW tab's 0.003629792445430022 and 0.004574585573883472.
3. IRS yearly average exchange rates, https://www.irs.gov/individuals/international-taxpayers/yearly-average-currency-exchange-rates:
   United Kingdom (Pound) 2022 = 0.811 per USD -> facts/fx.json usd_per_gbp_2022 = 1.2330.

## Reconstructed formulas (verified against cached values)
- ToT = effect / (cov_T - cov_C - cov_C x effect); annual = ToT x replic / extra years x years adj;
  benefit = annual / 1.04^8; PV = pv(0.04, 40, -benefit, 0, 1); adjusted = 2 x PV.
- Donation = 100000 x allocation (Cross River: 0.01 with allocation 0, reconstructed as max(..., 0.01)).
- Total spending = donation / DtW share; children = spending / cost per child; PV x worm burden x share to
  children; initial uov = that x 1.4427 x children.
- Charity-level factor = 1 - (wastage + M&E + confidence); intervention factor = 1 + sum of items.
- Leverage/funging: GiveWell 2022 scenario logic (see model rows); net philanthropic_k = total uov x (1 -
  fraction_k) - counterfactual uov_k; overall = sum p_k x net_k; per philanthropic $ = overall / (DtW + other
  philanthropic).
- Summary: cost, worm burden and uov per philanthropic $ are averages weighted by total spending by all
  contributors (as the SCI worked example's bottom line).

## Blind-rule notes
- WebFetch summaries of the DtW tab showed SoGive's own location multiples only (the source itself).
- No GiveWell, TLYCS or charityevals page about Evidence Action opened. The post's links to GiveWell's sheet
  (1jW1y9nb27...) were seen in the post's link list and not followed.

## Charity record (charities/evidence-action.json)
- https://www.evidenceaction.org/our-financials/ (list of audited statements and 990s, 2020-2025).
- Evidence Action 2025 consolidated financial statements (WebFetch; curl to assets.evidenceaction.org refused by
  the proxy, 403): https://assets.evidenceaction.org/web/uploads/Financial-Documents/Evidence-Action-2025-Consolidated-FS.pdf
  Statement of functional expenses, year ended 31 Dec 2025 (p. 8): program services $39,956,511 = Nutrition
  $13,212,838 + Safe Water $19,259,495 + Maternal Neonatal Child Health $3,774,457 + Accelerator $3,709,721.
  Note 1 (p. 13): "The Nutrition Program leads the work for Evidence Action's Deworm the World and Equal Vitamin
  Access Programs." Deworm the World is not split out, so this model's line is the whole Nutrition line.
- A web search (ProPublica 990s) listed two givewell.org results about Deworm the World; not opened.

## Results
- preflight: passes; check.ts: 608 expected values reproduced (608 of 608 evaluator formula rows). The one
  check problem (ambitious-impact-charityevals -> #givewell:healthy-futures) is in another model, pre-existing.
- Evaluator view: 0.030906872 units of value per philanthropic $ (= SoGive Summary!B7), 13.4 healthy years/$1k.
- Our view: 0.0309 uov/$ -> 10.93 healthy years per $1,000 (page range 5.38-23.5; joint 0.42-162).
- Consensus paper search: offered mid-run by the coordinator; not used (nothing in an import needed literature).
- Audit: no subagent tool in this runner; round 1 done in-line by the builder (audits/audit-r1.md).
