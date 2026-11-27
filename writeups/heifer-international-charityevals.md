### Summary

Heifer International helps smallholder farming households in Africa, Asia and the Americas earn more from farming, with livestock, seeds, training, cooperatives and links to buyers. Our own model of its two field programmes in its fiscal year 2025 (July 2024 to June 2025) comes to **{{result}} years of healthy life per $1,000**.

Heifer publishes no controlled measure of what its current programme does to incomes, so the gain is the site's shared figure for livelihood programmes abroad, and the result is counted at the shared missing-data discount. Heifer's own studies point both ways: a randomised trial of its older goat programme in Nepal found no detectable effect on total household income, and a non-randomised study of its Zambia livestock programme found consumption 20-30% higher. Its third programme, education and awareness in the United States, has its own model ({{result:heifer-international-charityevals-education}} years per $1,000).

### What the charity does

Heifer works through country offices in 19 countries (nine in Africa, four in Asia, five in the Americas and a small programme in the US). Farmers organise in self-help groups and cooperatives and get animals, seeds and other inputs, training in animal care and farming, help with savings and credit, and links to processors and buyers. Its tradition is Passing on the Gift: a family that receives animals passes offspring, seeds or skills to another family. Heifer has moved from handing out animals towards developing whole value chains (dairy in Nepal, Kenya and Rwanda, poultry in India, cacao in Guatemala) with governments and companies.

In fiscal year 2025, 1.39 million households took part in its projects (858,000 in Africa, 476,000 in Asia, 53,000 in the Americas), by Heifer's own count. It spent $95.5M on its sustainable-incomes programme and $3.2M on agro-ecology, $31.8M on education and awareness in the US, and $178.9M in all, in cash (the audited accounts also include $6.9M of donated advertising).

### How the impact happens

A household in a project for several years builds a small farm business: more animals and better yields, more to sell and better prices through its cooperative. The extra income lets it spend a little more, eat better (more milk and eggs) and cope with shocks. The animals breed and keep paying after Heifer's support ends, though gains from livelihood programmes tend to shrink without support. The added animals also have costs: their methane warms the planet, and the chickens' lives on small farms include disease and predators.

### How the model works

- **Cost.** The two field programmes' spending, with their share of management and fundraising: {{row:cost_total}}.
- **Households.** Heifer's count of active participant households, divided by the years a household takes part in a project (a judgment, {{row:participation_years}} years from the projects in its annual report), gives the households completing a package each year, {{row:households}}, at {{row:cost_per_household}} each. We judge that {{row:implementation_adj}} of the counted households get a package like the ones the evidence describes; the rest are reached lightly.
- **Gain.** The site's shared figure for a livelihood programme's consumption gain, {{row:gain_ratio}}, held while the household is in the project and for the shared {{row:post_support_years}} years after, then fading (a judgment, since a herd is a lasting asset). Valued on the site's log scale for every person in the household.
- **Adjustments.** The fit of the evidence to Heifer ({{row:evidence_adj}}), its share of the resources beside governments, companies and partners ({{row:attribution_share_shared}}), the wait until the gain starts, and the shared missing-data discount ({{row:missing_data_adj}}): Heifer's current programme has no controlled evaluation.
- **Side effects.** Neighbours' gains ({{row:spillover_ratio}} of the participants'), other benefits and harms ({{row:unmodelled_benefits_adj}} net). The added animals' methane (IPCC's default emissions per head) and the added chickens' suffering (the site's suffering figures for farmed chickens, scaled for small farms) are subtracted through the site's shared conversions. Goats', cattle's and sheep's own welfare is not counted, for want of a figure.

### What drives the result

The size of the consumption gain matters most: at its low end (0.5%) the result falls about sixfold, at its high end (8%) it more than doubles. Next come the missing-data discount, the value of a healthy year against a doubled income, and the share of counted households that get a full package. The animals' warming and suffering take less than 1% off at the default settings, as one person's suffering counts as much as 10,000 chickens'; with animals weighted more heavily they matter more.

### Biggest uncertainties

- **Whether today's programme raises incomes.** The one randomised trial of a Heifer programme (Nepal goats, 2014-2018) found herds and goat sales up but no detectable change in total income, as goats were 2% of income. The Zambia study found a large gain, but compared served and not-yet-served communities, without randomisation, and its high-touch package (a dairy cow or seven goats) costs more than today's average.
- **How many of the 1.39 million households get a real package.** Heifer's count is its own and includes households reached through cooperatives, platforms and partners.
- **How long gains last.** Herds persist, but the evidence on livelihood gains after support ends is short.

### What isn't modelled

Women's control over household money (the Nepal trial found large gains), better diets for children, and coping with shocks are a small positive share. Animal disease, manure near water and feed taken from crops are a small negative share. The improved care of animals households already keep, and the lives of goats, cattle and sheep, are not counted.

### How this model was checked

The mechanical checks (lint, units, the site's invariants and the simulation) pass. This build ran without the independent audit rounds: no reviewer subagent was available, so the model awaits its first audit before publication.

### Sources

- Heifer Project International, [consolidated financial statements, years ended June 30, 2025 and 2024](https://media-refresh.heifer.org/wp-content/uploads/Heifer-Project-International-2025-Consolidated-Financial-Statement.pdf) (audited) and [Form 990 for fiscal year 2025](https://projects.propublica.org/nonprofits/organizations/351019477/202513219349324266/full).
- Heifer International, [2025 Annual Report](https://media-refresh.heifer.org/wp-content/uploads/2025-Annual-Report-English-1.pdf).
- Janzen, Magnan, Sharma and Thompson (2020), [Heifer International Nepal evaluation report](https://basis.ucdavis.edu/sites/g/files/dgvnsk466/files/2020-05/Heifer%20International%20Nepal%20Evaluation%20Report%20-%20MRR%20Innovation%20Lab.pdf), Feed the Future Innovation Lab for Markets, Risk & Resilience.
- Kafle, Winter-Nelson and Goldsmith (2016), [Does 25 cents more per day make a difference? The impact of livestock transfer and development in rural Zambia](https://econpapers.repec.org/RePEc:eee:jfpoli:v:63:y:2016:i:c:p:62-72), *Food Policy*; University of Illinois, [press summary](https://sciencedaily.com/releases/2016/02/160216143614.htm).
- IPCC (2006), [Emissions from livestock and manure management](https://www.ipcc-nggip.iges.or.jp/public/2006gl/pdf/4_Volume4/V4_10_Ch10_Livestock.pdf), Tables 10.10-10.11.
