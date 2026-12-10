# Value of one species kept from extinction: independent ways to approximate it

Research note for the slider `$species_existence_value` (assumptions/default.json; docs/normalization.md 2.28).
Written 10 December 2026. Not site text and nothing here changes a model: it compares approaches and recommends
whether the default (400) and range (4 to 50,000) should change. Four parallel literature searches (evolutionary
work, option value and risk, economic estimates, top-down totals and evaluators); quotes are as each search read
them, and the ones seen only second-hand are marked.

## Units and conversion

All figures are **healthy years per species-extinction-equivalent**, the slider's unit, for a **random species
from the 8.7 million pool** (mostly insects and other invertebrates, most never named).

- Money → healthy years at the site's rate for money spread thinly (2.26): US$37,232 (high-income income per
  person, 2016) ÷ 0.02825 healthy years per year of income = **US$1.318 million (2016) per healthy year**.
- A flow paid every year for good is × 26 first (4%), as the cost anchor does. Dollar years were brought to 2016
  with US CPI where the search did so; some were not adjusted (said on the row).
- Adding-up test: the value × 8.7 million is what all species together are worth. At 400 that is 3.5 billion
  healthy years, or US$4.6 quadrillion, equal to **US$176 trillion a year forever, about 1.8 × world GDP** (the
  method page's "91 years of the rich world's whole income" is the same figure as a one-off).

## Comparison

| # | Approach | Measures | Low | Best | High | Adds up over 8.7M? |
|---|---|---|---|---|---|---|
| 1 | Global conservation spending and pledges ÷ all species | revealed spending | 0.3 | 0.5 | 2.2 | yes |
| 2 | Climate-economy model calibrated to stated WTP (Brooks & Newbold) | stated WTP, whole pool | 0.1 | 0.25 | 1.1 | yes |
| 3 | World Bank renewable natural capital ÷ all species | market use value | | 2.9 | | yes |
| 4 | Stated WTP for "all endangered species" ÷ 8.7M (or ÷ 20,219 listed) | stated WTP | 0.08 | | 36 | yes |
| 5 | Cost to keep a listed species (McCarthy; US ESA per listing; Conde; bird PD) | cost | 4 | 13–26 | 48 | no |
| 6 | Cost per extinction actually averted (US ESA; global spending; Australia's 99 species) | revealed spending | 80 | 140 | 1,070 | no |
| 7 | De-extinction (Colossal's funding ÷ target species) | replacement cost | 33 | 83 | 330 | no |
| 8 | Stated WTP, marginal species inside a bundle (Loomis & Ekstrand) | stated WTP | 78 | 400 | 2,030 | partly |
| 9 | Stated WTP for one non-charismatic species ÷ 10 (Subroy; current high anchor) | stated WTP | | 4,000 | 15,700 | no |
| 10 | Evolutionary work (phylogenetic diversity) | weight on an anchor | × 0.3 | × 0.7 | × 1.0 | n/a |
| 11 | Option value: drugs, crop wild relatives | use value | ~0 | 0.05 | 1.4 | yes |
| 12 | Share of all ecosystem services (diversity-function curves) | use value, double counts | 0.5 | 10 | 330 | yes |
| 13 | Co-extinctions | multiplier on species lost | × 1.0 | × 1.2–1.5 | × 2.8 | n/a |

Three clusters, a thousand times apart each:

- **What humanity pays or would pay for all species together: about 0.1 to 3.** The only figures that pass the
  adding-up test. They measure what is paid, not what species are worth, and conservation is a public good people
  under-provide, so they are a floor on what people value.
- **What is spent, or would be paid, to save one particular listed species: about 10 to 1,000, centre ~100-150.**
  Mostly vertebrates and plants a country has chosen to list; spending also buys habitat and other species.
- **What people say they would pay for one species asked about alone: about 4,000 and up.** Fails the adding-up
  test by orders of magnitude.

The default, 400, is at the top of the middle cluster. Evolutionary work does not give a value of its own; it says
a random species carries about 0.3 to 1 times the evolutionary history of an assessed vertebrate, and that a loss
is for good (millions of years), so counting it as permanent is right. Use values per species are small (option
value under about 1) or already counted per hectare (ecosystem services).

## The approaches

### 1-4. Top-down: totals divided by species (adding-up consistent)

- **Revealed spending.** Paulson Institute, TNC & Cornell, *Financing Nature* (2020), high-level summary,
  https://www.paulsoninstitute.org/wp-content/uploads/2020/09/High-level-summary-of-exec-summary-Final-9.13.20.pdf:
  "As of 2019, current spending on biodiversity conservation is between $124 and $143 billion per year, against a
  total estimated biodiversity protection need of between $722 and $967 billion per year." Kunming-Montreal Global
  Biodiversity Framework, Target 19, https://www.cbd.int/gbf/targets/19/: "by 2030 mobilizing at least 200 billion
  United States dollars per year". US$124-143 billion × 26 ÷ 8.7M ÷ US$1.318M = 0.28-0.32; the pledged US$200
  billion 0.45; the full need 1.6-2.2. Spending also buys water, recreation and other uses.
- **Brooks & Newbold** (EPA NCEE working paper 13-02; Ecological Economics 2014),
  https://19january2021snapshot.epa.gov/sites/static/files/2014-12/documents/ecosystem_damages_in_integrated_assessment_models_of_climate_change.pdf:
  utility β·ln(species), calibrated on US stated WTP for rainforest protection ("$33 and $48 per household");
  fitted "β = 9.5×10-8 and λ = 0.015", which the authors call "a placeholder only". One more species is worth
  β × income ÷ species a year: about US$10,000-14,000 a year a species on world GDP, 0.19-0.28; at the fitted β,
  1.1. Their best fit ranks species by how much people care (λ): the top ~100 carry most of the value and a random
  unnamed insect is worth about nothing.
- **Bastien-Olvera & Moore 2021** (Nature Sustainability), https://par.nsf.gov/servlets/purl/10289660: non-use
  value of nature raises the optimal carbon price "to US$160 per ton CO2"; the best-response spend to shield nature
  is "just above 0.25% of gross world product" (0.25% of world output forever ≈ 0.57 a species: our inference, not
  their framing). Parameters "not well supported empirically".
- **World Bank**, *Changing Wealth of Nations 2021*: "Renewable natural capital (forests, mangroves, fisheries,
  agricultural land, and protected areas) had a value of about US$35 trillion in 2018." ÷ 8.7M ÷ US$1.318M = 2.9.
  Market rents only (about US$15 trillion is cropland); no non-use value.
- **Total stated WTP for all endangered species.** Loomis & Ekstrand 1997 (below): "WTP is $48.70 for the 62 T&E
  species"; Stanley 2005 (Contemporary Economic Policy, abstract via Consensus): "an annual willingness-to-pay of
  around $50-60 per household for all local endangered species." About US$74.5 a year (2016) × 0.5 billion
  households × 26 = US$968 billion: ÷ 8.7M species 0.08, ÷ 20,219 listed species 36.
- **Ceiling.** Drupp & Hänsel 2021 (AEJ: Policy): "Values of α for non-market environmental goods used in the
  literature range from 0.1 to 0.29", with "no empirical data yet to inform a parametrization of α … at the global
  level". If every non-market environmental good (clean air and amenity too) were species' intrinsic value: 23-66.
  1% of a US$100 trillion world GDP forever is 2.3 a species.

### 5-7. Costs

- **Keeping a species.** McCarthy et al. 2012 (Science): the current low anchor, 3.9. US Endangered Species Act:
  US Fish and Wildlife Service FY2020 report to Congress,
  https://fws.gov/sites/default/files/documents/endangered-threatened-species-expenditures-%20report-to-congress-fiscal-year-2020.pdf,
  "Total expenditures reported for domestic and foreign species in FY 2020 were $ 1,264,141,486"; ÷ 1,747 listings
  × 26 = 13. Conde et al. 2015 (Current Biology; ScienceDaily summary only): "about $1.3 million per species per
  year" for 841 vertebrates: 8 (ten years) to 26 (for good). Nunes, Turvey & Rosindell 2015,
  https://pmc.ncbi.nlm.nih.gov/articles/PMC4290418: "The total conservation expenditure required to meet this
  target for the 206 species in our study was US $3871 million" for "a gain of 385 Myr of EPD"; US$10 million per
  million years × the median species' 6.36 million years (row 10) = 48 (range 0.3 to 18,900 over their "$0.059 to
  $3915 per year of PD saved"; one-off, birds only, cost data from McCarthy).
- **Extinction actually averted.** Greenwald et al. 2019 (PeerJ), https://pmc.ncbi.nlm.nih.gov/articles/pmc6482936:
  the ESA "prevented the extinction of roughly 291 species since passage in 1973"; about 6.5 a year against US$1.26
  billion a year is US$181 million (2016) an extinction averted: 138 (80 at FY2022's US$834,772,899; about 400 with
  regulatory and land costs ×3, a judgment). Bolam et al. 2021 (Conservation Letters),
  https://discovery.ucl.ac.uk/10162407/: "conservation action prevented 21–32 bird and 7–16 mammal extinctions
  since 1993", but "The costs of conservation actions undertaken for each species were not known." Against Waldron
  et al. 2013's "approximately $21.5bn" a year of global spending (PNAS, https://pmc.ncbi.nlm.nih.gov/articles/PMC3718168),
  all of it charged to those extinctions gives 11,700-20,000, a ceiling; 1-10% charged (a judgment) 117-2,000.
  Ward et al. 2025 (PNAS; EurekAlert release only): "$15.6 billion per year for 30 years to prevent extinction for
  99 of Australia's priority species" ≈ 1,070 a species (the hardest cases, and actions help other species too).
- **What was given up.** Tellico Dam: GAO EMD-77-58, https://www.gao.gov/products/emd-77-58, "$13 million to $19
  million would be required to complete it" (1977): 39-57. Congress exempted the dam, so its implied value of the
  snail darter was at most this.
- **Replacing a species.** Colossal Biosciences, https://colossal.com/colossal-biosciences-raises-200-million-series-c/:
  "bringing total funding to $435 million" = 330 healthy years over its few target species (4-10, a judgment, not
  checked): 33-330. Proxies, not the species; no insect programme. A backup of the information is far cheaper:
  Earth BioGenome Project (Lewin et al. 2018) about US$2,900 a genome and Kew's "£2,000" to bank a plant species
  (search snippet only), each 0.002.

### 8-9. Stated willingness to pay

- **Marginal species in a bundle.** Loomis & Ekstrand 1997 (J. Agric. Resource Econ. 22(2)),
  https://ageconsearch.umn.edu/record/30847/files/22020356.pdf: "mean WTP for the MSO and its 4.6 million acres of
  old growth habitat is $40.49" and "WTP is $48.70 for the 62 T&E species which includes the MSO". Each further
  species adds (48.70 − 40.49) ÷ 61 = US$0.135 a household a year (1996), US$0.206 (2016) × 0.5 billion = US$103
  million a year: 78 for one year's payment, 2,030 for good. The only source found that values a species at the
  margin of many; still fails over 8.7 million (US$1.2 million a household a year).
- **One species asked about alone.** Subroy et al. 2019: the current high anchor (US$106 a household for a
  non-charismatic species, × 0.5 billion ÷ 10 = 4,022; the mean US$414 gives 15,709). Other single-species ranges:
  Richardson & Loomis 2009 via Lew 2015, "The values ranged from $12 to $406" (2013 dollars); Pandit et al. 2022
  (preprint): "the higher the number of species in a design, the lower the people's WTP for a species."

### 10. Evolutionary work lost

- **Time to make a species.** Hedges et al. 2015, https://pmc.ncbi.nlm.nih.gov/articles/PMC4379413: "We found
  consistency in time-to-speciation among plants and animals, ∼2 My"; "arthropods ( N = 85, 2.2 Ma, 1.57–3.07 Ma)".
  De Vos et al. 2015 (PubMed 25159086): "typical rates of background extinction may be closer to 0.1 E/MSY" (a
  species lasts about 10 million years); "Median diversification rates were 0.05-0.2 new species per million
  species per year", about 0.4-1.7 new species a year across 8.7 million, so one extinction undoes 0.6-2.3 years of
  the whole biosphere's net species production. Kirchner & Weil 2000 (Nature): diversity recovery "roughly 10
  million years later".
- **Unique history a species carries.** Guo, McTavish & Rosindell 2025 (bioRxiv preprint,
  doi 10.1101/2025.08.12.669825): "The median ED score across all described species of life is 6.36 Myr";
  "Actinopterygii (7.84 Myr), Amphibia (8.33 Myr) and Mammalia (8.21 Myr)"; "The Spermatophyta, Lepidoptera,
  Hymenoptera and Aves clades represent low unique PD for their species richness, all below 7.5 Myr per species".
  Davis, Faurby & Svenning 2018 (PNAS): extinctions "erased over 300 mammal species and, with them, more than 2.5
  billion y of unique evolutionary history" (about 8 million years each).
- **Use.** No source turns years of evolution into money or healthy years, and no study was found of WTP for
  evolutionary distinctiveness (Tucker et al. 2019: "little work exists on … the degree to which humans prefer sets
  of species with high phenotypic diversity or evolutionary history"). It works as a weight: a random species
  carries about 0.3-1 × (best 0.7) the unique history of an assessed vertebrate, far less of a gap than charisma
  makes in stated WTP (US$106 against US$572) or in spending (Mammola et al. 2020: "the total investment per
  species for vertebrates was 468 times higher than for invertebrates"). And since a lost species is not replaced
  for millions of years, counting it as a permanent loss (× 26) is right; without discounting it would be far more.

### 11-13. What a species does for people, and what its loss sets off (not intrinsic)

- **Drugs.** Craft & Simpson 1996 (RFF DP 96-33), https://media.rff.org/documents/RFF-DP-96-33.pdf: "an implied
  social value of the marginal species of about $33,000" (upper bound "about $170,000"): 0.04 (0.2). Simpson, Sedjo
  & Reid 1996 via Costello & Ward (MPRA 26527): "less than $21/ha" in hotspots, about US$9,600 a species: 0.01.
  Rausser & Small 2000 (informed search, best lead only): about 1.1. Mendelsohn & Balick 1995: a new drug is worth
  "$449 million to society" (537 healthy years), at Costello & Ward's "1.2E-5 per species" hit rate 0.006.
- **Crop wild relatives.** Tyack, Dempewolf & Khoury 2020, https://pmc.ncbi.nlm.nih.gov/articles/PMC7601374: "USD
  115 billion (USD 186.3 billion in 2020) per year worldwide"; averaged over 8.7 million species 0.39, much of it
  from genes already banked.
- **Ecosystem function.** Costanza et al. 2014: "$125 trillion/yr" (2007 dollars); diversity-function elasticity
  "b = 0.26, 95% CI: 0.16, 0.37" (O'Connor et al. 2016, Oikos). 0.26 × US$144.7 trillion ÷ 8.7M × 26 ÷ US$1.318M =
  85 (52-121; 330 at elasticity 1); threatened species are rare, so 0.01-0.3 of that (judgment): best ~10. **Already
  counted**: the conservation models' per-hectare ecosystem services measure what the species there provide.
- **Co-extinctions.** Koh et al. 2004 (Science): "6300 affiliate species are "coendangered" with host species
  currently listed as endangered" (about +0.5 a host, host count from a news report). Strona & Bradshaw 2022 (Sci.
  Adv.): "coextinctions increasing the effect of primary extinctions by 184.2%" (× 2.84, local vertebrates, one
  scenario). Dunne et al. 2002: "Removing species with few trophic connections generally has little effect". Best ×
  1.2-1.5 (judgment). Partly counted already: the species-area figure per hectare and Urban's per-degree shares
  count all species at risk, dependents included, and many of the 8.7 million are themselves dependents.
- **Tail risk.** Richardson et al. 2023 (planetary boundaries): "We retain the boundary level of <10 E/MSY",
  current ">100 E/MSY". No per-species expected value found; it is the convex end of ecosystem function and the
  site's Earth-systems tipping counts it (2.28).

### What other evaluators do

No explicit value per species was found from GiveWell, Open Philanthropy (Coefficient Giving), Founders Pledge,
Giving Green, Rethink Priorities, 80,000 Hours, the Happier Lives Institute, Animal Charity Evaluators, Ord,
MacAskill or Karnofsky ("not found", not "confirmed absent"). In practice they leave species' intrinsic value out.

## Effect of the slider on the site (computed 10 December 2026, main branch)

Headline results (our view) at other values of the slider, against the default 400; 36 models move more than 2%
between 0 and 4,000.

| Model | at 1 | at 100 | at 4,000 |
|---|---|---|---|
| Rainforest Foundation US | −34% | −25% | × 4.0 |
| The Nature Conservancy | −28% | −21% | × 3.5 |
| WWF | −24% | −18% | × 3.1 |
| Earthjustice (biodiversity) | −14% | −10% | × 2.2 |
| Cool Earth | −11% | −8% | × 2.0 |
| Coalition for Rainforest Nations | turns negative | turns negative | × 31 |
| Diet models (Lever, GFI, HSUS, Mercy For Animals plant-based) | −7 to −10% | −5 to −7% | × 1.7-1.9 |
| Climate models (through the tonne) | under −1% | under −1% | + 3 to 11% |

## Recommendation (pending the owner's choice; nothing rebuilt)

1. **Default 400 → 100.** The centre of what is actually spent, or would be paid at the margin, to save one
   particular species (rows 5-8: 13 to 400, ESA's 138, Loomis & Ekstrand's 78-2,030), times 0.7 for a random
   species' shorter unique history. Still a strong intrinsic-value stance: 25 times the cost of keeping a species,
   and over all 8.7 million species about 23 years of the rich world's income (0.45 × world GDP forever) where the
   adding-up-consistent figures are 0.1-3. Keeping 400 is defensible only as a deliberately stronger stance.
2. **Range 4-50,000 → 1-5,000.** Low: what the world pays for all species together (rows 1-4) sits at 0.1-3, below
   the current low of 4. High: 50,000 implies about 220 × world GDP a year forever and is above every source; the
   stated single-species anchor (4,000; mean 15,700) is the top of the evidence. The slider itself stays 0 to 1
   million, so any stance can still be set.
3. **Three anchors instead of two** in the slider's note and the method page: what the world pays for all species
   (~1), what is spent to save one listed species (~140), what people say for one species alone (~4,000).
4. **No new facts for use values.** Option value (drugs, crop wild relatives) is under about 1 a species: one line
   in the note. Ecosystem function is already counted per hectare. Co-extinctions (× 1.2-1.5) are partly counted by
   the per-hectare and per-degree shares; not added.

## Addendum, 10 December 2026: evolutionary time and irreversibility

The owner's reply to the recommendation above: a species takes eons to make, a fungus counts as much as an
elephant, and there must be established ways to price irreversible losses. This addendum builds both as anchors.
The recommendation above (lower to 100) is withdrawn pending the owner's choice.

### Evolutionary time as an explicit anchor

A species' unique evolutionary history is about the same whatever it is: median 6.36 million years over all
described species ("The median ED score across all described species of life is 6.36 Myr", Guo, McTavish &
Rosindell 2025, preprint), 8.2 for mammals, below 7.5 for insects and plants; making a new species takes about 2
million years ("∼2 My", Hedges et al. 2015). No source prices a year of evolution, so the conversion is a stated
rate, healthy time of one person per year of the lineage's history:

| One year of a species' unique history counts as … | Healthy years per species (6.36 Myr) | Per 2 Myr to remake one |
|---|---|---|
| 1 healthy minute | 12 | 4 |
| 33 minutes (the current default) | 400 | 126 |
| 1 healthy hour | 726 | 228 |
| 1 healthy day | 17,400 | 5,480 |
| 1 healthy week | 122,000 | 38,300 |
| 1 healthy year | 6.36 million | 2 million |

### Irreversibility: established approaches

None gives a value per species; each multiplies a base value. Bases: the current default as a yearly flow (400 ÷ 26
= 15.4 healthy years a species a year) and the cost of keeping a species (0.15 a year, 3.9 one-off). All
discounting is Σ((1+g)/(1+r))^t, which gives the site's × 26 at r = 4%, g = 0.

| Approach | What it does | Multiplier | On 400 |
|---|---|---|---|
| Quasi-option value (Arrow & Fisher 1974; Henry 1974) | value of keeping the option while learning | × 1.07 / 1.5 / 1.8 | 430 / 600 / 720 |
| Real options (Dixit & Pindyck 1994) | hurdle β/(β−1) before an irreversible act, r = δ = 4%, σ = 10-30% | × 1.4 / 2 / 2.8 | 570 / 800 / 1,100 |
| Krutilla asymmetry: nature's relative price grows g a year | perpetual flow × (1+r)/(r−g) instead of × 26 | g 0.9% × 1.3; 1.5% × 1.6; 1.7% × 1.7; 3% × 4 | 520; 640; 700; 1,600 |
| Declining discount rates (UK 2026; US OMB 2023) | lower rates for far years | × 1.45 (UK); × 2.2 (US) | 580; 880 |
| UK schedule + 1.5% uplift for environmental values | both official together | × 4 (× 2.5 cut at year 125) | 1,600 (1,000) |
| Weitzman, Noah's Ark (1998) | weight by distinctiveness | reallocates, average × 1 | 63 a million years |
| Safe minimum standard (Ciriacy-Wantrup 1952; Bishop 1978) | avoid extinction unless the cost is intolerable | no number | supports at least the cost per extinction averted, ~140-1,070 |

Quasi-option and real-option values overlap and are not stacked (Traeger 2014: "the quasi-option value captures the
value of learning conditional on preservation, whereas the Dixit–Pindyck option value captures the net value of
preservation under learning"). Real options and the relative-price uplift are separate and can be: × 2 × 1.6 =
× 3.2, **about 1,300 on 400**, up to about 1,600-3,200.

Sources (as read by the search; marked where second-hand):
- Freeman & Groom, *Green Book Discount Rate Review* (June 2026), §71,
  https://assets.publishing.service.gov.uk/media/6a43915e7ac6fd9c6a94abbe/Findings_and_Recommendations_-_Green_Book_Discount_Rate_Review.pdf:
  "Issues of irreversibility, such as extinction or lock-in, are better handled by real options approaches than by
  standard discounting techniques." §70: "Non-substitutability, irreversibility and irreplaceability require
  alternative valuation approaches". UK schedule: "3.00% for years 1 to 30 • 2.50% for years 31 to 75 • 2.25% for
  years 76 to 125".
- HM Treasury response (2026),
  https://assets.publishing.service.gov.uk/media/6ae0b3a97cf9b2248904678e/Green_Book_Discount_Rate_Review_2026_-_HM_Treasury_response.pdf:
  environmental values "should increase in line with real income per person"; growth "𝑔 … 1.50%".
- Relative price growth of nature: Baumgärtner et al. 2015, "0.9 ± 0.3 %-points lower"; Drupp et al. 2024 (arXiv
  2308.04400), "around 1.7 percent per year" (wording relayed by the fetch tool); Heckenhahn & Drupp 2024
  (Germany), "more than four percent per year".
- US OMB Circular A-4 appendix (2023), https://www.whitehouse.gov/wp-content/uploads/2023/11/CircularA-4Appendix.pdf:
  "2023 – 2079 2.0%" falling to "2164 – 2172 1.1%" (a 2025 order may have revoked it; not confirmed).
- Quasi-option magnitudes: Schatzki 2003, "option values ranging from 7% to 81% of the expected value of the land
  asset"; Ha-Duong 1998, "about 50% of the opportunity cost"; OECD, "How large is this gain is an empirical
  question." (abstracts via Consensus).
- Real-option multiples: the standard formula, computed (σ = 10%: × 1.42; 20%: × 2.0; 30%: × 2.76); no verbatim
  book quote was fetched.
- Fisher, Krutilla & Cicchetti 1972 (Hells Canyon): preservation benefit needed in the first year "$80,122. This
  sum compares with the sum of $2.9 million", about 1:36 with the relative price rising 4% a year.
- Safe minimum standard: Margolis & Nævdal 2007, "there is no way to determine exactly how high a cost ought to be
  tolerated."
- Weitzman: Metrick & Weitzman 1996, "the role of visceral characteristics is much greater than the role of
  scientific characteristics" (actual US listing practice).

### Taxon-neutral stated value

If a fungus counts as much as an elephant, what people say they would pay for a charismatic species applies to
every species: Subroy et al. 2019's US$572 a household × 0.5 billion ÷ US$37,232 × 0.02825 ÷ 10 = **21,700**
(the mean, US$414: 15,700).

### What moves on the site

The slider barely moves the ranking, because a dollar keeps few species: Rainforest Foundation US's species term
is 0.0053 healthy years per US$1,000 at 400, about one species-equivalent kept per US$75 million.

| Slider | Rainforest Foundation US | Cool Earth | The Nature Conservancy | WWF |
|---|---|---|---|---|
| 400 (now) | #353 of 499 | #351 | #457 | #478 |
| 1,300 | #344 (× 1.8) | #348 (× 1.25) | #446 (× 1.6) | #472 (× 1.5) |
| 20,000 | #291 (× 17) | #312 | #381 | #412 |
| 1 million | #57 | #128 | #302 | #328 |

To tie with the best malaria programme (100 healthy years per US$1,000) a species would have to be worth about 6
million healthy years: one healthy year per year of its unique history.

### Options

1. **About 1,300, made to respond to the discount rate** (recommended): the species value becomes a yearly flow
   (15.4 healthy years a year) × real options (× 2), counted for as long as the species is gone at the shared
   discount rate with nature's relative price rising 1.5% a year (the UK Green Book's uplift). At 4% that is × 3.2
   on 400; a lower discount rate raises it, so the "eons" count through the one slider that already says how much
   the far future counts. Needs a cap where g ≥ r (2 million years, the time to remake a species, or g ≤ r − 0.5%).
   Range 4 to 21,700.
2. **About 20,000: every species as a charismatic one** (taxon-neutral stated value).
3. **About 6 million: a healthy year per year of evolution.** Rainforest charities would rank with the best malaria
   programmes.
4. **Keep 400.**

Adding up, for any of them: all species × 1,300 is about 6 times world GDP a year forever, × 20,000 about 90 times.
Values this high are an intrinsic-value stance, not what anyone would pay for all species.

## Addendum 2, 10 December 2026: approaches that do not go through money

The owner's point: what people pay is one approach, not many. Five further searches built approaches that never
convert dollars. Healthy years per random species; "judgment" marks a stated stance or input. The full reports'
quotes are summarised here; key sources are listed at the end.

| # | Approach | Low | Best | High | Key assumption |
|---|---|---|---|---|---|
| A | One identified person against a species (Woinarski et al. 2024 survey; ESA §7(p), wildfire doctrine) | 5 | 9 | 35 | a snail or shrub extinction scored 0.25 of one person; rules put a life at immediate risk first |
| B | Money-based (all earlier sections) | 0.1 | 400 | 4,000 | what people pay or say they'd pay |
| C | Irreplaceable human works, value per item, no time scaling | 72 | 720 | 1,840 | five works from 16 to 46,000 years old all sit at US$0.1-2.4 billion |
| D | Human jobs and health given up under the ESA (spotted owl 1992; delta smelt) | 160 | 2,800-10,000 | 26,000 | job losses × 0.1-1.5 life-years each (Sullivan & von Wachter 2009) |
| E | All other life together counts as a share of humanity's extinction, as the site counts it (4.2e11 healthy years at 4%) | 480 (1%) | 4,800 (10%) to 48,000 (100%) | 1.2 million (100%, 0.1% discount) | the share is the stance |
| F | Dworkin's "natural investment": value per year of a species' 6.36 million years | 6,400 (0.001 a year) | 17,400 (1 healthy day a year) | 6.4 million (1 healthy year a year) | the rate is the stance |
| G | Moral parliament over theories (welfarist 0; preferences; biocentric/Dworkin; strong intrinsic) | 100 (equal say) | 4,600 (log mean) | 644,000 (expected value) | credences 40/30/20/10%; expected value is set by the strongest view |
| H | Survey trading species against national life expectancy (Pegg et al. 2024, UK pilot) | 67,000 | 940,000 | 1.7 million | "100 saved species" = +1.6 years of life expectancy, × 67 million people |
| I | Work evolution did: embodied energy (emergy, Odum) ÷ a person-year's emergy | 9,700 | 85 million | 3.8e11 | the biosphere's flows split equally over 8.7 million species × 6.36 Myr |
| J | Work evolution did: plant growth over the lineage ÷ a person-year's share | | 34 billion | | 104.9 Pg C a year (Field 1998) |
| K | Work evolution did: computation to re-evolve, in human brain-years | 460 million | 7.3 billion | 2.3e13 | Cotra's evolution anchor ~1e25 FLOP/s, split equally |
| L | Floor: re-synthesising its DNA, if the sequence were known | 5 | 27 | 2,300 | US$0.07-0.15 a base pair |
| M | The lineage's own future: individuals × welfare range × net welfare | 0 under site rules | 2e15 undiscounted (+1%) | | lives that never start count 0 on the site; wild welfare's sign unknown; at 4% only ~25 years count |
| N | Descendant species it would seed | × 1 | × 1 | × 116 (undiscounted, to Earth's end) | any positive discount rate erases them |

Clusters, about a thousand times apart each:
- **A species against one person at risk now: under 35.** Rules and surveys put the identified life first.
- **What people pay: 0.1 to 4,000.**
- **Species against humanity's own value, life expectancy, jobs, moral theory: about 1,000 to 1 million, centre
  about 10,000 to 50,000.** E, F, G (log mean), D and the earlier taxon-neutral stated value (21,700) cluster here.
- **The work evolution did: 10 million to 10 billion person-year equivalents.** Costs of production, not values:
  the work is spent either way. They show the "eons" are not small by any physical measure.

### Revised recommendation (withdraws the earlier ones)

- **Default about 20,000** (17,400 if set exactly at one healthy day per year of evolution). It is where the
  non-money approaches meet: one healthy day of a person's life for each year of a species' unique history (F);
  all other life together about 40% of humanity's extinction as the site counts it (E); a charismatic species'
  stated value applied to every species (21,700); and about twice the spotted owl's accepted cost in jobs (D).
- **Range 480 to 1.2 million**: from all other life at 1% of humanity's loss to all of it equal to humanity's loss
  with the future counted at the discount floor; the survey of life expectancy (H) and the moral parliament's
  expected value (G) sit at the top.
- **Slider to 10 million** (now 1 million), so one healthy year per year of evolution (6.4 million) can be set.
- **The adding-up test changes frame**: from world income to humanity's own value. All species × 20,000 =
  1.7e11 healthy years, about 40% of humanity's extinction loss at the site's defaults.
- Effect at 20,000: conservation models × 6 to × 17 (Rainforest Foundation US #353 → #291 of 499); the diet models about × 5.

Sources (as read by the searches):
- Woinarski, Garnett & Zander 2024 (Conservation Biology), https://doi.org/10.1111/cobi.14230: "respondents
  prioritized protection of 1 human life even if the choice led to extinction of a species."
- TVA v. Hill, 437 U.S. 153 (1978), https://www.law.cornell.edu/supremecourt/text/437/153: "whatever the cost".
- Spotted owl (USA Today, 1992): "costs the Pacific Northwest an estimated 32,100 jobs" against "only 14,990 jobs";
  Sullivan & von Wachter 2009 (QJE): "loss in life expectancy of 1.0–1.5 years for a worker displaced at age forty".
- Delta smelt (Howitt & Michael 2010): "the pumping restrictions alone accounted for 1,500 to 3,000 fewer farm jobs".
- Pegg et al. 2024 (Eur. J. Environ. Public Health), https://doi.org/10.29333/ejeph/15212: "to have the same effect
  as 100 saved species from extinction, life expectancy would have to increase by 1.6 years" (pilot, n = 508).
- Dworkin, Life's Dominion p. 75 (quoted by McMahan): "we tend to treat distinct animal species (though not
  individual animals) as sacred."
- MacAskill, Bykvist & Ord, Moral Uncertainty (2020): "the expected choice-worthiness will be dominated by theories
  according to which most moral situations are incredibly high stakes".
- Campbell et al. 2014 (Frontiers in Energy Research 2:41): "we use the 9.26E+24 semj/y baseline"; Odum 1996 via
  Abel 2023: "Develop new tree species | 7.7×10^20".
- Field et al. 1998 (Science 281:237): "104.9 petagrams of carbon per year"; Krausmann et al. 2013 (PNAS): "14.8
  GtC/y in 2005".
- Cotra 2020: "(~1e16 seconds) * (~1e25 FLOP/s) = ~1e41 FLOP".
- Heritage: Highways England Stonehenge survey, "£1.20 billion… Net Present Values in 2016 prices"; Manero et al.
  2022 on Juukan Gorge, "AUD $135 million in compensation".
- Humanity's loss on the site: facts/moral_weights.json, facts/catastrophe.json (41.0 healthy years a death; 8.14
  billion alive; future 8.35 years a person at 4%, 965 at 0.1%).

## Addendum 3, 10 December 2026: studies that trade species directly against human health (Consensus search)

Searched Consensus (400M papers) for person trade-off, life-for-species and choice studies in lives or health
rather than money. Four studies give a number; healthy years per species extinction.

| Study | Design | Framing respondents saw | Healthy years per species | How derived |
|---|---|---|---|---|
| Woinarski, Garnett & Zander 2024 (Conservation Biology) | best-worst scaling, n > 2,000, Australia | one person's life in a wildfire vs a snail's or plant's extinction | about 9 (5-35) | a species scored about a quarter of one life |
| Subaşı et al. 2024 (Int J LCA), UNEP GLAM weights | choice experiment, n = 3,198, 4 income groups | 19 or 55 days of healthy life lost per person a year vs "12% of terrestrial species at risk of extinction" | about 16,000-38,000 (600 to 800,000 by reading) | weights 0.42 health, 0.31 ecosystems for equal % changes; best reading: both levels persist (health × 26 at 4%), half of species at risk are lost, 12% of 8.7M species |
| Itsubo et al. 2015 (Int J LCA), LIME3 G20 weights | conjoint, n = 6,400, 19 countries | world DALYs a year (7.87e7) vs expected extinctions a year (102 species) | 640,000 (G20); 870,000 (G8); 330,000 (emerging); 178,000 in LIME3's money factors | ratio of preference × reference values in Table 7 |
| Pegg et al. 2024 (Eur J Environ Public Health) | choice experiment pilot, n = 508, UK | UK life expectancy vs 100 endangered species saved or lost | 77,000 (births only) to 1.07 million (whole population); loss framing about twice | "+1.6 years" for 100 species saved |

Quotes:
- Woinarski et al. 2024, https://doi.org/10.1111/cobi.14230: "Survey respondents overwhelmingly prioritized a
  single human life (best-worst score of 6647 …), even if that choice resulted in extinction of other species";
  "preventing the extinction of a snail (score -329) and a plant species (-226)".
- Subaşı et al. 2024, https://doi.org/10.1007/s11367-024-02330-w: "the weights from the econometric approach are
  0.42, 0.31, and 0.26 for human health, ecosystem quality, and natural resources and ecosystem services";
  "corresponding to 19days and 55days of healthy life lost per person per year"; "For EQ AoP, the NV was expressed
  as 12% of terrestrial species at risk of extinction." Health weight 0.45 at 55 days, 0.40 at 19 days: almost
  no response to a threefold change in health loss (insensitivity to scope).
- Itsubo et al. 2015, https://doi.org/10.1007/s11367-015-0881-z, Table 7: G20 β × RV "-4.6E+09" for "7.87E+7 DALY"
  and "-3.8E+09" for "1.02E+2 EINES" (expected increase in number of extinct species): (3.8e9 ÷ 102) ÷ (4.6e9 ÷
  7.87e7) = 640,000 DALY per species. Weights "0.34" health and "0.29" biodiversity (G20). LIME3 money factors via
  Arendt et al. 2020 (Sustainability 12:10493): "23,000 USD 2013 / DALY" and "4,100,000,000 USD 2013 / EINES".
- Pegg et al. 2024, https://doi.org/10.29333/ejeph/15212: "In order to have the same effect as 100 species lost
  to extinction, life expectancy would have to decrease by 2.9 years, whereas to have the same effect as 100 saved
  species from extinction, life expectancy would have to increase by 1.6 years"; the authors: "it is not suggested
  that the values presented in the paper be used to inform policies."
- Not convertible but relevant: Klebl et al. 2024 (Br J Soc Psychol, n = 796 + 12,000), people "were willing to
  sacrifice a large number of these entities to prevent a loss in diversity"; Frank & Sudarshan 2024 (AER), one
  keystone's functional extinction (India's vultures) "increased human mortality by over 4 percent … $69.4
  billion per year" (a use value, the tail the per-hectare services do not count).

**Reading.** The per-species value falls as the number of species in the question rises: about 100 species
(Pegg, LIME) give 10^5-10^6; "12% of all species" (GLAM) gives about 2-4 × 10^4; one species against one named
person gives under 35. The site's unit is a share of all species times the pool, which is GLAM's framing, so GLAM
fits best; LIME and Pegg set the upper range. The default of about 20,000 stands, with the high end of the range
at about 1 million.
