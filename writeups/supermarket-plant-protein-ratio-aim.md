### Summary

This is an idea, not a charity: a new group that would run corporate campaigns and give technical help so that supermarkets commit to selling 60% of their protein from plants and 40% from animals by 2040, starting in Australia. Ambitious Impact researched it in 2025 for its 2026 incubation programme; no charity has taken it up. Ambitious Impact's estimate, carried on to the site's scale, comes to **{{result}} years of healthy life per 1,000 dollars**. It is purely theoretical: an estimate of the idea, made before anyone ran it, projected from the Dutch supermarkets' commitments. It is shown on the Ideas page and never ranked.

### What the idea is

- **The problem.** About two thirds of the protein Australians eat comes from animals, mostly from chickens and fish, and supermarkets sell most of the food eaten at home.
- **The precedent.** In the Netherlands, 13 supermarkets with over 90% of the market have committed to shift their protein sales towards plants, 60:40 by 2030. Progress so far is slow: in their first year the plant share rose by about 1.3 percentage points.
- **The charity.** A group in a high-income country, Australia first, running corporate campaigns for protein-ratio commitments and helping supermarkets meet them (ranges, prices, promotions, placement), with yearly studies of what works.

### How the impact would happen

Campaigns win commitments; supermarkets change what they stock and promote; shoppers buy less animal protein and more plant protein; fewer meals of meat, fish, eggs and milk are bought, so fewer chickens, fish, pigs, cattle and sheep are raised, each of whose life holds days of pain; the animal products not bought would have released greenhouse gases; and eaters' health changes a little (less meat a gain, less fish a small loss). The supermarkets do the work because of the commitments, so the charity is credited the site's mobiliser's share of the good, not all of it.

### How the model works

Ambitious Impact's Main CEA tab:

- **Cost:** a new charity's standard fixed costs, two staff on Australia's median salary, a yearly study and the cost of corporate campaigning at charities that run such campaigns, about $1 million a year at scale, from 2026 to 2040, then five years of monitoring.
- **Reach:** supermarkets with {{row:market_share:evaluator}} of the market cut the animal protein they sell by {{row:animal_protein_reduction:evaluator}}, from today's 65.8% of protein from animals to 40%.
- **Animals:** the animals Australians eat or use each year (chickens, beef and dairy cattle, sheep, pigs, fish, laying hens), times Ambitious Impact's suffering-adjusted days (SADs) per animal from its 2025 figures, times the same cut.
- **Climate:** each product's emissions per kg (Our World in Data), less the emissions of the plant protein bought instead, for 53 million tonnes of CO2e at $0.21 per tonne, beside the animal bottom line.
- **Chance and timing:** a {{row:probability_of_success:evaluator}} chance of success; the shift counts from 2041, the year after the target, until 2051, by when Ambitious Impact assumes the ratio would have been reached anyway. Benefits are discounted at 1.4% a year plus the sheet's {{row:animal_protein_trend_raw:evaluator}} change in Australians' animal protein, a change over the two years 2020 to 2022 that the sheet uses as a yearly one; costs at 4%, with the costs of failed attempts spread over the successes.

The result is {{row:sads_per_dollar:evaluator}} SADs per dollar. The sheet's two other tabs are scenarios: a conservative one, in which supermarkets shift only 1.3% of animal protein as the Dutch did in their first year (about 12 per dollar), and an optimistic one with the target met in 2030 (about 375). The report quotes the Main CEA's figure and the idea is named for 2040, so we take it as the best guess and the other two as its range. In Ambitious Impact's own terms the site reproduces all 115 of the sheet's calculated figures it models.

### What drives the result

