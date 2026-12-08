#!/usr/bin/env python3
"""Rule change 2026-12-08, round 2 (issue #37): a species kept from extinction, for its own sake.

Runs after scripts/_ecosystem-earth-systems.py (which now writes the ecosystem and Earth-systems facts without
the global-catastrophe term X).  docs/normalization.md 2.28:
  1. facts/nature.json: the species pool, extinction risk per degree, species lost per hectare converted and per
     kg of meat, and the figures behind the slider's default;
  2. assumptions/default.json: the slider $eco_catastrophe_chance removed; $species_existence_value is the
     biodiversity lever (default from what people say they would pay, at the site's income rate); the tonne's
     conversion gains its climate-driven species term;
  3. models: every copy of the tonne's conversion (a bridge must match the unit's); the conservation models lose
     the X rows and count species_kept per intact hectare kept; the diet models count the species their meat's
     land would cost (per kg, LIFE); SilverLining's existential tier follows its own share of warming averted.
  4. round 3: the slider's default sits between two anchors (what keeping a species costs, what people say they
     would pay); the diet models write the habitat term as the share of freed land that returns to nature x the
     land freed x the species a hectare of it holds, with a named slot for a later food-price effect; the
     conservation models' branch weights count the species.  The summaries of the models the species term moves
     most were rewritten by hand.
Idempotent: a second run changes nothing.  Run: python3 scripts/_species-intrinsic-value.py
"""
import glob, json, os, re

# THE DEFAULT of "Value of one species kept from extinction", in healthy years: the one place to change it.
# 4 (what keeping a species costs), 400 (between the two) or 4000 (what people say they would pay, / 10).
# Then: python3 scripts/_species-intrinsic-value.py && npx tsx scripts/summaries.ts, and the regeneration steps in
# inventory/rule-changes/ecosystem-earth-systems.md.  The method page reads the value; docs/normalization.md 2.28
# names it once ("Default 400 healthy years").
SPECIES_DEFAULT = 400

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

OURS = "charityevals' judgment (docs/normalization.md 2.28)"
MORA = {"title": "Mora, Tittensor, Adl, Simpson & Worm, How many species are there on Earth and in the ocean? (PLoS Biology 9:e1001127, 2011)", "url": "https://doi.org/10.1371/journal.pbio.1001127"}
URBAN24 = {"title": "Urban, Climate change extinctions (Science 386:1123, 2024), with Urban, Accelerating extinction risk from climate change (Science 348:571, 2015)", "url": "https://doi.org/10.1126/science.adp4461"}
BALL = {"title": "Ball, Eyres et al., Food impacts on species extinction risks can vary by three orders of magnitude (Nature Food, 2025), on the LIFE metric (Eyres et al., Philosophical Transactions of the Royal Society B 380:20230327, 2025)", "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12454142/"}
SUBROY = {"title": "Subroy, Gunawardena, Polyakov, Pandit & Pannell, The worth of wildlife: a meta-analysis of global non-market values of threatened species (Ecological Economics 164:106374, 2019)", "url": "https://ideas.repec.org/a/eee/ecolec/v164y2019ic42.html"}

