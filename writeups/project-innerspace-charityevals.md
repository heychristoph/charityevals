### Summary

Project InnerSpace works to make next-generation geothermal power and heat cheap enough to be built almost anywhere. It maps the world's underground heat, brings oil and gas know-how into geothermal, funds research and makes the case to governments and investors. It builds nothing itself. Our model counts what its work of 2022-2024 adds to the deployment of next-generation geothermal, against what it spent in those years. It comes to **{{result}} years of healthy life per 1,000 dollars**. About four fifths of that comes from geothermal power replacing coal and gas power, the rest from geothermal heat replacing coal and gas in industry and district heating. The result is mostly uncertainty. Nothing measures how much this kind of enabling work moves deployment, and both how much of the pathway gets built and how clean the power it replaces will be are judgments.

### What the charity does

Project InnerSpace Inc, a US non-profit in Boston founded in 2022, spent $11.31 million in 2024, $9.86 million of it on programmes (Form 990). It spent $0.71 million in 2022 and $3.59 million in 2023, $15.6 million over the three years. In 2024, $2.49 million of its revenue was government grants for GEODE, and it ended the year with $16.5 million of net assets after a large unrestricted gift. Its return lists four programmes for 2024:

- **GEODE ($3.82 million).** A Department of Energy consortium it runs with the Society of Petroleum Engineers. It brings oil and gas drilling know-how to geothermal, builds open databases, and has written state roadmaps (Idaho, Oregon, Alaska, Oklahoma, Louisiana, Arizona).
- **GeoMap ($2.04 million, $1.19 million of it grants).** A free global map of underground heat and geology with over 400 layers of data, built partly with Google. By its own count about 5,500 organisations engage with it, and the IEA's geothermal outlook used it.
- **Outreach and Geothermal House ($1.00 million).** Events in New York, Austin, San Francisco, Washington, Davos and Nairobi, with over 4,000 participants in all. One company told Giving Green that the events helped it close three investment deals.
- **Other programmes ($3.00 million).** Ecosystem and partnership work: the Future of Geothermal reports (Texas first, then other states, India, Indonesia and the UK), policy studies with the IEA, Rhodium Group and the Carnegie Endowment, and advice to funders of first-of-a-kind projects.

GeoFund, its fund for community geothermal projects in low- and middle-income countries, made its first loan in 2025. Its advocacy arm, InnerSpace Action, and its investment company, Abundance Energy Group, began in 2026. All three come after the period modelled. Giving Green has listed it as a Top Climate Nonprofit since 2023 but chose not to estimate its cost-effectiveness.

### How the impact happens

Next-generation geothermal drills deep, with the horizontal wells and fracturing techniques of the oil and gas industry, to reach heat in rock that has no natural reservoir. It gives clean power at any hour, which grids running on wind and solar need. Costs are falling fast: the Department of Energy puts the first enhanced geothermal plants at about $14,700 per kW in 2023, down from $27,800 in 2021. The first commercial plant, in Utah, is due from 2026. What holds the field back is the risk and cost of the first wells, and the money to drill them.

Project InnerSpace aims at those barriers. The map lowers the cost of finding sites. GEODE brings in oil and gas engineers and firms. The reports and events give governments and investors reasons to back the first projects. If this brings plants forward, the tonnes come when they replace coal and gas, mostly in the late 2030s and 2040s.

Every route we listed:

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Developers and investors use GeoMap and its studies to find and finance sites sooner | modelled | 45% | the largest barrier the map lowers |
| Oil and gas engineers and firms bring drilling know-how through GEODE | modelled | 20% | its largest programme in 2024 |
| Governments adopt supportive rules from its regional cases and policy research | modelled | 20% | no policy yet traced to its work |
| Funders and investors back first-of-a-kind projects after its events and advice | modelled | 12% | what investors commit is under the mobiliser's share |
| GeoFund and seed grants for community and networked heat | catch-all | 2% | small, mostly after the period |
| Induced earthquakes, water use and gas from more wells | modelled | under 1% | a small negative share |
| What geothermal power costs against what it replaces, and public credits | left out | about 3% | either way and small by about 2040 |
| Oil and gas firms gain standing from leading geothermal | left out | about 2% | a harm Giving Green names; no anchor |
| Geothermal jobs for oil and gas workers | left out | about 2% | wages are a cost; no anchor for the politics |