- At the site's default values the climate benefit carries most of the result and eaters' health most of the rest; the animals, whose weight is the animal slider (how much a chicken's pain counts against a person's), add little unless that slider is raised. Chickens are about four in five of the animals' SADs.
- How much of the ratio shift is less animal food eaten ({{row:cut_reaches_eaters}} in our view), rather than more plant protein sold or meat bought at other shops.
- The value of the tonnes (deaths per tonne of CO2e, the share that is methane) and of the health gain per kilogram of meat not eaten.
- Which of Ambitious Impact's scenarios is right: in the sheet they run from about 12 to 375 SADs per dollar; with our discounting the conservative one comes to about a twenty-fifth of the main estimate and the optimistic one to about a sixth more.
- The charity's share of the good the supermarkets do, and how many years the commitments count before the shift would have come anyway.
- The discount rate and the trend in animal-protein eating: the benefits only start 15 years out.

### Where we differ from Ambitious Impact

- **Australia's population:** the sheet's country table multiplies Australia's meat and fish supply per person by Afghanistan's population (40.1 million) instead of Australia's (25.9 million), so its chicken, beef, lamb, pork and fish totals and the animals behind them are 1.55 times too large. We use Australia's population; the sheet's egg and milk totals already do.
- **The trend in animal protein:** the sheet discounts every benefit by a further 6.9% a year for a fall in Australians' animal protein, but 6.9% is the change over two years, 2020 to 2022, from a high year. We use the long-run trend in FAO's food balances, {{row:animal_protein_trend_raw}} a year (2010 to 2024), with a range from -1.5% to no fall. This one correction about triples the result.
- **Retail and carcass weight:** the sheet multiplies emissions and protein per kg of retail product by FAO's kilograms of carcass (meat) and live weight (fish). We take retail meat as {{row:retail_vs_carcass}} of the carcass and fish product as {{row:fish_product_vs_live}} of the live weight.
- **Food eaten at home:** the sheet's 30.3% of food eaten out is a share of spending. A meal out costs more per kg than food bought for home, so by weight more of the food, {{row:share_consumed_at_home}} at our best guess, is bought in shops.
- **How much of the shift is less animal food eaten:** the sheet treats the whole move to 60:40 as less animal protein eaten. A supermarket can also meet a sales ratio by selling more plant protein, and some shoppers buy meat and fish elsewhere; we count {{row:cut_reaches_eaters}} of the shift (40% to 100%), for the animals, the tonnes and the health alike.
- **Animals counted by meals:** as in every diet-change model on the site, the animals are counted through the meals not bought (meat, fish, eggs and milk), at the shared suffering per meal replaced, scaled to Australia's mix of animals from Ambitious Impact's own per-animal figures ({{row:meal_mix_vs_reference}} of the shared Latin American reference meal, which holds far more fish), and to Australia's mostly cage-free hens for the eggs. This also counts the good days of the animals never bred, when that setting is on. The sheet's per-animal figures remain in the evaluator view, with two changes in ours that only move the split by species: Australian broilers are fast-growing (the sheet averages fast- and slow-growing breeds, as Denmark is phasing out fast-growing ones), and Australian hens are housed as Australia's are, not as Denmark's.
- **Species weights:** the shared per-meal figure is in Ambitious Impact's 2024 SADs, which build in its own weight for each species (a hen 46.4% of a person, a pig 63.3%). We take those out and weigh each species' days against a chicken's by Rethink Priorities' estimates, with beef and dairy cattle and sheep counted as pigs, as in every meal model; the chicken slider then turns them into healthy years.
- **Scenario range:** the sheet's conservative and optimistic tabs differ from the main one mainly in how much is cut and when the years counted start, so their ratios to it depend on the discounting. We recompute them with ours.
- **Years counted:** the sheet counts 11 years, 2041 to 2051. We count the site's shared years a won reform counts.
- **Animals eaten away from home:** the sheet cuts only the food eaten at home for the protein and emissions, but counts the animals behind all consumption for the SADs. Counting by meals bought for home applies the at-home share to the animals too.
- **Production response:** the sheet counts each unit not bought as a unit not produced. We use the site's shared fall in production per unit fall in purchases ({{row:production_response}}, and milk's own, {{row:production_response_milk}}, for the dairy cows and milk's share of the tonnes), since lower prices lead others to buy a little more.
- **Discounting:** the site's shared rate for costs and benefits instead of Ambitious Impact's 4% and 1.4%; the yearly fall in consumption stays on top, as in the sheet.
- **First-year costs:** the site's shared first-year budget of a new charity, the same $130,000 best guess with a range.
- **Mobiliser's share:** the supermarkets' changes are credited to the charity at the site's shared share, where the sheet counts them all.
- **Credit among campaigners and staff pay:** with credit by share of resources on, the charity shares the credit with other groups campaigning on the same commitments, and staff's forgone pay counts as part of the cost.
- **Thin evidence:** an idea estimate rests on projections, not the charity's own results, so the whole result takes the site's shared discount for missing data.
- **Climate and eaters' health:** the sheet's tonnes sit beside its animal bottom line, not in it; we count them in the result through the site's climate conversion (with the shared share of methane, since the sheet has no split by gas, and the shared air pollution from farm ammonia), with the same scenario factor, share of the shift that is less food eaten, production response and shares of credit as the animals. We also count the change in eaters' health from the meat and fish not bought, with the shared diet figures, delayed by the shared lag. The sheet counts neither in SADs.

