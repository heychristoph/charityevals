### Summary

Tradewater is a US company that finds old stocks of ozone-depleting refrigerant gases, mostly CFC-12, and destroys them before they leak, paying for the work by selling each tonne of CO₂-equivalent kept out of the air as a carbon offset. Giving Green takes the price of an offset, $18, as the cost of keeping a tonne out of the air. On our scale a dollar spent on the offsets, counted like a gift, comes to **{{result}} years of healthy life per $1,000**. The tonnes avoid heat deaths decades from now, but no air pollution, since no less fuel is burned.

The model reproduces all 13 calculated figures in Giving Green's spreadsheet, which re-computes the tonnes of two of Tradewater's destruction events in Ghana, and Giving Green's bottom line of $18 a tonne.

### What the charity does

Tradewater is a for-profit company (an LLC and a certified B Corp), not a charity: buying its offsets is not a tax-deductible gift. It collects CFC and HCFC refrigerants and halons from stockpiles and scrapped equipment in Latin America, Africa, the Middle East, Southeast Asia and the US, ships them to licensed incinerators, and sells the tonnes as offsets certified by Verra or the American Carbon Registry. Giving Green reports that offsets are all of its revenue and that it reinvests profit in new projects; its accounts aren't public. Since 2023 it also plugs orphaned oil and gas wells that leak methane, which this model doesn't cover.

### How the impact happens

Giving Green's chain:

1. Stocks of old refrigerants, banned from manufacture under the Montreal Protocol, sit in canisters and warehouses with no further use. Left alone, the offset protocols assume stockpiled gas leaks at 25% a year, so {{row:ef_stockpile}} of it within 10 years, and gas in scrapped equipment all at once.
2. Tradewater collects and incinerates the gas. Each tonne of CFC-12 destroyed is credited at its warming potential (10,900 tonnes of CO₂e over 100 years) times the share that would have leaked, less 7.5 tonnes of CO₂e per tonne of gas for transport and destruction: {{row:net_per_tonne_gas}} tonnes of CO₂e per tonne of gas in the two Ghana events Giving Green checked.
3. Each tonne is sold as an offset at $18. Because offsets are all of Tradewater's revenue, Giving Green takes that price as the cost of keeping a tonne out of the air, saying actual costs may be lower.

### How the model works

The first section reproduces Giving Green's spreadsheet: the gas destroyed in the two Ghana events (1.9 and 13.2 tonnes of CFC-12, all from stockpiles), the methodology's leak rates and warming potential, the baseline emissions, transport and destruction, and the net tonnes, with the revenue the sheet prices at $17 an offset (November 2022). It has no costs, so it doesn't feed the bottom line: it is Giving Green's check that an offset stands for a tonne. The bottom line is the price per offset over one tonne per offset.

Our steps follow:

- **Tonnes per dollar:** one over the price, times the tonnes a purchase adds per offset, discounted for the wait until the gas would have leaked.
- **The gases' own timing:** the site's climate conversion values a CO₂e tonne of any gas but methane as CO₂; this model gives the refrigerants their own timing (below).
- **Staff pay:** with credit by share of resources on, staff's forgone pay counts as part of the cost; for a company paying market wages, nothing.

The site turns these tonnes into years of healthy life through the heat deaths they avoid, the heat part of "Deaths caused by one more tonne of CO₂", discounted at "Next year's good counts less by" over "Years until the heat deaths from a tonne of CO₂". Destroying stored gas cuts no air pollution, so the air-pollution part counts nothing.

### What drives the result

- **The price per tonne**, $18, Giving Green's figure; the result moves in inverse proportion.
- **How much of an offset's tonne a purchase adds:** Giving Green's best guess is all of it, our range half to 1.3 times (below).
- **Deaths caused by one more tonne of CO₂** and the discount rate, values you set: the heat deaths come late in the century.
- **How much of the gas is CFC-12** and its warming over time against CO₂'s.

### Where we differ from Giving Green

