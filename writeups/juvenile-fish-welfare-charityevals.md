### Summary

This is an idea, not a charity. Ambitious Impact names juvenile fish welfare among the problems for its 2027 animal welfare round, with commissioning research on which farming changes would help young fish most as its example. Its round funds an exploration phase before the founders commit, so this model fills the idea in as a new charity that does that research itself while comparing three places where most of the world's farmed fish larvae are nursed, then works in the one it picks to nurse larvae to fry in better conditions: carp hatchery nurseries in India, carp hatchery nurseries in China, and carp nurseries in Bangladesh. Counting a dollar as part of the new charity's first five years, with the shared chance that a new organisation succeeds, it comes to about **{{result}} years of healthy life per 1,000 dollars**: the expected value of picking the best candidate most of the time and the runner-up otherwise. Almost every number is a judgment: no one runs this yet, and no study measures how much young fish suffer in a nursery.

### What the idea is

Fish hatcheries breed larvae (spawn) and nurse them for two or three weeks in ponds, hapas or tanks until they are fry, which go on to farms. Many larvae die in the nursery, and those that live are often crowded, in poor water, and handled and transported roughly. Ambitious Impact's example under "enabling primary animal welfare research" is "commissioning research to identify which changes to farming practices would most improve juvenile fish welfare, so corporate and funder resources target the highest-impact reforms" ([its August 2026 post](https://ambitiousimpact.substack.com/p/aims-first-ever-dedicated-animal)), and the post recommends incubating "frontier problems rather than fully-scoped solutions".

So the model does not bet on one place. Research that only informs others' campaigns has no campaign yet to adopt it for hatcheries, so the new charity does the research and puts it into practice itself, and it first compares where that would do the most good. The candidates were sized roughly by the larvae a new charity could reach and the days each spends in the nursery, using the same shared figure for the suffering better practices spare:

- **India's carp hatcheries.** India produced about 52 billion carp fry in 2019-20, from well over 100 billion larvae, at around 2,000 hatcheries that nurse their own larvae. A new charity could work with 20 to 40 of them, about 1% of the country's fry.
- **China's carp hatcheries.** China nurses about 1.4 trillion freshwater fish larvae a year, by far the most of any country, mostly grass, silver and bighead carp. A foreign-founded charity must work through a Chinese partner and reaches a smaller share, about 0.2% (two or three large hatchery bases), but of a count ten times India's; at the best guesses it comes first.
- **Bangladesh's carp nurseries.** Bangladesh's 984 hatcheries sell about 630 tonnes of hatchlings (renu) a year, roughly 250 billion larvae, to separate nursery operators who nurse them to fry. Production is concentrated around Jashore, so a new charity could reach about 0.5% of the larvae.

Three other versions were sized and not modelled, each smaller than the three by a quick estimate or overlapping work already done: pangasius nurseries in Vietnam's Mekong delta (about 20 billion larvae a year nursed for about 45 days, about half the smallest candidate), tilapia hatcheries in Egypt, Indonesia or Bangladesh (a few billion fry each, held three to four weeks for sex reversal, about a third), and the two or three months Indian fry spend in fingerling rearing ponds (about as large as the India candidate, but its rearers are often the grow-out farmers Fish Welfare Initiative already advises). They are listed under what isn't modelled; adding them could only raise the result.

No charity does this yet. Fish Welfare Initiative works with carp grow-out farmers in Andhra Pradesh on stocking density and water quality, not with hatchery nurseries, has studied the nursery stage and works in China on forums and field visits; Shrimp Welfare Project works with shrimp producers. The model claims only the nursery changes, and takes out the part those groups might bring about anyway.

### How the impact would happen

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Hatcheries or nurseries in the country picked nurse larvae to fry under better practices | modelled | about 85% | Three candidate versions of one route; one is picked |
| More larvae surviving the nursery: fewer stocked, or more fry grown out | modelled | a few per cent | A side effect on each candidate, best guess zero |
| Other hatcheries copy, or a state or national standard follows | left out | under a tenth | Not counted; would raise the result |
| The research informs others' campaigns and funders (Ambitious Impact's example) | left out | about a twentieth | No hatchery welfare campaign exists yet to use it within the years counted |
| Versions: pangasius nurseries in Vietnam, tilapia hatcheries, India's fingerling rearing ponds | ruled out as candidates | none modelled | Smaller by a quick estimate or overlapping existing work; in gaps |

**The candidates.** A hatchery or nursery that nurses its larvae at a lower density, in water kept within range, with enough food and gentle handling, spares each fish some of the stress, injury and disease of its weeks in the nursery. Once it has changed its practices, the change lasts, and would have come only later without the charity. The hatcheries carry the change out, so they share the credit.