### Biggest uncertainties

- Whether supermarkets in Australia would commit at all, and whether commitments would be met: the Dutch supermarkets look off track for their own 2030 target, which is why the conservative scenario is so much lower.
- How much of the ratio shift is less animal food eaten: our {{row:cut_reaches_eaters}} is a judgment, and the Dutch monitoring so far measures the sales ratio, not the fall in meat bought.
- The 15% chance of success (we give it a range of 5% to 30%) and the 2050 date by which the shift would have come anyway are guesses.
- Whether Australians' animal-protein eating keeps its slow long-run fall or drops faster, which would leave less for the commitments to cut.
- The suffering per meal for Australia's mix of animals, especially for fish, and the welfare weights of fish against chickens.
- How much the health gain per kilogram of meat not eaten really is: the evidence for unprocessed red meat is weak, and chicken, most of what is cut, carries little risk.

### What isn't modelled

- Health effects of the eggs and milk not bought, and of the plant foods bought instead beyond what the shared figures hold.
- Effects beyond Australia: other countries' supermarkets following, or international chains spreading commitments.
- Out-of-home eating (restaurants, canteens), which the supermarket commitments don't reach.

### Sources

- Ambitious Impact, Advocating for 60:40 plant:animal Protein Sales Ratios by 2040 (report, July 2025, by Margaret Hegwood and Vicky Cox; CC BY 4.0, [Zenodo record 16314128](https://zenodo.org/records/16314128); [PDF](https://370b8129-500b-4a5d-99f2-ce6886702186.usrfiles.com/ugd/370b81_b4ae7ed3128f4f0dbeaf765a5f8e5d0d.pdf)) and its [cost-effectiveness sheet](https://docs.google.com/spreadsheets/d/1-32FYjEuUfrvkfW63WRTV96J-oGkMoLY5yeLSOzJsj0/edit).
- Ambitious Impact's [sentience and welfare range estimates](https://docs.google.com/spreadsheets/d/1bgnTeETRkpnyKZZXDhO5OBl6L2a0OYN1ntnYHL6vz34/edit) used in its SADs.
- [Our World in Data, animal protein consumption per person](https://ourworldindata.org/grapher/animal-protein-consumption?country=~AUS) (FAOSTAT food balances), for Australia's long-run trend.
- Koomson, Martey and Temoso, [Employment-related time poverty, time stress and food away from home behaviour](https://rune.une.edu.au/web/handle/1959.11/63835), Appetite 204 (2025), the sheet's source for the 30.3% of food spending that is on food eaten out.
- Food Standards Australia New Zealand, [Overview of the egg industry in Australia](https://www.foodstandards.gov.au/sites/default/files/2025-09/P1060%20SD5%20-%20Overview%20of%20egg%20industry%20in%20Australia.pdf) (2025), for Australian hens' housing.
