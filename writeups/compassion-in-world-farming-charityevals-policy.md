### Summary

Compassion in World Farming campaigns for laws ending cages for laying hens and farrowing crates for sows. We model this work for its year to 31 March 2026: England's hen cage ban (consulted on in early 2026), England's promised move away from farrowing crates, and an EU ban on both, which it has pressed for since organising the End the Cage Age citizens' initiative. The result is **{{result}} years of healthy life per $1,000**: at the site's default values, what the laws would cost farmers and shoppers takes most of what the hens and sows gain, so the net is close to zero and its sign is uncertain.

### What the charity does

In the year it reached 100,000 petition signatures in three months for a ban on cages, won a Commons debate, held a parliamentary reception with the Defra minister and five food companies, and sent over 15,000 actions to Defra; England's Animal Welfare Strategy (December 2025) committed to move away from colony cages and farrowing crates, and a consultation on banning hen cages with a six-year phase-out ran from January to March 2026. It launched an action plan for free farrowing endorsed by four companies and held a roundtable with 17 companies, the National Pig Association and Defra. In the EU it took the European Commission to the Court of Justice over its unkept promise (a ruling is expected later in 2026), mobilised over 190,000 people to answer the Commission's consultation, coordinated company submissions and an investor letter for a ban, and its Italian office won a permanent Cage-Free Fund in Italy's 2026 budget.

### How the impact happens

A law moves the hens and sows that would otherwise still be in cages and crates when it applies, for the years a won law counts (the site's one figure), discounted from the middle of its phase-out. The charity is credited a share: its share of each campaign for this year's work, times the site's share for good done through governments and farmers who carry a law out. The hens' and sows' days of suffering spared count on Ambitious Impact's pain scale in chicken-equivalent days; the laws' costs to farmers and shoppers and the cage-free hens' extra feed count against them through the site's bridges.

### How the model works

The cost is 30% of the year's charitable spending (a shared judgment anchored on staff by work area; the accounts don't split spending by programme) with fundraising spread over it, at the 2025 average pound. England's hen cage ban reads the shared chance ({{row:ukban_p_law}}), phase-out, caged share and coverage; the charity's share for its year is {{row:ukban_attribution_share_shared}}. England's farrowing crates have no consultation yet ({{row:ukcrate_p_law}} chance). The EU branch counts the Commission's 151.8 million caged hens and 10.1 million sows at a {{row:eu_p_law}} chance of a law and {{row:eu_attribution_share_shared}} of the credit (the charity's share of the campaign times this year's share of it). Compliance costs: Defra's de minimis bound for England's hen ban; about 15% more to produce cage-free eggs than enriched-cage eggs in the EU (Animal Policy International's gaps on Eurostat's egg values); and about €125 a sow a year for free farrowing (a UK economic study's 1.6-3.5% of production costs). The year counts at the charity's next-dollar figure, {{row:marginal_vs_past_average}}, and every branch takes the missing-data step.

### What drives the result

The EU ban dominates both the animals' gain and the costs. Because the two nearly cancel, the result moves most with what tilts them: the suffering spared per hen out of an enriched cage, the extra cost of cage-free eggs and free farrowing, who bears the costs, and the weight on a chicken's and a pig's suffering. The chance of a law and the charity's share scale both sides together, so they change the size of the result, not its sign.

### Biggest uncertainties

- Whether the EU legislates: the Commission missed its 2023 promise and left the ban out of its 2026 work programme, though it says proposals come in the last quarter of 2026.
- The charity's share of campaigns run by many groups over many years.
- The cost of cage-free eggs and free-farrowing pens, and how much of it is a real cost rather than a price paid to other producers.
- The suffering a sow is spared without a farrowing crate, a judgment scaled from the gestation-crate figure.

### What isn't modelled

Other commitments in England's strategy that the charity pressed for (consulting on ending CO2 stunning of pigs, fish welfare at slaughter, labelling), Italy's Cage-Free Fund and Spain's ban on caged eggs in public purchasing are a share of effects not modelled; so is a small rise in piglets crushed in some free-farrowing pens. Other caged species in an EU ban (rabbits, ducks, quail, calves) are left out. The charity's other campaigns are not modelled (about 40% of its charitable spending).

### How this model was checked

Mechanical checks only so far (scripts/preflight.ts, the lint, invariant and simulation checks, `npm run check`). The independent audit (audit-cea) has not yet run; this section will record its rounds and what changed.

### Sources

- [Compassion in World Farming International, Report and Financial Statements, year ended 31 March 2026](https://opencharities.uk/ew/1095050/files/2026-03-31-accounts.md)
- [Defra, Animal Welfare Strategy for England published (22 December 2025)](https://defrafarming.blog.gov.uk/2025/12/22/animal-welfare-strategy-for-england-published)
- [Defra, Livestock populations in England at 1 June 2025](https://www.gov.uk/government/statistics/livestock-populations-in-england/livestock-populations-in-england-at-1-june-2025)
- [European Commission, reply to the End the Cage Age citizens' initiative](https://citizens-initiative.europa.eu/reply-and-follow-end-cage-age-european-citizens-initiative_en)
- [Brussels Times, End of Cage Age: Will the EU ban caged animal farming by end 2026? (26 March 2026)](https://www.brusselstimes.com/2045396/end-of-cage-age-will-the-eu-ban-caged-animal-farming-by-end-2026)
- [Animal Policy International, The Cost of Cage-Free Egg Imports (November 2026)](https://www.animalpolicyinternational.org/_files/ugd/71ce25_663c9ebe1509429e8cfc42b91d2a5b24.pdf)
- [Guy et al. (2012), Economic evaluation of high welfare indoor farrowing systems for pigs](https://core-prod.cambridgecore.org/core/services/aop-cambridge-core/content/view/D46513C59C68B5BB7EE24F17AE5ED408/S0962728600004401a.pdf/economic-evaluation-of-high-welfare-indoor-farrowing-systems-for-pigs.pdf)
- [EFSA (2022), Welfare of pigs on farm](https://doi.org/10.2903/j.efsa.2022.7421)