NATURE = {"id": "nature", "label": "Nature for its own sake: species kept from extinction", "rows": [
    fact("species_total", "positive", "Species on Earth (the pool every species count on the site is a share of)", "species", "integer", rng(7.4e6, 8.7e6, 1.0e7), "estimate",
         {**MORA, "quote": "~8.7 million (±1.3 million SE) eukaryotic species globally", "note": "The abstract's figure; the range is its standard error."},
         "Every species figure on the site is a share of all species at risk, times this pool, so a tonne of CO₂, a hectare cleared and a kilogram of meat count in the same unit: species-extinction-equivalents. Most of the 8.7 million are insects and other small animals nobody has named. Where a study covers one group only (land vertebrates), its share of that group is taken to hold for the rest: an assumption, said on the rows that make it."),
    fact("extinction_share_per_c", "share", "Share of species committed to extinction per degree of warming", "share / °C", "percent", rng(0.015, 0.03, 0.06), "estimate",
         {**URBAN24, "quote": "The highest-emission scenario would threaten approximately one-third of species, globally.", "note": "Urban 2024 (485 studies): 1.8% of species at risk at 1.5°C, 2.7% at 2.0°C, 14.9% at 4.3°C and 29.7% at 5.4°C, so 1.8 points per degree from 1.5 to 2.0°C and 5.3 from 2.0 to 4.3°C. Urban 2015 (131 studies): 2.8% today, 5.2% at 2°C, 8.5% at 3°C, 16% at 4.3°C, so 3.3 points per degree from 2 to 3°C. 3 points per degree is the slope around the 2.7°C the world is heading for; the range is the slopes below and above it. Read through the abstracts and the university's and press summaries; the papers themselves were not opened."},
         "How many more species are set on a path to extinction by 2100 for each degree the world warms: about 3 in 100, fewer at low warming and more at high. These are species 'committed to' extinction, predicted from where their climate goes, not extinctions counted. Times the warming a tonne of CO₂ causes (climate.tcre_c_per_tco2) and the species pool, it gives the species a tonne costs: about 1.2 in 10 million."),
    fact("species_share_lost_per_ha", "positive", "Share of the world's species lost per intact hectare converted (average land)", "share / ha", "small", rng(1e-11, 3.2e-11, 1e-10), "judgment",
         {"title": OURS + ": the species-area relationship, checked against the LIFE metric (Ball et al. 2025)", "url": BALL["url"], "note": "Species-area: species ∝ area^z with z = 0.25, so the share of species lost per hectare of natural habitat lost is z ÷ the natural habitat left: 0.25 ÷ (13.0 billion ha of ice-free land × 60% not yet converted) = 3.2e-11. Check: LIFE gives about 1e-8 extinctions of 30,000 land vertebrates per kg of ruminant meat a year (340 × grains' 3e-11), on about 0.033 ha (Poore & Nemecek 2018's mean land use of beef, not re-opened), so 3e-7 vertebrate species or 1e-11 of them per hectare of farmland restored: the low end here. LIFE's own per-hectare layers (Zenodo 14188450, 14945383) are map files that could not be read at build."},
         "Smaller areas of habitat hold fewer species: lose a share of the habitat left and about a quarter of that share of species goes with it, sooner or later. Per hectare of average natural land converted that is 3 in 100 billion of all species, or about 0.0003 species. A rule of thumb, not a measurement: our judgment, with the published map-based metric (LIFE) a third as high for farmland. Counted in intact hectares, so land only part-degraded counts in part."),
    fact("richness_tropical_forest_vs_average", "positive", "Species a hectare of tropical forest holds, relative to average land", "ratio", "number", rng(2, 3.5, 10), "judgment",
         {"title": OURS, "note": "Tropical forests are commonly said to hold at least half of land species on about 1.8 billion of 13 billion hectares (14%): 0.5 ÷ 0.14 = 3.6. No per-hectare figure by biome could be read from the LIFE layers; the top of the range is for the richest forests with many species found nowhere else."},
         "Tropical forest is far richer in species than average land, so a hectare lost there costs more species: about 3.5 times as many. Our judgment from the usual figure that half of land species live in tropical forests."),
    fact("richness_temperate_vs_average", "positive", "Species a hectare of temperate or boreal land holds, relative to average land", "ratio", "number", rng(0.2, 0.6, 1), "judgment",
         {"title": OURS, "note": "The other half of land species on the other 86% of land: 0.5 ÷ 0.86 = 0.6."},
         "Land outside the tropical forests holds fewer species per hectare than the average: about 0.6 times as many. Our judgment, the mirror of the tropical figure."),
    fact("life_species_covered", "positive", "Species the LIFE extinction metric covers (land vertebrates)", "species", "integer", 30000, "estimate",
         {**BALL, "note": "LIFE covers about 30,000 terrestrial vertebrates (birds, mammals, amphibians, reptiles); plants, invertebrates and aquatic species are left out."},
         "LIFE's extinctions are counted among these species. Dividing by them gives a share of species, which the site applies to its whole pool."),
    fact("life_extinctions_per_kg_grain", "positive", "Extinctions (land vertebrates) per kg of grain produced a year (LIFE)", "species / (kg / year)", "small", rng(1e-11, 3e-11, 1e-10), "estimate",
         {**BALL, "note": "Staple crops (grains other than rice, vegetables, roots, oil crops, fruit) fall between 1e-11 and 1e-10 extinctions per kg of yearly production; 3e-11 is the middle of that range on a log scale. LIFE counts the extinctions that restoring the land used would avert, for as long as the land stays in use."},
         "The anchor for food's land: how many land-vertebrate extinctions the land behind one kilogram of grain a year costs, from maps of where each crop grows and which species live there."),
    fact("life_ruminant_meat_vs_grain", "positive", "Extinction cost of a kg of beef or lamb, relative to a kg of grain (LIFE)", "ratio", "number", rng(100, 340, 1000), "estimate",
         {**BALL, "quote": "~340 times greater than that of grains, by mass", "note": "The weighted global median. The range is ours: the paper finds close to tenfold variation within a commodity."},
         "Cattle and sheep need far more land than crops, much of it where many species live."),
    fact("life_other_meat_vs_grain", "positive", "Extinction cost of a kg of poultry or pork, relative to a kg of grain", "ratio", "number", rng(5, 14, 40), "judgment",
         {"title": OURS + ", from Ball et al. 2025", "url": BALL["url"], "note": "The paper: poultry about 5 times legumes and pulses per unit of protein, and legumes about a hundredth of ruminant meat by mass (3.4 × grains). With about four fifths of legumes' protein per kg: 5 × 3.4 × 0.8 ≈ 14. Pork is taken as poultry (no figure read)."},
         "Chicken and pork need feed crops, several kilograms per kilogram of meat. Built from the paper's ratios; pork taken as chicken."),
    fact("life_plant_protein_vs_grain", "positive", "Extinction cost of a kg of legumes, relative to a kg of grain", "ratio", "number", rng(1, 3.4, 10), "estimate",
         {**BALL, "note": "Ruminant meat is about 340 times grains and about 100 times plant proteins such as soybeans and legumes by mass: 340 ÷ 100 = 3.4."},
         "The plant food eaten instead of the meat uses land too; it is taken off, kilogram for kilogram."),
    fact("ruminant_share_of_meat", "share", "Beef, buffalo, sheep and goat meat's share of the world's meat, by weight", "share", "percent", rng(0.2, 0.25, 0.3), "estimate",
         {"title": "FAO, Food Outlook (2023): world meat production about 360 million tonnes, of which bovine about 74 and ovine about 17", "url": "https://www.fao.org/markets-and-trade/commodities/meat/en/", "note": "Figures from memory of FAO's meat market summaries, not re-opened at build; (74 + 17) ÷ 360 = 25%."},
         "One mix for every diet model: a quarter of the world's meat is beef or lamb, which carries nearly all of meat's cost in species. A model of a beef-heavy place (Brazil) is undercounted and one of chicken and pork overcounted; none sets its own figure."),
    fact("wtp_usd_per_household_non_charismatic", "positive", "What a household says it would pay, once, to keep a species that is not charismatic (2016 dollars)", "$ / household", "number", 106, "estimate",
         {**SUBROY, "note": "109 willingness-to-pay estimates from 47 stated-preference studies in 19 countries; present value per household. Read in the abstract and the authors' summary (Pannell Discussions 317)."},
         "The figure behind the high anchor of 'Value of one species kept from extinction': nearly all of the world's species are not charismatic, so this, not the higher mean, is taken for a species at random."),
    fact("wtp_usd_per_household_mean", "positive", "What a household says it would pay, once, to keep a threatened species: mean of the studies (2016 dollars)", "$ / household", "number", 414, "estimate",
         {**SUBROY, "quote": "the average willingness to pay to protect a species was US$414 per household (once off, not per year)", "note": "US$572 for charismatic species, US$106 for others; the studies range from US$1 to US$4,400."},
         "The mean over the species researchers chose to ask about, mostly well-known animals. At this figure the high anchor would be about four times higher."),
    fact("wtp_households", "positive", "Households in high-income countries", "households", "integer", rng(0.35e9, 0.5e9, 0.55e9), "estimate",
         {"title": "World Bank, World Development Indicators: population, high-income countries (SP.POP.TOTL, HIC), 2016", "url": "https://api.worldbank.org/v2/country/HIC/indicator/SP.POP.TOTL?format=json&date=2016", "page": "High income, 2016: 1,374 million", "note": "At about 2.7 people a household: 0.5 billion. Only high-income households are counted: the studies are mostly theirs, and the paper found little difference by country income."},
         "How many households the payment is summed over. Leaving out everyone else makes the high anchor lower."),
    fact("wtp_gdp_per_person_usd_2016", "positive", "High-income countries: income per person in 2016 (current dollars)", "$", "number", 37232.2, "observed",
         {"title": "World Bank, World Development Indicators: GDP per capita, current US$ (NY.GDP.PCAP.CD), high-income countries, 2016", "url": "https://api.worldbank.org/v2/country/HIC/indicator/NY.GDP.PCAP.CD?format=json&date=2016", "page": "High income, 2016: 37,232.2"},
         "Turns the dollars (2016 dollars) into years of income: a sum spread thinly over many people counts as that many years of one person's income (docs/normalization.md 2.26), each worth 'Value of doubling an income for a year' ÷ ln 2 ÷ 'One healthy year is worth … years of double income' healthy years."),
    fact("wtp_adding_up_divisor", "positive", "What people would pay for one species, divided by this when summed over many", "ratio", "number", rng(1, 10, 1000), "judgment",
         {"title": OURS, "note": "People asked about one species state a sum they would not pay again for each of thousands (the embedding or adding-up problem of stated-preference studies); 10 is a round judgment with no source. Check on the total: with this divisor the 20,219 species listed as threatened come to about two years of the same households' whole income, and all 8.7 million species to more than they will ever earn, so over many species the divisor would have to be in the hundreds or thousands."},
         "A known weakness of asking people what they would pay: the answers don't add up across species. The high anchor of the slider divides by 10 and still fails that test, which is why the default is below it."),
    fact("downlisting_cost_usd_per_year", "positive", "Cost a year of moving every threatened species one category down the Red List (2012 dollars)", "$ / year", "integer", rng(3.41e9, 4.0e9, 4.76e9), "estimate",
         {"title": "McCarthy et al., Financial costs of meeting global biodiversity conservation targets: current spending and unmet needs (Science 338:946, 2012)", "url": "https://doi.org/10.1126/science.1229803", "note": "US$0.875-1.23 billion a year for threatened birds; with other threatened species US$3.41-4.76 billion a year. Read in the abstract; 4.0 is the middle of its range."},
         "The low anchor of 'Value of one species kept from extinction': what it costs to keep species, not what they are worth. Over the species listed as threatened it is about $200,000 a species a year; paid every year for good, discounted at the site's rate and turned into healthy years at the site's value of income, about 4 healthy years a species. A cost is a floor on worth only if the money would be well spent, and people may value a species far above what keeping it costs."),
    fact("threatened_species_2012", "positive", "Species listed as threatened on the Red List when the cost was estimated (2012)", "species", "integer", 20219, "observed",
         {"title": "IUCN Red List of Threatened Species, update of October 2012, as reported at its release", "url": "https://phys.org/news/2013-07-species-extinction.pdf", "quote": "20,219", "note": "Critically endangered, endangered and vulnerable, of 65,518 species assessed; read in press reports of the October 2012 and July 2013 updates (20,934 by then), not on IUCN's own tables."},
         "The cost of moving every threatened species one category down is divided by these species. Most species have never been assessed, so the cost per species at risk is, if anything, lower."),
    fact("freed_land_to_nature_share", "share", "Share of the farmland a diet change frees that returns to nature", "share", "percent", 1, "judgment",
         {"title": OURS, "note": "1 is what the LIFE metric measures: the extinctions averted if the land a food uses were restored. Lower it only together with a use for the rest (freed_land_to_cheaper_food_share): the two may sum to at most 1, which every model's row enforces (min(this, 1 - the other)) and src/engine/normalization.test.ts checks."},
         "Land no longer needed for meat can go back to nature, or stay in farming and make food cheaper. All of it is taken to return to nature, so the species it would hold count in full. One figure for every diet model (docs/normalization.md 2.28)."),
    fact("freed_land_to_cheaper_food_share", "share", "Share of the farmland a diet change frees that stays in farming and makes food cheaper", "share", "percent", 0, "judgment",
         {"title": OURS, "note": "A slot, at 0: no model counts cheaper food from lower demand for meat. A later world-food-price effect reads this share of the same freed land (the diet models' row freed_land_ha) and the species term gives it up, so the land is never counted twice. The two shares may sum to at most 1; the rest is land left idle, counted for nothing."},
         "Kept at 0 until the site models what less demand for meat does to food prices. It is here so that such an effect and the species the land would hold draw on one stock of freed land."),
    fact("land_ha_per_kg_ruminant_meat", "positive", "Farmland a kilogram of beef or lamb uses for a year", "ha year / kg", "small", rng(0.0043, 0.0326, 0.037), "estimate",
         {"title": "Poore & Nemecek, Reducing food's environmental impacts through producers and consumers (Science 360:987, 2018), as tabulated by Our World in Data (land use per kilogram)", "url": "https://ourworldindata.org/grapher/land-use-per-kg-poore", "note": "Beef from beef herds 326.21 m² a kilogram (best), beef from dairy herds 43.24 (low), lamb and mutton 369.81 (high); 10,000 m² to a hectare. Read from Our World in Data's table, not the paper's supplement."},
         "Most of it pasture. With the figures below it gives the land a kilogram of the world's meat frees, which the species term and any later use of that land share. While all freed land returns to nature the result does not depend on it: the species per hectare are LIFE's per kilogram divided by this same land."),
    fact("land_ha_per_kg_other_meat", "positive", "Farmland a kilogram of poultry or pork uses for a year", "ha year / kg", "small", rng(0.0012, 0.0015, 0.0017), "estimate",
         {"title": "Poore & Nemecek 2018, as tabulated by Our World in Data (land use per kilogram)", "url": "https://ourworldindata.org/grapher/land-use-per-kg-poore", "note": "Poultry 12.22 m² a kilogram, pig meat 17.36; 15 is between the two."},
         "Feed crops, for the most part."),
    fact("land_ha_per_kg_legumes", "positive", "Farmland a kilogram of legumes uses for a year", "ha year / kg", "small", rng(0.00035, 0.0012, 0.0016), "estimate",
         {"title": "Poore & Nemecek 2018, as tabulated by Our World in Data (land use per kilogram)", "url": "https://ourworldindata.org/grapher/land-use-per-kg-poore", "note": "Peas 7.46 m² a kilogram, other pulses 15.57, tofu 3.52; 12 is between peas and other pulses."},
         "The plant food eaten instead of the meat needs land too; it is taken off the land freed, kilogram for kilogram."),
]}

