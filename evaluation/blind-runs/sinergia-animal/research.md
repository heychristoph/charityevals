# Research log: Sinergia Animal (blind build, run b)

Build date (today): 2026-12-01.

## Blind-rule incidents

- 2026-12-01: `grep -i sinergia` over the sandbox (to check whether a model existed) showed that the
  sandbox still has text naming the charity in facts/sad_factors.json (notes on 2024 SADs per caged
  hen / sow, "ACE used 0.53 for Sinergia" fulfilment) and docs/normalization.md (lines 218, 842, 849,
  1043, 1137, 1750-1766, 1934: e.g. result figures "Sinergia 153 -> 76.6", "190 -> 166", "Sinergia's
  132", per-meal 0.902 SADs, 8.7 SADs/animal). These are evaluator-derived figures for this charity
  that the scrub missed. I did not open source links and will not use these figures as anchors or
  targets; shared facts/sliders are used as the site's (allowed). Not further read.
- 2026-12-01: web search "\"Sinergia Animal\" financial statements 2024 pdf" returned
  "[Public] Sinergia Animal Cost-Effectiveness Analysis 2024 - Google Sheets"
  (docs.google.com/spreadsheets/d/1BcZB3...) and ACE's "Sinergia Animal Review - 2025 Recommended
  Charity". Not opened (likely the evaluator's CEA sheet / evaluator review). No figure shown in snippets.
- Homepage (sinergiaanimal.org) shows a quote of ACE's ("programs ... backed by strong logical
  reasoning and evidence") and links to an ACE report; not followed.

## Access notes
- curl via scripts/fetch.sh to sinergiaanimal.org: proxy CONNECT 403. Using WebFetch (paraphrasing
  model) instead; quotes below are as WebFetch returned them.

## Sources

### sinergiaanimal.org (retrieved 2026-12-01)
- Legal disclaimer https://sinergiaanimal.org/legal-disclaimer : operator "Sinergia Animal – Verein
  zum Schutz der Tiere", ZVR 1030663878, Vienna, Austria.
- Impact page https://sinergiaanimal.org/impact : "over 200" corporate commitments over seven years;
  per-country policy counts Argentina 35, Colombia 54, Indonesia 19, Global 33, Brazil 30, Regional
  LatAm 5, Thailand 18, Chile 26, Uruguay/Peru/Ecuador 8, Regional Asia 3 (sum 231). "+110 companies
  reporting progress". "+30 undercover investigations", "+30 policies influenced", ">20 private banks".
  2025 accomplishments: 23 new corporate commitments: 16 cage-free egg (3 Asia, 10 LatAm, 3 global)
  and 7 pig welfare (3 companies in Brazil); tracker evaluated 148 cos LatAm, 95 Asia; Asia 22% tiers
  A+B (10% in 2024); LatAm 49% highest levels (32% in 2024). Institutional diet change: 24 new
  commitments covering 168 locations, potential ~2.6 million plant-based meals/yr. Investigations in
  Argentina, Colombia, Peru, + Vietnam with Vive. EBRD cancelled USD 46m investment in a BK/Popeyes
  franchisee. Year in Review 2017-2025 and Financial Statements 2019-2025 listed (labels only).
- Transparency page https://www.sinergiaanimalinternational.org/transparency (WebFetch, 2026-12-01):
  labels "Year in Review 2017-18 ... 2025", "Financial Statement 2019 ... 2024" (no hrefs visible to
  WebFetch). 2025 YIR summary: 23 new corporate commitments, 36 companies pushed to act on cage-free
  promises, trained 3,182 people in 18 countries.
- Web search ACE-hosted results ("Sinergia Animal Program Achievements (2022)", "Sinergia Animal's
  Reporting of Financials (2020)" on animalcharityevaluators.org) NOT opened (blind).

### 2024 Year in Review (PDF)
URL https://sinergiaanimalinternational.org/_files/ugd/54f547_30b9cd0ead6644ed9fccfc22fc959280.pdf
(retrieved 2026-12-01 via WebFetch; found via web search). Quotes (WebFetch verbatim extraction):
- p3 ED letter: "for every dollar we spend, our cage-free egg campaigns have the power to free 54 hens";
  "our pig welfare program could help 21 mother pigs or 354 piglets"; (charity's own per-dollar claims,
  possibly derived from an evaluator's CEA: NOT used as anchors.)
- p4: "34 corporate commitments ..."; "28 cage-free egg commitments (8 in Asia, 18 in Latin America,
  and 2 global) and 6 pig welfare commitments"; "11 banks improved their policies"; "37 new
  commitments and 264 institutions impacted in total" (Nourishing Tomorrow); "potential to serve
  almost 4 million plant-based meals per year"; "at least 5,320 participants across 17 countries"
  (online course); "7 ... undercover investigations".
- pp5-7 cage-free policies are mostly small/medium firms (restaurant chains of 11-330 locations,
  hotel group 40,000 rooms, food manufacturer in 10 countries, producer distributing to 2000 stores,
  global food co that had weakened its 2018 policy).
- p8 Tracker: LatAm report 138 companies (AR, CL, CO, PE, EC, UY); "61.59% reporting globally";
  "9.64% of companies with 2025 commitments have already met their goals"; "38.55% ... did not report";
  Asia 78 companies; producers Thailand 15, Indonesia 35.
- pp13-14 pigs: 6 pig commitments; one: gestation crates out by 2027; 4th-biggest pig producer in
  Brazil: banning three painful procedures on piglets by 2025 "potential to impact the lives of more
  than 4.5 million piglets per year"; gestation crates by 2031 "more than 38,000 sows annually";
  "more than 1 million piglets annually"; restaurant chain 200 restaurants by 2029; 9th fast-food chain
  400 locations by 2029; retail chain 25 locations gestation crates by 2031.
- pp15-17 finance: ranking 80 private banks, 11 improved; objected to 11 MDB projects; complaints IDB
  (2023), IFC CAO (2024).
- p18 legislation: Argentina egg-labeling bill (4 years' work; not passed by Dec 2024).
- pp22-28 Nourishing Tomorrow: "37 new commitments to reduce procurement of animal products by 20%";
  "nearly 4 million meals annually". Argentina 16 commitments/102 locations, total meals 1,244,200;
  Colombia 12 commitments/21 locations, meals 2,240,760; Indonesia 9 commitments, meals 509,732
  (sum 3,994,692). Brazil: "completed 13 implementations, reaching 26 institutions", "ten ongoing
  projects currently benefit 53 institutions". Colombia: "completion of the cycle for nine
  implementations". "ten commitments (covering 76 institutions), while five commitments (covering ten
  institutions) have yet to start." Course: 5,320 participants; 19.5% completed; 29.6% "would start
  eating more or fully plant-based after the course".
- p35 Indonesia producers: Rossa Farm 2,850 hens transitioned; new cage-free farm 4,427 hens.
- p37: "36% increase in funds raised from individual donors compared to 2023".
- 2026-12-01 blind incident: effektiv-spenden.org/en/sinergia-animal/ (WebFetch) quoted an evaluator
  figure: "ACE estimates that every dollar donated to Sinergia Animal helps 53 animals." Not used.
  Same page: HQ Austria; countries AR, BR, CL, EC, CO, PE, ID, MY, TH. No financial figures.
- sinergiaanimal.org/about-us: "a team of more than 80 passionate advocates working in eight
  countries"; 18 (2019), 28 (2020), 53 (2022), "nearly 60" (2023).
- Financial statements: transparency/impact pages list "Financial Statement 2019..2025" but WebFetch
  sees no hrefs; curl is blocked by the proxy (403) for sinergiaanimal.org and
  sinergiaanimalinternational.org; web.archive.org blocked. Still searching.

### 2024 YIR, company lists (same PDF, WebFetch verbatim, 2026-12-01)
Cage-free LatAm (18): AR: Frizata ("A major food producer with an online presence"), La Fábrica del
Taco (11 locations), Hotel Los Cauquenes (5-star hotel), Devotos del Asado (a store), Posada de las
Águilas (boutique hotel), La Fabrica (sandwich chain 32 stores + catering), Bagels & Bagels (bakery 14),
La Pulperia de Juan (restaurant), Teist Catering ("A large catering service provider"). CO: Cañón
Alimentos ("major food producer, distributing products to over 2000 stores"), Grupo Seratta (28
restaurants), Chef Burger (25), Spoleto (27), Colombina (enforcement: committed 2018, weakened, "renewed
their initial pledge this year"). CL: La Vinoteca (5), Savia Mercado (food service co), Melt (pizza 43).
PE: Armónica Café (1).
Asia (8): Subway Indonesia (102 locations), Bali Buda (6), Archipelago International (hotel group
>40,000 rooms across SE Asia, Caribbean, Middle East, Oceania), Dough Lab (cookies, 19 stores), Rella's
Kitchen (2), Cuca Restaurant (1), Impiana Hotel (KL), Zen Group (330+ locations, policy covers Thai
operations). Global (2): Kewpie (food manufacturer in 10 countries), Belmond (46 properties 26 countries).
Pig (6, Brazil): Quitanda (supermarket group SP, crates by 2027); Frimesa (4th-biggest pig producer in
Brazil, 19th in world: "banning three painful procedures on piglets by 2025": "surgical castration,
teeth clipping and disbudding, and ear notching"; "potential to impact the lives of more than 4.5
million piglets per year"); Master Alimentos (crates by 2031, "more than 38,000 sows annually");
Divino Fogão (200 restaurants, crates by 2029); Giraffas (9th fast-food chain, 400+ locations, crates
by 2029); Mercadinhos São Luiz (retail, 25 locations, crates by 2031).
Nourishing Tomorrow: meal totals are "potential" (impact/meat-reduction page:
https://www.sinergiaanimalinternational.org/meat-reduction : "3,994,692 plant-based meals served each
year (potential)", 37 institutional commitments, 3 countries AR/CO/ID, "once a week"); YIR gives no
served-meal total and no method; aim "reduce procurement of animal products by 20%".
Staff: "two lateral career moves, five internal promotions, and nine new hires"; no budget/staff total.

### Other sources (2026-12-01)
- FarmKind https://www.farmkind.giving/animal-charities/sinergia-animal : "over 370,000 plant-based
  meals served annually" (Nourishing Tomorrow, undated); 190 cage-free commitments; 2023: 39 cage-free
  + 10 pig commitments; institutions reduced animal products by 20-40%. No cost-effectiveness figure.
- EA Forum, Caroline Oliveira (Sinergia's development director), "Sinergia Animal's 2023 Efforts
  Could Help 100+ Million Animals": "There are 54 of us"; 2023 "49 commitments"; "25 commitments
  amounting to almost 1 million meals replaced per year". Evaluator per-dollar figures present: not used.
- Vetted Causes review https://www.vettedcauses.com/reviews/sinergia-animal (and EA Forum post
  "Sinergia (ACE Top Charity) Makes False Claims...", March 2025): disputes Sinergia's 2023 pig
  claims (JBS ear-notching commitment unverifiable; JBS crates pre-existing policy; Pif Paf piglets
  1,022,700 claimed vs 750,000 pigs slaughtered a year). Sinergia's rebuttal (Carolina Galvani):
  translation/spreadsheet errors. Used as a reason for a lower evidence_adj on pig reach. Its FS
  footnotes: 2022/2023 FS at sinergiaanimalinternational.org/_files/ugd/54f547_77df14d7...pdf and
  54f547_d062fa6b...pdf -- WebFetch "ROBOTS_UNREACHABLE" on repeated tries (could not access).
  "Currently, Sinergia receives millions of dollars in donations annually."
- Effektiv Spenden H2/2024 fund post: grant "Sinergia Animal (€286,000)".
- donations.vipulnaik.com: Open Phil 2019-2020 grants ($245k, $187.6k, $800k over 24 months); 2018
  EA Funds note "small budget of about $100K per year" (2018).
- Manifund (Caroline Oliveira): 2025 update "23 new corporate commitments", "135 street actions across
  seven countries", volunteers 500 -> 847.
- Cage-Free Tracker https://www.cagefreetracker.com/overall-results-1 : 2025 Asia tracker 95 companies;
  "29.5%" no reporting; "14.7%" achieved/on track for 100% cage-free; no hen counts.
- sinergiaanimal.org/changing-habits: "In 2025 alone, 3,182 professionals from 18 countries enrolled."

### Literature (Consensus search, 2026-12-01)
- Piglet castration pain: Hay et al. 2003 Appl Anim Behav Sci (doi 10.1016/s0168-1591(03)00059-5):
  behavioural signs over 5 days after castration; Van Beirendonck et al. 2011 J Anim Sci (doi
  10.2527/jas.2010-3104): "displayed behaviors indicative of pain and discomfort for up to 6 d";
  Viscardi & Turner 2018 Front Vet Sci (doi 10.3389/fvets.2018.00299): more pain behaviours at 24 h
  than any other time point; Miller et al. 2023 Animals (doi 10.3390/ani13030529).
- Canteen meat reduction: Garnett et al. 2019 PNAS (doi 10.1073/pnas.1907207116): no rebound at other
  mealtimes; Merk et al. 2024 npj Clim Action (doi 10.1038/s44168-024-00162-w): Veggie Day "up to 22%
  of customers bypassed the meat-free main dishes"; Pechey et al. 2022 (doi 10.1186/s12966-021-01239-z):
  no compensatory meat sales; Guedes et al. 2023: effects "not entirely sustained over time".

### Financial statements: NOT ACCESSED
- Listed on sinergiaanimal.org/impact and sinergiaanimalinternational.org/transparency (2019-2025) but
  no href visible to WebFetch; curl blocked (proxy 403); Wix FS URLs from Vetted Causes footnotes
  failed (ROBOTS_UNREACHABLE). Spending is therefore a ranged judgment (see model).
- Kewpie, "Procurement promotion activities: cage-free eggs" (24 Oct 2024)
  https://kewpie.com/en/sustainability/pdf/sustainability_20241024_procurement_promotion_activities_cage-free_eggs.pdf
  (WebFetch 2026-12-01): US/Europe Kewpie Brand "100% cage-free ... by 2025" (US met 2022); global
  Kewpie Mayonnaise cage-free usage 3% -> 10% by 2027; Japan "the equivalent of 20% of the eggs used in
  Kewpie Mayonnaise from domestic cage-free sources by 2030"; "may use credit schemes". No volumes.
  Search results show the Open Wing Alliance (THL, Animal Equality) ran the Kewpie campaign.

## Build and checks (2026-12-01)
- Model generated by scratch/build/gen.py (199 rows) -> sandbox/models/animal-welfare/sinergia-animal-charityevals.json.
- Preflight round 1: 26 blocking. Fixes: unmodelled_benefits_adj now applied (outcome_total =
  outcome_before_side_effects * (1 + unmodelled_benefits_adj)); plt_years_until_effect rationale; domain share
  on new_/glb_counterfactual_adj (INV-27); acc_switched_per_year and prod_hens unit "hens" (units lint);
  methane_share was a tonnes-weighted formula reading shared assumptions upstream (INV-2b) -> now
  @diet_effects.methane_share, with the egg-chain tonnes weighted by a judgment cf_tonne_weight 0.87
  (0.75-0.95), read off the bridge at the defaults (7,400 vs 8,500 ced per tonne at 15% vs 45% methane;
  a first try at 0.60 from the doc's "4.3 x" was wrong, the air-pollution part dominates); beneficiaries,
  summary, story, write-up, typed numbers in plt_ explainers; context rows marked.
- scripts/beneficiary-countries.ts and scripts/story.ts fail in this sandbox (library errors:
  "assumptions portfolios.animal-welfare: unknown charity (removed for a blind run)" x16); the OURS entry
  was added to the script and the same values written into the model by hand.
- scripts/normalization-audit.ts --exclude sinergia-animal-ace-2026 exits 1 with only those 16 library
  errors (no output about this model). check.ts: only those 16 errors; story chain passes.
- npx resolves tsx/esbuild from /home/claude/charityevals/node_modules (seen in a stack trace); nothing
  there was read or listed by me.
- Final: preflight passes (2 low "generated" notes need scripts/summaries.ts, not allowed);
  audit-model: 0 findings. Headline 2.068 ced/$ = 2.361e-4 years per $1,000 (our view); evaluator view
  0.00051; simulation 5-95% 3.15e-5 - 0.0012 (3% of draws <= 0); joint low-high -1.6e-7 - 2.2.
- Shares of the headline at defaults: hens ~34% (new 12%, global 7%, accountability 15%), sows+piglets 2%,
  finance 0.5%, meal animals 2.5%, meal tonnes 32%, eaters' health 29%.
- No Agent tool: audit-cea rounds not run.