- **A purchase counted like a gift.** A dollar spent on Tradewater's offsets is counted as buying tonnes at the sale price, as Giving Green does; the site's owner decided offsets are modelled like any charity.
- **How much a purchase adds.** An offset is a tonne already destroyed; a purchase adds tonnes only as far as its money pays for more destruction. Giving Green sees a high case for that (Tradewater has grown from a 50,000-tonne project to about 3 million tonnes a year and says it reinvests profit) but can't check it, as Tradewater's accounts aren't public. Our view takes Giving Green's best guess, one tonne per offset, with a range of ours: half, if half the money went to profit or the gas would have stayed sealed, to 1.3, since Giving Green says actual costs may be lower than the price.
- **The wait for the tonnes is discounted.** The gas would have leaked over the years after destruction (at 25% a year, worth the same as all of it about 2.8 years later), and the money pays for the next destruction about a year on: about 4 years from the purchase, 2 to 6, our judgment. Like every future benefit on the site, the tonnes are discounted for that wait, in both views.
- **The gases' own timing.** A tonne of CO₂e equals CO₂'s warming over 100 years only. CFC-12 is gone within a few centuries (lifetime 102 years), while part of CO₂ stays for millennia, so to 2300 a CO₂e tonne of CFC-12 warms about 0.7 times as much as a tonne of CO₂, but sooner: its heat deaths come about 9 years earlier at a 4% discount rate. Our calculation runs the IPCC's standard responses (the same calculation reproduces the site's figures for methane and CO₂) with the IPCC's latest warming potential, 11,200 against the 10,900 the credits use. The rest of the mix (other CFCs, HCFCs, halons; 10% by our judgment) is shorter-lived. Together the refrigerants' tonnes count {{row:gas_heat_vs_co2}} times the same tonnes of CO₂ at the defaults, and less at a lower discount rate. None of the gas is methane, so the methane row is 0.
- **Tonnes become healthy years** through the shared climate rate, with deaths valued by age and future heat deaths discounted like everything on the site. Giving Green stops at dollars per tonne.

### Biggest uncertainties

- Whether the stockpiled gas would really have leaked, and how fast. Giving Green calls the leak rate "a major source of uncertainty, as potentially gases in stockpiles could remain sequestered for a long time", while finding it valid that the gas would eventually leak.
- Whether offset money pays for more destruction or for profit: Giving Green's main concern, which it can't check without Tradewater's accounts.
- The price: $15 a tonne in Giving Green's 2021 recommendation, $17 in its November 2022 sheet, $18 on its page since January 2023. Giving Green last substantially updated the evaluation in January 2022 and has paused its work on offsets.
- The mix of gases Tradewater destroys today, which it doesn't publish.

### What isn't modelled

- The ozone layer: CFCs and HCFCs also destroy stratospheric ozone, which raises skin cancers and harms plants; Giving Green names it as a co-benefit without a figure. Left out, so the result is a little low.
- Tradewater's methane credits from plugging orphaned oil and gas wells, which Giving Green hasn't researched.

### Sources

- Giving Green, [Tradewater](https://www.givinggreen.earth/research/tradewater) (last substantially updated January 2022, lightly updated January 2023) and its [Tradewater model](https://docs.google.com/spreadsheets/d/1rG9LaxRejHO2Ed0JOL2hNWkpBDRtQj0D6byRSyXSDWk/edit) (30 November 2022). © Giving Green Research Group; all rights reserved.
- Giving Green, [The Best Carbon Offsets for Businesses' Net Zero Goals](https://www.givinggreen.earth/post/the-best-carbon-offsets-for-businesses) (17 November 2021): the earlier $15 a tonne.
- Climate Action Reserve, [Article 5 Ozone Depleting Substances Project Protocol](https://www.climateactionreserve.org/wp-content/uploads/2012/01/Article_5_ODS_Protocol_V2.0_Draft_for_Public_Comment.pdf): leak rates and transport and destruction emissions.
- IPCC AR6 WGI, [Table 7.SM.7](https://www1.maine.gov/dep/ftp/AIR/DATA/GHG_SUMMARIES/IPCC_2021_AR6_Table_7.SM.7.pdf): the gases' lifetimes and warming potentials; IPCC AR5 WGI, [Chapter 8 Supplementary Material](https://www.ipcc.ch/site/assets/uploads/2018/07/WGI_AR5.Chap_.8_SM.pdf): the responses behind their timing.
- Tradewater, [Halocarbons](https://tradewater.co/halocarbons/): the gases it destroys.
- Clare and Vargas (2026), [Cross-cause cost-effectiveness: climate change versus global health and development interventions](https://rethinkpriorities.org/research-area/climate-change-versus-ghd-interventions/), Rethink Priorities: the deaths per tonne behind the shared climate rate.
