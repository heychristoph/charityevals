### Summary

Compassion in World Farming, founded in the UK in 1967 by a dairy farmer, campaigns against factory farming from offices in the UK, Brussels, France, Italy, the Netherlands, Poland, Spain, Czechia, Belgium, the US, China and South Africa. We model its two largest programmes for its year to 31 March 2026. Its Food Business programme, which wins and follows up food companies' commitments for chickens, comes to **{{result}} years of healthy life per $1,000**. Its campaigns for laws ending cages for hens and farrowing crates for sows in England and the EU come to **{{result:compassion-in-world-farming-charityevals-policy}} years of healthy life per $1,000**: at the site's default values, what the laws would cost farmers and shoppers takes most of what the hens and sows gain. Its other campaigns (END.IT, fish and octopus welfare, reducing animal products, UN and FAO work), about 40% of its spending, are not yet modelled.

### What the charity does

In the year to March 2026 the group (Compassion in World Farming International with its overseas branches) spent £16.5m: £11.5m on charitable activities and £5.0m on fundraising, with 175 staff on average. Its income fell to £14.0m as multi-year grants were spent, so it ran down its reserves to £6.7m (£3.1m free, about four months). The accounts split charitable spending only by three goals, not by programme; by staff numbers about 30% is the Food Business programme and about 30% the cage and crate laws.

