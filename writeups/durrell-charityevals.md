### Summary

Durrell Wildlife Conservation Trust, based at Jersey Zoo, works to keep some of the world's most threatened species from extinction: it breeds them, releases them, protects their last sites and trains the people who do the same. Our model of all its charitable spending, set against the long-run gains of its species programmes, comes to **{{result}} years of healthy life per $1,000**.

Nearly all of it is species kept from extinction, counted for their own sake at a value the reader sets:

- Most of it is Mauritius, where Durrell, the Mauritian Wildlife Foundation and the government have restored islets for half a century: six threatened reptiles and a palm that, by a recent counterfactual study, would mostly be gone without that work, plus Durrell's part in three birds' recovery.
- About three tenths is Madagascar: the Madagascar pochard, the world's rarest duck, now with a second wild population, and six Critically Endangered species of its lakes and dry forest.
- The rest is the mountain chicken and the Saint Lucia racer in the Caribbean, the pygmy hog in India's grasslands, and a little for the black lion tamarin in Brazil.
- A few percent more is in effects not modelled: other species Durrell supports, community health and livelihoods in Madagascar, and training.

The result moves one for one with the value of a species. At the Nature-focused setting of 1.2 million healthy years a species it is 60 times higher. The model counts each species once, directly, by how much the programmes cut its chance of extinction for good, spread over the decades of work that takes. It takes the site's missing-data discount, since no extinction outcome is measured.

### What the charity does

Gerald Durrell founded the trust in 1963 to save species from extinction, with Jersey Zoo as its base. In 2025 it spent £12.1 million on its charitable work:

