### Summary

Compassion in World Farming campaigns for laws ending cages for laying hens and farrowing crates for sows. We model this work for its year to 31 March 2026: England's hen cage ban (consulted on in early 2026), England's promised move away from farrowing crates, and EU laws on both, which it has pressed for since organising the End the Cage Age citizens' initiative and which the Commission's July 2026 Livestock Strategy scheduled as two separate proposals. The result is **{{result}} years of healthy life per $1,000**. At the site's default values the hen cage bans do more good than they cost: the hens gain more than the extra cost of cage-free eggs and the extra feed. The farrowing-crate laws do the opposite: what free farrowing costs pig farmers and pork buyers outweighs what the sows gain. The net is small next to its parts, and its sign is uncertain.

### What the charity does

In the year it reached 100,000 petition signatures in three months for a ban on cages, won a Commons debate, held a parliamentary reception with the Defra minister and five food companies, and sent over 15,000 actions to Defra; England's Animal Welfare Strategy (December 2025) committed to move away from colony cages and farrowing crates, and a consultation on banning hen cages with a six-year phase-out ran from January to March 2026. It launched an action plan for free farrowing endorsed by four companies and held a roundtable with 17 companies, the National Pig Association and Defra. In the EU it took the European Commission to the Court of Justice over its unkept promise (a ruling is expected later in 2026), mobilised over 190,000 people to answer the Commission's consultation, coordinated company submissions and an investor letter for a ban, and its Italian office won a permanent Cage-Free Fund in Italy's 2026 budget.

### How the impact happens

A law moves the hens and sows that would otherwise still be in cages and crates when it applies, for the years a won law counts (the site's one figure), discounted from the middle of its phase-out. The charity is credited a share: its share of each campaign for this year's work, times the site's share for good done through governments and farmers who carry a law out. The hens' and sows' days of suffering spared count on Ambitious Impact's pain scale in chicken-equivalent days; the laws' costs to farmers and shoppers and the cage-free hens' extra feed count against them through the site's bridges.

### How the model works

The cost is 30% of the year's charitable spending (a shared judgment anchored on staff by work area; the accounts don't split spending by programme) with fundraising spread over it, at the 2025 average pound. England's hen cage ban reads the shared chance ({{row:ukban_p_law}}), phase-out, caged share and coverage, and the shared share of the credit one year of all the groups' campaigning earns ({{row:ukban_year_share_all_groups}}), of which the charity's part is {{row:ukban_ciwf_share_of_year}}. England's farrowing crates have no consultation yet ({{row:ukcrate_p_law}} chance). The EU hens branch counts the Commission's 135.2 million hens in enriched cages (2025) at a {{row:eu_p_law_hens}} chance of a law; the EU sows branch counts 10.3 million breeding sows (December 2025) at a {{row:eu_p_law_sows}} chance, since the pig proposal comes later and is missing from the Commission's 2027 work programme. The two are drawn together: a sows' law comes only with a hens' law. The charity's EU credit is {{row:eu_attribution_share_shared}} (its share of the campaign times this year's share of it). Compliance costs read shared figures, one per physical change: about €8 a hen a year to keep a hen cage-free instead of in an enriched cage (a 15% higher cost of cage-free production, the central gap in Animal Policy International's estimate, on the EU's egg production value per hen), the same in England and the EU; and about €95 a sow a year for free farrowing (an EU farm-level study of a crate phase-out). Defra's de minimis assessment of England's ban (under £5 million a year, about £0.8 a hen) counts only egg businesses' direct cost after a long phase-out, with the higher cost passed on to shoppers, so it is a lower bound on one part of the cost. The year counts at the charity's next-dollar figure, {{row:marginal_vs_past_average}}, and every branch takes the missing-data step.

### What drives the result

The EU hens carry most of both the good and the cost. Per hen, the suffering spared outweighs the extra cost of cage-free eggs and the extra emissions at the site's default weights; per sow, free farrowing's cost outweighs the suffering spared. So the result rises with the chance of the hens' law and falls with the chance of the sows' law. It moves most with the suffering spared per hen out of an enriched cage, who bears the costs (the shared payer multiple), the cost of cage-free eggs and the weight on a chicken's and a pig's suffering; each can flip the sign within its range. The charity's share scales everything together, so it changes the size of the result, not its sign.

### Biggest uncertainties

