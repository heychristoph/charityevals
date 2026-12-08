### Summary

Besides its corporate work for chickens and its campaigns for cage laws, Compassion in World Farming spends about 40% of its charitable budget on other campaigns: for farmed fish, against octopus farming, for eating fewer animal products in the UK, for a global move away from factory farming (its END.IT petition and its work at the UN), and on a benchmark of food companies' animal welfare for investors. We model them for its year to 31 March 2026. The result is **{{result}} years of healthy life per $1,000**. The evidence is thin throughout: the charity reports what it did, rarely what changed, so most of each branch's reach or effect is our judgment, with wide ranges, and every branch is discounted for missing data.

### What the charity does

Its Fish Programme (£0.73m of restricted spending in the year) published the first Sea Bass & Sea Bream Welfare Scorecard, assessing 13 producers responsible for about 650 million fish, after which three producers adopted new welfare policies; its Salmon Retailer Spotlight brought new humane slaughter policies from M&S and Co-op UK. It investigated carp farming in Czechia, sent 88,000 emails to EU policymakers asking for welfare law for aquatic animals and met the Commission's fisheries directorate; England's Animal Welfare Strategy (December 2025) took up its demand for a law on fish welfare at slaughter. Its octopus campaign (£0.11m) released the first footage of the slaughter method planned for Nueva Pescanova's octopus farm in the Canary Islands and brought EU decision-makers together on a ban. Its END.IT campaign (£0.92m) gathered a million signatures against factory farming and handed them to the UN, where the charity sits on the UN Food Systems Advisory Board. Its work to reduce reliance on animal products (£0.70m) includes a UK Food System Transition Spotlight scoring 20 food companies on meat reduction, and the Protein Shift standard for banks. Its Business Benchmark on Farm Animal Welfare scored 149 companies; 27 of the 55 it engaged improved their scores.

### How the impact happens

Each branch counts the days of an animal's disabling pain spared, on Ambitious Impact's pain scale (2026 version for fish and octopuses, earlier versions for the shared meal and broiler figures), then converts them into chicken-equivalent pain days with Rethink Priorities' welfare ranges for fish, octopuses, chickens and pigs. Company policies and laws count for the years a won change counts (the site's one figure), discounted from when they apply; laws count at their chance of passing and carry their compliance costs to those who bear them. Meals replaced count the animals not raised for them, less the meals others buy as prices fall, with the climate gain and the eaters' health change the site counts for every diet model. The charity is credited its share of each campaign for its year's work, times the site's share for good done through the companies and governments that carry a change out.

### How the model works

The cost is 40% of the year's charitable spending (a shared judgment, the rest after the Food Business and cage-law shares, anchored on the restricted funds the accounts name) with fundraising spread over it, at the 2025 average pound. Seven branches:

- **Corporate fish policies**: the three producers' share of the 650 million sea bass and sea bream ({{row:fc_bass_producers_share}}) and M&S's and Co-op's salmon, the share whose slaughter changes, at the shared SADs per fish stunned (built from a study's 10 minutes of intense pain in a trout's asphyxia), pledges kept {{row:fc_implementation_adj}} (no shared rate for fish pledges).
- **England's fish law**: about {{row:fu_fish}} farmed fish a year in England, {{row:fu_share_unstunned}} not yet stunned, a {{row:fu_p_law}} chance of a law, with the cost of stunning (about 4 cents a fish).
- **An EU fish law**: about {{row:fe_fish}} farmed fish a year, a {{row:fe_p_law}} chance within about a decade.
- **Octopus farming**: about {{row:oc_octopuses}} octopuses a year the first farm would raise, at our judgment of a farmed octopus's suffering, a {{row:oc_p_law}} chance farming is stopped for good, and the farm's forgone margin as the cost.
- **Reducing animal products in the UK**: a stand-in share ({{row:dt_shift_share}}) of the meat and fish meals the 20 scored companies sell.
- **END.IT and UN work**: a stand-in share ({{row:en_shift_share}}) of the world's meat and fish meals.
- **The finance-sector benchmark**: broilers a year at the companies whose Impact Ratings rose, a part of the Better Chicken Commitment's gain per bird, a small share of the credit.

The year counts at the charity's next-dollar figure, {{row:marginal_vs_past_average}}.

### What drives the result

The benchmark's broilers carry the largest share at the defaults, because a chicken's suffering weighs much more than a fish's on Rethink Priorities' welfare ranges and the broilers' gain per bird is large; that branch rests on three judgments (the birds, the gain per bird and the benchmark's small share of the credit). Then come the corporate fish policies, the octopus campaign and the UK meals. The result moves most with the weight on a fish's and an octopus's suffering (both ranges span more than a hundredfold), the suffering of a farmed octopus, the chance octopus farming is stopped, and the charity's share of each campaign. The compliance costs of stunning are small next to the fish's gain.

### Biggest uncertainties

- What the diet, UN and finance work changes at all: no study measures it, and our stand-ins span a hundredfold.
- How much a fish and an octopus can suffer, and how much a farmed octopus does.
- Whether octopus farming is stopped, and how much of that would happen anyway (the technology is unproven).
- The content of the three producers' welfare policies, which the report doesn't give.
- How the accounts' spending splits between programmes, which they don't publish.

### What isn't modelled

The live-export campaign, investigations, the Czech carp campaign's effect on home slaughter, the standards banks adopt and the nitrogen gains of raising fewer animals are a share of effects not modelled, with the smaller gain of meals replacing dairy or beef. The money people save by choosing plant-based meals is not counted, as in every diet model: a free choice is taken to be worth what it saves. Lower prices for other shoppers are in the shared production response for the animals, and their gain from those prices is left out in every diet model alike.

### How this model was checked

Built in December 2026 in answer to round 1 of the independent audit of the charity's two other models (audit-cea, 8 December 2026), whose high finding was that these campaigns, 40% of spending, had no model. The corporate fish policies were moved here from the Food Business model with their cost, since they are paid from the Fish Programme's own fund. New shared facts: the SADs per fish stunned and per farmed octopus (2026 SADs), Rethink Priorities' octopus welfare range, the cost of stunning a fish and of a ban on octopus farming, and the other campaigns' share of spending. The mechanical checks (scripts/preflight.ts, the lint, invariant and simulation checks, `npm run check`) pass; the independent audit of this model is next.

### Sources

- [Compassion in World Farming International, Report and Financial Statements, year ended 31 March 2026](https://opencharities.uk/ew/1095050/files/2026-03-31-accounts.md)
- [Defra, Animal Welfare Strategy for England published (22 December 2025)](https://defrafarming.blog.gov.uk/2025/12/22/animal-welfare-strategy-for-england-published)
- [Schuck-Paim et al. (2025), Quantifying the welfare impact of air asphyxia in rainbow trout slaughter (EurekAlert release)](https://www.eurekalert.org/news-releases/1086561)
- [IFLScience, Plan for world's first octopus farm continues to cook up controversy (February 2024)](https://www.iflscience.com/plan-for-worlds-first-octopus-farm-continues-to-cook-up-controversy-72896)
- [Cefas, Trout News 33: trout production in England and Wales](https://www.cefas.co.uk/publications/troutnews/tnews33.pdf)
- [Rethink Priorities, welfare range estimates](https://rethinkpriorities.org/publications/welfare-range-estimates)
