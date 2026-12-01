### Summary

Village Enterprise helps the poorest households in rural East Africa start small businesses: a year of business training, a cash grant to a group of two or three entrepreneurs, mentoring and a savings group. The Life You Can Save puts its return at 3.9 dollars per dollar spent, from Village Enterprise's 2024 before-and-after monitoring in Kenya, Rwanda and Uganda. Taking only the gain that the randomised trial of Village Enterprise's own programme attributes to it, over the years it lasts, that is **{{result}} years of healthy life per 1,000 dollars**.

The model reproduces every calculated cell of The Life You Can Save's sheet. The Life You Can Save calls its cost-effectiveness figures highly approximate, and says this one likely overstates the programme's causal impact.

### What the charity does

Village Enterprise picks the poorest households in a village with a poverty scorecard, trains one entrepreneur from each, and forms them into business groups of two or three. After three months of training each group gets a cash grant to start a business, and a second grant six months later; local business mentors visit the groups through the year, and the entrepreneurs join savings groups. It runs the programme itself in Kenya, Uganda, Rwanda and Ethiopia and, increasingly, through governments and partner organisations elsewhere. In the year to June 2024 it trained 47,185 entrepreneurs.

### How the impact happens

1. **Reach:** the sheet covers 11,665 households in cohorts that ran from July 2023 to June 2024 in Kenya, Rwanda and Uganda, at a cost of 3.2 million dollars, grants included.
2. **The measured rise:** Village Enterprise surveyed the same households at the start and end of the year. Household consumption roughly doubled in Kenya and Uganda and rose by a quarter in Rwanda. There was no comparison group, so prices, harvests and seasons are in these figures too.
3. **Return:** a year of that rise for every household, plus one household's rise in assets and savings, over the cost: 2.6 in Kenya, 1.5 in Rwanda and 7.7 in Uganda, which average 3.9, The Life You Can Save's figure.
4. **What the programme caused (our step):** IDinsight's randomised trial of the same programme, run for the Development Impact Bond in western Kenya and eastern Uganda from 2018 to 2020, found households offered the programme consumed 7.3% more than control villages in Kenya and 3.6% more in Uganda, and held more assets.
5. **Value (our step):** that rise in consumption, for every member of the household, over the years it lasts.

### How the model works

The Life You Can Save's sheet comes first, country by country, ending at its average return. Our steps follow:

- **What would have happened anyway.** The before-and-after rise is replaced by the trial's: the trial's percentage rise, per household that took part (95.7% of those offered), applied to what the household would have consumed without the programme. About {{row:counterfactual_share_kenya}} of the measured rise survives this step in Kenya and {{row:counterfactual_share_uganda}} in Uganda; the rest would have happened anyway or reflects prices and timing. Rwanda wasn't in the trial and takes its average across the two countries, with a wide range. A further judgment ({{row:trial_transfer}}) carries the 2018-2020 trial to the 2024 cohorts: COVID-19 depressed the trial's effects, while the programme now also works in refugee settlements and arid counties.
- **How long it lasts.** The sheet counts one year; The Life You Can Save's write-up says the gain is assumed to last five. We take {{row:benefit_years}} years, discounted at the shared rate: the trial found no fading between households surveyed six months and two and a half years after the programme, and heavier graduation programmes kept their gains for years, but cash grants with light training in northern Uganda saw their gains gone by year nine.
- **Assets.** The trial's rise in net assets, savings included, replaces the sheet's before-and-after rise, and half of it is counted once, as if spent: the other half is what produces the lasting consumption gain already counted.
- **Valuing it.** A rise in consumption is valued in ln terms, the site's way for every income gain, against the consumption of the households served, for every member of the household (Village Enterprise's own household sizes, 4.5 to 6.2 people).
- **Pooling the countries.** Each country's return counts by its spending; the sheet takes a plain average, which weighs Uganda's high return as much as Kenya's larger spending.
- **Costs.** The sheet's costs are each country's own. The audited accounts for the same year add the East Africa regional costs and a share of management and fundraising, {{row:central_cost_ratio}} on top of the country programmes'.
- **Beyond consumption:** deaths averted by higher household incomes (the site's shared figure), gains to neighbours as the grants and the businesses' trade are spent locally (the site's shared figure), and a small share for food security, women's say in the household and wellbeing.

### What drives the result

- **How long the gain lasts:** two years or eight moves the result by more than three times.
- **The trial's effect,** especially Kenya's and Uganda's, and how well a 2018-2020 trial carries to the programme in 2024.
- **The value of a healthy year against income.**

### Where we differ from The Life You Can Save

- **The unit.** The Life You Can Save stops at dollars of gain per dollar; we value the gain as a rise in household consumption, the site's way for every income gain.
- **What would have happened anyway.** The sheet's before-and-after rise becomes the trial's rise over control villages: {{row:counterfactual_share_kenya}} of it in Kenya, {{row:counterfactual_share_uganda}} in Uganda and, by the trial's average, {{row:counterfactual_share_rwanda}} in Rwanda.
- **Years of gain.** Five, discounted at the shared rate, where the sheet counts one and doesn't discount.
- **Assets and savings.** The trial's rise, half counted, where the sheet adds one household's before-and-after rise.
- **Pooling.** By spending, where the sheet averages the three countries' returns.
- **Costs.** Regional, management and fundraising costs added from the accounts; with credit by share of resources on, staff's pay below market and the government's part in Rwanda.
- **Deaths averted by higher incomes, gains to neighbours and benefits beyond consumption,** which the sheet leaves out.

### Biggest uncertainties

- How long the consumption gain lasts beyond the two and a half years the trial saw.
- Whether the 2018-2020 trial in Kenya and Uganda, partly measured during COVID-19, holds for the 2024 cohorts and for Rwanda.
- Whether the sheet's 11,665 households and their costs, about a third of the three countries' spending that year, are typical of the programme.

### What isn't modelled

- Village Enterprise's programme in Ethiopia and its work through governments and partner organisations, which the sheet doesn't cover.
- The participants' own time spent on their businesses, which the consumption gain doesn't net out.

### Sources

- The Life You Can Save, [Village Enterprise Evaluation Hub page](https://www.thelifeyoucansave.org/evaluation-hub/village-enterprise/), [main evaluation document](https://docs.google.com/document/d/1TKhopQELH-qk3c8lyW5mklCjusHcayBY8x-nVGmVJdo/edit) and [cost-effectiveness sheet](https://docs.google.com/spreadsheets/d/1KsmFMUQRBhcE0XhQHWJ7b11XSmVu48bsj187IArGSkA/edit), 2025.
- Sedlmayr, Shah and Sulaiman (2020), Cash-plus: Poverty impacts of alternative transfer-based approaches, Journal of Development Economics 144.
- Blattman, Fiala and Martinez (2020), The Long-Term Impacts of Grants on Poverty: Nine-Year Evidence from Uganda's Youth Opportunities Program, AER: Insights.
- IDinsight (Gallardo et al. 2022), [Village Enterprise Development Impact Bond Evaluation Findings](https://www.idinsight.org/wp-content/uploads/2022/03/FinalReport-Village-Enterprise.pdf).
- Village Enterprise, [audited financial statements for the year to June 2024](https://villageenterprise.org/wp-content/uploads/2025/02/Village-Enterprise-Fund-FY24-Financial-Statements-Final.pdf).
- Banerjee et al. (2015), A multifaceted program causes lasting progress for the very poor, Science 348(6236).