- **Conservation in the field and science** (£6.05 million, 50%): species recovery, habitat restoration, research and community work in Madagascar (Lake Alaotra, Lake Sofia, Menabe, Baly Bay, Lake Ambondrobe), Mauritius (Round Island and ten other islets, with the Mauritian Wildlife Foundation and the National Parks and Conservation Service), India (the Pygmy Hog Conservation Programme in Assam since 1995), Montserrat and Saint Lucia, Brazil's Atlantic Forest, a rewilding estate in Scotland since 2023, and Jersey itself.
- **The animal collection at Jersey Zoo** (£5.62 million, 46%): the care and breeding of its animals, some of them for return to the wild (pink pigeons, lesser night gecko eggs and Bojer's skinks for Mauritius in 2025) or as safety populations.
- **Training** (£0.25 million) at the Durrell Conservation Academy in Jersey and training centres in Madagascar and Mauritius, and **education** (£0.23 million) in Jersey's schools and at the zoo.

Fundraising cost £1.8 million and governance and investment costs £0.5 million; the zoo's shops, catering and accommodation made £0.2 million. Durrell spent more than it earned in 2024 and 2025, and its free reserves are below its board's minimum.

### How the impact happens

A species on the brink can be lost to one storm, disease or poacher. Durrell's programmes lower that chance: a second population of pochards on a different lake, pygmy hogs released into restored grasslands, islets cleared of invasive animals and restocked with reptiles, frogs and snakes held in bio-secure breeding populations while the threats in the wild are dealt with. The zoo breeds some of these species and returns them, and the academy trains the people who run such programmes elsewhere.

The model counts this species by species. The site's conservation template otherwise reaches species through hectares kept from being cleared; Durrell's work changes little land use, and counting its sites' hectares as well as their named species would count the same species twice.

### How the model works

The [model](/durrell) follows the site's conservation template with the direct-species path, the same rows and shared figures as the other builds that count named species.

**Cost.** The species counted are the yearly flow of long-running programmes, so they are set against a typical recent year's spending: the 2021-2025 average in 2025 pounds, about {{row:program_spend}} a year in dollars, {{row:cost_total}} with fundraising and governance spread over it. The zoo is counted at its whole cost, as part of the work.

**Each species' chance of extinction.** A shared figure gives the chance a species goes extinct within 100 years by its Red List category: {{row:sp_chance_cr}} for Critically Endangered, {{row:sp_chance_en}} for Endangered and {{row:sp_chance_vu}} for Vulnerable. It is the extinction rate observed since 1996 (Bates et al. 2024, a preprint), doubled for species already lost but not yet recorded, and it assumes the average conservation attention a species gets.

**For good, not for 100 years.** A species kept goes on existing after 100 years, and the site's other way of counting species, through hectares, has no time limit. So the 100-year change is multiplied by a shared factor for a change that lasts, {{row:sp_horizon_factor}}.

**The share of that chance the programmes remove**, while they are kept up, is a judgment for each species or group, anchored on two expert counterfactual studies. Bolam et al. (2021) asked experts how likely it was that conservation prevented each bird's and mammal's extinction: the pink pigeon and echo parakeet are among the birds whose extinction it very likely prevented (90% or more, 1993-2020), and the Madagascar pochard and pygmy hog among those it likely prevented (50% to 90%). Young et al. (2025), an IUCN Green Status assessment by Durrell, its Mauritian partners and Oxford, found that conservation prevented the extinction of nine of ten Mauritian species, and that the reptiles depend most on its continuing. For species like these, the programme removes most of the shared chance:

- the six Mauritian reptiles: {{row:mau_reptile_risk_removed}}; the Round Island hurricane palm: {{row:mau_plant_risk_removed}};
- three Mauritian birds, counting only Durrell's part today (the pink pigeon's breeding population at Jersey Zoo, genetic rescue, training): {{row:mau_bird_risk_removed}};
- the Madagascar pochard: {{row:mad_pochard_risk_removed}};
- six other Critically Endangered species in Madagascar (the Alaotran gentle lemur, the ploughshare and flat-tailed tortoises, the big-headed turtle, the giant jumping rat and Madame Berthe's mouse lemur), whose prospects are mixed, from restocked lakes to a forest still being cleared: {{row:mad_other_risk_removed}};
- the mountain chicken and the Saint Lucia racer, both held up mainly by breeding programmes: {{row:car_risk_removed}};
- the pygmy hog: {{row:ind_hog_risk_removed}}; the Bengal florican, which also breeds in the hog's grasslands: {{row:ind_florican_risk_removed}};
- the black lion tamarin, whose forest fragments Durrell's corridors help join: {{row:bra_tamarin_risk_removed}}.

**Whether the gains hold.** Cyclones, oil spills, disease, drought and poaching can undo them: {{row:mau_success}} hold in Mauritius, {{row:mad_success}} in Madagascar, {{row:car_success}} in the Caribbean, {{row:ind_success}} in India.

**The years of work it takes.** These gains are not bought in one year. The Mauritian programmes have run for about 50 years, the pygmy hog's for 30, the pochard's for 20, and each has decades of upkeep ahead. The model spreads each programme's lasting gain over {{row:sp_programme_years}} years of work, so a year's spending buys that share of it.

Together, within 100 years and after the share that holds: about {{row:mau_species}} species-equivalents in Mauritius, {{row:mad_species}} in Madagascar, {{row:car_species}} in the Caribbean and {{row:ind_species}} in India. For good, a year, with the credit for work others would have done later (below): about {{row:sp_species_kept}}.

**Adjustments.**

- **What would have happened anyway:** {{row:counterfactual_adj}} of the work would never have been done without Durrell. It began several programmes no one else ran; others work on most of the species too. For the rest, only the years it came sooner count, about {{row:sp_years_brought_forward}} years.
- **Credit:** {{row:attribution_share_shared}}, Durrell's share among the governments, partner charities, zoos and communities.
- **Leverage and funging:** {{row:leverage_funging_adj}}, as part of its money is government and foundation grants that might have reached similar work through others.
- **Missing data:** the site's discount, as the change in each species' risk is a judgment.
- **The next dollar:** {{row:marginal_vs_past_average}}. Money is tight, so the next dollar does nearly what the average one did, but part of new money goes to the Scottish estate and the zoo, where fewer threatened species are counted, and to a new strategy launched in late 2026.

The model page's story shows the share of a threatened species each $1,000 keeps after all of these.

### What drives the result

At the default value of a species, the species are about nine tenths of the result and the effects not modelled the rest. The biggest swings are:

- the value of a species kept from extinction, the reader's setting, which moves the result one for one;
- the missing-data discount;
- the years of work the gains take;
- the shared factor for a change that lasts beyond 100 years, and the shared chances of extinction by category;
- how much of the Mauritian reptiles' and the Malagasy species' extinction chance the programmes remove;
- what share of the work no one else would have done, and Durrell's share of the credit;
- what the next dollar does.

### Biggest uncertainties

- **The years of work.** The model counts a programme's lasting gain over 50 years of work (25 to 100). Fewer years would raise the result in proportion. It is a judgment on the programmes' ages and the upkeep still ahead, not a measured figure.
- **The baseline.** The shared chance of extinction by category assumes the average attention a species gets. Durrell's species are among the most dependent on conservation there are: experts judge the pygmy hog, the pochard and the Mauritian species would likely or very likely be gone without it. For them, the shared chance understates what is at stake, and the model counts less than those studies would suggest.
- **How much each species' risk falls.** No study measures it against a comparison; the shares are judgments on two expert counterfactual studies.
- **Credit.** No budgets were found to split the credit among the many partners.

The result fits what others have found. Bolam et al. (2021) estimate that conservation prevented 28 to 48 bird and mammal extinctions in 1993-2020, about one or two a year; three of them (the pink pigeon, the echo parakeet and the pygmy hog) are species of Durrell's programmes, and the pochard is among those saved in 2010-2020. The model counts about {{row:sp_species_kept}} species-equivalents a year before credit across all its species, reptiles and a palm included: a small part of that, as the work of one organisation among many partners should be.

### What isn't modelled

- About 48 more species Durrell supports or prepares to restore, in effects not modelled.
- Community health and livelihoods in Madagascar (reproductive health, boreholes, savings groups, farming), in effects not modelled; at a value of a species near 0 they would be most of the result.
- Conservationists trained by Durrell, in effects not modelled.
- Carbon kept in Scottish peat and Brazilian corridors, in effects not modelled: small.
- Jersey Zoo's visits and education, left out: visitors pay about what a visit is worth to them.
- The Scottish estate's species, Jersey's choughs and agile frogs (not threatened worldwide), and Durrell's share of Floreana's recovery in the Galápagos, left out.
- The welfare of the zoo's own animals, left out: sign unknown.

### How this model was checked

Built on 11 December 2026. The independent audit rounds are pending.

### Sources

- [Durrell, Annual report and financial statements 2025](https://www.durrell.org/media/zuhnkimf/dwct-annual-report-2025.pdf)
- [Durrell, Annual report and financial statements 2023](https://durrell.org/media/qg0ggh5l/durrell-annual-report-and-financial-statements-2023.pdf)
- [Durrell, Annual report and financial statements 2021](https://www.durrell.org/media/izyd4ex0/durrell-annual-report-and-financial-statements-2021.pdf)
- [Durrell, Rewild Our World Impact Report 2017-2025](https://www.durrell.org/media/4dlodh3m/6009-impact-report-2025.pdf)
- [Young et al. (2025), Conservation Science and Practice](https://doi.org/10.1111/csp2.70109)
- [Bolam et al. (2021), Conservation Letters](https://doi.org/10.1111/conl.12762)
- [Bates et al. (2024), bioRxiv](https://doi.org/10.1101/2024.02.04.578808)
- [Mooers, Faith & Maddison (2008), PLoS ONE](https://pmc.ncbi.nlm.nih.gov/articles/PMC2577618/)
- [GBIF, IUCN Red List checklist](https://www.gbif.org/dataset/19491596-35ae-4a91-9a98-85cf505f1bd3)
- [Durrell, Nine Mauritian species likely extinct without conservation intervention](https://www.durrell.org/news/nine-mauritian-species-likely-extinct-without-conservation-intervention/)
