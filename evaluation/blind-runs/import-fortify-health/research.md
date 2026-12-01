# Research log: Fortify Health, HLI import (blind backtest)

## Access
- 2026-12-01 curl https://www.happierlivesinstitute.org/report/how-iron-fortification-impacts-happiness-a-charity-evaluation-of-fortify-health/ -> proxy 403 (host not allowed for curl). Used WebFetch tool instead (works).
- WebFetch report page (chars 0-100000): title "Ironing out wellbeing: A shallow exploration into the wellbeing cost-effectiveness of fortifying wheat with iron"; published November 26, 2024 (metadata modified 2026-12-01); authors Joel McGuire, Ben Stewart, Ryan Dwyer, Michael Plant. PDF https://www.happierlivesinstitute.org/wp-content/uploads/2025/11/HLI-Fortifying-wheat-with-iron-Fortify-Health.pdf
  - Headline 22 WBp1k ($46/WELLBY) over next three years; GiveDirectly 7.5 WBp1k ($132/WELLBY); future 37-68 (conclusion 39-68).
  - Cost per person-year $0.54 (avg 2024-27: 0.65, 0.54, 0.43); anaemia effect 0.01 WELLBY/person/yr (0.10*0.14=0.013); in utero 0.4 WELLBY/pregnancy (3 WELLBYs * (1-0.86)); anaemia prev 40.1%.
  - Totals: 33,853 WELLBYs concurrent; 40,619.51 in-utero; 74,472.72; expenditure $3,185,243.55; 22.79 WBp1k; x0.95 harms -> 21.65.
  - Sheet: https://docs.google.com/spreadsheets/d/16WypWBxCXP3-QtP4o-H09XR_JinDqMoP445Lot-ACUs/edit

## Sheet (not accessible)
- curl https://docs.google.com/spreadsheets/d/16WypWBxCXP3-QtP4o-H09XR_JinDqMoP445Lot-ACUs/export?format=xlsx -> proxy 403 (docs.google.com not allowed for curl).
- WebFetch .../edit, .../htmlview, .../export?format=csv, .../edit?gid=395717922 -> "client_error" (nothing retrieved). Sheet not readable in this run. Tab gids linked from the report: 395717922 (calculations; B13, B41), 370204966 ("private data"), 1911333401 (cost per MT trend), 1543477656 (A10); also a 2021 sheet 1Ev71TDoSOtqTyTvUavdq2DZdzwOWU9YRvYq_dRiG1wE (not opened).
- So the model is built from the report's printed tables (PDF via WebFetch) and text, like the sandbox's other HLI imports (Taimaka, ACTRA, icddr,b, World Spine Care, Pallium: "HLI publishes no public spreadsheet").

## PDF https://www.happierlivesinstitute.org/wp-content/uploads/2025/11/HLI-Fortifying-wheat-with-iron-Fortify-Health.pdf (WebFetch, data tables)
- Table 4 (people fed): consumed after wastage MT 65,197 / 144,813 / 296,058 / 447,350 / 657,177 (Jul22-Jun23 ... Jul26-Jun27); 205 g/day; people fed 873,334 / 1,939,807 / 3,965,764 / 5,992,349 / 8,803,040. Hist: first three; forecast last two.
- Table 5 (costs w/ 30% discount): $1,051,001 / $1,393,641 / $2,558,512 / $3,211,238 / $3,785,980; cost/MT $11.32 / 6.76 / 8.67 / 7.20 / 5.78.
- Table 6: next 3 years costs 2,558,512 / 3,211,238 / 3,785,980; people 3,965,764 / 5,992,349 / 8,803,040; cost per person $0.65 / 0.54 / 0.43; average $0.54.
- Table 7: OR 1.09; d 0.05; WELLBY burden of year with anaemia 0.10; reduction 0.14; WELLBY effect per year 0.01; prevalence 0.40; people fed 6,253,717.54; anaemic fed 2,508,649; total 33,853.
- Table 8: Field 2021 10 mg/day 27%; Low 2013 28 mg/day 50%; linear ratios 0.35, 0.54.
- Table 9: daily iron 3.71 mg; share pregnant 1.71%; pregnant women served 67,907; WELLBYs per pregnant woman supplemented 60 mg 2.99; generalisability 0.25; replicability 0.51; per pregnancy adjusted 0.38; total 40,620.
- Table 10: 33,853.21; 40,619.51; 74,472.72; expenditure 3,185,243.55; WBp1k 22.79; harms adj 0.95; adjusted 21.65.

## Report page text (WebFetch, several targeted prompts)
- OR: correlational geometric mean 1.53 (Chen 2013 2.34, Kang 2020 1.53, Stewart 2012 1.53, Lee & Kim 2020 1.43), 75% discount -> 1.132; Mendelian randomisation (Wang 2023 1.00, Si 2024 1.22) 1.10, replicability -> 1.053; geometric mean 1.09. d = 0.049 from an online converter (escal.site); SD-years x 2 = WELLBYs (footnote 28).
- Reduction: 27% (Field et al. 2021) x 0.51 replicability. Prevalence 40.1% (U5 51% OWID; U5 share 8% UNICEF; women 53% Natekar 2022; men 25% Saxena & Singh 2023).
- In utero: Zhu et al. 2023, 60 mg iron + FA vs FA, children ~age 12, -0.11 SD anxiety/depression, n=1,284, p=0.054. "3 WELLBY result ... implied by Zhu"; derivation not shown. Generalisability sqrt(4)/sqrt(60)=0.25 in text (table uses 3.71 mg). Share pregnant: births ~25M (UNICEF)/population (OWID 2025).
- Wastage 22% (FH estimate); attribution: FH CEO ">90%", HLI 10% discount; costs 30% below budget; 365 days. Produced MT 92,874 (22-23), 206,287 (23-24); forecast 422k, 627k, 936k; avg 665k.
- Harms: 0.95 "small subjective adjustment" (Gahagan 2019, East 2022, McMillen 2022).
- Not modelled by HLI: mortality ("beyond the focus of our project", App. B), long-run effects of reduced anaemia in children, government programmes, iron deficiency without anaemia, malaria pathway, cognition.
- FH provides premix + microdoser (full cost), equipment, training, QA/TA; mills sell fortified flour on the open market; 90 mills (Jul 2024), 102 at writing (~2% of ~5,000 Indian mills); only the open-market programme is modelled. Funding gap ~$6.5M mid-2025 to mid-2027.
- Future: 39 WBp1k (x1.7 existing mills only), 68 WBp1k (premix-only cost $1.56/MT, ~$0.17/person-yr); summary says 37-68.
- No discounting of future WELLBYs stated.

