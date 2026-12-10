### Summary

Original Power is an Aboriginal-led Australian charity that resources First Nations communities to decide what happens on their Country: it backs Traditional Owners who oppose gas fracking on their land, builds community-owned solar in remote Northern Territory communities, and founded the First Nations Clean Energy Network. Our model counts all its work from July 2021 to June 2024 and comes to **{{result}} years of healthy life per $1,000**. Almost all of that is a small chance that the opposition it supports delays the Beetaloo Basin's shale gas. The rest is Australia's first First Nations-owned community microgrid, at Marlinja. Nothing is measured: both parts rest on judgments, and the result's range runs over more than two orders of magnitude.

### What the charity does

Original Power spent A$4.38 million (about $2.9 million) in the year to June 2024, up from A$1.5 million two years before. Its statement to the Australian charities regulator lists four programmes but gives no money for each, so the model covers all its spending:

- **Defence of Country.** Support for native title holders who choose to oppose fossil-fuel projects, above all the Nurrdalinji Native Title Aboriginal Corporation and others in the Beetaloo Basin, plus Traditional Owners in Queensland, Western Australia and South Australia (the Adnyamathanha people against underground coal gasification at Leigh Creek).
- **Powering Alternatives.** Community-owned solar: the Marlinja microgrid (June 2024), the first prepaid-meter rooftop solar on a public-housing home in the Territory (Tennant Creek, 2021) and the West Island upgrade (July 2024).
- **First Nations Clean Energy.** The First Nations Clean Energy Network, which it founded in 2021 and ran as one of its programmes: policy work for First Nations people to own, share in and set the terms of clean-energy projects.
- **Self Determination.** Trainings, gatherings and guides for First Nations organisers, which feed the other three.

Giving Green recommends Original Power as one of its top Australian climate charities. It chose not to estimate its cost-effectiveness; this model is ours.

### How the impact happens

The model has two branches and a share for the rest.

- **The Beetaloo Basin.** If fully developed, the basin's gas would cause about {{row:gas_tonnes_per_year}} tonnes of CO₂e a year over its life (RepuTex's middle scenario, 5 to 89 million). Other suppliers would replace part of any gas left unproduced, so each tonne kept in the ground cuts world emissions by {{row:gas_net_share}} of a tonne (Resources for the Future's estimate for fossil fuels left unproduced). We give the whole opposition, native title holders, campaign groups, lawyers and landholders together, a {{row:gas_p_delay}} chance of delaying or shrinking the development for the years a won climate policy counts. Production was approved in 2023 and the first pilot wells are drilled, so this is a fight already well along. Original Power is credited with {{row:gas_attribution_share_shared}} of the opposition's work and the period with {{row:gas_period_share}} of its own part.
- **The Marlinja microgrid.** A 100 kW solar array and battery serving 16 of the community's 18 households, connected to a diesel and gas power station. Each year it saves about {{row:mar_tonnes_per_year}} tonnes of CO₂e over a life of about 20 years. The retailer credits each household's prepaid meter for the community's solar, and households are expected to save {{row:mar_bill_saving_share}} of their power bills. Original Power raised about A$750,000 of the cost and is credited with {{row:mar_attribution_share_shared}}; 5B and Goodwe donated the panels and inverters.
- **Other work.** The First Nations Clean Energy Network's policy work, other Traditional Owners' fights and the trainings add {{row:unmodelled_benefits_adj}} to the tonnes.

### How the model works

The model is a past average: what the three years of work did, divided by what they cost. Each branch's expected tonnes are discounted for the wait (the basin's full production is years away; the microgrid ran from mid-2024). They are then multiplied by Original Power's share and the evidence and missing-data steps. Money effects count in the same chain:

- the Marlinja households' bill savings, as a gain against their incomes (Aboriginal households in very remote parts of the Territory, 2021 Census);
- the value lost with gas left unproduced (developers' margins, royalties and the users' slightly dearer replacement gas), valued as rich-country payers' loss.

At the defaults these two roughly cancel.

The next dollar is counted at {{row:marginal_vs_past_average}} of the past average: Original Power ran a small deficit in 2023-24 with about nine months of spending in reserve, and the first microgrid and the network's founding are behind it.

### What drives the result

The Beetaloo branch is about 95% of the tonnes. Its value is the product of several uncertain shares: the chance of a delay, how much gas the basin would produce, Original Power's part among many opponents, and how much other gas fills the gap. Each is a judgment or a scenario, so the result spans a wide range: the page shows it beside the figure. The years a won delay counts and the shared discount rate also move it a lot, as in every climate model. The microgrid is small in tonnes. Most of its value to Marlinja, power that stays on and costs less, is in the bills and in health the model doesn't count.

### Biggest uncertainties

- **Whether the Beetaloo is delayed at all.** Production is approved and drilling is under way; Origin's exit in 2022, a win for the campaign, handed its stake to a keener developer and cut no tonnes. A 3% chance instead of 10% cuts the result to about a third; 25% raises it about two and a half times.
- **Original Power's share.** It is one of many groups, smaller than several. 2% to 12% are judgments.
- **The basin's size.** A small domestic field or a large LNG export project: 5 to 89 million tonnes a year.
- **Replacement gas.** Whether other fields and imported LNG fill the gap, or people use less gas.
- **The microgrid's output and savings.** No metered output or billing data is published; the 70% bill saving was a projection at the launch.

### What isn't modelled

- The First Nations Clean Energy Network's policy work, including the Commonwealth's First Nations Clean Energy Strategy (December 2024) and its A$70 million. It came after the period, buys few tonnes per dollar, and its cost to taxpayers would net much of it; it sits in the other-work share.
- Health effects of fewer prepaid-meter disconnections at Marlinja (41 a year on average in the region before).
- The value of culture, sacred sites and self-determination for their own sake.
- Royalties the native title holders would get from gas: valued here with the rest of the gas's lost value, at richer payers' incomes.

### How this model was checked

A new build (December 2026). It passes the site's mechanical checks (preflight); the independent audit rounds will be recorded in audits/original-power-charityevals/.

### Sources

- Australian Charities and Not-for-profits Commission, Annual Information Statement data 2022, 2023 and 2024 (data.gov.au): Original Power Ltd, ABN 98627048373
- Original Power (June 2024), Marlinja Solar Microgrid: a case study in community energy
- ABC News (7 June 2024), on the Marlinja microgrid and residents' power costs
- Australian Bureau of Statistics, 2021 Census QuickStats, Aboriginal and Torres Strait Islander people, very remote Northern Territory
- RepuTex Energy (October 2021), Analysis of Northern Territory gas basin emissions and carbon costs
- Prest, Fell, Gordon & Conway (RFF, 2024), Estimating the Emissions Reductions from Supply-side Fossil Fuel Interventions
- Markandya & Wilkinson (2007), Electricity generation and health, The Lancet
- The Conversation and the University of Melbourne (2022), on Origin's exit from the Beetaloo
- Giving Green (December 2021), Original Power: Australian Climate Nonprofit Evaluation and Spotlight
