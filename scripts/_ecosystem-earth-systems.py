#!/usr/bin/env python3
"""Rule change 2026-12-08 (issue #37): ecosystem breakdown per intact hectare, and Earth-systems tipping.

The shared, mechanical part (docs/normalization.md 2.5, 2.19, 2.28):
  1. facts/ecosystem.json and facts/earth_systems.json, two tipping facts in facts/climate.json;
  2. two sliders ($climate_catastrophe_chance, $species_existence_value) and the group "Nature" in
     assumptions/default.json (round 2, scripts/_species-intrinsic-value.py, sets the species slider's default
     and removed $eco_catastrophe_chance and the global-catastrophe term X);
  3. the factor (1 + @climate.tipping_feedback_vs_heat_deaths) on the heat part of the tco2e conversion, in
     the unit and in every model row that carries a copy of it (a bridge must match the unit's conversion).
The model edits (the conservation family's branch, SilverLining's tail channels) are in the same commit.
Idempotent: a second run changes nothing.  Run: python3 scripts/_ecosystem-earth-systems.py
"""
import glob, json, os

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
D = "2026-12-08"

def load(p):
    with open(os.path.join(ROOT, p)) as fh: return json.load(fh)

def dump(p, o):
    with open(os.path.join(ROOT, p), "w") as fh:
        json.dump(o, fh, indent=2, ensure_ascii=False); fh.write("\n")

def fact(id, domain, label, unit, fmt, value, kind, source, explainer):
    source = dict(source); source.setdefault("retrieved", D)
    return {"id": id, "domain": domain, "label": label, "unit": unit, "format": fmt, "value": value, "kind": kind, "source": source, "explainer": explainer}

def rng(low, best, high): return {"low": low, "best": best, "high": high}

GLOBIO = {"title": "Schipper et al., GLOBIO 4 technical documentation (PBL Netherlands Environmental Assessment Agency, 2023), Table 3.1: mean species abundance by land-use type",
          "url": "https://www.globio.info/wp-content/uploads/2023/03/GlobioWeb_technical_documentation_20230219.pdf", "page": "Table 3.1"}
