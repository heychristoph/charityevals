### Summary

This is an idea, not a charity. Ambitious Impact names welfare technology among the categories for its 2027 animal welfare round: developing new welfare technology, driving producers to adopt technology that exists, or acting as an evaluator or certifier, with "bringing in-ovo sexing to major Asian egg producers" as its example. The round funds an exploration phase before the founders commit, so this model fills the idea in as a charity that compares three candidates first, then brings the one it picks to producers: in-ovo sexing in India's layer hatcheries (Ambitious Impact's example), electrical stunning at China's shrimp processors, and electrical stunning at Vietnam's pangasius processors. Counting a dollar as part of the new charity's first five years, with the shared chance that a new organisation succeeds, it comes to about **{{result}} years of healthy life per 1,000 dollars**: the expected value of picking the best candidate most of the time and the runner-up otherwise. Almost every number is a judgment: no one runs any of the three in these countries yet.

### What the idea is

Ambitious Impact's category is "developing new welfare technology, driving producer adoption of existing technology, or acting as an evaluator or certifier", because "technology can deliver welfare gains at scale without depending on sustained consumer behaviour change". Its example is "bringing in-ovo sexing to major Asian egg producers", and the same post credits the Shrimp Welfare Project, which "provides electrical stunners to dozens of shrimp producers in 9 countries" ([its August 2026 post](https://ambitiousimpact.substack.com/p/aims-first-ever-dedicated-animal)). It recommends incubating "frontier problems rather than fully-scoped solutions": the founders are meant to explore before they pick.

So the model does not bet on one technology. It takes three candidates that a new charity could bring to producers within five years, places each where it would reach the most animals and no charity yet works, and lets the charity pick:

- **In-ovo sexing in India.** Laying hens' brothers are killed on the day they hatch, about 400 million a year in India's commercial hatcheries; in-ovo sexing removes male embryos in the egg before they can feel pain. About 40% of the EU's hens are now hatched this way; no hatchery in India uses it, and it costs about 15% to 30% of an Indian egg's farm price ([Faunalytics, 2026](https://faunalytics.org/global-chick-culling-2019-2024); [Innovate Animal Ag, 2026](https://innovateanimalag.org/market-penetration-forecast)). Better Hatch Network, founded in 2026, works on it across Asia-Pacific but not yet in India.
- **Shrimp stunning in China.** China farms about a third of the world's shrimp, about 2.2 million tonnes of whiteleg shrimp a year, roughly a hundred billion animals, which die in ice slurry or by asphyxia. Electrical stunners stun a shrimp in under a second and cost about $65,000 each. The Shrimp Welfare Project brings them to producers in eight or nine countries but not China, which it has called hard for a foreign organisation; most Chinese shrimp is sold live in wet markets, which no stunner at a plant reaches.
- **Fish stunning in Vietnam.** Vietnam's Mekong delta farms about 1.7 billion pangasius a year, most of them processed in a few hundred export plants, where the fish are cut at the gills and bleed out conscious. Stunners for pangasius are sold there and a few plants have begun to use them; the Aquaculture Stewardship Council's new standard will require stunning on certified farms (about 13% of output) after a transition.

Other technologies (controlled-atmosphere stunning for broilers, welfare sensors) were not sized for lack of data in these countries; developing a new technology, or certifying one, is ruled out below.

### How the impact would happen

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Producers adopt the picked technology: male chicks never hatched, or shrimp and fish stunned before slaughter | modelled | about 90% | Three candidate versions of one route; one is picked |
| Other producers in the country copy the first adopters | left out | under a tenth | Not counted; would raise the result |
| Evaluating or certifying welfare technology | ruled out | none | Certifiers and standards bodies (the Aquaculture Stewardship Council, the Certified Aquaculture Platform, Aquatic Life Institute) already do it |
| Developing a new technology | ruled out | none | In-ovo sexers and stunners exist and are sold; adoption is the bottleneck in these countries |
| The good of male chicks' lives that never start | modelled | 0 by default | Counted only with the settings for lives that never start |
| Costs passed to consumers lower demand | ruled out | none | A stunner costs a fraction of a cent a kilo; a no-kill egg line is chosen by its buyers |

**The candidates.** A hatchery that sexes its eggs hatches no male chicks, so none is sorted, handled and killed (investigations of Indian hatcheries found them drowned, crushed and suffocated) and none sold live to be reared for a few weeks. A processor that stuns its shrimp or fish spares each animal the minutes of dying conscious. Each change lasts once a producer has switched, and the producers share the credit.

**The pick.** The founders compare the three in an exploration of about {{row:exploration_delay}} years, at an extra cost of about {{row:exploration_extra_cost}}, and pick the one they judge best. They pick the one that would truly do the most good {{row:pick_accuracy}} of the time and the runner-up otherwise; a clearly weaker candidate is never picked. In each draw of the simulation the three are ranked and weighted that way, so the result is the expected value of exploring and then picking, not the best candidate's value. At the best guesses, shrimp stunning in China comes first, in-ovo sexing in India second and fish stunning in Vietnam third.

**Counting once.** The three candidates are alternatives: the charity runs one, so their results are never added, only weighted by the chance each is picked.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years (the site's shared span for ideas). Year one costs the shared first-year budget of an incubated charity plus the exploration's extra cost; later years the shared fixed costs plus about {{row:variable_costs_later_years}} a year of programme costs for whichever technology is picked, growing into full size at the shared rate. That is about {{row:cost_total}} in all.
- **Reach, by candidate**: in-ovo sexing reaches {{row:ovo_share_reached}} of India's {{row:national_male_chicks_per_year}} male layer chicks a year by year five; shrimp stunning {{row:shrimp_share_reached}} of China's {{row:national_shrimp_per_year}} farmed shrimp (three to five processors at the Shrimp Welfare Project's minimum volume); fish stunning {{row:fish_share_reached}} of Vietnam's {{row:national_pangasius_per_year}} pangasius (one large processor and a few smaller ones). Each is the reach of a charity that reaches its hoped-for scale, times the shared share of that a running new charity gets.
- **Effect, by candidate**: the shared figures for the suffering each change spares: for a male chick, a death at the hatchery or a few weeks of rearing, net of the chicks that take its place; for a shrimp, the shared figure for a shrimp stunned before slaughter (from ACE's 2025 review); for a pangasius, a new shared figure, about nine minutes of disabling-pain equivalent per fish, from studies of trout and tilapia killed without stunning.
- **Years**: a producer's switch counts for the site's standard years a won change counts, from the candidate's wait plus the exploration's, discounted.
- **Adjustments, by candidate**: the share no other programme would bring about in the years counted ({{row:ovo_counterfactual_adj}} for in-ovo sexing, with Better Hatch Network in the region; {{row:shrimp_counterfactual_adj}} for shrimp, in case the Shrimp Welfare Project enters China; {{row:fish_counterfactual_adj}} for fish, where the certifier's coming rule, researchers and equipment makers already push); the charity's share among those doing the work; the mobiliser's share for the producers who carry out and pay for the change; and the share carried out as intended ({{row:ovo_implementation_adj}}, {{row:shrimp_implementation_adj}} and {{row:fish_implementation_adj}}: machines misclassify few embryos, but stuns can fail or wear off). No study's effect is used, so there is no validity adjustment; the thin evidence is the site's missing-data discount.
- **Success**: the shared chance that a new organisation succeeds, in two parts: the charity keeps going past its first two years with the shared chance of {{row:organisation_success}}, drawn as one event, and a running charity reaches {{row:scale_share_if_running}} of the hoped-for scale on average. A charity that closes spends part of its budget first, so the success step is {{row:success_adj}}.
- **Animals**: each candidate's suffering is counted in its species' days of pain and converted on the shared species step, so the three are compared in one unit.

### What drives the result

- how much a shrimp counts against a chicken, and how much a shrimp suffers in ice slurry (shared figures, both very uncertain): they decide whether shrimp stunning comes first;
- the mobiliser's share and the years a change counts (shared);
- the share of China's shrimp the charity's processors stun, and of India's layer chicks its hatcheries sex in the egg;
- the chance the exploration picks the best candidate.

About one draw in six of the simulation is zero: the new charity closes.

### Biggest uncertainties

- **Which candidate is best.** At the best guesses shrimp stunning comes first by about two to one over in-ovo sexing, but a shrimp's weight against a chicken spans more than a thousandfold, so in many draws in-ovo sexing comes first. That is why the model explores rather than bets.
- **Whether producers sign.** Chinese shrimp processors have no buyers asking for stunning and some are in financial trouble; Indian hatcheries would pay 15% to 30% of an egg's price for in-ovo sexing; Vietnamese processors have a certifier and European buyers pushing, which also means some would stun anyway.
- **How much each animal suffers in dying.** No study measures it for these species and methods; each shared figure spans about tenfold or more.

### What isn't modelled

- **Spread beyond the producers engaged** (other hatcheries or processors copying, a state or country making it a rule) is not counted.
- **Other technologies and countries.** Broiler stunning, welfare sensors and other places were not sized; a strong further candidate could only raise the result.
- **Shrimp sold live, and pangasius' wait before slaughter.** Most of China's shrimp is sold live in wet markets, and pangasius may wait up to 20 minutes out of water before the line; a stunner at a plant spares neither.
- **Price effects and female chicks' handling.** The no-kill egg line is chosen by its buyers, and its effect on how many eggs are eaten is left out; hatcheries that sex in the egg no longer vent-sex female chicks, a small gain left out.
- **Founders' and funders' alternatives.** What the founders and the money would otherwise have done is not subtracted, as for every charity on the site; the founders' forgone pay is counted as part of the cost when credit by share of resources is on.

### How this model was checked

Built with the build-idea-cea skill, first as in-ovo sexing in India alone (Ambitious Impact's example), whose independent audit passed in its third round. Rebuilt on 4 December 2026 as an exploration across three technologies, after the owner asked for the strongest version of the category rather than its example; the rebuilt model's audit rounds are recorded below as they run.

### Sources

- Animal Charity Evaluators, [Shrimp Welfare Project review](https://animalcharityevaluators.org/charity-review/shrimp-welfare-project) (2025): stunners deployed and agreed, the pace anchor for the stunning candidates.
- eFeedLink, [China's shrimp output](https://www.efeedlink.com/contents/07-31-2025/a7b2b45c-2c4f-41e6-bb59-4e11a8af0599-a181.html), from the China Fishery Statistical Yearbook 2024; Voice of Vietnam, [pangasius exports in 2025](https://english.vov.vn/en/economy/pangasius-exports-bring-back-us21-billion-in-2025-amid-market-shifts-post1257530.vov); VASEP, [pangasius exporters](https://seafood.vasep.com.vn/key-seafood-sectors/pangasius/news/over-400-vietnamese-companies-exporting-pangasius-32384.html): scale and concentration.
- Schuck-Paim et al. (2025), [air asphyxia in rainbow trout](https://doi.org/10.1038/s41598-025-04272-1); Sundell et al. (2024, 2026), [tilapia killed by chilling](https://doi.org/10.1016/j.aquaculture.2024.741317) and [in-water stunning of tilapia and catfish](https://doi.org/10.1016/j.aquaculture.2026.744576); Lambooij et al. (2008), [stunning tilapia](https://doi.org/10.1016/j.aquaculture.2008.01.026): how long fish suffer at slaughter and how well stunning works.
- Aquaculture Stewardship Council, [slaughter consultation](https://data.asc-aqua.org/pcapr2024/EnglishSlaughterDeckConsultationApril2024.pdf) (2024): the coming stunning requirement.

- Ambitious Impact, [AIM's first ever dedicated animal welfare incubation program](https://ambitiousimpact.substack.com/p/aims-first-ever-dedicated-animal) (August 2026): the idea.
- Faunalytics, [Nearly Eight Billion Per Year And Counting: Global Chick Culling, 2019–2024](https://faunalytics.org/global-chick-culling-2019-2024) (August 2026): male chicks culled by country, the flock-to-culling factor, cost and adoption.
- Innovate Animal Ag, [In-Ovo Sexing: Market Penetration and Forecast](https://innovateanimalag.org/market-penetration-forecast) (July 2026) and [In-Ovo Sexing Overview](https://innovateanimalag.org/egg-sexing): where it is used, how it entered new markets.
- Department of Animal Husbandry and Dairying, [Basic Animal Husbandry Statistics 2025](https://www.dahd.gov.in/static/uploads/2026/06/9ae804b82e59e283443396dbb5a245e0.pdf), Tables 52 and 57-59: India's commercial layers and eggs.
- Better Hatch Network, [About](https://betterhatchnetwork.org/about) (2026): existing work in Asia-Pacific.
- PETA India, [Investigation into hatcheries](https://www.petaindia.com/wp-content/uploads/2023/05/Report.pdf) (2023): male chicks sold live, state commitments.
- Gowri et al. (2025), [demand elasticities of livestock products in India](https://doi.org/10.14719/pst.7415); Chengappa et al. (2016), [changing demand for livestock food products](https://doi.org/10.56093/ijans.v86i9.61583): how rearing responds to chick prices.
- Deccan Chronicle, [AP, Telangana hatcheries are living hell for chicks](https://www.deccanchronicle.com/nation/current-affairs/220217/ap-telangana-hatcheries-are-living-hell-for-chicks.html) (2017), and Business Standard, [Crushing the chicks right after they are hatched](https://www.business-standard.com/article/companies/crushing-the-chicks-right-after-they-are-hatched-114092200497_1.html) (2014): how male chicks are killed in India.
- Baker-Cook et al. (2019), [CO2 induction methods for day-old chicks](https://doi.org/10.3382/ps/pey581); Popova et al. (2024), [male layer-type chickens reared to 6 and 9 weeks](https://doi.org/10.3390/agriculture14020185); Tiemann et al. (2020), [layer and dual-purpose cockerels](https://doi.org/10.3390/ani10111980): how long dying and rearing take.
- PETA India, [Maharashtra joins list of states committing to adopting in-ovo sexing](https://www.petaindia.com/media/maharashtra-joins-list-of-states-committing-to-adopting-in-ovo-sexing-technology-to-prevent-killing-of-male-chicks/) (2023): state commitments.
- ACE's [2025 sheet on stunners bought for shrimp producers](https://docs.google.com/spreadsheets/d/1ZMSPjCga107ObiFOG1y7PlHeM_7r60b95wgGuRRUDiE/edit): what a programme that brings equipment to producers spends in a year; Ambitious Impact, [CEA template of its 2026 idea reports](https://docs.google.com/spreadsheets/d/1i3RAtRytLMSrSRFB6mHGxRI6B2XDS2Ok1fiKniOszwk/edit): a new charity's budget.
