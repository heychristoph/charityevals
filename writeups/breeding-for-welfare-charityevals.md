### Summary

This is an idea, not a charity. Ambitious Impact lists breeding for welfare among the preliminary ideas for its 2027 animal welfare round, with no public write-up yet: getting breeding companies and producers to select farmed animals for welfare traits such as slower growth, sound legs and lower aggression. This model fills the idea in, as our own version, as a new charity that works with the companies that breed most of the world's broiler chickens, and the large producers that buy from them, until a breeder commits to weigh leg health, walking ability, heart health and livability more, and further growth less, in its mainstream fast-growing lines. Counting a dollar as part of the new charity's first five years, with the shared chance that a new organisation succeeds and our chance that a breeder commits, it comes to about **{{result}} years of healthy life per 1,000 dollars**. Almost every number is a judgment: no one runs this yet, and no study measures how much suffering a changed breeding goal spares a bird.

### What the idea is

Almost every broiler chicken is the end of a breeding pyramid. A few companies keep the pedigree lines at the top and select them, generation after generation, on a breeding goal; their gains pass through great-grandparent, grandparent and parent flocks to the tens of billions of commercial birds. Two companies, Aviagen (Ross) and Cobb-Vantress (Cobb), breed most of the world's fast-growing broilers. Decades of selection for growth have left many birds lame, with failing hearts and lungs: in a large UK survey, 27.6% of broilers walked poorly at 40 days, and growth rate was the main risk factor ([Knowles et al. 2008](https://doi.org/10.1371/journal.pone.0001545)).

Ambitious Impact's list names the idea only by its title; its [August 2026 post](https://ambitiousimpact.substack.com/p/aims-first-ever-dedicated-animal) on the round describes frontier problems rather than scoped programmes. So the programme here is ours, the version the evidence supports best. Broilers, because they are by far the most numerous farmed land animals bred this way, the welfare cost of their breeding is the best documented, and the site already has shared figures for their breed change. The breeding companies rather than food companies, because the broiler campaigns already press food companies to buy slower-growing breeds, while no one presses the breeders to change the mainstream lines that most birds will still come from. Selection against aggression (feather pecking in laying hens, tail biting in pigs) would be another version of the idea and would need its own model.