# The two anchors of $species_existence_value: the arithmetic the slider's note states, kept in step by
# src/engine/normalization.test.ts.
def anchors():
    a = load("assumptions/default.json")
    v = {r["id"]: r.get("value") for r in a["rows"]}
    f = {r["id"]: (r["value"]["best"] if isinstance(r["value"], dict) else r["value"]) for r in NATURE["rows"]}
    rate = v["discount_rate"]["best"]
    per_income_year = v["uov_per_ln_consumption"]["best"] / v["uov_per_daly"]["best"]
    income = f["wtp_gdp_per_person_usd_2016"]
    wtp = lambda usd: usd * f["wtp_households"] / income * per_income_year / f["wtp_adding_up_divisor"]
    cost_per_species_year = f["downlisting_cost_usd_per_year"] / f["threatened_species_2012"]
    cost = cost_per_species_year / income * per_income_year * (1 + rate) / rate
    return {"cost": cost, "cost_usd": cost_per_species_year, "wtp": wtp(f["wtp_usd_per_household_non_charismatic"]), "wtp_mean": wtp(f["wtp_usd_per_household_mean"]),
            "per_income_year": per_income_year, "rate": rate, "threatened": f["threatened_species_2012"],
            "income_years": f["wtp_households"] * 2.7 * per_income_year}

