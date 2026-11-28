### Summary

This is an idea, not a charity: a new charity in India that would find out which nursery practices most improve the lives of young farmed fish, then work with carp hatcheries to adopt them. Ambitious Impact names the problem among those it is researching for its 2027 animal welfare incubation round. Counting a dollar as part of the new charity's first five years, with the shared chance that a new charity succeeds, it comes to about **{{result}} years of healthy life per 1,000 dollars**. Almost every number is a judgment: no one runs this yet, and no study measures how much young fish suffer in a hatchery nursery.

### What the idea is

Fish hatcheries breed fry and raise them for a few weeks in nursery tanks, hapas or ponds until they are fingerlings, which they sell to farms. India's carp hatcheries produce around 40 billion fry a year. Many of them die in the nursery, and those that live are often kept crowded, in poor water, and handled and transported roughly. Ambitious Impact's example is commissioning research on which changes to farming practices would most improve juvenile fish welfare, so that corporate and funder resources target the best reforms ([its August 2026 post](https://ambitiousimpact.substack.com/p/aims-first-ever-dedicated-animal)).

This model fills the idea in as one charity: a year of research and a pilot, then four years working with hatcheries and their nurseries to change practices (stocking density, water quality, grading, handling and transport of fry), in India, the largest producer of carp fry. Other versions of the idea (research grants only, or corporate asks of the farms that buy fingerlings) would need a model of their own.

### How the impact would happen

A hatchery that keeps its fry at lower density, in water kept within range, and handles them gently spares each fish some of the stress, injury and disease of its weeks in the nursery. Once a hatchery has changed its practices, the change lasts, and would have come only later without the charity. The hatcheries carry the change out, so they share the credit.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years (the site's shared span for ideas). The first year costs the shared first-year budget of an incubated charity; later years the shared fixed costs plus about {{row:variable_costs_later_years}} a year of programme costs, growing into full size. That is about {{row:cost_total}} in all.
- **Reach**: by year five, hatcheries producing {{row:share_reached}} of India's fry, of which {{row:share_not_yet_compliant}} are not already raised under the better practices.
- **Effect**: the shared figure for this change, about a month in the nursery times the suffering the practices spare each day (our judgment, anchored on the shared broiler welfare standard), times {{row:juvenile_capacity_adj}} for how far a fish that young can suffer compared with an adult.
- **Years**: the practices count for the site's standard years a won change counts, from about {{row:years_until_effect}} years after the money is given, discounted.
- **Adjustments**: how far the practices really help ({{row:evidence_adj}}), what would have changed anyway ({{row:counterfactual_adj}}), the charity's share among those doing the work, the mobiliser's share for the hatcheries, and the share of fry at engaged hatcheries raised as intended ({{row:implementation_adj}}).
- **Success**: a new charity succeeds with the shared chance of {{row:charity_success}}, from Ambitious Impact's record of the charities it has started. A failing charity spends part of its budget before closing, so the success step is {{row:success_adj}}.
- **Missing data**: nothing is measured yet, so the site's missing-data discount applies.
- **Animals**: the suffering is counted in fish's days of pain and converted with the site's fish welfare range.

### What drives the result

- the weight of a fish's suffering against a chicken's, and of a chicken's against a person's (shared);
- the suffering better practices spare a fry in the nursery;
- the mobiliser's share and the years a change counts (shared);
- the share of India's fry the charity's hatcheries raise;
- how far a fish a few weeks old can suffer.

About half of the simulation's draws are zero: the new charity fails.

### Biggest uncertainties

- **Which practices, and how much they spare.** Trials of nursery practices measure survival and growth, not suffering, and welfare guidance barely exists even for tilapia, the most farmed fish. The research year exists to answer this; until it does, the figure per fry spans forty-fold.
- **Young fish's capacity to suffer.** Larval zebrafish respond to noxious stimuli days after hatching, but evidence of felt pain at that age is thinner than for adults.
- **Reach.** Whether a small charity can change practice at 20 to 40 hatcheries in five years is a guess; hatcheries are many, small and mostly untrained.

### What isn't modelled

- **More survivors.** Better nurseries keep more fry alive. A hatchery may then sell more fingerlings, whose lives in grow-out ponds and at slaughter add suffering, or breed fewer fry for the same sales. The model carries this as a side effect whose best guess is zero, from a 30% loss to a 10% gain.
- **Founders' and funders' alternatives.** What the founders and the money would otherwise have done is not subtracted, as for every charity on the site; the founders' forgone pay is counted as part of the cost when credit by share of resources is on.
- **Spread beyond the hatcheries engaged** (other hatcheries copying, a government standard) is not counted.

### How this model was checked

Preflight passes (lint, invariants, units, simulation, sources). It is the pilot of the build-idea-cea skill; the independent audit (audit-cea, idea models) is pending.

### Sources

- Ambitious Impact, [AIM's first ever dedicated animal welfare incubation program](https://ambitiousimpact.substack.com/p/aims-first-ever-dedicated-animal) (August 2026): the idea.
- Jayasankar (2018), [Present status of freshwater aquaculture in India](https://doi.org/10.21077/ijf.2018.65.4.81300-20): India's fry production.
- Ronald (2014), [stocking density and survival of Nile tilapia fry](https://doi.org/10.4172/2155-9546.1000222); Mou et al. (2024), [tilapia nursery ponds in Bangladesh](https://doi.org/10.26832/24566632.2024.0903020): nursery length and survival.
- López-Luna et al. (2017), [nociceptive responses of larval zebrafish](https://doi.org/10.1371/journal.pone.0181010): young fish's responses to pain.
- Emam, Lambert and Brown (2025), [The welfare of farmed Nile tilapia: a review](https://doi.org/10.3389/fvets.2025.1567984); Franks, Ewell and Jacquet (2021), [Animal welfare risks of global aquaculture](https://doi.org/10.1126/sciadv.abg0677).
- Bhuiyan et al. (2012), [hatcheries of Rajshahi District](https://doi.org/10.3329/ujzru.v30i0.10743); Mely et al. (2025), [hatcheries of Mymensingh District](https://doi.org/10.3329/jbau.v23i2.82595); Ali et al. (2023), [the hatchery segment in Bangladesh](https://doi.org/10.3389/faquc.2023.1219458): how hatcheries work.
- Ambitious Impact, [CEA template of its 2026 idea reports](https://docs.google.com/spreadsheets/d/1i3RAtRytLMSrSRFB6mHGxRI6B2XDS2Ok1fiKniOszwk/edit): a new charity's budget.
