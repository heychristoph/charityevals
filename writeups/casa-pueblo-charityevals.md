### Summary

Casa Pueblo is a community organisation in Adjuntas, a poor town in Puerto Rico's central mountains, that installs and keeps up solar panels with batteries for homes, small businesses and community buildings and links them into community microgrids that keep running when the island's grid fails. It has put in more than 400 systems since Hurricane María in 2017, mostly in the homes of people with chronic illness. Our estimate of a dollar given to it is **{{result}} years of healthy life per $1,000**.

Three things set the result. The systems are expensive for what they deliver in a normal year: a few panels and a battery supply about {{row:kwh_per_project_year}} kWh a year, worth a few hundred dollars at Puerto Rico's high power prices, and money counts on the site's log-income scale, where a dollar to a household that is poor by US standards (about half of Puerto Rico's average consumption) is still worth much less than to a household on a few dollars a day. Their life-saving value comes from the rare months-long grid collapse like the one after María, which killed about 3,000 people; we put the chance of another at about one in 30 a year. And Casa Pueblo shares the credit with the funders who paid for parts of its systems directly, chiefly the Honnold Foundation's $2 million business microgrid. Casa Pueblo publishes no accounts, so its spending is our estimate, and nothing it installs is measured, so the whole result takes the site's missing-data discount. Of the result, money saved (net of the grid costs moved to other customers) is {{row:income_share_of_result}}, deaths averted {{row:deaths_share_of_result}} and the fossil power replaced {{row:climate_share_of_result}}.

### What the charity does

Casa Pueblo began in 1980 as a campaign against open-pit copper, gold and silver mining in the mountains around Adjuntas, which the government banned in 1995; the land became the Bosque del Pueblo, a state forest the community helps manage. The organisation has run on solar power since 1999. When María left the whole island without power for months in 2017, Casa Pueblo's building became what Giving Green calls an "energy oasis": aid was handed out there, its radio station stayed on air, and people who depend on powered medical equipment were cared for. Since then it has installed systems at the fire station, a cinema, nursing homes, a school, local businesses and hundreds of homes; built with the Honnold Foundation and local merchants Adjuntas Pueblo Solar, a microgrid of 700 panels and a 1 MW battery serving 14 businesses and run by their own association (ACESA); powered 30 homes and a store in Alto de Cuba; and in 2025 linked two microgrids through a "microgrid orchestrator" built with three universities and a national laboratory. Its Community Laboratory for the Energy Transition trains technicians and young people. It also runs a forest school, Radio Casa Pueblo, a solar cinema and the Café Madre Isla coffee farm.

Casa Pueblo is a Puerto Rico nonprofit (Casa Pueblo de Adjuntas Inc) without a US return; gifts from the US go through its fiscal sponsor, HASER, whose Form 990 lists grants to it of $251,669 in 2022, $266,794 in 2023 and $373,966 in 2024. Giving Green evaluated it in 2026 for a client looking for climate giving in Puerto Rico and recommended a grant, without estimating its cost-effectiveness.

### How the impact happens

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Households and businesses buy less grid power | modelled | 40% | about {{row:kwh_per_project_year}} kWh a system a year at about 29 cents |
| Households keep power through outages, spending less on spoiled food and generator fuel | modelled | 17% | 27 to 200 hours of outages a year; generator fuel in long blackouts |
| People who depend on power survive a grid collapse | modelled | 22% | María's excess deaths, a third from losing power at home; most of those averted at 70 or older |
| Power plants burn less oil, gas and coal | modelled | 14% | Puerto Rico's grid is 93% fossil, with heavy smoke |
| Other customers pay the grid's fixed costs (harm) | modelled | 8% | about 11 cents of each kWh pays for wires and debt |
| Others copy the microgrids, the orchestrator and the training; community solar rules | catch-all | 9% | about 20 households a year served sooner, at the mobiliser's share (your setting) |
| Illness and distress in outages beyond deaths | catch-all | 3% | no per-household evidence |
| The public's use of the plaza, the fire station and the radio | catch-all | 3% | |
| Local jobs and skills | catch-all | 1% | |
| Battery waste (harm) | catch-all | 1% | systems failing early are in the years a system works |
| Forest school, radio and culture | left out | about 5% | a separate programme line, no evidence that sizes it |
| Past campaigns against mining and a gas pipeline | ruled out | | won in 1995-1996 and 2012; today's spending doesn't buy them |

The version modelled is the programme as it runs: systems for single homes of vulnerable people, community buildings and small businesses, about {{row:projects_per_year}} a year (shares at the defaults, of the total with the catch-all). The bill savings and the outage costs are one money value per person, each counted once; the deaths are counted apart from any money value. As a ceiling check, the deaths averted a year come to a vanishing share of the deaths a grid collapse brings to Puerto Rico.

### How the model works

The model follows the site's template for social services in rich countries, with a branch for the tonnes:

- **Cost.** Our estimate of Casa Pueblo's spending in a recent year, {{row:total_expenses}} ({{range:total_expenses}}), from the $350,000 operating budget it gave Giving Green plus project grants anchored on HASER's grants to it; {{row:program_expense_share}} of it programmes (HASER's own share) and {{row:energy_share}} of that the energy work. The energy work's share of overhead brings the cost to about {{row:cost_total}}.
- **Reach.** {{row:projects_per_year}} systems a year, the pace of 2023-2025 that the cost is for (about 150 homes by late 2020, over 100 homes and 30 businesses by 2022 in press counts, more than 400 systems by 2025 in Casa Pueblo's), {{row:home_equivalents_per_project}} households' worth of people each, at Adjuntas's 2.95 people a household: about {{row:people_reached}} people.
- **Money.** Each system's electricity at the household price (29 cents a kWh, 2026), shared over the households it serves, plus {{row:outage_cost_per_home_year}} a year of outage costs avoided, valued per person on the log-consumption scale at half of Puerto Rico's average consumption over the systems' {{row:system_life_years}} years, discounted. The 11 cents of each kWh that paid for the grid's fixed costs now falls on other customers, valued at Puerto Rico's average consumption and subtracted.
- **Deaths.** María's 2,975 excess deaths (George Washington University) per Puerto Rican, a María-scale collapse in {{row:maria_scale_chance_per_year}} of years and shorter failures adding 30%, a third of the deaths from losing power at home, three times the average risk for the people served (George Washington University found 60% higher mortality in the poorest municipalities against 22% overall), and half of that risk removed by a home system, over {{row:system_life_years}} years. Each death is valued by age with GiveWell's weights: María's excess deaths were mostly of older people (82.6% at 65 or older), so we put {{row:share_70plus_of_over50}} of the deaths over 50 at 70 or older and {{row:share_80plus_of_70plus}} of those at 80 or older, a little younger than Puerto Rico's deaths in general since the people a home system protects most are on home dialysis, oxygen or insulin.
- **Tonnes.** {{row:kwh_per_project_year}} kWh a system a year at Puerto Rico's non-baseload rate (0.74 t CO₂e a MWh, eGRID 2023), {{row:grid_cleaner_over_life}} of it on average as the grid gets cleaner, less the panels' and batteries' own emissions, with Puerto Rico's plants' air pollution (several times the US power sector's sulfur and nitrogen oxides per tonne) through the site's climate conversion.
- **Adjustments.** {{row:counterfactual_adj}} of the benefit wouldn't have come anyway (rooftop solar is spreading and a federal fund pays for systems for very low-income homes), Casa Pueblo's share of the resources behind the systems {{row:attribution_share_shared}}, {{row:implementation_adj}} of the counted systems working as described (wear-out and storm damage are in the systems' life, small systems and weather in their output), a little funging, and the shared missing-data discount, plus a net {{row:unmodelled_benefits_adj}} for what isn't modelled: {{row:other_unmodelled_share}} of other benefits and harms, and the households others serve sooner by copying Casa Pueblo ({{row:replication_value_share}} of the modelled value) at the mobiliser's share, your setting.

### What drives the result

- **How much we count a programme whose results aren't measured** (a site-wide slider).
- **The discount rate** (a site-wide slider): the systems' benefits come over {{row:system_life_years}} years.
- **Casa Pueblo's spending and the energy work's share of it**, both our estimates.
- **Its share of the resources behind the systems** and **how many would have come anyway**.
- **The chance of another months-long blackout**, the served people's risk and the share of deaths a system averts.
- **How many systems Casa Pueblo installs a year lately**, from counts that change units.
- **The electricity a system supplies**, between Casa Pueblo's own emissions figure and what its panels could make.

### Biggest uncertainties

- Casa Pueblo publishes no accounts, so spending, its split and the co-funders' share are estimates.
- Its count of systems is its own, and the recent pace comes from counts that use different units (homes, then projects). The electricity they supply sits between its claim of 350 tonnes of CO₂ avoided a year (a floor of about 1,200 kWh a system) and what its panels could make (about 3,200), not from metering.
- We model the programme as it runs. Giving Green expects marginal money to go to the Living Energy Innovation Laboratory's staff and equipment, training and extending the microgrid around the town's plaza (p. 10). The laboratory is new and its value per dollar is unmeasured: microgrids serve more people per system but cost more, and the laboratory's value lies mostly in others copying the model, so a gift's marginal value may differ from the average modelled here in either direction.
- The deaths rest on one catastrophe: how often María-scale collapses come, and how many of their deaths a few panels and a battery prevent, are judgments on thin evidence.
- How far others copy the Adjuntas model, and whether Puerto Rico's community solar rules let microgrids spread, could make the replication route much larger than the catch-all counts.

### What isn't modelled

The forest school, the radio station, the cinema, the coffee farm and cultural work, about a third of programme spending by our estimate, are not modelled: no evidence sizes their effects and the forest is already protected. Illness and distress during outages, the public's use of the community systems, local jobs and battery waste are a net share on top, and others copying the model a share at the mobiliser's credit (gaps on the model's page).

### How this model was checked

Built in December 2026 from public sources; the mechanical checks (preflight) pass. An independent audit (round 1, December 2026) found one high and five medium problems, all fixed; the result went from 0.00108 to 0.00141 years of healthy life per $1,000:

- **Ages of the deaths averted** (high): every death over 50 had been valued at GiveWell's 50-74 weight, though the site values deaths at 70 or older in rich places with its five-year weights. Deaths over 50 are now split into 50-69 and 70 or older, and 70 or older into 70-79 and 80 or older, anchored on Puerto Rico's deaths by age (UN World Population Prospects) and the ages of María's excess deaths (Santos-Burgoa et al. 2018; Cruz-Cano and Mead 2019); the younger age shares are anchored the same way. The deaths branch fell by about two fifths.
- **Early failure counted three times** (medium): it is now in the systems' life only; the delivery adjustment keeps counted systems that never worked as described (80% to 90%), and the catch-all keeps battery waste only.
- **Electricity per system** (medium): the best guess had been the floor of Casa Pueblo's emissions claim; it is now 1,600 kWh (900 to 3,200), between that floor and what its panels could make, with the emission factor named.
- **Reach in the cost's years** (medium): the pace is now 2023-2025's from dated counts, 60 systems a year (35 to 90), not the 2017-2025 average of 50.
- **Replication credit** (medium): the share for others copying Casa Pueblo now multiplies the site's mobiliser setting rather than having its default typed in.
- **Consumption baseline** (medium): Puerto Rico's survey-scale consumption is now one shared figure (facts), with a proposal to add US territories to the site's rule.
- Smaller fixes: the route shares recomputed, the microgrid's battery as its source gives it, Giving Green's marginal uses moved to the uncertainties, and notes on the programme share (it cancels in the cost) and on the risk multiple (a household average).

### Sources

- Giving Green (2026), [Casa Pueblo: nonprofit evaluation](https://www.givinggreen.earth/research/casa-pueblo-nonprofit-evaluation) ([full report](https://cdn.prod.website-files.com/686d65ad3e40d1dc7eb801b4/69ebf161799f50346898eeb1_Nonprofit%20Evaluation%202026%20_%20Casa%20Pueblo.pdf)) and [Strategy report: Improving energy reliability and resilience in Puerto Rico](https://www.givinggreen.earth/research/improving-energy-reliability-and-resilience-in-puerto-rico-strategy-report).
- Arturo Massol Deyá (2025), [The energy insurrection with knowledge sovereignty](https://www.resilience.org/stories/2025-09-24/the-energy-insurrection-with-knowledge-sovereignty-casa-pueblo-and-the-community-laboratory-for-a-just-eco-social-transition/), Resilience.
- HASER Inc, Form 990 for [2024](https://apps.irs.gov/pub/epostcard/990/xml/2025/2025_TEOS_XML_11C.zip), [2023](https://apps.irs.gov/pub/epostcard/990/xml/2024/2024_TEOS_XML_11A.zip) and [2022](https://apps.irs.gov/pub/epostcard/990/xml/2023/2023_TEOS_XML_11A.zip) (IRS e-file), Schedule I.
- Context (Thomson Reuters Foundation), [In Puerto Rico, solar power microgrids boost hurricane resilience](https://www.context.news/climate-risks/in-puerto-rico-solar-power-microgrids-boost-hurricane-resilience) (2023).
- George Washington University, [2,975 excess deaths linked to Hurricane Maria](https://gwtoday.gwu.edu/node/9876) (2018); Kishore et al. (2018), [Mortality in Puerto Rico after Hurricane Maria](https://www.nejm.org/doi/full/10.1056/NEJMsa1803972), New England Journal of Medicine.
- US EPA, [eGRID2023 summary tables](https://www.epa.gov/system/files/documents/2025-06/summary_tables_rev2.pdf); NREL (2012), [life cycle greenhouse gas emissions from solar photovoltaics](https://www.nrel.gov/docs/fy13osti/56487.pdf).
- Associated Press, [Puerto Rico faces record electric rate](https://www.news4jax.com/business/2026/10/01/puerto-rico-faces-record-electric-rate-as-demand-and-costs-increase/) (2026); The San Juan Daily Star, [LUMA submits fuel, purchased power reconciliations](https://www.sanjuandailystar.com/post/luma-submits-fuel-purchased-power-reconciliations) (2026).
- Santos-Burgoa et al. (2018), [Ascertainment of the estimated excess mortality from Hurricane María in Puerto Rico](https://publichealth.gwu.edu/sites/default/files/downloads/projects/PRstudy/Acertainment%20of%20the%20Estimated%20Excess%20Mortality%20from%20Hurricane%20Maria%20in%20Puerto%20Rico.pdf), George Washington University; Cruz-Cano and Mead (2019), [Causes of excess deaths in Puerto Rico after Hurricane Maria](https://pmc.ncbi.nlm.nih.gov/articles/PMC6603484/), American Journal of Public Health; UN, World Population Prospects 2024, [deaths by age, Puerto Rico](https://ourworldindata.org/grapher/annual-deaths-by-age?tab=table&country=~PRI) (Our World in Data).
- Grist (2020), [He's bringing solar power to Puerto Rico, and political power to its people](https://grist.org/fix/hes-bringing-solar-power-to-puerto-rico-and-political-power-to-its-people); NBC News via Yahoo (2022), [Solar power is helping some Puerto Rico homes avoid Hurricane Fiona blackouts](https://news.yahoo.com/solar-power-helping-puerto-rico-190926594.html).
- US Census Bureau, American Community Survey 2020-2024 ([Census Reporter](https://censusreporter.org/profiles/05000US72001-adjuntas-municipio-pr/)); Utility Dive, [DOE funding for solar and batteries in Puerto Rico](https://www.utilitydive.com/news/DOE-funding-solar-batteries-puerto-rico/699183/) (2023).