# The sentence on the default, by which of the three it is.
WHY = {
    4: "The default, 4, is the first: the least a species is worth if keeping it is worth its cost.",
    400: "The default, 400, lies between the two, nearer what people say: a hundred times the cost of keeping a species and a tenth of the stated figure, as if such answers had to be divided by 100, not 10, before they add up. At 400 the species listed as threatened come to about a fifth of one year of those households' income. The exact middle of the two anchors, on a scale of ratios, would be about 130.",
    4000: "The default, 4,000, is the second: what people say, divided by 10, although it fails the adding-up test.",
}

def slider():
    a = anchors()
    assert SPECIES_DEFAULT in WHY and round(a["cost"]) == 4 and round(a["wtp"], -3) == 4000, a
    listed_years = a["threatened"] * a["wtp"] / a["income_years"]
    assert 1.5 < listed_years < 2.5 and 0.15 < listed_years * 400 / a["wtp"] < 0.25, listed_years
    return {
        "id": "species_existence_value", "section": "nature",
        "label": "Value of one species kept from extinction, for its own sake, in healthy years",
        "technical": "Years of healthy life per species-extinction-equivalent kept (a share of all species at risk × @nature.species_total), beyond anything the species does for people; read by the tonne's conversion (climate-driven loss), the conservation models' existence_dalys (habitat kept, per intact hectare) and the diet models' existence_dalys_total (land freed that returns to nature)",
        "format": "number", "unit": "years of healthy life",
        "value": {"low": 4, "best": SPECIES_DEFAULT, "high": 50000}, "slider": {"low": 1, "high": 1000000, "zero": True}, "kind": "judgment",
        "source": {**SUBROY, "retrieved": D,
                   "note": f"Two anchors, both at the site's value of income spread thinly ({a['per_income_year']:.5f} healthy years per year of income: uov_per_ln_consumption ÷ uov_per_daly) and both kept in step by src/engine/normalization.test.ts. Cost (McCarthy et al. 2012, Science 338:946): US$4.0 billion a year to move every threatened species one Red List category down ÷ 20,219 species listed as threatened in 2012 = US${a['cost_usd']:,.0f} a species a year ÷ US$37,232 income per person = {a['cost_usd'] / 37232.2:.2f} years of income a year, paid every year for good and discounted at {a['rate']:.0%} (× {(1 + a['rate']) / a['rate']:.0f}) = {a['cost']:.1f} healthy years, about 4 (2012 dollars against 2016 incomes, not adjusted). Stated payments (Subroy et al. 2019): US$106 a household, once, for a species that is not charismatic × 0.5 billion high-income households ÷ US$37,232 = 1.42 million years of income, ÷ 10 for adding up = {a['wtp']:,.0f} healthy years, about 4,000; at the studies' mean of US$414, {a['wtp_mean']:,.0f}. Adding up: at 4,000 the 20,219 listed species come to {listed_years:.1f} years of those households' whole income and all 8.7 million species to {8.7e6 * a['wtp'] / a['income_years']:,.0f} years of it. The default is {SPECIES_DEFAULT:,}; the middle of the two anchors on a ratio scale is {(a['cost'] * a['wtp']) ** 0.5:,.0f}. Range: 4, the cost anchor, to 50,000, above the studies' mean. Facts: nature.downlisting_cost_usd_per_year, nature.threatened_species_2012, nature.wtp_*."},
        "explainer": "What a species is worth for its own sake: its beauty, its strangeness, the millions of years behind it, apart from anything it does for people. A value judgment, and the main biodiversity setting on the site: it decides how much keeping forest standing, a tonne of CO₂ kept out of the air and a kilogram of meat not eaten count for the species they spare.\n\nMost effective altruists would set it near 0: a species is not a being that can suffer or flourish, only its members are. Two ways of putting a number on it lie a thousand times apart. The first is what keeping species costs: about $4 billion a year would move every threatened species a step back from extinction (McCarthy et al. 2012), about $200,000 a species a year, which paid for good comes to about 4 years of healthy life at this site's value of income. The second is what people say they would pay to keep a species they will never see: about $106 a household, once, for a species that is not well known (Subroy et al. 2019, 47 studies), summed over the rich world's half a billion households and divided by 10, about 4,000.\n\nNeither is the worth of a species. A cost says what a species can be kept for, and people may value it far above that. And answers about one species don't add up over many: at 4,000 each, the 20,000 species listed as threatened would be worth two years of those households' whole income, and all 8.7 million species more than they will ever earn. " + WHY[SPECIES_DEFAULT] + "\n\nWhat species do for people (pollination, income, the risk that ecosystems break down) is counted separately and does not move with this.",
    }

GROUP_EXPLAINER = "What nature counts for in itself, apart from what it does for people: the intrinsic values. One so far, a species kept from extinction."