**The pick.** The founders compare the three in an exploration of about {{row:exploration_delay}} years, at an extra cost of about {{row:exploration_extra_cost}}, and pick the one they judge best. They pick the one that would truly do the most good {{row:pick_accuracy}} of the time and the runner-up otherwise; a clearly weaker candidate is never picked. In each draw of the simulation the three are ranked and weighted that way, so the result is the expected value of exploring and then picking, not the best candidate's value. The ranking in each draw also sees the shared figures (the suffering spared per larva, a young fish's capacity to suffer), which the exploration cannot learn; since every candidate reads the same ones, that lean is small. At the best guesses China comes first, India second and Bangladesh third, all within about a factor of two.

**Counting once.** The three candidates are alternatives: the charity runs one, so their results are never added, only weighted by the chance each is picked. The side effect is a share of each candidate's own result. The larvae reached by year five are a fraction of a per cent of each country's larvae, a vanishing share of the young fish nursed there.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years (the site's shared span for ideas). Year one costs the shared first-year budget of an incubated charity plus the exploration's extra cost; later years the shared fixed costs plus about {{row:variable_costs_later_years}} a year of programme costs, growing into full size at the shared rate. That is about {{row:cost_total}} in all.
- **Reach, by candidate**: by year five, hatcheries producing {{row:india_share_reached}} of India's {{row:india_national_fry_per_year}} fry a year, divided by nursery survival ({{row:india_spawn_to_fry_survival}}) to count the larvae stocked; hatcheries nursing {{row:china_share_reached}} of China's {{row:china_national_larvae_per_year}} larvae; nurseries nursing {{row:bgd_share_reached}} of Bangladesh's {{row:bgd_national_larvae_per_year}} larvae. Each is the reach of a charity that reaches its hoped-for scale, times the shared share of that a running new charity gets, and times the share not already nursed under the practices.
- **Effect**: the shared figure for this change, about 17 days in a carp nursery times the suffering the practices spare each day (our judgment, anchored on what more space alone spares a broiler each day, in Ambitious Impact's 2026 figures), times the shared weight for how far a fish that young can suffer compared with an adult ({{row:juvenile_capacity_adj}}), times the share of the nursery a larva stocked lives (the ones that die live part of it; {{row:india_share_of_nursery_lived}} in India).
- **Years**: the practices count for the site's standard years a won change counts, from each candidate's wait plus the exploration's, discounted.
- **Adjustments, by candidate**: the share no other programme would bring about in the years counted ({{row:india_counterfactual_adj}} in India, where Fish Welfare Initiative may scale a nursery programme; {{row:china_counterfactual_adj}} in China; {{row:bgd_counterfactual_adj}} in Bangladesh, where seed-quality programmes teach some of the same practices for survival); the charity's share among those doing the work (lower in China, where a local partner does much of it); the mobiliser's share for the hatcheries; and the share of larvae nursed as intended ({{row:india_implementation_adj}}, {{row:china_implementation_adj}} and {{row:bgd_implementation_adj}}). No study's effect is used, so there is no validity adjustment; the thin evidence is the site's missing-data discount.
- **Success**: the shared chance that a new organisation succeeds, in two parts. The new charity keeps going past its first two years with the shared chance of {{row:organisation_success}}, drawn as one event; a running charity reaches {{row:scale_share_if_running}} of the hoped-for scale on average, since some stay small. A charity that closes spends part of its budget first, so the success step is {{row:success_adj}}.
- **Animals**: the suffering is counted in fish's days of pain and converted with the site's fish welfare range, the same for every candidate.

### What drives the result

- the weight of a fish's suffering against a chicken's, and of a chicken's against a person's (shared);
- the suffering better practices spare a larva in the nursery, and how far a fish a few days old can suffer (shared);
- the mobiliser's share and the years a change counts (shared);
- the share of China's larvae the charity's hatcheries nurse, and of India's fry;
- the chance the exploration picks the best candidate.

About one draw in five of the simulation is zero: the new charity closes.

### Biggest uncertainties

- **Which practices, and how much they spare.** Trials of nursery practices measure survival and growth, not suffering. The research year exists to answer this; until it does, the figure per larva spans about twenty-fold.
- **Young fish's capacity to suffer.** Larval zebrafish respond to noxious stimuli days after hatching, but evidence of felt pain at that age is thinner than for adults.
- **Reach, above all in China.** China's count of larvae is ten times India's, but whether a foreign-founded charity working through a partner can change practice at a few large hatchery bases is a guess; so is whether it can reach 20 to 40 of India's hatcheries or Bangladesh's larger nurseries in five years.
- **Which candidate is best.** The three are within about a factor of two at the best guesses, so the pick turns on what the exploration learns about reach and partners; that is why the model explores rather than bets.

### What isn't modelled

- **More survivors.** Better nurseries keep more larvae alive. Hatcheries mostly stock to fill fry orders, so most would stock fewer larvae; some may sell more fry, whose lives in grow-out ponds and at slaughter add suffering. The model carries this as a side effect whose best guess is zero, from a 30% loss to a 10% gain.
- **Other candidates.** Pangasius nurseries in Vietnam, tilapia hatcheries in Egypt, Indonesia or Bangladesh, and India's fingerling rearing ponds were sized and not modelled; a strong further candidate could only raise the result. Bangladeshi nurseries that keep fry on to fingerlings hold them for weeks more, which is not counted.
- **The research used by others.** The research year's findings may guide other organisations and funders, Ambitious Impact's own example; not counted.
- **Spread beyond the hatcheries engaged** (other hatcheries copying, a fisheries department's standard) is not counted.
- **Founders' and funders' alternatives.** What the founders and the money would otherwise have done is not subtracted, as for every charity on the site; the founders' forgone pay is counted as part of the cost when credit by share of resources is on.

### How this model was checked

It was the pilot of the build-idea-cea skill, first as India's carp hatcheries alone. An independent audit (audit-cea, idea models) found in its first round the thin evidence cut three times, a counterfactual that repeated the years-counted slider, the wrong stage counted (fry rather than the larvae nursed), an old fry count, a reach anchored on another country and a typed life-stage weight; its second round confirmed those fixed and found the larvae that die counted for the whole nursery, now counted for the part they live, and a closing charity charged three years rather than two, now two; later rounds passed. Rebuilt on 4 December 2026 as an exploration across three countries, after the owner asked for the strongest version of each idea rather than one version; the rebuilt model's audit rounds are recorded below as they run.

### Sources

- Ambitious Impact, [AIM's first ever dedicated animal welfare incubation program](https://ambitiousimpact.substack.com/p/aims-first-ever-dedicated-animal) (August 2026): the idea.
- Department of Fisheries, [Handbook on Fisheries Statistics 2020](https://www.mpeda.gov.in/wp-content/uploads/2021/06/Handbook-of-Fisheries-statistics-2020.pdf), Table 1.6: India's fry production; Jayasankar (2018), [Present status of freshwater aquaculture in India](https://doi.org/10.21077/ijf.2018.65.4.81300-20): hatcheries.
- Misra et al. (2026), [nursery rearing of rohu larvae](https://doi.org/10.56093/ft.v63i1.167006); Singh et al. (2026), [mrigal nursery survival](https://doi.org/10.11648/j.ajoe.20260101.11): nursery length and survival.
- López-Luna et al. (2017), [nociceptive responses of larval zebrafish](https://doi.org/10.1371/journal.pone.0181010): young fish's responses to pain.
- Fish Welfare Initiative and Aquatic Life Institute, Form 990s ([FWI](https://projects.propublica.org/nonprofits/organizations/852065536), [ALI](https://projects.propublica.org/nonprofits/organizations/873020380)): a new fish welfare charity's budget; Ambitious Impact, [CEA template of its 2026 idea reports](https://docs.google.com/spreadsheets/d/1i3RAtRytLMSrSRFB6mHGxRI6B2XDS2Ok1fiKniOszwk/edit).
- Bhuiyan et al. (2012), [hatcheries of Rajshahi District](https://doi.org/10.3329/ujzru.v30i0.10743); Mely et al. (2025), [hatcheries of Mymensingh District](https://doi.org/10.3329/jbau.v23i2.82595): how hatcheries work.
- ChinaBaogao, [China's fish fry production](https://www.chinabaogao.com/news/202402/691889.html) (2024), from the China Fishery Statistical Yearbook 2023: China's larvae; Qianzhan, [Hanchuan's seed base](https://www.qianzhan.com/cluster/detail/178/140220-5d0128cb.html): the size of a large hatchery base.
- Talukdar et al. (2024), [fish seed producing hatcheries in the Jashore region](https://www.researchgate.net/publication/382164730_Present_status_of_the_fish_seed_producing_hatcheries_in_the_Jashore_region_Bangladesh): Bangladesh's hatcheries and renu; FAO, [Manual on seed production of carps](https://www.fao.org/4/ac376e/AC376E04.htm): nursing survival.
- Fish Welfare Initiative, [2024 in review](https://forum.effectivealtruism.org/posts/BMejvvfFjZLpATHZE/fish-welfare-initiative-s-2024-in-review): its plans in India.
- Nhan Dan, [A sustainable transition for strategic aquaculture sector](https://en.nhandan.vn/a-sustainable-transition-for-strategic-aquaculture-sector-post163061.html), and Can Tho University, [Technology transfer on seed production of Pangasius catfish](https://caf.ctu.edu.vn/en/images/upload/en/Technology-transfer-on-seed-production-of-Pangasius-catfish.pdf): Vietnam's pangasius nurseries, a candidate not modelled.