No charity does this yet. The groups behind the Better Chicken Commitment and the European Chicken Commitment ask food companies to switch to slower-growing breeds; the RSPCA assesses breeds; welfare scientists have long called for welfare traits to be breeding priorities ([Hartcher and Lum 2019](https://doi.org/10.1080/00439339.2019.1680025)). The model leaves out the birds those pledges move to slower-growing breeds, which the broiler campaigns' models already count, and shares the credit with the others who press for the change.

### How the impact would happen

The charity spends a year on the welfare science and on what each breeder selects for and publishes, then works with the breeders and with the large producers whose orders they answer to: independent data on gait, mortality and heart failure in commercial flocks, asks a breeder can check itself against, and producers' demand for sounder birds. If a breeder commits, its pedigree lines are selected harder for welfare, and about four years later the commercial broilers of those lines carry the change. Each bird is a little sounder than it would have been; across many billions of birds a year that is a large sum. Breeders already select for leg health, and would likely weigh welfare more in time anyway, so the change counts only for the years it is brought forward.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years (the site's shared span for ideas). Year one costs the shared first-year budget of an incubated charity; later years the shared fixed costs plus about {{row:variable_costs_later_years}} a year for welfare data, a geneticist's advice and travel, growing into full size. That is about {{row:cost_total}} in all.
- **Reach**: about {{row:world_chickens_per_year}} chickens are slaughtered for meat a year (FAOSTAT, 2024); {{row:fast_growing_share}} of them are broilers of the global breeders' fast-growing lines, and the committing breeder's lines cover {{row:engaged_breeder_share}} of those. {{row:share_not_yet_compliant}} are not moved to slower-growing breeds by broiler pledges in the years counted.
- **Effect**: the shared figure for this change, our judgment: harder selection closes a small share of the welfare gap between a fast-growing and a slower-growing breed each generation, and the birds of the years counted carry about three generations of it, {{row:sads_per_animal_year}} suffering-adjusted days per bird (from a fifth of that to three times it).
- **Years**: the changed breeding goal counts for the site's standard years a won change counts, from about {{row:years_until_effect}} years after the money is given (a commitment in about year three, then four years down the breeding pyramid), discounted.
- **Adjustments**: no study's effect is used, so there is no validity adjustment; the thin evidence is the site's missing-data discount. Then the chance that a breeder commits because of the charity ({{row:commitment_chance}}, drawn as one event), the charity's share among those pressing for the change, the mobiliser's share for the breeder, and the shared rate at which broiler welfare pledges are kept ({{row:implementation_adj}}).
- **Success**: the shared chance that a new organisation succeeds, in two parts. The new charity keeps going past its first two years with the shared chance of {{row:organisation_success}}, drawn as one event; a running charity reaches {{row:scale_share_if_running}} of the hoped-for influence on average. A charity that closes spends part of its budget first, so the success step is {{row:success_adj}}.
- **Animals**: the suffering is counted in chickens' days of pain (the 2025 version of the broiler figures) and converted with the site's species step.

### What drives the result

- the weight of a chicken's suffering against a person's (shared);
- the mobiliser's share and the years a change counts (shared);
- the suffering harder selection spares each bird;
- the chance that a breeder commits, and the share of birds its lines cover.

The result is large for a small charity because a breeder's commitment reaches every bird of its lines, many billions a year, while each bird gains little. About six draws in seven of the simulation are zero: no breeder commits, or the new charity closes.

### Biggest uncertainties

- **Whether a breeder would commit.** The target is two companies, which already select for gait and leg health and built slower-growing lines when buyers asked; but a change costs growth against the rival, and producers buy on growth and feed efficiency. Our chance is a guess, from {{low:commitment_chance}} to {{high:commitment_chance}}.
- **How much harder selection spares a bird that stays fast-growing.** Selection moved leg deformities down by about a percentage point a year in a breeder's own lines ([Kapell et al. 2012](https://doi.org/10.3382/ps.2012-02578)), but no study puts a changed breeding goal in units of suffering. The shared figure spans fifteen-fold.
- **Whether a commitment is carried out.** Outsiders can check a breeding goal only through the breeder's reports and commercial flocks' outcomes; the model takes the shared rate at which broiler pledges are kept.

### What isn't modelled

- **More birds for the same meat.** A line selected harder for welfare grows a little slower. Grown to the same slaughter weight, the same birds live a few days longer, which the per-bird figure counts; where producers keep the slaughter age, more birds are raised. The model carries this as a side effect whose best guess is zero, from a 25% loss to a 10% gain. Feed and land use are not counted.
- **Parent flocks.** The breeding birds' own welfare (the hunger of feed restriction) could improve or worsen with the change; it is not counted.
- **Spread beyond the committing breeder** (the rival following, national breeders, regulators adopting the asks) is counted only in the high end of the breeder share.
- **Founders' and funders' alternatives.** What the founders and the money would otherwise have done is not subtracted, as for every charity on the site; the founders' forgone pay is counted as part of the cost when credit by share of resources is on.

### How this model was checked

Built with the build-idea-cea skill on the corporate-campaign template. Preflight passes with no blocking problem; one medium finding (the ramp-up of the budget typed in two idea models) is proposed as a shared figure for every idea. The independent audit follows.

### Sources

- Ambitious Impact, [AIM's first ever dedicated animal welfare incubation program](https://ambitiousimpact.substack.com/p/aims-first-ever-dedicated-animal) (August 2026): the round the idea is listed for.
- FAOSTAT via Our World in Data, [Animals slaughtered for meat](https://ourworldindata.org/grapher/animals-slaughtered-for-meat): chickens slaughtered in 2024.
- Kapell et al. (2012), [Twenty-five years of selection for improved leg health in purebred broiler lines](https://doi.org/10.3382/ps.2012-02578); Kapell et al. (2025), [Genetics of gait score in broilers](https://doi.org/10.1016/j.psj.2025.105070): how selection moves leg health.
- Nicol, Abeyesinghe and Chang (2024), [the welfare of fast-growing and slower-growing broiler strains](https://doi.org/10.3389/fanim.2024.1374609); Knowles et al. (2008), [Leg disorders in broiler chickens](https://doi.org/10.1371/journal.pone.0001545); Hartcher and Lum (2019), [Genetic selection of broilers and welfare consequences](https://doi.org/10.1080/00439339.2019.1680025): the welfare cost of selection for growth.
- Welfare Footprint Institute, [The Better Chicken Commitment](https://welfarefootprint.org/?p=5677): the pain averted by a slower-growing breed, behind the shared broiler figures.
- Lipman (2026), [Genomic epidemiology of Salmonella and Campylobacter in poultry production](https://doi.org/10.1073/pnas.2536554123): two primary breeders supply the US industry.
- FAO, [Poultry Development Review: Poultry genetics and breeding in developing countries](https://www.fao.org/docrep/013/al726e/al726e00.pdf): the four-year lag from pedigree selection to commercial broilers (from a summary of the page, which could not be fetched here).
- Ambitious Impact, [CEA template of its 2026 idea reports](https://docs.google.com/spreadsheets/d/1i3RAtRytLMSrSRFB6mHGxRI6B2XDS2Ok1fiKniOszwk/edit): a new charity's fixed costs.