X_TAIL = " + eco_intact_ha_kept * eco_fragility * eco_extinction_chance_per_intact_ha * @catastrophe.world_population_long_run * future_years_per_person"
# Discounted over the same wait as the heat deaths, methane's tonnes by their own earlier and shorter warming.
SPECIES_TERM = (" + @climate.tcre_c_per_tco2 * @nature.extinction_share_per_c * @nature.species_total"
                " * ((1 - methane_share) * (1 + $discount_rate) ^ -$climate_heat_death_delay + methane_share * @climate.methane_heat_deaths_vs_co2 * (1 + $discount_rate) ^ -@climate.methane_heat_death_delay)"
                " * $species_existence_value * $uov_per_daly")
TC_END = "@moral_weights.uov_per_death_age_50_74)) * $life_value_multiplier"
UNIT_EX_OLD = " Damage that isn't death"
UNIT_EX_NEW = " A tonne also warms the world enough to set about 1.2 in 10 million species on a path to extinction (the warming per tonne, facts: climate.tcre_c_per_tco2, × the share of species per degree, facts: nature.extinction_share_per_c, × all species), counted at \"Value of one species kept from extinction\" and discounted like the heat deaths (methane's tonnes by their own timing): the climate-driven loss of species, counted here and nowhere else. Damage that isn't death"

def facts():
    dump("facts/nature.json", NATURE)

def assumptions():
    a = load("assumptions/default.json")
    for g in a["groups"]:
        if g["id"] == "nature": g["explainer"] = GROUP_EXPLAINER
    a["rows"] = [r for r in a["rows"] if r["id"] != "eco_catastrophe_chance"]
    i = next(i for i, r in enumerate(a["rows"]) if r["id"] == "species_existence_value")
    a["rows"][i] = slider()
    for r in a["rows"]:
        if r["id"] == "climate_catastrophe_chance":
            r["technical"] = r["technical"].replace("read by models of work that could change that chance directly (research on cooling the planet)", "read by models of work that could change that chance directly (research on cooling the planet, by the share of the warming it would take away)")
    u = a["units"]["tco2e"]
    if SPECIES_TERM not in u["to_common"]:
        assert u["to_common"].endswith(TC_END)
        u["to_common"] += SPECIES_TERM
    if "nature.extinction_share_per_c" not in u["explainer"]:
        assert UNIT_EX_OLD in u["explainer"]
        u["explainer"] = u["explainer"].replace(UNIT_EX_OLD, UNIT_EX_NEW, 1)
    dump("assumptions/default.json", a)

# ---- model files: edited as text so each keeps its own formatting -------------------------------------------
ROW = lambda id: re.compile(r'    \{\n      "id": "' + re.escape(id) + r'",\n.*?\n    \}', re.S)

class Model:
    def __init__(self, path):
        self.path = path; self.s = open(path).read(); self.orig = self.s
        self.ascii = all(ord(c) < 128 for c in self.s)
    def has(self, id): return ROW(id).search(self.s) is not None
    def get(self, id):
        m = ROW(id).search(self.s); assert m, (self.path, id)
        return json.loads(m.group(0))
    def text(self, row):
        t = json.dumps(row, indent=2, ensure_ascii=self.ascii)
        return "\n".join("    " + l for l in t.split("\n"))
    def put(self, row):
        m = ROW(row["id"]).search(self.s); assert m, (self.path, row["id"])
        self.s = self.s[:m.start()] + self.text(row) + self.s[m.end():]
    def drop(self, id):
        m = ROW(id).search(self.s)
        if not m: return
        end = m.end()
        if self.s[end:end + 2] == ",\n": self.s = self.s[:m.start()] + self.s[end + 2:]
        else:  # last row: take the comma before it
            start = self.s.rfind(",\n", 0, m.start()); self.s = self.s[:start] + self.s[end:]
    def after(self, id, row):
        if self.has(row["id"]): self.put(row); return
        m = ROW(id).search(self.s); assert m, (self.path, id)
        self.s = self.s[:m.end()] + ",\n" + self.text(row) + self.s[m.end():]
    def formula(self, id, fn):
        r = self.get(id); r["formula"] = fn(r["formula"]); self.put(r)
    def save(self):
        if self.s != self.orig:
            json.loads(self.s)
            open(self.path, "w").write(self.s)
        return self.s != self.orig

def bridges():
    # The whole conversion is matched, never its tail: other rows value deaths by age with the same closing terms.
    new = load("assumptions/default.json")["units"]["tco2e"]["to_common"]
    assert new.endswith(SPECIES_TERM); base = new[:-len(SPECIES_TERM)]
    n = 0
    for p in sorted(glob.glob(os.path.join(ROOT, "models", "**", "*.json"), recursive=True)) + sorted(glob.glob(os.path.join(ROOT, ".claude", "skills", "build-cea", "templates", "*.json"))):
        s = open(p).read()
        t = s.replace(new, "\0").replace(base, new).replace("\0", new)
        if t != s: open(p, "w").write(t); n += 1
    print("the tonne's conversion updated in", n, "files")

FIXED = " Fixed: shared facts only (docs/normalization.md 2.28); don't edit."
TROPICAL = ["coalition-for-rainforest-nations-charityevals", "cool-earth-charityevals", "rainforest-foundation-us-charityevals", "the-nature-conservancy-charityevals", "wwf-charityevals"]
TEMPERATE = ["earthjustice-charityevals-biodiversity", "environmental-defense-fund-charityevals-health-nature", "sierra-club-foundation-charityevals-lands-health"]

def species_rows(biome):
    fact_id = "richness_tropical_forest_vs_average" if biome == "tropical" else "richness_temperate_vs_average"
    return [
        {"id": "eco_species_richness_weight", "section": "effect", "label": "Species: how rich in species these hectares are, relative to average land", "format": "number", "formula": f"@nature.{fact_id}",
         "explainer": ("Tropical forest: about 3.5 times the species of average land per hectare (facts: nature.richness_tropical_forest_vs_average), a judgment from the usual figure that half of land species live in tropical forests." if biome == "tropical" else "Temperate or boreal land: about 0.6 times the species of average land per hectare (facts: nature.richness_temperate_vs_average), the mirror of the tropical figure.") + " A model sets only which of the two shared figures its land takes."},
        {"id": "eco_species_per_intact_ha", "section": "effect", "label": "Species: species-equivalents lost per intact hectare converted", "format": "small", "formula": "@nature.species_share_lost_per_ha * @nature.species_total * eco_species_richness_weight", "unit": "species / ha",
         "explainer": "The share of the world's species lost per hectare of natural land converted (the species-area rule of thumb, checked against the LIFE metric; facts: nature.species_share_lost_per_ha) × all species (nature.species_total) × how rich these hectares are. Habitat-driven loss only: what warming does to species is in the tonnes." + FIXED},
    ]