The Food Business programme reports new Better and European Chicken Commitments for 112 million broilers a year in 2025 (Domino's Pizza UK & Ireland, France's two largest poultry producers LDC and Galliance, Hill's Pet Nutrition, Fresh, Pomona, Gruppo Fileni, and two US producers), runs ChickenTrack (in 2025 over 163 million chickens a year already raised under part of the standard at companies it tracks) and the Better Chicken Business Network (128 companies), and in China gives Good Farm Animal Welfare Awards to producers (14 winners in 2025 with more than 15 million birds a year). Its policy work won a petition debate and a place for its demands in England's Animal Welfare Strategy (December 2025), which committed to move away from colony cages for hens and farrowing crates; England consulted on banning hen cages in early 2026. In the EU it leads the End the Cage Age coalition and took the European Commission to the Court of Justice over its unkept 2021 promise to propose a cage ban; it mobilised over 190,000 people to answer the Commission's consultation and companies and investors to support a ban.

### How the impact happens

Each branch counts the days of an animal's disabling pain spared, on Ambitious Impact's pain scale, then converts them into chicken-equivalent pain days with Rethink Priorities' welfare ranges. A commitment counts the chickens a year it covers that weren't yet raised to the standard, for the years a won reform counts (the site's one figure), discounted from when the change comes, times the share of broiler commitments companies keep (the site's rate, 20%, after 18 UK chains withdrew in 2026) and the charity's share among the groups pressing the same companies. Accountability credits a year's share of the chickens newly raised under commitments the charity tracks, for what its pressure brought forward. A law counts the hens and sows it would move times the chance it passes, the charity's share of the campaign for this year's work, and the share moved once it applies. The extra feed slower-growing chickens and cage-free hens eat adds greenhouse gases, and laws (not voluntary commitments) carry their compliance costs to farmers and shoppers; both enter through the site's bridges.

### How the model works

Costs are the audited group accounts, converted at the 2025 average pound, with fundraising (30% of spending) spread over the programmes. The two programme shares are shared judgments both models read, anchored on staff by work area (Note 8). Both models are past averages: the year's spending over what it won, valued at the charity's next-dollar figure ({{row:marginal_vs_past_average}}: room for more money 0.9, as spending ran ahead of income; use 0.6; run 1.0). Every branch is discounted for missing data, since no one measured what the charity's work changed against what would have happened anyway.

The corporate model has four branches: new broiler commitments ({{row:bcc_chickens}} chickens a year, {{row:bcc_share_not_yet_compliant}} not yet at the standard, the charity's share {{row:bcc_attribution_share_shared}}); accountability on the tracked stock ({{row:acc_switched_per_year}} chickens a year, mostly part of the standard); and the Chinese award winners' hens and broilers ({{row:cn_hen_share}} of the birds taken to be hens). The policy model has England's hen cage ban (its chance, phase-out and caged share are shared facts, one figure for every model crediting the ban), England's farrowing crates, and an EU ban on cages for hens and farrowing crates, each at a judged chance of passing, with the charity's share of a campaign of several years for its year's work.

### What drives the result

In the corporate model the Chinese award winners' caged hens carry about half the result: a hen out of a battery cage is spared far more suffering a year than a broiler under the full standard is over its life. How many of the 15 million birds are hens, and how many weren't already at the award's standard, are our judgments and the largest swings. Then come the charity's share of the broiler commitments and the share of them kept. The extra emissions take off about a tenth.

In the policy model the EU branch dominates both sides. At the site's default weight on a chicken's suffering, cage-free eggs at about 15% more to produce (about €8 a hen a year) and free farrowing at about €125 a sow a year cost those who pay about as much as the hens and sows gain, so the net is near zero and its sign moves with the cost gap, the weight on animals and the suffering figures. The chance of an EU law and the charity's share scale both sides together.

### Biggest uncertainties

- The share of hens among the Chinese award winners' birds, and what the producers had already done.
- The charity's share of the credit for commitments and laws pressed by many groups; we judged it from its role (co-author of the European Chicken Commitment, sole litigant against the Commission, lead of End the Cage Age) and the year's share of multi-year campaigns.
- Whether the EU legislates at all: the Commission missed its 2023 promise and left the ban out of its 2026 work programme.
- How much more cage-free eggs and free-farrowing pens cost; and the shared rate at which broiler commitments are kept.
- How the accounts' spending splits between programmes, which they don't publish.

### What isn't modelled

About 40% of charitable spending: END.IT (£0.92m restricted), fish (£0.73m) and octopus (£0.11m) welfare, reducing reliance on animal products (£0.70m), UN and FAO food-systems work, live transport, investigations and the finance-sector benchmark (BBFAW). In the corporate model, the Chinese pig award winners (190,000 pigs), cage-free egg accountability (EggTrack) and Iceland's recommitment are left out, and the companies' own costs of voluntary commitments aren't counted: the site counts compliance costs only for rules (docs/normalization.md 2.21). In the policy model, the strategy's other commitments (CO2 stunning of pigs, fish at slaughter), Italy's Cage-Free Fund and Spain's procurement rule are a share of effects not modelled, and other caged species in an EU ban are left out. Neither model counts any effect on how much meat people eat or what it costs them.

### How this model was checked

Mechanical checks only so far (scripts/preflight.ts, the lint, invariant and simulation checks, `npm run check`). The independent audit (audit-cea) has not yet run on these models; this section will record its rounds and what changed.

### Sources

- [Compassion in World Farming International, Report and Financial Statements, year ended 31 March 2026](https://opencharities.uk/ew/1095050/files/2026-03-31-accounts.md)
- [Compassion in World Farming, ChickenTrack 2024](https://compassioninfoodbusiness.com/latest-news/our-news/2025/03/chickentrack-2024-encouraging-progress-but-more-work-to-be-done)
- [Defra, Animal Welfare Strategy for England published (22 December 2025)](https://defrafarming.blog.gov.uk/2025/12/22/animal-welfare-strategy-for-england-published)
- [European Commission, reply to the End the Cage Age citizens' initiative](https://citizens-initiative.europa.eu/reply-and-follow-end-cage-age-european-citizens-initiative_en)
- [Brussels Times, End of Cage Age: Will the EU ban caged animal farming by end 2026? (26 March 2026)](https://www.brusselstimes.com/2045396/end-of-cage-age-will-the-eu-ban-caged-animal-farming-by-end-2026)
- [Animal Charity Evaluators, Compassion in World Farming USA review (December 2019)](https://animalcharityevaluators.org/charity-review/compassion-in-world-farming-usa-ciwf/2019-dec/)
- [Mostert et al. (2022), higher welfare broiler systems and greenhouse gas emissions](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9593752/)
- [Guy et al. (2012), Economic evaluation of high welfare indoor farrowing systems for pigs](https://core-prod.cambridgecore.org/core/services/aop-cambridge-core/content/view/D46513C59C68B5BB7EE24F17AE5ED408/S0962728600004401a.pdf/economic-evaluation-of-high-welfare-indoor-farrowing-systems-for-pigs.pdf)
