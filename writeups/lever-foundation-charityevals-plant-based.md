### Summary

Lever Foundation persuades food companies in Asia to serve more plant-based meals and runs public education on plant-based eating. Our estimate of a dollar given for this work, in 2024, is **{{result}} years of healthy life per $1,000**.

The meals are Lever's own estimate and nobody has measured them, so the result takes the site's shared discount for missing data.

### What the charity does

Lever's company work includes plant-forward menu and procurement policies: restaurant chains, caterers and hotels serving more plant-based dishes or making them the default. Lever estimates that the policies it won in 2025 will shift 37 million meals a year to plant-based. Its public education runs social media, digital ads, news placements and Planti.ai, a platform with local recipes, restaurant finders and a pledge programme. Lever reports over a billion impressions in 2025. Its cage-free work is in [our cage-free model of Lever](/lever-foundation/lever-foundation-charityevals).

### How the model works

One model on the site's diet-change template, with two branches. Cost is the plant-forward share of Lever's company work, by a split shared with the cage-free model, plus its public education, plus a judged {{row:outside_return_share}} for any spending outside the US return by Lever China: about {{row:cost_total}} in 2024.

- **Menu policies**: Lever's estimate of 37 million meals a year for 2025's policies (we give it a range of 15 to 60 million, since its method isn't published), times our judgment of 2024's against 2025's ({{row:mm_2024_vs_2025}}). Each policy counts the site's years a won reform counts. Then come how far a plant-based meal on the menu replaces a meat meal ({{row:evidence_adj}}), how many promised meals are served ({{row:implementation_adj}}), Lever's share among the groups, and the mobiliser's share.
- **Public education**: about {{row:pe_meals_per_1000_impressions}} meat meals replaced per 1,000 impressions, counted once. Tests of online videos and ads promoting less meat find effects too small to detect.
- **Each meal not eaten** spares animals (the site's shared figure per meal, with the production response, since lower prices lead others to buy a little more). It also cuts greenhouse gases (China's meat mix standing in for Asia's) and improves the eaters' health, after the shared lag. It also frees farmland, half of which is taken to return to nature after 20 years and keep species, valued at the site's species setting. At the defaults the greenhouse gases are about two fifths of the result, the eaters' health about a third, the animals about a fifth and the species about a tenth.

### Does the model count the eaters' own gains?

- **Health**: yes. The eaters' health gain from eating less red and processed meat is a row, at the site's shared figure per kg, on the meat no longer eaten after the production response. It is about a third of the result at the defaults. Its range includes a small harm, because poultry carries no such risk and plant-based dishes have salt and fat of their own.
- **Money saved**: no, on purpose. If diners kept the whole saving of a cheaper plant-based meal, it would add about 5% to 20% at 5 to 20 cents a meal. But under a menu change part of the saving stays with the company, and diners who would have picked the meat dish lose some of what they liked about it. So the net gain is likely a few percent at most (a gap).
- **Cheaper food for others**: only as a cost to the animals. When less meat is bought its price falls, and others buy a little more. That is the production response, which lowers the animals' gain. The lower price itself is mostly a transfer from meat producers to buyers, so it isn't counted as a gain.

### What drives the result

- The site-wide sliders: the mobiliser's share and how much an unmeasured result counts; and the shared years a won menu change counts ({{row:years_of_impact}}, 2 to 8, @reform_speedup.institutional_food).
- A fish's capacity to suffer relative to a chicken's: most of a replaced meal's suffering is fish.
- What Lever's meal estimate counts, and how many promised meals are served.

### Biggest uncertainties

- Lever's 37 million meals is its own estimate for 2025, with no published method; we have no figure for 2024.
- Whether a plant-based option on the menu replaces a meat meal, or adds a choice few take.

### What isn't modelled

- Diners' net savings (likely small), and lower meat prices for others (a transfer from producers).
- The $1,133,000 restricted grant to an Irish charity for food startups (in no model).
- Lasting changes in habit from Planti.ai pledges or repeated content.
- Aquaculture, seafood standards and food waste work (in neither Lever model).

### How this model was checked

Built with charityevals' diet-change template on 8 December 2026; preflight passes.

The first independent audit (round 1) found two moderate problems. Lever's 37 million meals was filed as a count with no range, though it is Lever's own estimate with no published method. And the shared split of Lever's company line ignored the 2023 return's split of spending, which was 33% cage-free. We made the meals an estimate from 15 to 60 million, and moved the cage-free share to 45% (30% to 70%), which raises this model's share of the cost. With a row for spending outside the return by Lever China and a lower next-dollar figure (Lever's supporting charity granted it $1.71 million in 2025), the result fell from 0.020 to {{result}} years of healthy life per $1,000. The audit's minor points are also fixed: how diners' savings and food prices are handled, and the size of the health gain.

### Sources

- [Lever Foundation, Form 990 for 2024](https://projects.propublica.org/nonprofits/organizations/823445472/202543219349307129/full)
- [Lever Foundation, About](https://www.leverfoundation.org/about) and [Public Education](https://www.leverfoundation.org/public-education)