def conservation():
    n = 0
    names = [(x, "tropical") for x in TROPICAL] + [(x, "temperate") for x in TEMPERATE]
    for name, biome in names:
        m = Model(os.path.join(ROOT, "models", "climate", name + ".json"))
        for id in ("eco_catastrophe_discount", "eco_extinction_chance_per_intact_ha", "eco_catastrophe_uov_per_intact_ha"): m.drop(id)
        r = m.get("eco_uov_per_intact_ha"); r["formula"] = r["formula"].replace("eco_partial_uov_per_intact_ha + eco_catastrophe_uov_per_intact_ha + ", "eco_partial_uov_per_intact_ha + ")
        r["explainer"] = "The worldwide terms (a collapse of some services; other biomes at 0), times the fragility multiplier." + FIXED; m.put(r)
        r = m.get("eco_fragility"); r["explainer"] = "Ecosystems lose function faster as they thin, so the next hectare lost does more harm than the average one: the multiplier on the breakdown terms (a collapse of services, Amazon dieback), never on the measured service." + FIXED; m.put(r)
        for id in ("future_dalys_averted", "future_animal_harm"):
            if m.has(id):
                r = m.get(id); r["formula"] = r["formula"].replace(X_TAIL, "")
                if "explainer" in r:
                    r["explainer"] = r["explainer"].replace("; plus the future an ecological breakdown would end, at your chance of it, per intact hectare kept", "").replace(" a catastrophe would take", " the catastrophe would take")
                m.put(r)
        r = m.get("species_kept")
        r["formula"] = "eco_intact_ha_kept * eco_species_per_intact_ha"; r["format"] = "small"; r.pop("value", None); r.pop("kind", None); r.pop("source", None)
        r["explainer"] = "Intact hectares kept (after the same credit and wait as the other ecosystem rows) × the species-equivalents an intact hectare converted costs. Species-extinction-equivalents: a share of all species at risk × the species pool, the unit the tonnes and the diet models count in too. Wins for single species (a listing, a population kept) add none: no published measure gives their share of a species' extinction risk."
        m.put(r)
        rows = species_rows(biome)
        m.s = m.s  # rows go just before species_kept
        prev = "eco_species_richness_weight"
        if not m.has(prev):
            mm = ROW("species_kept").search(m.s)
            m.s = m.s[:mm.start()] + m.text(rows[0]) + ",\n" + m.text(rows[1]) + ",\n" + m.s[mm.start():]
        else:
            for x in rows: m.put(x)
        r = m.get("existence_dalys")
        r["explainer"] = "Species-equivalents kept × the Nature setting 'Value of one species kept from extinction, for its own sake, in healthy years'. A value judgment the reader sets; 0 there counts none. What species do for people is in the rows above." + FIXED
        m.put(r)
        # The branch weights (averages of the adjustments, off the result's path) count what the result counts:
        # the species an intact hectare holds, at the reader's value, beside its services.
        for raw in re.findall(r'"id": "(\w+_dalys_raw)"', m.s):
            r = m.get(raw)
            if "_intact_ha * (" not in r.get("formula", "") or "eco_species_per_intact_ha" in r["formula"]: continue
            r["formula"] = r["formula"].replace("_intact_ha * (", "_intact_ha * (eco_species_per_intact_ha * $species_existence_value + ", 1)
            m.put(r)
        n += m.save()
    print("conservation models updated:", n)

# Diet models: the kilograms of land meat no longer produced, as each model's own rows count them (the same
# kilograms its health row reads), and the row the species bridge sits after.
DIET = {
    "animal-welfare/ai-diet-coach-charityevals": "credited_meals * land_meat_meal_share * meat_per_meal_kg",
    "animal-welfare/ai-plant-based-menus-charityevals": "credited_meals * school_meat_per_meal_kg",
    "animal-welfare/align-ai-models-animal-welfare-charityevals": "credited_meals * land_meat_meal_share * meat_per_meal_kg",
    "animal-welfare/alt-protein-scale-up-funding-charityevals": "credited_meals * (1 - seafood_share) * meat_per_meal_kg",
    "animal-welfare/animal-clauses-ai-policy-charityevals": "credited_meals * land_meat_meal_share * meat_per_meal_kg",
    "animal-welfare/free-vegan-food-charityevals": "credited_meals * meat_fish_share * land_meat_share * meat_per_meal_kg",
    "animal-welfare/good-food-institute-charityevals": "credited_meals * (1 - seafood_share) * meat_per_meal_kg",
    "animal-welfare/humane-society-of-the-united-states-charityevals-plant-based": "credited_meals * meat_per_meal_kg",
    "animal-welfare/peta-charityevals-vegan-outreach": "meals_credited * land_meat_meal_share * meat_per_meal_kg",
    "animal-welfare/project-slingshot-charityevals": "diet_credited_meals * diet_land_meat_meal_share * meat_per_meal_kg",
    "animal-welfare/supermarket-plant-protein-ratio-charityevals": "credited_meals * (1 - seafood_meal_share) * meat_per_meal_kg * production_response",
    "global-health/prosocial-movement-charityevals": "convert_years_credited * 365 * meat_fish_meals_per_day * land_meat_share * @diet_effects.meat_per_meal_kg * production_response",
}
PER_KG = ("@nature.life_extinctions_per_kg_grain * (@nature.ruminant_share_of_meat * @nature.life_ruminant_meat_vs_grain + (1 - @nature.ruminant_share_of_meat) * @nature.life_other_meat_vs_grain - @nature.life_plant_protein_vs_grain)"
          " / @nature.life_species_covered * @nature.species_total / pv_annuity_due(1, $discount_rate, @ecosystem.harm_years_counted)")