## Reproduction notes (my arithmetic, python -I)
- Avg of Table 6 people = 6,253,717.67 (table 6,253,717.54, rel 2e-8); avg cost 3,185,243.33 (table .55, rel 7e-8).
- Implied grams/day from Table 4 = 204.53 for every year (table prints 205): people fed rows taken as printed inputs.
- Anaemia: 2,508,649 / 6,253,717.54 = 0.4011452 (prevalence, prints 40.1%); x 0.098 (=0.049x2) x 0.1377 (=0.27x0.51) = 33,853.2155 (table 33,853.21).
- WBp1k 22.79 = AVERAGE over the three years of (WELLBYs per person fed x 1000 / cost per person that year) = 22.7899966; NOT total WELLBYs / avg cost (23.38) nor / avg cost per person (22.17).
- In utero: printed inputs (6,253,717.54 x 1.71% x 2.99 x sqrt(3.71/60) x 0.51) give 40,549.6 (-0.17% vs 40,619.51). Share implied by Table 10's total with the other printed inputs: 1.71293% (prints 1.71%). Table's "67,907 pregnant women" = 3,965,764 (first year's people) x 1.7123%: not on the total's path.

## Charity
- https://www.fortifyhealth.global : states Gujarat, Maharashtra, Madhya Pradesh named; open market + institutional (PM-POSHAN) programmes; no financials linked.
- https://www.fortifyhealth.global/legal/governance : India: Development Consortium (society, FCRA); US: Players Philanthropy Fund fiscal sponsor; Fortification Foundation 501(c)(3). No accounts -> no spending/lines added.
- WebSearch "Fortify Health Form 990 propublica" -> unrelated orgs; https://projects.propublica.org/nonprofits/organizations/824025003 = "Fortify", Georgia (not FH).

## Literature (Consensus search, allowed by coordinator)
- Zhu et al. 2022/2023 Clinical Nutrition, 14-year follow-up of a cluster RCT, rural western China, 60 mg IFA vs FA; adolescents mean age 11.8 y (n=1,920). https://consensus.app/papers/details/w:dc718320-9b89-4928-996e-6925c325a0cc/
- Field/Pena-Rosas Cochrane 2021: iron-fortified wheat flour RR anaemia 0.73 (0.55-0.97), low certainty. https://consensus.app/papers/details/w:1c49eea3-0de8-4924-a10c-b05b185a54a1/
- Das et al. 2013 Systematic Reviews: "dearth of evidence for the impact of fortification strategies on morbidity and mortality". https://consensus.app/papers/details/w:56169ef1-bc06-4968-98b8-41b579bcba09/

## Blind-rule incidents
- None so far. WebSearch results showed no other evaluator's figure. (The sandbox fact givewell.annual_birth_rate_per_1000 (16, from another GiveWell iron-fortification sheet for a different charity) was seen while grepping facts for a birth rate; not used.)

## Later reads
- WebSearch "Fortify Health annual report 2024 expenditure ..." (blocked givewell.org, charityevals.org): results FH resources pages, HLI summary page, FH brochure 2024, FH annual report 2023 PDF, EA Forum podcast post (titled "Beyond the GiveWell Podcast", not opened).
- WebFetch https://www.happierlivesinstitute.org/fortify-health-summary/ (HLI's own summary of this charity): $46/WELLBY = 22 WBp1k; "not rising above 37 to 68"; 33,853 + 40,620 WELLBYs; $0.54 per person-year; $3,185,243 average expenditure; "Last updated: December 2024"; no sheet link.
- WebFetch https://www.fortifyhealth.global/uploads/1/0/9/9/109970865/annual_report_fortify_health_2023.pdf -> client_error (not retrieved). No accounts found -> charity record left without spending/lines.
- Consensus searches: (1) "prenatal iron folic acid supplementation offspring anxiety depression adolescence follow-up randomized trial China"; (2) "iron fortification of flour effect on mortality meta-analysis" (results logged above).
- audit: no Agent tool in this run; asked main (SendMessage) to spawn the audit-cea subagent.
- Coordinator replied "self": audit round 1 done by the builder from sandbox audit-cea SKILL.md (NOT independent): audits/audit-r1.md, no high, 2 medium (no accounts for scope; 2.99 derivation unsupported, sheet unreachable), 5 low. Fix applied before writing it: other_effects_adj ranged 1-1.5.
- Final: check.ts 17 expected reproduce; our view 0.51 years/$1k [0.036 - 10.4]; evaluator 12.4; preflight passes (low: summaries not run).
