### Summary

Evergreen Collaborative is a US climate policy group that drafts federal and state climate legislation and pushes for it to be carried out. Giving Green estimated in 2022 that its work on implementing the Inflation Reduction Act (IRA) would keep a tonne of CO₂-equivalent out of the air for about $4.88. On our scale that is **{{result}} years of healthy life per $1,000**: these tonnes, mostly from US power plants, avoid heat deaths decades from now (discounted like any future good) and a little air pollution at once, since US plants make little smoke per tonne.

The model reproduces all 7 of Giving Green's calculated figures in its spreadsheet.

### What the charity does

Evergreen grew out of Governor Jay Inslee's 2020 climate campaign. It writes detailed climate policy (its plans fed into the IRA's clean-energy tax credits), lobbies Congress and the administration, and since 2022 works on making sure the IRA's money is spent well, at federal and state level.

### How the impact happens

Giving Green's back-of-the-envelope chain:

1. The IRA's climate provisions are about $369 billion and are projected to cut about 6.3 billion tonnes by 2032 (Princeton's ZERO Lab): about $59 a tonne.
2. Evergreen is likely to work on about $180 billion of those provisions.
3. Its influence is guessed at 0.25% of that money: about $450 million of IRA spending done well that otherwise wouldn't be, worth 7.7 million tonnes at the IRA's average cost.
4. Half of the $7.5 million budget Evergreen aimed for (its 2022 budget was $5 million) goes to implementation each year, over the IRA's decade.

### How the model works

Giving Green's rows come first, ending at its bottom line in dollars per tonne, followed by its comparisons with an offset price and with its $1-a-tonne benchmark. Our steps follow:

- **Tonnes per dollar:** one over the cost per tonne, discounted for the years until the tonnes are avoided.
- **Air pollution per tonne, from US evidence:** the shared climate rate, "Deaths caused by one more tonne of CO₂", counts deaths from heat and from the fine particles that come with burning fossil fuels, at the world average. Most of the IRA's cuts come from US power plants, and the IRA's health modelling (Energy Innovation and Resources for the Future, 2022) finds about a fortieth to a hundred-and-fiftieth of that average smoke deaths per tonne. The model's row "Air pollution these tonnes cut, relative to an average fossil-fuel tonne" is 0.013 (0.005–0.027), the middle of the two studies on a log scale; every tonne also counts for its heat deaths.
- **Staff pay:** with credit by share of resources on, staff's forgone pay counts as part of the cost.

The site turns these tonnes into years of healthy life through the deaths they avoid: the heat part of "Deaths caused by one more tonne of CO₂" (23%), discounted at "Next year's good counts less by" over "Years until the heat deaths from a tonne of CO₂", plus its air-pollution part times the model's air-pollution row, at once; each death valued by the age it comes at, like every death on the site.

### What drives the result

- **Evergreen's influence on IRA implementation** (0.25%), Giving Green's guess, and the result moves in proportion. Giving Green gives no range; ours runs from 0.05% to the 0.5% in Giving Green's draft.
- **The IRA's average cost per tonne**, which assumes the money Evergreen affects is as effective as the IRA as a whole.
- **Deaths caused by one more tonne of CO₂** and the discounting of heat deaths, values you set.

### Where we differ from Giving Green

- **Deaths valued by age.** Each death a tonne avoids is valued at GiveWell's moral weight for the age it comes at, over the ages of today's heat and air-pollution deaths (GBD 2023: most are of people over 50), about 30 and 24 healthy years, where the site used GiveWell's all-ages adult value (36.6) until late October 2026: the same rule as every death on the site.
- **Giving Green's published figure, not its sheet's.** Giving Green's spreadsheet leaves out the ×10 its own note and write-up describe: it divides by one year of Evergreen's implementation budget ($3.75 million) and gets $0.49 a tonne, while the note on that cell says "multiplied by 10 years of activity" and the write-up reports $4.88, the same calculation with ten years. Our view uses Giving Green's $4.88; the evaluator view keeps the sheet's cells so they reproduce.
- **Tonnes become healthy years** through the shared climate rate. Giving Green stops at dollars per tonne.
- **US power tonnes count their own, small air pollution**, from the IRA's health modelling, not the world average: about 1.5 times what heat deaths alone give (1.2–1.9 across the two studies). Before October 2026 the site counted heat only (0.031).
- **Future deaths are discounted.** Like every model on the site, ours discounts future good at the shared rate.
- **The wait for the tonnes is discounted.** Giving Green counts a tonne the same whenever it is avoided; the Inflation Reduction Act's cuts through 2032 grow over the decade, so the tonnes come about 4 years after the money (2 to 7, our judgment from Giving Green's dates). Like every future benefit on the site, the tonnes are discounted for that wait at the shared rate, in both of the site's views, since Giving Green takes no view on discounting.
- **Staff pay:** with credit by share of resources, staff's forgone pay (our judgment for policy work) counts as an in-kind contribution.
- **Credit for what others carry out.** The tonnes are cut by governments, international bodies or companies acting on what the charity argued for. Our view credits the charity the share of that good set under Your values, "This charity's share of the good done with money, work or budgets it brings in" ({{row:mobiliser_share}} by default), like every model of advocacy on the site. The evaluator view keeps 100%.
- **Methane counted by its own timing.** A small part of the Inflation Reduction Act's cuts is methane ({{row:methane_share}}, a shared figure), which our view values by methane's own timing and the ozone it forms, like every climate model on the site.

### Biggest uncertainties

- Whether better implementation work changes how much of the IRA's money cuts emissions, and by how much: Giving Green calls its 0.25% a conservative but highly uncertain guess.
- Since 2025 much of the IRA's clean-energy money has been cut back or repealed, which this 2022 estimate doesn't reflect.
- Giving Green's 2021 estimate for Evergreen ($0.54 a tonne, from its work on the Clean Electricity Performance Program and clean-energy tax credits) is also on the site, but no longer counts: Giving Green replaced it with this one.

### What isn't modelled

Evergreen's state-level policy work, its work on permitting reform and other legislation, and benefits of the IRA other than lower emissions.

### Sources

- Giving Green, [Evergreen Collaborative: Top Climate Nonprofit Evaluation](https://www.givinggreen.earth/research/evergreen-collaborative-top-climate-nonprofit-evaluation) (deep dive, November 2022) and its [Evergreen BOTEC 2022 spreadsheet](https://docs.google.com/spreadsheets/d/1HXTp73zZdKjeDJf4HG5HJgC1pfFWWZwzyKDzw1uz5yE/edit). © Giving Green Research Group; all rights reserved.
- Princeton ZERO Lab, [REPEAT Project preliminary report on the IRA](https://repeatproject.org/docs/REPEAT_IRA_Prelminary_Report_2022-08-04.pdf) (2022): the IRA's projected emission cuts.
- Energy Innovation (2022), [Modeling the Inflation Reduction Act using the Energy Policy Simulator](https://energyinnovation.org/wp-content/uploads/2022/08/Modeling-the-Inflation-Reduction-Act-with-the-US-Energy-Policy-Simulator_August.pdf), and Resources for the Future (2022), [benefits of the IRA for public health](https://www.rff.org/news/press-releases/benefits-of-the-inflation-reduction-act-on-public-health-emissions-and-more-outweigh-costs-new-research-finds): air-pollution deaths the IRA avoids.
- Clare and Vargas (2026), [Cross-cause cost-effectiveness: climate change versus global health and development interventions](https://rethinkpriorities.org/research-area/climate-change-versus-ghd-interventions/), Rethink Priorities: the deaths per tonne behind the shared climate rate.