SCHIPPER = {"title": "Schipper et al., Projecting terrestrial biodiversity intactness with GLOBIO 4 (Global Change Biology 26:760, 2020)", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7028079/"}
SMITH = {"title": "Smith, Singh, Mozaffarian & Myers, Effects of decreases of animal pollinators on human nutrition and global health: a modelling analysis (The Lancet 386:1964, 2015)",
         "url": "https://pubmed.ncbi.nlm.nih.gov/26188748/", "page": "Findings (abstract)"}
UK = {"title": "UK Government, National security assessment on global biodiversity loss, ecosystem collapse and national security (2026)",
      "url": "https://www.gov.uk/government/publications/nature-security-assessment-on-global-biodiversity-loss-ecosystem-collapse-and-national-security/national-security-assessment-on-global-ecosystems-accessible-version"}
WB = {"title": "World Bank, The Economic Case for Nature (Johnson et al., 2021): press release of 1 July 2021",
      "url": "https://www.worldbank.org/en/news/press-release/2021/07/01/protecting-nature-could-avert-global-economic-losses-of-usd2-7-trillion-per-year"}
WB_REPORT = {"title": "Johnson, Ruta, Baldos, Cervigni, Chonabayashi, Corong, Gavryliuk, Gerber, Hertel, Nootenboom & Polasky, The Economic Case for Nature: A Global Earth-Economy Model to Assess Development Policy Pathways (World Bank, 2021)",
             "url": "https://openknowledge.worldbank.org/entities/publication/fcc11682-c752-51c4-a59f-0ab5cd40dc6f"}
LAPOLA = {"title": "Lapola et al., Limiting the high impacts of Amazon forest dieback with no-regrets science and policy action (PNAS 115:11671, 2018)", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6243258/"}
LOVEJOY19 = {"title": "Lovejoy & Nobre, Amazon tipping point: Last chance for action (Science Advances 5:eaba2949, 2019)", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6989302/"}
ORD = {"title": "Ord, The Precipice (2020), Table 6.1: existential risk in the next 100 years", "url": "https://theprecipice.com/",
       "page": "Table 6.1", "note": "Read through secondary summaries of the table (the book itself was not opened at build): climate change about 1 in 1,000, other environmental damage about 1 in 1,000."}
RP = {"title": "Rethink Priorities, Earth systems risks and the case for funding stabilization research (2026), with its BOTEC spreadsheet",
      "url": "https://rethinkpriorities.org/wp-content/uploads/2026/10/Publication-Version-Earth-Systems-Stabilization.pdf"}
RP_SHEET = "https://docs.google.com/spreadsheets/d/1AisSPw6f1aqHxw8i-tKLD68M6I64_AoTOXizTwcaS4o/"
AR6 = {"title": "IPCC AR6 Working Group I (2021), Summary for Policymakers", "url": "https://www.ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_SPM.pdf"}
DIETZ = {"title": "Dietz, Rising, Stoerk & Wagner, Economic impacts of tipping points in the climate system (PNAS 118:e2103081118, 2021)", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8403967"}
OURS = "charityevals' judgment (docs/normalization.md 2.28)"

ECOSYSTEM = {"id": "ecosystem", "label": "Ecosystem breakdown: what an intact hectare kept is worth beyond its carbon and its disease risk", "rows": [
    fact("intactness_lost_intensive", "share", "Intactness lost when natural land becomes intensive cropland or pasture", "share", "percent", rng(0.599, 0.725, 0.851), "estimate",
         {**GLOBIO, "note": "Mean species abundance (MSA) left: cropland, intensive use and pasture, intensive: 0.401 for birds and mammals, 0.149 for plants. Lost: 1 minus the average of the two, 0.725; the range is the two groups' own values."},
         "The share of a hectare's original wildlife that is gone once it is converted, on the GLOBIO model's scale of mean species abundance (1 = untouched, 0 = every original species gone). It turns hectares kept from conversion into intact hectares kept, the unit every ecosystem-breakdown row counts in. For forest cleared for crops, soy or cattle."),
    fact("intactness_lost_extensive", "share", "Intactness lost when natural land becomes low-intensity farmland or rangeland", "share", "percent", rng(0.498, 0.668, 0.838), "estimate",
         {**GLOBIO, "note": "MSA left: cropland, minimal use, and extensive rangelands: 0.502 for birds and mammals, 0.162 for plants. Lost: 1 minus their average, 0.668."},
         "As intactness_lost_intensive, for land that becomes smallholder plots or grazed rangeland."),
    fact("intactness_lost_plantation", "share", "Intactness lost when natural forest becomes a logged or planted forest", "share", "percent", rng(0.411, 0.576, 0.741), "estimate",
         {**GLOBIO, "note": "MSA left: forestry (plantation and clear-cut harvesting): 0.589 for birds and mammals, 0.259 for plants. Lost: 1 minus their average, 0.576."},
         "As intactness_lost_intensive, for old forest that is clear-cut and regrown or replaced by a plantation."),
    fact("intact_ha_remaining", "positive", "Intact hectares left on Earth's ice-free land", "ha", "integer", 7.28e9, "estimate",
         {**SCHIPPER, "quote": "We estimated a global area‐weighted mean MSA of 0.56 for 2015.", "note": "0.56 × 13.0 billion hectares of ice-free land (IPCC Special Report on Climate Change and Land, 2019, Summary for Policymakers, Figure SPM.1: global ice-free land surface 130 million km², https://www.ipcc.ch/srccl/chapter/summary-for-policymakers/)."},
         "The world's remaining wildlife intactness, counted as fully intact hectares: the land's average intactness (0.56) times its ice-free area. The services nature gives today (pollination) are spread over these hectares to value one of them."),
    fact("intact_ha_lost_by_2050", "positive", "Intact hectares the world is set to lose by 2050", "ha", "integer", rng(0.26e9, 0.7e9, 0.78e9), "estimate",
         {**SCHIPPER, "quote": "losses of 0.02–0.06 in global mean MSA are equivalent to roughly 2.5–8 million km 2 of pristine habitat (i.e. MSA = 1) being converted to habitat where all the original species are extirpated", "note": "Declines by 2050: 0.02 (sustainability), 0.06 (regional rivalry), 0.05 (fossil-fuelled development), × 13.0 billion ha of ice-free land: 0.26, 0.78 and 0.65 billion ha. Best: between the two higher-pressure scenarios."},
         "The hectares whose loss a collapse of ecosystem services by 2050 would follow from: the chance of that collapse is spread evenly over them, so each intact hectare kept takes one share of it."),
    fact("pollination_dalys_per_year_if_lost", "positive", "Healthy years lost a year if all animal pollination were lost", "DALYs / year", "integer", rng(25.8e6, 27.0e6, 29.1e6), "estimate",
         {**SMITH, "note": "Full loss of pollinators: 1.42 million (1.38-1.48) more deaths a year from non-communicable and malnutrition-related disease and 27.0 million (25.8-29.1) more DALYs; a 50% loss: 700,000 deaths and 13.2 million DALYs. Checked in the abstract and in the Lancet's commentary (Daily & Karp 2015); the full paper returned 403."},
         "The one sourced health service of wild nature at world scale: without pollinators people eat less fruit, vegetables, nuts and seeds. Spread over the world's intact hectares it values the service one hectare gives (the row eco_service_dalys_per_intact_ha). Counted here only, never in the collapse of services below."),
    fact("pollination_weight_remote_forest", "positive", "Pollination a remote forest hectare gives, relative to an average intact hectare", "ratio", "number", rng(0.1, 0.3, 1), "judgment",
         {"title": OURS, "note": "No source. Wild pollinators forage within a few kilometres of their nests, so habitat far from fields serves few crops; habitat inside farmland serves many (a weight up to 3)."},
         "Pollination reaches crops near the habitat. A hectare deep in a rainforest serves fewer fields than the average intact hectare: 0.3, from 0.1 to the average. A model whose hectares lie in farmland sets its own higher weight; one that already counts a measured local service sets 0."),
    fact("harm_years_counted", "positive", "Years of lost services counted once an ecosystem is gone", "years", "number", rng(10, 30, 100), "judgment",
         {"title": OURS, "note": "30 years: the horizon Lapola et al. (2018) count Amazon dieback damage over; forests take decades to centuries to regain their species."},
         "A hectare converted stops giving its services for as long as it stays converted. 30 years are counted, discounted at the shared rate (about 18 years at 4%), the horizon of the Amazon dieback study; 10 if the land recovers or substitutes are found, 100 if it never does."),
    fact("partial_collapse_chance_by_2050", "share", "Chance that some ecosystem services collapse worldwide by 2050", "share", "percent", rng(0.02, 0.10, 0.45), "judgment",
         {**UK, "title": OURS + ", anchored on the " + UK["title"], "page": "Key judgements; How we explain uncertainty in this assessment", "quote": "There is a realistic possibility that some ecosystems (such as coral reefs in South East Asia and boreal forests) start to collapse from 2030, and others (rainforests and mangroves) start to collapse from 2050. (Low confidence)", "note": "Read on the accessible version (updated 2 February 2026), fetched 8 December 2026. Its yardstick: 'realistic possibility: approximately 40% to just under 50%'. The chance is for single ecosystems starting to collapse, not for services failing worldwide together; 10% is ours, below that band, whose middle is the top of the range. Two simplifications, both counting a land hectare's share high by a factor no source gives: the World Bank's scenario includes sea fisheries and native timber as well as land services, and part of the loss of intactness to 2050 (intact_ha_lost_by_2050) is driven by warming, yet the whole chance is spread over the land hectares set to be lost."},
         "How likely the World Bank's scenario is (wild pollination, sea fisheries and native-forest timber failing together). Nobody publishes this chance: 10% is our judgment, from 2% to the UK assessment's 'realistic possibility' for single ecosystems. It is spread over land hectares only, although the scenario includes sea fisheries and part of the land lost by 2050 is lost to warming: a stated simplification that counts a land hectare's share high."),
    fact("partial_collapse_gdp_loss_share", "share", "World income lost a year if those services collapse", "share", "percent", rng(0.012, 0.023, 0.04), "estimate",
         {**WB_REPORT, "page": "Executive summary, p. xi; section 4.3, p. 47", "quote": "global real GDP in 2030 contracts by $2.7 trillion (-2.3 percent annually by 2030, mostly in low-income countries), compared with the baseline scenario", "note": "The report's PDF from the World Bank's Open Knowledge Repository, fetched 8 December 2026. Section 4.3: 'As a result of the collapse of wild pollinators, marine fisheries, and timber provision from tropical forests, global GDP in 2030 declines by 2.3 percent (-$2.7 trillion)'. The regional losses (Sub-Saharan Africa 9.7%, South Asia 6.5%) are from the press release of 1 July 2021 (" + WB["url"] + "). The range is ours: half to nearly double."},
         "The World Bank's model of the world economy without wild pollination, sea fisheries and native-forest timber: 2.3% of world income a year. Valued as that share of a year's income for everyone alive (income losses spread thinly, docs/normalization.md 2.26), so it comes to a few million healthy years a year: income counts for little next to deaths on this site. Pollination's health loss is not in it (the World Bank counts crop income only); that is the service row's."),
    fact("partial_collapse_delay_years", "positive", "Years until such a collapse, if it comes", "years", "number", rng(5, 15, 24), "judgment",
         {"title": OURS, "note": "Between 2030 (the World Bank scenario's year) and 2050."},
         "The wait the collapse's harm is discounted over."),
    fact("amazon_threshold_width_ha", "positive", "Amazon: hectares of forest between today's loss and the far end of the tipping threshold's range", "ha", "integer", rng(20e6, 80e6, 143e6), "judgment",
         {**LOVEJOY19, "quote": "17% across the entire Amazon basin and approaching 20% in the Brazilian Amazon", "note": "Lovejoy & Nobre (Science Advances, 2018, https://pmc.ncbi.nlm.nih.gov/articles/PMC5821491/) put the tipping point 'at 20-25% deforestation' (an earlier model: about 40%). On about 700 million ha of original forest (RAISG: 82% of the 847 million ha Amazon region was forest in 1985), 3 points are about 20 million ha, 8 points about 56 million and 23 points (to 40%) about 160 million. 80 million is our reading between the last two."},
         "Where the Amazon tips into dieback is not known: somewhere between a little more loss and a lot. The chance that one more hectare cleared is the one that tips it is 1 in the hectares across that range. Our reading of the published thresholds, so a judgment."),
    fact("amazon_land_use_share_of_tipping", "share", "Amazon: share of the tipping risk that forest clearing drives", "share", "percent", rng(0.2, 0.5, 0.8), "judgment",
         {"title": OURS + ", anchored on Flores et al., Critical transitions in the Amazon forest system (Nature 626:555, 2024)", "url": "https://doi.org/10.1038/s41586-023-06970-0", "quote": "by 2050, 10% to 47% of Amazonian forests will be exposed to compounding disturbances"},
         "Dieback is driven by clearing and by warming and drought together. Half the risk is counted per hectare cleared; the climate-driven half is not counted per tonne (the Amazon adds 0.1% to a tonne's damage in Dietz et al. 2021, a stated exclusion). Our judgment."),
    fact("amazon_dieback_damage_usd_per_year", "positive", "Amazon: yearly damage of a dieback (2015 dollars)", "$ / year", "integer", rng(62e9, 100e9, 160e9), "estimate",
         {**LAPOLA, "quote": "arising primarily from changes in the provision of ecosystem services", "note": "Net present value over 30 years: $957 billion (moderate dieback, 5% discount rate) to $3,589 billion (extreme, 2%). Annualised over the 30 years at each estimate's own rate: about $62 billion and $160 billion a year; best about the middle. Includes the carbon lost at $5-20 a tonne, which the paper does not separate; deaths are not estimated (none counted)."},
         "What the people of the region lose a year if the forest dies back: rain for farms and dams, fisheries, timber, fire damage. Undiscounted here, so the site's own discount rate applies. No study gives deaths from a dieback, so none are counted: the number most worth finding."),
    fact("amazon_dieback_damage_years", "positive", "Amazon: years of dieback damage counted", "years", "number", 30, "observed",
         {**LAPOLA, "page": "Results: damages over a 30-year period after the tipping point"}, "The study's horizon."),
    fact("amazon_dieback_delay_years", "positive", "Amazon: years until a dieback, if it comes", "years", "number", rng(10, 25, 50), "judgment",
         {"title": OURS, "url": "https://doi.org/10.1038/s41586-023-06970-0", "page": "Flores et al. 2024: compounding disturbances by 2050"},
         "The wait the dieback's harm is discounted over: about mid-century."),
    fact("amazon_share_of_tropical_forest", "share", "Share of tropical forest work that falls in the Amazon basin, where a charity reports no places", "share", "percent", rng(0.1, 0.3, 0.6), "judgment",
         {"title": OURS, "note": "About the Amazon's share of the world's tropical forest: roughly 550-600 million ha of some 1.8 billion (orders of magnitude from RAISG and FAO's Forest Resources Assessment, not re-opened at build). A charity's own split replaces it."},
         "For policy and landscape work on tropical forest that reports no hectares by place: the share assumed to lie in the Amazon, the one biome whose tipping risk is counted. 30%, from 10% to 60%."),
    fact("brazil_gdp_per_person_usd_2015", "positive", "Brazil: income per person in 2015 (current dollars)", "$", "number", 8936.2, "observed",
         {"title": "World Bank, World Development Indicators: GDP per capita, current US$ (NY.GDP.PCAP.CD), Brazil, 2015", "url": "https://api.worldbank.org/v2/country/BRA/indicator/NY.GDP.PCAP.CD?format=json&date=2015", "page": "Brazil, 2015: 8,936.2"},
         "Turns the dieback's dollar damage (2015 dollars) into years of income lost: damage ÷ income per person is the number of people whose whole year's income it equals, the site's rule for income losses spread over a country (docs/normalization.md 2.26)."),
    fact("fragility_marginal_vs_average", "positive", "Harm of the next intact hectare lost, relative to the average hectare lost so far", "ratio", "number", rng(0.9, 1, 1.1), "judgment",
         {"title": OURS + ", on the concave curves of Liang et al., Positive biodiversity-productivity relationship predominant in global forests (Science 354:aaf8957, 2016), with Hooper et al. (Nature 486:105, 2012) and Tilman, Reich & Knops (Nature 441:629, 2006)", "url": "https://doi.org/10.1126/science.aaf8957",
          "page": "the fitted power law, exponent about 0.26", "note": "1 since the audit of 8 December 2026 (it was 1.4). The two terms it multiplies already spread their chance over the hectares still to be lost: a collapse of services over the intact hectares to be lost by 2050 (intact_ha_lost_by_2050), Amazon dieback over the hectares across the threshold's range. So the multiplier that matters compares the next hectare with the average of those forward hectares, not with the average since an untouched world. On a power law with exponent 0.26, the slope at today's global intactness of 0.56 (Schipper et al. 2020) over the average slope from 0.56 down to 0.51, where the loss to 2050 takes it, is 0.97; a log curve gives about the same. The first build's 1.4 (1.26 power law, 1.36 log curve, up to 1.79 saturating) compared the slope at 0.56 with the average slope since 1.0, which would apply only if the chances were spread over all loss since then. The papers were not re-read; the arithmetic is the project's. Kept as a row at 1 so the structure stays visible and a reader can see where a different reading would enter. A chance that ecological breakdown ends humanity's future was a third term until the owner dropped it (8 December 2026, round 2): nature counts for its own sake through $species_existence_value, not as an existential risk."},
         "How much more harm the next intact hectare lost does than the average of the hectares the breakdown terms (a collapse of services, Amazon dieback) spread their chance over. Those terms already look forward over the hectares still to be lost, and over that stretch the curve is nearly straight, so 1: no extra weight. Never on the measured pollination service. Our judgment."),
]}

EARTH = {"id": "earth_systems", "label": "Earth systems: tipping points whose deaths a tonne's heat deaths leave out", "rows": [
    fact("amoc_collapse_by_2100", "share", "Chance the Atlantic overturning circulation (AMOC) collapses by 2100", "share", "percent", rng(0.03, 0.10, 0.40), "judgment",
         {**AR6, "title": OURS + ", anchored on " + AR6["title"] + ", C.3.4", "page": "C.3.4", "quote": "There is medium confidence that there will not be an abrupt collapse before 2100.", "note": "Rethink Priorities (2026) uses 15% (5-40%). 10% sits between AR6's reading and Rethink's; the top covers later early-warning studies (Ditlevsen & Ditlevsen 2023; van Westen et al. 2024)."},
         "The current that carries heat north in the Atlantic. If it stops, Europe cools and the tropical rain belt shifts south, weakening the African and Asian monsoons. 10% this century is our reading of the IPCC and later studies."),
    fact("amoc_deaths_if_collapse", "positive", "Deaths if the AMOC collapses (to 2100)", "deaths", "integer", rng(1.7e6, 17.1e6, 98e6), "estimate",
         {**RP, "page": "AMOC collapse BOTEC; spreadsheet " + RP_SHEET, "note": "Rethink's inputs: 3.5 billion people in monsoon regions × 13% pushed into food insecurity × 8 deaths per 1,000 a year × 23% excess mortality × 20 years = 16.7 million, plus 0.37 million in Europe. Several rates are marked 'Guess' or 'Assumption' in the sheet. Only the deaths are used, never Rethink's dollar values."},
         "Rethink Priorities' count, mostly famine deaths where the monsoon fails. Rough: the range spans 60 times."),
    fact("slr_displacement_deaths_per_m", "positive", "Deaths among people displaced per metre of sea-level rise (to 2100)", "deaths / m", "integer", rng(0.35e6, 2.9e6, 19e6), "estimate",
         {**RP, "page": "Sea level rise BOTEC; spreadsheet " + RP_SHEET, "quote": "Kulp and Strauss (2019) estimate that 230 million people currently live on land below one meter above high tide.", "note": "Rethink's scenario: 4.35 million deaths at 1.5 m (0.345 million at 1 m in its low case, 37.6 million at 2 m in its high), so 2.9 million per metre (0.35-19 million): 230 million exposed per metre × 75% in poorer countries × 30% displaced × 8 per 1,000 × 45% excess mortality × 15 years. Kulp & Strauss was not opened."},
         "People forced from flooded coasts die at higher rates. Per metre of rise, so a model counts only the rise its work prevents. Property lost to the sea is not here: it is in the tonne's damage beyond deaths."),
    fact("slr_m_per_c_by_2100", "positive", "Sea-level rise by 2100 per degree of warming", "m / °C", "number", rng(0.05, 0.13, 0.3), "estimate",
         {**AR6, "page": "B.5.3", "quote": "0.32–0.62 m under the low GHG emissions scenario (SSP1-2.6); 0.44–0.76 m under the intermediate GHG emissions scenario (SSP2-4.5); and 0.63–1.01 m under the very high GHG emissions scenario (SSP5-8.5)", "note": "Midpoints 0.47, 0.60 and 0.82 m at about 1.8, 2.7 and 4.4°C of warming by 2081-2100 (SPM Table SPM.1): 0.13-0.14 m per °C. The top allows for the ice sheets' deep tail."},
         "How much less the sea rises this century per degree less warming, from the IPCC's scenarios."),
    fact("tail_death_delay_years", "positive", "Years until the deaths of a tipping event", "years", "number", rng(40, 60, 90), "judgment",
         {"title": OURS, "note": "The same wait as a tonne's heat deaths ($climate_heat_death_delay, 60 years at the default). A fact of its own, not the slider: a model's own row may not read a cross-cause rate such as $climate_heat_death_delay (docs/normalization.md INV-2b; INV-10 checks that a model's healthy-year and income parts don't move with it), so moving that slider leaves this wait at 60."},
         "Tipping events come late in the century; their deaths are discounted over this wait."),
    fact("tail_deaths_population_age_weight", "share", "Tipping-event deaths: weight on the ages of the whole population (the rest on the ages of heat deaths)", "share", "percent", rng(0, 0.3, 1), "judgment",
         {"title": OURS, "note": "No age split of famine or displacement deaths by region was found."},
         "Famine and displacement kill more of the young than heat does, less than a disaster that strikes all ages alike. Each death is valued between a heat death's ages and the population's: 30% of the way."),
    fact("srm_amoc_collapse_cut", "share", "Share of the AMOC collapse chance that cooling the planet with reflective particles would remove", "share", "percent", rng(0.1, 0.4, 0.8), "judgment",
         {"title": OURS, "note": "Models disagree: reported to vary by model version (Li et al. 2023) and by the latitude of injection (Bednarz et al. 2025); both seen only in search summaries, not opened."},
         "Cooling slows the AMOC's weakening in most model runs, by how much is unsettled."),
    fact("warming_by_2100_c", "positive", "Warming expected by the end of the century, above pre-industrial", "°C", "number", rng(2.1, 2.7, 3.5), "estimate",
         {**AR6, "page": "Table SPM.1", "note": "Global surface temperature in 2081-2100 relative to 1850-1900 under the intermediate scenario (SSP2-4.5): best estimate 2.7°C, very likely range 2.1-3.5°C."},
         "The warming a cooling of the planet is set against: a model of research on such cooling takes the share of this warming its cooling would remove as the share of the climate-catastrophe chance it removes, so that share follows from the model's own cooling and is no separate judgment."),
]}

TIPPING = [
    fact("tipping_feedback_vs_heat_deaths", "share", "Deaths from tipping-point feedbacks the heat deaths leave out, as a share of a tonne's heat deaths", "share", "percent", rng(0, 0.10, 0.25), "estimate",
         {**DIETZ, "page": "Results: change in the social cost of carbon by tipping point", "note": "All eight tipping points raise the social cost of carbon by 24.5% (median 18.8%): methane hydrates +13.1%, permafrost carbon +8.4%, West Antarctica +2.9%, Greenland +1.8%, monsoon +1.3%, Amazon +0.1%, AMOC −1.4%, surface albedo −1.7%. Counted: permafrost (8.4%), which the climate model behind the heat deaths (FaIR) captures only in part, plus about 1.6% for AMOC and sea-level deaths per tonne (climate.tipping_tail_deaths_vs_heat_deaths): 8.4% + 1.6% = 10%. Hydrates are contested (the US EPA's 2023 report leaves them out) and enter only at the top of the range. Albedo, sea ice and the AMOC's effect on temperature are already in the models FaIR is fitted to."},
         "A warmer world sets off feedbacks the heat-death count behind 'Deaths caused by one more tonne of CO₂' leaves out: thawing permafrost releases more carbon, and tipping events (a failed monsoon, flooded coasts) kill in ways heat does not. Every tonne's heat deaths are raised by this share, 10%. An empirical question, so a fact with a range, not a slider."),
    fact("tipping_tail_deaths_vs_heat_deaths", "share", "Of that, AMOC and sea-level deaths per tonne, as a share of a tonne's heat deaths", "share", "percent", rng(0.005, 0.016, 0.05), "estimate",
         {**RP, "title": "charityevals' arithmetic on " + RP["title"] + ", with facts/earth_systems.json", "page": "AMOC and sea-level BOTECs", "note": "From the site's own facts: an AMOC collapse chance of 10% by 2100 (earth_systems.amoc_collapse_by_2100), of which 0.6°C of cooling removes 40% (earth_systems.srm_amoc_collapse_cut), is 0.10 × 0.40 ÷ 0.6 = 6.7 points of chance per °C; × 17.1 million deaths (amoc_deaths_if_collapse) × 4.5e-13 °C per tonne (climate.tcre_c_per_tco2) = 5.1e-7 deaths a tonne. Sea level: 0.13 m per °C × 2.9 million deaths per metre × 4.5e-13 = 1.7e-7. Together 6.8e-7, 1.6% of the 4.33e-5 heat deaths a tonne ($deaths_per_tco2e 1.9e-4 × $climate_heat_share 0.228). Round 1 typed about 8 points per °C, with no source, and 2% (audit of 8 December 2026)."},
         "The part of tipping_feedback_vs_heat_deaths that is tipping-event deaths. A model that counts those deaths in channels of its own (work that changes their chance directly, like research on cooling the planet) takes this share back out of its tonnes, so they are counted once."),
]

def facts():
    dump("facts/ecosystem.json", ECOSYSTEM)
    dump("facts/earth_systems.json", EARTH)
    c = load("facts/climate.json")
    new = {r["id"]: r for r in TIPPING}
    c["rows"] = [new.pop(r["id"], r) for r in c["rows"]] + list(new.values())
    dump("facts/climate.json", c)

SLIDERS = [
    {"id": "climate_catastrophe_chance", "section": "catastrophic-risk", "label": "Chance climate breakdown ends humanity's future by 2100",
     "technical": "Probability that climate change causes extinction or a similarly permanent loss of the future by 2100, read by models of work that could change that chance directly (research on cooling the planet); catastrophes the world survives are the Earth-systems tail channels (@earth_systems), not a ratio of this",
     "format": "percent", "value": {"low": 0.0001, "best": 0.001, "high": 0.03}, "slider": {"low": 0.0001, "high": 0.03, "zero": True}, "kind": "judgment",
     "source": dict(ORD, retrieved=D),
     "explainer": "How likely you think it is that climate change itself ends humanity's future this century, through warming far beyond the central forecasts. It decides how much a way to cool the planet in an emergency is worth beyond the deaths it would avert.\n\nThe default, 0.1%, is Toby Ord's estimate in The Precipice (2020). No forecasting tournament has asked this question. A tonne of CO₂ kept out of the air does not read this: one tonne changes the chance too little to count. Climate disasters the world survives (a failed monsoon, flooded coasts) are counted as deaths, not here."},
    {"id": "species_existence_value", "section": "nature", "label": "A species kept from extinction counts as … years of healthy life",
     "technical": "Years of healthy life per species-equivalent kept from extinction, beyond anything the species does for people; read by the conservation models' row existence_dalys (species_kept × this)",
     "format": "number", "unit": "years of healthy life", "value": {"low": 0, "best": 0, "high": 0}, "slider": {"low": 1, "high": 1000000, "zero": True}, "kind": "judgment",
     "explainer": "Whether a species is worth keeping for its own sake, apart from what it does for people (pollination, food, medicine, the joy of seeing it: those are counted as people's welfare where they are measured). A value judgment with no agreed figure.\n\nThe default is 0: none counted, like every good on this site nobody can measure. For scale: what people say they would pay to keep single species comes to very roughly 100 to 50,000 years of healthy life per species at this site's value of income, and that is people's welfare, not the species' own. Few models count species kept yet, so for most this changes nothing."},
]
GROUP = {"id": "nature", "title": "Nature", "explainer": "What wild nature counts for apart from what it does for people."}
OLD = "$deaths_per_tco2e * $climate_heat_share * ((1 - methane_share)"
NEW = "$deaths_per_tco2e * $climate_heat_share * (1 + @climate.tipping_feedback_vs_heat_deaths) * ((1 - methane_share)"
OLD_EX = "every tonne avoids its heat deaths, discounted over the years until they come;"
NEW_EX = "every tonne avoids its heat deaths, raised by the deaths from tipping-point feedbacks that count leaves out (thawing permafrost, a failed monsoon, flooded coasts; facts: climate.tipping_feedback_vs_heat_deaths) and discounted over the years until they come;"

def assumptions():
    a = load("assumptions/default.json")
    if not any(g["id"] == "nature" for g in a["groups"]):
        i = next(i for i, g in enumerate(a["groups"]) if g["id"] == "catastrophic-risk")
        a["groups"].insert(i + 1, GROUP)
        g = a["groups"][i]
        g["explainer"] = "How likely each catastrophe is to end humanity's future by 2100."
    ids = [r["id"] for r in a["rows"]]
    at = ids.index("nuclear_catastrophe_chance") + 1
    for s in SLIDERS:
        if s["id"] not in ids: a["rows"].insert(at, s); at += 1
    u = a["units"]["tco2e"]
    u["to_common"] = u["to_common"].replace(OLD, NEW)
    u["explainer"] = u["explainer"].replace(OLD_EX, NEW_EX)
    dump("assumptions/default.json", a)

def bridges():
    n = 0
    for p in sorted(glob.glob(os.path.join(ROOT, "models", "**", "*.json"), recursive=True)):
        s = open(p).read()
        if OLD in s:
            open(p, "w").write(s.replace(OLD, NEW)); n += 1
    print("bridge rows updated in", n, "models")

if __name__ == "__main__":
    facts(); assumptions(); bridges()