The four modelled routes end in one change, next-generation geothermal built sooner. So they are counted once: one share of the deployment for all groups' enabling work, and one share of that work for Project InnerSpace. We model the global pathway because the map, the reports and the partners span the world. The United States alone is about a fifth of it.

As a ceiling, the model credits Project InnerSpace with {{row:attribution_share}} of the enabling work's share of the deployment, after the mobiliser's share. That comes to a few thousandths of a percent of the pathway's tonnes in the years counted.

### How the model works

The model starts from a yardstick rather than a forecast: the IEA's low-cost case for next-generation geothermal. It reaches 120 GW of power capacity by 2035 and 800 GW by 2050, plus over 10,000 PJ a year of heat for industry and district heating. That case assumes costs fall up to 80% by 2035; the IEA's medium-cost case is about a quarter of it. We judge that {{row:built_share}} of the low-cost case gets built. The pathway is read at about 2040, the middle of the years counted, where it stands at {{row:pathway_counted_share}} of its 2050 level.

- **Power.** Plants run {{row:capacity_factor}} of the year, the IEA's assumption. The power they replace has {{row:power_counterfactual_adj}} of coal's CO₂ per MWh: the grids of the 2040s are cleaner than today's, and in the IEA's own scenario the first plants replace other clean firm power before coal and gas.
- **Heat.** The heat replaces fossil heat with {{row:heat_counterfactual_adj}} of coal-fired heat's CO₂. Coal-fired heat is {{row:heat_coal_tco2_per_mwh}} tonnes of CO₂ per MWh (EPA factors, an 80% boiler).

Both lines include the methane that leaks from the mines and gas systems supplying the fuel replaced. Coal carries {{row:coal_share_of_displaced_tonnes}} of the displaced tonnes and gas the rest. Both lines then take these steps:

- All groups' non-commercial enabling work in the period gets credit for {{row:p_success}} of the deployment. That covers public research and demonstration programmes, data, standards, convening and advocacy.
- Project InnerSpace's share of that work is {{row:attribution_share_shared}}, by resources: its $15.6 million against roughly $0.6 billion to $1 billion from the Department of Energy, other governments, multilateral programmes and other non-profits.
- The developers and investors who build the plants keep the rest of the credit: the shared mobiliser's share.
- The tonnes count for the shared number of years a result counts, {{row:years_of_impact}}, after the shared 15-year wait for a new technology. Both are discounted at the site's rate.
- The shared missing-data step applies, since no study measures the effect.