def diet():
    n = 0
    for name, kg in DIET.items():
        path = os.path.join(ROOT, "models", name + ".json")
        s = open(path).read()
        if '"id": "existence_dalys_total"' in s: continue
        o = json.loads(s)
        by = {r["id"]: r for r in o["rows"]}
        sec_total, sec_bridge = by["dalys_total"]["section"], by["dalys_bridged"]["section"]
        bridge_row = next(r for r in o["rows"] if r.get("formula", "").startswith("dalys_bridged * ($uov_per_daly)"))
        out_rows = [r for r in o["rows"] if re.search(r"\b" + bridge_row["id"] + r"\b", r.get("formula", "")) and r["id"] != bridge_row["id"]]
        assert len(out_rows) == 1, (name, [r["id"] for r in out_rows])
        new_bridge = bridge_row["id"].replace("daly", "existence")
        # per dollar and per donor dollar exactly as the model's tonnes are (no health lag: land is spared with the meal)
        tb = by["tco2e_bridged"]["formula"] if "tco2e_bridged" in by else None
        if name.endswith("prosocial-movement-charityevals"): bridged = "existence_dalys_total"
        else:
            src = re.match(r"^(\w+)( / cost_total.*)$", tb); assert src, (name, tb)
            bridged = "existence_dalys_total" + src.group(2)
        rows = [
            {"id": "habitat_species_per_kg_meat", "section": sec_total, "label": "Species: species-equivalents the land behind a kg of meat costs, net of the plant food", "format": "small", "formula": PER_KG, "unit": "species / kg", "side_effect": "added",
             "explainer": "The LIFE metric's extinctions per kg of yearly production (Ball et al. 2025; facts: nature.life_*): the world's meat mix, a quarter beef and lamb at about 340 times grain's cost and the rest poultry and pork at about 14 times, less a kg of legumes eaten instead; as a share of the land vertebrates LIFE covers × all species; and for one year's kilogram, 1 ÷ the discounted years a hectare's loss is counted over (ecosystem.harm_years_counted), so that land spared for a year counts as that share of a hectare kept for good. Habitat-driven loss only; what the meat's emissions do to species is in the tonnes. One world mix for every diet model (docs/normalization.md 2.28). Dairy, eggs and fish: none counted. A side effect, weighed by the shared slider."},
            {"id": "existence_dalys_total", "section": sec_total, "label": "Species: species kept by the land spared, at your value of a species (healthy years)", "format": "number", "formula": f"{kg} * habitat_species_per_kg_meat * $species_existence_value", "unit": "DALYs",
             "explainer": "The kilograms of meat no longer produced (the same kilograms the health row counts, after the production response where the model has one) × the species-equivalents a kilogram's land costs × the Nature setting 'Value of one species kept from extinction, for its own sake, in healthy years'. 0 if you set it to 0."},
        ]
        brow = [
            {"id": "existence_dalys_bridged", "section": sec_bridge, "label": "Species: healthy years per dollar you give", "format": "number", "formula": bridged},
            {"id": new_bridge, "section": bridge_row["section"], "label": "Species: the land spared, in this model's unit", "format": "number", "formula": bridge_row["formula"].replace("dalys_bridged", "existence_dalys_bridged", 1), "explainer": "The bridge from healthy years into this model's unit (docs/normalization.md 2.6)."},
        ]
        out = out_rows[0]
        if s.startswith("{\n \""):  # indent 1
            ids = [r["id"] for r in o["rows"]]
            i = ids.index("dalys_total"); o["rows"][i + 1:i + 1] = rows
            ids = [r["id"] for r in o["rows"]]; i = ids.index(bridge_row["id"]); o["rows"][i + 1:i + 1] = brow
            out["formula"] = re.sub(r"\b" + bridge_row["id"] + r"\b", bridge_row["id"] + " + " + new_bridge, out["formula"], count=1)
            open(path, "w").write(json.dumps(o, indent=1, ensure_ascii=False) + "\n")
        else:
            m = Model(path)
            m.after("dalys_total", rows[1]); m.after("dalys_total", rows[0])
            m.after(bridge_row["id"], brow[1]); m.after(bridge_row["id"], brow[0])
            m.formula(out["id"], lambda f: re.sub(r"\b" + bridge_row["id"] + r"\b", bridge_row["id"] + " + " + new_bridge, f, count=1))
            m.save()
        n += 1
    print("diet models updated:", n)

# Round 3: the habitat term as freed land.  existence_dalys_total = the share of freed land that returns to nature
# x the land freed x the species a hectare of it holds x the reader's value.  The two shares are shared facts
# (nature.freed_land_to_*), so a later food-price effect draws on the same land in every model at once.
LAND_PER_KG = ("@nature.ruminant_share_of_meat * @nature.land_ha_per_kg_ruminant_meat + (1 - @nature.ruminant_share_of_meat) * @nature.land_ha_per_kg_other_meat - @nature.land_ha_per_kg_legumes")
NATURE_SHARE = "min(@nature.freed_land_to_nature_share, 1 - @nature.freed_land_to_cheaper_food_share)"
EXISTENCE = "freed_land_to_nature_share * freed_land_ha * habitat_species_per_freed_ha * $species_existence_value"

