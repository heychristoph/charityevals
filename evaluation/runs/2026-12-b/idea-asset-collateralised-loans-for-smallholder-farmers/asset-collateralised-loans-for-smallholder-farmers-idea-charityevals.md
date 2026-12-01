### Summary

This is an idea, not a charity. An incubator's 2025 idea list proposes asset-collateralised loans for smallholder farmers. This model fills the idea in, as our own version, as a new charity in Kenya that helps lenders serving smallholders (dairy cooperatives' savings and credit cooperatives, or SACCOs, and farmer microfinance institutions) offer loans for farm assets that are secured on the asset itself rather than on savings deposits and guarantors. Counting a dollar as part of the new charity's first five years, with the shared chance that a new organisation succeeds and the lenders sharing the credit, it comes to about **{{result}} years of healthy life per 1,000 dollars**. The biggest uncertainty is how much a farm asset bought on credit raises a household's consumption once the loan is repaid: no trial of farm-asset loans measures it.

### What the idea is

Smallholder farmers often cannot borrow for a lumpy asset that would pay for itself, such as a rainwater tank, a dairy cow or an irrigation pump, because lenders ask for savings deposits or guarantors worth much of the loan. If the asset itself secures the loan, and the lender can take it back when a borrower stops paying, the deposit can be small. In a trial with a Kenyan dairy cooperative's SACCO ([Jack, Kremer, de Laat and Suri](https://www.nber.org/papers/w22686)), 2.4% of farmers took a water-tank loan under the SACCO's standard terms, about a quarter when 75% of the loan was secured on the tank and a 25% deposit was needed, and 42% to 44% with a 4% deposit; 0.7% of the tanks were repossessed and every loan was recovered. After the trial the SACCO kept the 25% deposit loans on its own funds, and thirteen other SACCOs and Equity Bank took up similar tank loans.

The idea's own write-up was not read for this model (it was built under rules that exclude the source's report), so the programme is ours: a charity that does not lend itself but helps lenders design the contract, line up asset suppliers, set up repossession and train loan officers, then moves on to the next lender. It works in Kenya, where the trial was run and where SACCOs and farmer lenders are common. The lenders lend their own money; borrowers' interest pays for it. A version that lends from its own fund, or that pays for a loss guarantee, would need its own costs.

No charity runs this. Some lenders already finance farm assets in Kenya: the thirteen SACCOs and Equity Bank with tank loans, Juhudi Kilimo's loans for dairy cows and irrigation equipment, pay-as-you-go solar pumps, One Acre Fund's asset sales on credit. The charity works with lenders that don't yet offer such loans, and the model claims only the borrowers the others would not reach.

### How the impact would happen