Small shares are then added: {{row:unmodelled_benefits_adj}} for the remaining work, and a side effect of {{row:geothermal_harm_share}} for induced earthquakes and other local harms of drilling. The total is divided by a typical year's spending in 2022-2024, in 2024 dollars. That is {{row:average_spend_vs_year}} of 2024's spending, because the organisation grew fast. The next dollar is valued at {{row:marginal_vs_past_average}} of that average. The organisation has reported funding gaps each year, its newer work is harder ground (GeoFund's pilots came slower than planned), and its 2024 reserves are being spent down.

Each tonne is worth its share of heat deaths and the other damage of warming, plus the air-pollution deaths of the coal and gas not burned. Those are the site's shared figures, with smoke per tonne for coal displaced in Asia in the 2040s and for gas.

### What drives the result

Most of the spread comes from a few shared settings and four judgments of ours:

- **Shared settings.** The discount rate, the mobiliser's share, the years a result counts and the value of species lost to warming.
- **The enabling work's share of the deployment.** From 0.7% to 10%, the result moves about fourteen-fold.
- **Project InnerSpace's share of that work.**
- **How much of the pathway gets built.**
- **How clean the power that geothermal replaces will be.**

The next-dollar figure and the wait for the technology come after these.

For comparison, Giving Green's back-of-the-envelope estimate for next-generation geothermal as a whole is on its geothermal strategy sheet, not on this charity. It assumes US non-profits' advocacy raises the chance of the ambitious pathway by 15 percentage points and brings it 5 years forward, for $15 million a year over six years. For the US that gives about $3 per tonne (its range $1 to $43). Our chain credits less to each dollar for four reasons. It shares the credit with those who build the plants. It counts the tonnes only where the power replaced is fossil. It discounts the wait and the years counted. And it applies the missing-data step.

### Biggest uncertainties

- **Whether next-generation geothermal gets cheap.** The IEA's medium-cost case is a quarter of the low-cost case, and the technology must compete with wind and solar plus batteries, and with nuclear.
- **How much mapping, convening and research move deployment.** Plants turn mostly on cost, finance, demand and policy. Nobody has measured how much enabling work changes that, and Giving Green found no policy decision yet traced to GeoMap.
- **Project InnerSpace's share.** It is the hub of several pieces others use, but public research programmes spend many times its budget.
- **What geothermal replaces.** If it mostly replaces nuclear, hydro and other clean power, as in the IEA's own scenario for its first plants, the tonnes are small. If it replaces coal in China and India, they are large.

### What isn't modelled

- **GeoFund and seed grants.** Community geothermal heat in low- and middle-income countries and networked ground-source heat are in a small catch-all share. GeoFund's first loan came after the period.
- **Money.** We leave out what geothermal power costs against what it replaces, and the public credits that pay for it. Both are small and either way by about 2040: the IEA counts capacity only where it is the cheapest option, and US credits lapse for plants begun after 2035.
- **Oil and gas firms' standing.** The influence oil and gas firms may gain from leading geothermal, a harm Giving Green names, has no anchor.
- **Jobs.** Geothermal jobs for oil and gas workers are the plants' cost, not an extra gain.
- **GEODE's later research grants.** The Department of Energy planned up to $155 million of them, pending appropriations. They are not Project InnerSpace's spending.

### How this model was checked

Preflight passed before the first audit. The audit rounds are in `audits/project-innerspace-charityevals/`.

### Sources

- [Project InnerSpace Inc, Form 990 filings 2022-2024](https://projects.propublica.org/nonprofits/organizations/873285334)
- [Giving Green (2026), Project InnerSpace: Top Climate Nonprofit Evaluation 2026](https://www.givinggreen.earth/research/project-innerspace-top-climate-nonprofit-evaluation-2026)
- [Giving Green (2025), Project InnerSpace: Top Climate Nonprofit Evaluation](https://www.givinggreen.earth/research/project-innerspace-top-climate-nonprofit-evaluation)
- [Giving Green, geothermal strategy cost-effectiveness sheet](https://docs.google.com/spreadsheets/d/1EdM-r1ahy2tapn2JsaZ3NaG6k-EWBGYIHmE4_IjPg80)
- [IEA (2024), The Future of Geothermal Energy](https://iea.blob.core.windows.net/assets/cbe6ad3a-eb3e-463f-8b2a-5d1fa4ce39bf/TheFutureofGeothermal.pdf)
- [US EPA (2025), GHG Emission Factors Hub](https://www.epa.gov/system/files/documents/2025-01/ghg-emission-factors-hub-2025.pdf)
- [US Senate letter on Geothermal Technologies Office funding, May 2022](https://www.rosen.senate.gov/sites/default/files/2022-05/5.5.22%20FY23%20Geothermal%20Technologies%20Office%20Letter%20Final.pdf)
- [IEA (2025), Global Methane Tracker 2025](https://www.iea.org/reports/global-methane-tracker-2025/understanding-methane-emissions)
- [Markandya & Wilkinson (2007), Electricity generation and health](https://doi.org/10.1016/S0140-6736(07)61253-7)