- Whether the EU legislates: the Commission missed its 2023 promise; its Livestock Strategy (July 2026) schedules a hens and broilers proposal by the end of 2026 and a pigs proposal by mid-2027, and its 2027 work programme lists neither.
- The charity's share of campaigns run by many groups over many years.
- The cost of cage-free eggs and free-farrowing pens, and how much of it is a real cost rather than a price paid to other producers.
- The suffering a sow is spared without a farrowing crate, a judgment scaled from the gestation-crate figure.

### What isn't modelled

Other commitments in England's strategy that the charity pressed for (consulting on ending CO2 stunning of pigs, labelling), Italy's Cage-Free Fund and Spain's ban on caged eggs in public purchasing are a share of effects not modelled; so is a small rise in piglets crushed in some free-farrowing pens. Fish welfare at slaughter, also in England's strategy, is in our model of the charity's other campaigns. Other caged species in an EU ban (rabbits, ducks, quail, calves) are left out.

### How this model was checked

Round 1 of the independent audit (audit-cea, 8 December 2026) found three high and four medium findings, all fixed. The charity's other campaigns (40% of spending) now have their own model. The EU hens are the Commission's 2025 count (135.2 million in enriched cages of 391.6 million, was 151.8 of 387.4 million for 2023) and the share still caged without a ban is re-anchored on 2016-2025. The EU hens' cost is now one shared figure per hen, read by both cage-ban branches here and by every model costing a hen out of an enriched cage, so England's ban is costed the same way as the EU's (England's hens were costed at Defra's business-cost bound, a tenth of it; this turned England's hen branch from a clear gain to a smaller one). The free-farrowing cost is now an EU farm-level study's breeding-unit cost (€95 a sow, was €125 on an unverified cost base). The single EU law was split into a hens' law and a sows' law with their own chances, re-anchored on the Livestock Strategy and the 2027 work programme. The EU sows are the December 2025 count (10,291,000). The summary and this write-up now say which laws are a net good and which a net harm. Of the lows, the share of the credit a year of all groups' work earns on England's ban is now one shared fact read by every model crediting a group's year on that ban, so the credits add up, and the caged-share anchor is updated. The mechanical checks (scripts/preflight.ts, the lint, invariant and simulation checks, `npm run check`) pass.

### Sources

- [Compassion in World Farming International, Report and Financial Statements, year ended 31 March 2026](https://opencharities.uk/ew/1095050/files/2026-03-31-accounts.md)
- [Defra, Animal Welfare Strategy for England published (22 December 2025)](https://defrafarming.blog.gov.uk/2025/12/22/animal-welfare-strategy-for-england-published)
- [Defra, Livestock populations in England at 1 June 2025](https://www.gov.uk/government/statistics/livestock-populations-in-england/livestock-populations-in-england-at-1-june-2025)
- [European Commission, DG AGRI, eggs market situation (laying hens by way of keeping, 2025)](https://agriculture.ec.europa.eu/document/download/9bdf9842-1eb6-41a2-8845-49738b812b2b_en)
- [European Commission, DG AGRI, EU pigmeat market situation (December 2025 survey)](https://agriculture.ec.europa.eu/document/download/8664c88b-e509-47a7-8c5b-68820eee1f5d_en)
- [European Commission, reply to the End the Cage Age citizens' initiative](https://citizens-initiative.europa.eu/reply-and-follow-end-cage-age-european-citizens-initiative_en)
- [AHDB, EU strategy on livestock and protein explained (30 September 2026)](https://ahdb.org.uk/news/eu-strategy-on-livestock-and-protein-explained)
- [vegconomist, End the Cage Age proposals left out of the European Commission's 2027 work programme](https://vegconomist.com/politics-law/end-the-cage-age-proposals-left-out-european-commissions-2027-work-programme/)
- [Animal Policy International, The Cost of Cage-Free Egg Imports (November 2026)](https://www.animalpolicyinternational.org/_files/ugd/71ce25_663c9ebe1509429e8cfc42b91d2a5b24.pdf)
- [Malak-Rawlikowska et al. (2024), the farm-level economic impact of phasing out farrowing crates in the EU](https://www.mdpi.com/2077-0472/14/2/187)
- [EFSA (2022), Welfare of pigs on farm](https://doi.org/10.2903/j.efsa.2022.7421)