def freed_land():
    n = 0
    for name, kg in DIET.items():
        path = os.path.join(ROOT, "models", name + ".json")
        o = load(os.path.join("models", name + ".json"))
        sec = next(r for r in o["rows"] if r["id"] == "existence_dalys_total")["section"]
        rows = [
            {"id": "freed_land_ha_per_kg_meat", "section": sec, "label": "Land: farmland a kg of meat frees for a year, net of the plant food", "format": "small", "formula": LAND_PER_KG, "unit": "ha year / kg",
             "explainer": "The land the world's meat mix uses, a quarter beef and lamb (about 0.033 hectares a kilogram, most of it pasture) and the rest poultry and pork (0.0015), less the land of a kilogram of legumes eaten instead (Poore & Nemecek 2018; facts: nature.land_ha_per_kg_*). One world mix for every diet model, as for the species."},
            {"id": "freed_land_ha", "section": sec, "label": "Land: farmland freed (hectares, for a year)", "format": "number", "formula": f"{kg} * freed_land_ha_per_kg_meat", "unit": "ha year",
             "explainer": "The kilograms of meat no longer produced (the same kilograms the health row counts, after the production response where the model has one) × the land a kilogram frees. One stock of land: the species term takes the share that returns to nature, and a later effect of cheaper food would take its own share of the same hectares (facts: nature.freed_land_to_cheaper_food_share, 0 for now), never both."},
            {"id": "freed_land_to_nature_share", "section": sec, "label": "Land: share of the freed land that returns to nature", "format": "percent", "formula": NATURE_SHARE,
             "explainer": "All of it (facts: nature.freed_land_to_nature_share), and never more than what cheaper food leaves (1 − nature.freed_land_to_cheaper_food_share, a slot at 0: no food-price effect is modelled). Shared facts, the same in every diet model (docs/normalization.md 2.28); don't edit."},
            {"id": "habitat_species_per_freed_ha", "section": sec, "label": "Species: species-equivalents a hectare of freed farmland holds for a year, if it returns to nature", "format": "small", "formula": "habitat_species_per_kg_meat / freed_land_ha_per_kg_meat", "unit": "species / (ha year)",
             "explainer": "The species a kilogram's land costs (the LIFE metric, measured per kilogram) ÷ the land a kilogram frees: the same figure per hectare, so that the land can be shared out. While all freed land returns to nature the land cancels and the result is LIFE's per kilogram."},
        ]
        m = Model(path)
        if path and m.s.startswith("{\n \""):  # indent 1: the whole file is re-dumped, as when the rows were added
            ids = [r["id"] for r in o["rows"]]
            if "freed_land_ha" not in ids:
                i = ids.index("habitat_species_per_kg_meat"); o["rows"][i + 1:i + 1] = rows
            by = {r["id"]: r for r in o["rows"]}
            for r in rows: by[r["id"]].update(r)
            e = by["existence_dalys_total"]
        else:
            prev = "habitat_species_per_kg_meat"
            for r in rows: m.after(prev, r); prev = r["id"]
            e = m.get("existence_dalys_total")
        e["label"] = "Species: species kept on the freed land that returns to nature, at your value of a species (healthy years)"
        e["formula"] = EXISTENCE
        e["explainer"] = "The share of the freed land that returns to nature × the land freed × the species a hectare of it holds × the Nature setting 'Value of one species kept from extinction, for its own sake, in healthy years'. 0 if you set it to 0. The eaters' own health is not here: it is in the health row (facts: diet_effects.health_dalys_per_kg_meat)."
        if m.s.startswith("{\n \""):
            t = json.dumps(o, indent=1, ensure_ascii=False) + "\n"
            if t != m.s: open(path, "w").write(t); n += 1
        else:
            m.put(e); n += m.save()
    print("freed land in diet models:", n)

# Stories whose steps split the result by outcome gain the species step, so the steps still add up.
STEP = re.compile(r'(\{\s*"op": "\+ \{[^"{}]*\bced_from_daly\b[^"{}]*\}",\s*"text": ")([^"]*)("\s*\})')
def stories():
    n = 0
    for name in DIET:
        path = os.path.join(ROOT, "models", name + ".json")
        s = open(path).read()
        if "ced_from_existence /" in s or "* ced_from_existence}" in s or "ced_from_daly + ced_from_existence)" in s.split('"rows"')[0]: continue
        head, sep, rest = s.partition('"rows"')
        def add(m):
            same_days = "in the same days" in m.group(2)
            clone = m.group(1).replace("ced_from_daly", "ced_from_existence") + ("from the species kept by the land spared, in the same days" if same_days else "from species kept by the land spared, at your value of a species") + m.group(3)
            indent = re.search(r"\n([ \t]*)$", head[:m.start()]).group(1)
            return m.group(0) + ",\n" + indent + clone
        t = STEP.sub(add, head)
        t = t.replace("ced_from_tco2e + ced_from_daly) / ced_per_donor_dollar", "ced_from_tco2e + ced_from_daly + ced_from_existence) / ced_per_donor_dollar")
        t = t.replace("years of healthy life per meal: greenhouse gases avoided, eaters' better health and animals spared", "years of healthy life per meal: greenhouse gases avoided, species kept by the land spared, eaters' better health and animals spared")
        if t != head: open(path, "w").write(t + sep + rest); n += 1
    print("stories updated:", n)

# Prose: the sentence the X term added to the future rows goes.  The summaries, routes and write-ups of the models
# the species term moves most were rewritten by hand in round 3 (the sentence round 2 appended to 16 summaries is
# gone), so nothing here touches a summary.
X_SENTENCE = " Plus the future an ecological breakdown would end, at your chance of it (the slider), per intact hectare kept (docs/normalization.md 2.28)."
def prose():
    n = 0
    for p in sorted(glob.glob(os.path.join(ROOT, "models", "climate", "*.json"))):
        s = open(p).read()
        if X_SENTENCE in s: open(p, "w").write(s.replace(X_SENTENCE, "")); n += 1
    print("prose updated:", n)

# Wild animals' own welfare stays 0 (issue #33); each conservation model's row says why.
WILD = " The sign of a wild animal's welfare is unresolved (docs/normalization.md 2.28: Tomasik's argument that habitat loss reduces wild-animal suffering, against the answer that the net welfare of wild lives is 'unproven and unprovable'; Wild Animal Initiative treats it as open), so none is counted for or against keeping habitat."
def wild():
    n = 0
    for name in TROPICAL + TEMPERATE:
        m = Model(os.path.join(ROOT, "models", "climate", name + ".json"))
        if not m.has("wild_pain_days_per_animal_year"): continue
        r = m.get("wild_pain_days_per_animal_year")
        if "unproven and unprovable" in r.get("explainer", ""): continue
        r["explainer"] = (r.get("explainer", "") + WILD).strip(); m.put(r); n += m.save()
    print("wild-animal notes:", n)

def silverlining():
    m = Model(os.path.join(ROOT, "models", "climate", "silverlining-charityevals.json"))
    r = m.get("extinction_cut_if_used")
    r["formula"] = "$climate_catastrophe_chance * min(1, cooling_c / @earth_systems.warming_by_2100_c)"
    r["explainer"] = "Your chance that climate breakdown ends humanity's future by 2100 (the slider) × the share of the century's warming the cooling would take away: this model's own cooling (cooling_c) over the warming expected by 2100 (facts: earth_systems.warming_by_2100_c, 2.7°C), about 22%. The chance is taken to fall in step with the warming; no separate judgment. Whether the cooling is used, and how much of the decision is this work's, are the same rows as for the heat deaths (use_share_credited). 0 if you set the slider to 0."
    m.put(r)
    print("silverlining updated:", m.save())

if __name__ == "__main__":
    facts(); assumptions(); bridges(); conservation(); diet(); freed_land(); stories(); prose(); wild(); silverlining()