A household that buys a farm asset on credit pays for it over a year or two and gains from it for some years more: more milk or crops, less time fetching water, and money that would have gone to the work the asset does. The lender's adoption of the loans lasts after the charity moves on, and other lenders would have come to it only later.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years (the site's shared span for ideas). Year one costs the shared first-year budget of an incubated charity, a pilot with one lender; later years the shared fixed costs plus about {{row:variable_costs_later_years}} a year for field staff, training and monitoring, growing into full size. That is about {{row:cost_total}} in all.
- **Reach**: by year five, about {{row:partner_lenders}} lenders (the contract spread to thirteen SACCOs and a bank in seven years with no one promoting it) making about {{row:loans_per_lender_per_year}} asset loans each a year (the trial's lender's members times the take-up on the 25% deposit terms it kept, spread over five years), {{row:asset_loans_per_year}} a year at the hoped-for size, times the share of that a running new charity reaches ({{row:scale_share_if_running}}): about {{row:households}} households a year.
- **Effect**: no trial of farm-asset loans measures consumption. A trial of hire-purchase finance for business assets in Pakistan ([Bari, Malik, Meki and Quinn](https://doi.org/10.1257/aer.20210169)) raised household consumption by about {{row:bari_itt_consumption_gain}} for those offered it, net of their payments, steady from three to 24 months; with {{row:bari_takeup}} taking it up, that is {{row:bari_gain_per_borrower}} for a borrower. Its assets cost about {{row:bari_asset_share_of_consumption}} of a year's household consumption; a Kenyan farm asset, the trial's tank at today's prices times the asset mix, about {{row:asset_share_of_consumption}}, so the gain is scaled down; and about {{row:new_investment_share}} as many Kenyan borrowers as Pakistani ones buy an asset they would not otherwise have bought (in the Kenyan trial a third of the extra loans paid for tanks households would have bought anyway), which leaves {{row:gain_ratio}} of consumption. It holds for the measured two years, then fades at {{row:fade_rate}} a year for {{row:tail_years}} more years as the asset wears out.
- **Years**: each lender's loans count for the shared years an adopted change counts ({{row:years_of_impact}}), starting about {{row:years_until_effect}} years after the gift, discounted.
- **Deaths**: the site's shared share for deaths averted by higher incomes in poor households ({{row:mortality_uov_ratio}} of the consumption value), from cash transfers; no study of asset loans measures it.
- **Adjustments**: {{row:evidence_adj}} for how far a business-asset trial in urban Pakistan carries to Kenyan farm assets; {{row:counterfactual_adj}} for borrowers other asset lenders would have reached; the charity's {{row:attribution_share_shared}} share of the support work times the shared mobiliser's share, because the lenders lend their own money; the shared success step ({{row:organisation_success}} that the charity keeps going, its failure costs counted); and the shared missing-data step.

### What drives the result

- the mobiliser's share and the years an adopted change counts (shared);
- how many loans each lender makes a year, and how many lenders;
- the missing-data step (shared);
- the consumption gain in the Pakistani trial, the size of the asset, and how far the gain carries to farm assets.

About one draw in five of the simulation is zero: the new charity closes.

### Biggest uncertainties

- **What a farm asset earns.** The Kenyan tank loans changed water, time and girls' schooling but not milk production measurably; a business machine in Pakistan raised profits and consumption. Cows and pumps likely earn more than tanks; the model's evidence step and range cover both.
- **Reach.** How many lenders a small charity can bring to the contract, and how many members borrow each year once the first round's pent-up demand is met, are guesses anchored on one SACCO's take-up.
- **Whether lenders keep it.** The trial's lender kept asset-secured loans afterwards, with a 25% deposit and a fee, and others followed; the model counts take-up on those terms. The 4% deposit terms that doubled take-up would need a loss guarantee the charity does not budget.

### What isn't modelled

- **Water tanks' other gains**: less time fetching water and girls staying in school, carried as a small share added to the result.
- **Lenders' margins**, small and going to cooperative members, added as a small share.
- **Repossessions and over-indebtedness**: 0.7% of the trial's loans were repossessed; no study measures distress from asset loans. Carried as a small negative share.
- **A loss guarantee or interest subsidy** the charity might fund is not in its budget.
- **Founders' and funders' alternatives** are not subtracted, as for every charity on the site; the founders' forgone pay counts as part of the cost when credit by share of resources is on.

### How this model was checked

Preflight passes. An independent audit (audit-cea, idea models) found in its first round that the Kenyan borrowers who would have bought the asset anyway were not netted (a third of the trial's extra loans), that the lenders already offering such loans in Kenya were not named, that the loans a year were anchored on deposit terms lenders don't keep, that the shared income-mortality share was replaced by a typed zero, and that the asset mix rested on a page that couldn't be reached. All were fixed except the asset prices, which remain a judgment (the page is now reachable but gives no prices); the result fell by about two fifths. The second round, a verification, found no high or medium finding; its lows (the additionality share derived from the 4% deposit arm rather than the 25% terms, a small overlap between it and other lenders, no price anchor for a heifer) are listed for the next update.

### Sources

- Jack, Kremer, de Laat and Suri, [Borrowing requirements, credit access, and adverse selection: evidence from Kenya](https://www.nber.org/papers/w22686) (NBER Working Paper 22686, 2016, revised 2019; Review of Economic Studies 2023): take-up, repossession, the tank's price, the tank's effects.
- Bari, Malik, Meki and Quinn, [Asset-based microfinance for microenterprises: evidence from Pakistan](https://doi.org/10.1257/aer.20210169) (American Economic Review, 2024): the consumption gain from asset finance.
- Carney, Kremer, Lin and Rao, [The endowment effect and collateralized loans](https://www.nber.org/papers/w30073) (NBER Working Paper 30073, 2022): borrowers prefer loans secured on the asset they buy.
- Meager, [Understanding the average impact of microcredit expansions](https://doi.org/10.1257/app.20170299) (AEJ: Applied, 2019); Dyer and Shapiro, [Pumped up: irrigation pumps in Kenya](https://doi.org/10.1016/j.jdeveco.2022.103034) (Journal of Development Economics, 2023): what credit and farm assets usually do.
- World Bank, Poverty and Inequality Platform: Kenya's survey consumption (the site's shared figure).
