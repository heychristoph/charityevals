### Summary

Farmers for Climate Action is an Australian movement of farmers and rural people that presses federal and state governments on climate policy and makes the farm case for wind, solar and transmission in the regions (A$1.9 million of expenses in 2024-25). Counting its work of 2021-22 to 2024-25 through the two outcomes with published figures against the same years' spending, a dollar given today does about **{{result}} years of healthy life per 1,000 dollars**. About two thirds of that comes from wind and solar farms built sooner because rural communities accept them, the rest from the 2024 New Vehicle Efficiency Standard and the money it saves car buyers; every outcome is shared with many other groups and none is measured for its work, so the figure is small and uncertain.

### What the charity does

Farmers for Climate Action (Farmers for Climate Action Limited, ABN 56 617 941 376, a registered charity whose gifts over A$2 are tax-deductible) is led by farmers and works in three ways: it takes farmers to Canberra and state parliaments and puts them in the media to argue for climate policy (vehicle emissions standards, the Safeguard Mechanism, emissions targets); it trains farmers in cutting on-farm emissions and adapting to a hotter climate (webinars, scholarships, toolkits); and it works for fair treatment of landholders who host wind farms, solar farms and transmission lines, with surveys of regional residents and reports on what renewables pay farmers. Its accounts report one programme: expenses were A$1.56 million in 2021-22, A$1.55 million in 2022-23, A$1.25 million in 2023-24 and A$1.93 million in 2024-25. Giving Green lists it as its top Australian climate charity, without a cost-effectiveness estimate; this model is ours.

### How the impact happens

Two outcomes have published tonnes. The New Vehicle Efficiency Standard, passed in 2024, makes car makers sell cleaner new cars; Farmers for Climate Action backed it with an open letter from more than 700 farmers, submissions and letters to MPs, answering the claim that it was a tax on utes. The government's impact analysis puts its cuts at 321 million tonnes over 2025-2050 and finds that buyers save more on fuel and maintenance than the dearer cars cost. Separately, opposition in farming districts slows some wind and solar farms and transmission lines; its polling, reports, farmer delegations and landholder guidance build acceptance, so farms are built sooner and burn less coal and gas in the meantime. Burning less fossil fuel near people also cuts air pollution.

### How the model works

The vehicle standard's branch: its tonnes a year (the impact analysis's total spread over 2025-2050, net of the electricity the extra electric cars draw, {{row:nves_net_of_charging}}) × the share of a won policy due to advocacy at all ({{row:p_success}}, a shared figure) × the years a won reform counts, discounted for the wait until 2025 × Farmers for Climate Action's share of the advocacy ({{row:nves_attribution_share_shared}}, {{range:nves_attribution_share_shared}}: the Electric Vehicle Council, the Climate Council, research institutes, health groups and motoring clubs had made the case since 2016) × the share that survives the opposition's pledge to repeal it ({{row:nves_implementation_adj}}). The buyers' net saving, from the impact analysis with taxes removed, is valued as their consumption on the site's scale with the same shares and counted in tonnes once.

The wind and solar branch: the tonnes a year of a year's new utility-scale wind and solar (the Clean Energy Council's count for 2022-2024, about {{row:ren_twh_per_gw_year}} terawatt-hours a gigawatt, displacing {{row:ren_tco2_per_mwh}} tonnes a megawatt-hour) × the share of a year all groups' work for rural acceptance brings that build forward ({{row:ren_years_brought_forward}}, a judgment) after a wait of two years × its share of that work ({{row:ren_attribution_share_shared}}, {{range:ren_attribution_share_shared}}, beside RE-Alliance, the Clean Energy Council and others).

Each branch takes the site's credit step for work that moves others' resources and the missing-data discount, since no study measures what its work changed. The period's outcomes are set against its average yearly spending of 2021-22 to 2024-25 in 2025 prices, converted from Australian dollars. The next dollar is valued at {{row:marginal_vs_past_average}} of the period's average: it ran a deficit in 2024-25 with reserves of about nine months' spending, so money binds somewhat; since November 2025 the Nationals and Liberals have dropped net zero and pledge repeals, so the ground is harder; and its 2026-2030 plan adds on-farm and nature-friendly farming work, whose climate effect per dollar is less certain.

### What drives the result

Wind and solar give about three fifths of the value, the vehicle standard's tonnes about a quarter, buyers' savings about 7% and its other work about 5%. The shared discount rate, the credit step for others' resources and the missing-data discount move the result most, then how far the work brings farms forward and the next dollar's value.

### Biggest uncertainties

How far any group's work brings wind and solar forward is a judgment with no measurement behind it (its range spans a factor of 25); so is its share of the work behind each outcome. The vehicle standard's future depends on the 2028 election: the opposition has pledged to repeal it. The impact analysis's tonnes are projections, which have run ahead of delivery before (the evidence adjustment, {{row:evidence_adj}}).

### What isn't modelled

Its campaign to strengthen the 2023 Safeguard Mechanism reform, its farmer training in on-farm emissions cuts, its 2022 election campaigning and changes to the Emissions Reduction Fund are a share of the modelled value ({{row:unmodelled_benefits_adj}}, {{range:unmodelled_benefits_adj}}), net of its part in stopping a carbon-capture trial in the Great Artesian Basin and its defence of farmers' diesel fuel rebate. The farm lobby's and the Nationals' backing of net zero in 2021, credited to it in part, counts for nothing since the Nationals and Liberals dropped net zero in November 2025. Transmission lines built sooner are covered only through the years-brought-forward judgment.

### How this model was checked

`npx tsx scripts/preflight.ts farmers-for-climate-action-charityevals` passes (schema, normalization invariants, units, sourcing and lints). No independent audit round has been run yet; its findings and fixes will be recorded in audits/farmers-for-climate-action-charityevals/.

### Sources

- Farmers for Climate Action, Annual Reports 2020-21 to 2024-25 (financial statements for the year to 30 June 2025) and Our Vision and Plan 2026-2030; ACNC Annual Information Statement data 2021-2024 (data.gov.au).
- Australian Government (2024), Cleaner, Cheaper to Run Cars: The Australian New Vehicle Efficiency Standard, Impact Analysis; Australian Government (2023), Reforms to the Safeguard Mechanism, Impact Analysis.
- Clean Energy Council, Clean Energy Australia 2023 to 2025; Australian Government, National Greenhouse Accounts Factors 2025; World Bank, consumer prices and household consumption for Australia.
- Giving Green (2021 and current), Farmers for Climate Action deep dive and Australian climate nonprofit evaluation.
