### Summary

Durrell Wildlife Conservation Trust, based at Jersey Zoo, works to keep some of the world's most threatened species from extinction: it breeds them, releases them, protects their last sites and trains the people who do the same. Our model of all its charitable spending, set against the long-run gains of its species programmes, comes to **{{result}} years of healthy life per $1,000**.

Nearly all of it is species kept from extinction, counted for their own sake at a value the reader sets:

- The largest part, about two fifths, is Mauritius, where Durrell, the Mauritian Wildlife Foundation and the government have restored islets for half a century: six threatened reptiles and a palm that, by a recent counterfactual study, would mostly be gone without that work, plus Durrell's own share of three birds' recovery.
- About a quarter is Madagascar: the Madagascar pochard, the world's rarest duck, now with a second wild population, and six Critically Endangered species of its lakes and dry forest.
- The rest is the mountain chicken and the Saint Lucia racer in the Caribbean, the pygmy hog in India's grasslands, and a little for the black lion tamarin in Brazil.
- About a seventh more is in effects not modelled: other species Durrell restores or supports, community health and livelihoods in Madagascar, training and science.

The result moves one for one with the value of a species: at the Nature-focused setting of 1.2 million healthy years a species, against the default 20,000, it is 60 times higher. The model counts each species once, directly, by how much the programmes cut its chance of extinction, spread over the decades of work that takes. It takes the site's missing-data discount, since no extinction outcome is measured.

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

**Cost.** The species counted are the yearly flow of long-running programmes, so they are set against a typical recent year's spending: the 2021-2025 average in 2025 pounds, about {{row:program_spend}} a year in dollars, {{row:cost_total}} with fundraising and governance spread over it. The zoo is counted as part of the work, net of what its visitors pay for their visits (£2.26 million in 2025 in admissions, memberships and encounters, {{row:zoo_visit_paid_share}} of the year's cost): like the shops and café, whose costs are set against their sales, the visits are an exchange worth about what visitors pay, and what is left is what the species work costs.

**Each species' chance of extinction.** A shared figure gives the chance a species goes extinct within 100 years by its Red List category: {{row:sp_chance_cr}} for Critically Endangered, {{row:sp_chance_en}} for Endangered and {{row:sp_chance_vu}} for Vulnerable. It is the extinction rate observed since 1996 (Bates et al. 2024, a preprint), doubled for species already lost but not yet recorded, and it assumes the average conservation attention a species gets.

**The chance without the programme.** For most species the model reads the category they hold today. But several of Durrell's species are already better off because of the programmes, so their category today is the risk with the work, not without it. Two expert counterfactual studies say what they would be without it. Bolam et al. (2021) asked experts how likely it was that conservation prevented each bird's and mammal's extinction: the pink pigeon and echo parakeet are among the birds whose extinction it very likely prevented (90% or more, 1993-2020), and the Madagascar pochard and pygmy hog among those it likely prevented (50% to 90%). Young et al. (2025), an IUCN Green Status assessment by Durrell, its Mauritian partners and Oxford, found that without conservation nine of ten Mauritian species would likely be extinct by now, and that the reptiles depend most on its continuing. So those nine and the pygmy hog are read at the Critically Endangered chance, the highest the shared figure has. For a species the work has already brought down to Endangered or Vulnerable, the programme is counted as removing at most the fall to its category today.

**The share of that chance the programmes remove**, while they are kept up, is a judgment for each species or group. Catastrophes and the loss of a site are left out of these shares and counted once, in the share of the gains that holds (below):

- the six Mauritian reptiles: {{row:mau_reptile_risk_removed}}; the Round Island hurricane palm: {{row:mau_plant_risk_removed}}, of which the Round Island variety the programme saves counts as {{row:mau_plant_taxon_share}} of the species, since the species also grows as an ornamental elsewhere;
- three Mauritian birds, by their whole recovery programmes: {{row:mau_bird_risk_removed}}, of which Durrell's own share (the pink pigeon's breeding population at Jersey Zoo, genetic rescue, training, and its part in starting the work) is {{row:mau_bird_credit}}, used in place of the general credit share below;
- the Madagascar pochard: {{row:mad_pochard_risk_removed}};
- six other Critically Endangered species in Madagascar (the Alaotran gentle lemur, the ploughshare and flat-tailed tortoises, the big-headed turtle, the giant jumping rat and Madame Berthe's mouse lemur), whose prospects are mixed, from restocked lakes to a forest still being cleared: {{row:mad_other_risk_removed}};
- the mountain chicken and the Saint Lucia racer, both held up mainly by breeding programmes: {{row:car_risk_removed}};
- the pygmy hog: {{row:ind_hog_risk_removed}}; the Bengal florican, which also breeds in the hog's grasslands: {{row:ind_florican_risk_removed}};
- the black lion tamarin, whose forest fragments the corridors Durrell pays for help join: {{row:bra_tamarin_risk_removed}}, Durrell's own part, so the general credit share isn't applied to it again.

**Whether the gains hold.** Cyclones, oil spills, disease, drought and poaching can undo them: {{row:mau_success}} hold in Mauritius, {{row:mad_success}} in Madagascar, {{row:car_success}} in the Caribbean, {{row:ind_success}} in India.

**For good, not for 100 years.** A species kept goes on existing after 100 years, and the site's other way of counting species, through hectares, has no time limit. So the 100-year change is multiplied by a shared factor for a change that lasts, {{row:sp_horizon_factor}}. The exception is the part of the Mauritian reptiles' gain that lasts only while the work goes on ({{row:mau_reptile_dependent_share}}): without upkeep the boa and the orange-tailed skink could be gone within a decade, so that part counts its 100-year change only.

**The years of work it takes.** These gains are not bought in one year: each programme's whole gain is spread over its years of work, past and still to come, so a year's spending buys that share of it. The Mauritian programmes have run for about 50 years and have decades of upkeep ahead ({{row:mau_programme_years}} years in all); Madagascar's {{row:mad_programme_years}}, the Caribbean's {{row:car_programme_years}}, the pygmy hog's {{row:ind_programme_years}} and Brazil's corridors {{row:bra_programme_years}}.

Together, within 100 years and after the share that holds: about {{row:mau_species}} species-equivalents in Mauritius, {{row:mad_species}} in Madagascar, {{row:car_species}} in the Caribbean and {{row:ind_species}} in India. For good, a year, with the credit for work others would have done later (below): about {{row:sp_species_kept}}.

**Adjustments.**

- **What would have happened anyway:** {{row:counterfactual_adj}} of the work would never have been done without Durrell. It began several programmes alone, with no one else working on the species (the pygmy hog, the pochard after its rediscovery, the mountain chicken's breeding); over decades another group might have started some. For the rest, only the years it came sooner count, about {{row:sp_years_brought_forward}} years.
- **Credit:** {{row:attribution_share_shared}}, Durrell's share among the governments, partner charities, zoos and communities, weighted over the programmes (less in Mauritius, where the Mauritian Wildlife Foundation is much larger, more in Madagascar, where Durrell runs the work). No budgets by programme are published, so it rests on staff and roles.
- **Leverage and funging:** none ({{row:leverage_funging_adj}}). No funder covers Durrell's deficits, so a donation isn't replaced by money that would have come anyway; partners' money is in the credit share.
- **Missing data:** the site's discount, as the change in each species' risk is a judgment.
- **The next dollar:** {{row:marginal_vs_past_average}}. Money is tight, so the next dollar mostly keeps up the same programmes, but part of new money rebuilds reserves below the board's minimum, and a little goes to the Scottish estate's growth and a new strategy launched in late 2026.

The model page's story shows the share of a threatened species each $1,000 keeps after all of these.

### What drives the result

At the default value of a species, the species are about six sevenths of the result and the effects not modelled the rest. The biggest swings are:

- the value of a species kept from extinction, the reader's setting, which moves the result one for one;
- the missing-data discount;
- the shared chances of extinction by category, and the shared factor for a change that lasts beyond 100 years;
- the years of work the Mauritian programme's gain takes;
- how much of the Mauritian reptiles' and the Malagasy species' extinction chance the programmes remove;
- what share of the work no one else would have done, and Durrell's share of the credit;
- what the next dollar does.

### Biggest uncertainties

- **The years of work.** The model counts each programme's whole gain over its age plus the upkeep still ahead, {{range:mau_programme_years}} years for Mauritius. Fewer years would raise the result in proportion. They are judgments, not measured figures.
- **The baseline.** The species with a published counterfactual are read at the Critically Endangered chance, the highest category the shared figure has. Young et al. find several would likely be extinct by now, so even that may understate what the work protects; for the species without one, the category today already includes the programmes' effect, and the model counts less than they do. Reading a species at the category it would have without the work is this model's choice, put to the site's owner as a proposal.
- **How much each species' risk falls.** No study measures it against a comparison; the shares are judgments on two expert counterfactual studies.
- **Credit.** No budgets were found to split the credit among the many partners; the share rests on staff counts and roles.

The result fits what others have found. Bolam et al. (2021) estimate that conservation prevented 28 to 48 bird and mammal extinctions in 1993-2020, about one or two a year; three of them (the pink pigeon, the echo parakeet and the pygmy hog) are species of Durrell's programmes, and the pochard is among those saved in 2010-2020. The model counts about {{row:sp_species_kept}} species-equivalents a year before credit across all its species, reptiles and a palm included: a small part of that, as the work of one organisation among many partners should be.

### What isn't modelled

- About 48 more species Durrell supports or prepares to restore, and about 29 more it restores whose names aren't published (many not threatened worldwide), in effects not modelled.
- Community health and livelihoods in Madagascar (reproductive health, boreholes, savings groups, farming), in effects not modelled; at a value of a species near 0 they would be most of the result.
- Conservationists trained by Durrell, and the science and methods others use (the IUCN Green Status of Species, population-management research), in effects not modelled.
- Carbon kept in Scottish peat and Brazilian corridors, in effects not modelled: small.
- Jersey Zoo's visits, valued at what visitors pay and taken off the zoo's cost; any value beyond that, and education, left out.
- The Scottish estate's species, Jersey's choughs and agile frogs (not threatened worldwide), and Durrell's share of Floreana's recovery in the Galápagos, left out.
- The welfare of the zoo's own animals, left out: sign unknown.

### How this model was checked

Built on 11 December 2026 and checked by the site's preflight and an independent audit (a separate reviewer working only from the model, this write-up and the preflight output).

Round 1 found 3 high, 4 medium and 9 low findings, all fixed:

- **The baseline (high).** Species already downlisted by the programmes were counted at their category today, which is the risk with the work, so the model counted a share of what the work leaves rather than what it changes. The nine Mauritian species Young et al. judge would be gone without conservation and the pygmy hog are now read at the Critically Endangered chance, with each programme counted as removing at most the fall to the category today.
- **The years of work (high).** One figure for all programmes sat below its own anchors. Each programme now has its own years, its age plus the upkeep ahead, and the part of the Mauritian reptiles' gain that needs continued upkeep no longer takes the factor for a change that lasts.
- **Funging (high).** The model took a tenth off for grants that might have reached similar work through others; with deficits no funder covers, it now takes nothing, and partners stay in the credit share.
- **The zoo's visits (medium).** The zoo was counted at its whole cost with its visits worth nothing, while the shops were counted net; the zoo is now counted net of what visitors pay.
- **Double cuts (medium).** The reptiles' and the pochard's shares were cut for cyclones, oil spills and site loss that the share that holds also cuts; those causes are now in one place. The three Mauritian birds and the tamarin, which counted only Durrell's part and were then split by the credit share again, now carry Durrell's own share once.
- **The palm (medium).** The Round Island variety of the hurricane palm counted as a whole species; it now counts as a share of one.
- **Credit (medium).** Durrell's share is now built up programme by programme; no budgets by programme are published, so it rests on staff and roles.
- Smaller fixes: the next-dollar estimate (part of new money rebuilds reserves), the counterfactual's reasons, the species Durrell restores but doesn't name (now a share in effects not modelled), its science used by others, and this write-up's wording.

A second, scoped audit round (11 December 2026) found every round-1 high and medium resolved and no new high or medium, so the audit passed in round 2. Of its low findings, this section's wording is fixed. Two are left open, as fixing them means changing a value:

- **The pygmy hog's share.** Its best guess for the share of risk the programme removes is higher than its own cap (the fall from Critically Endangered to Endangered), so the model uses the cap in most draws and the stated best guess, and the part of its range above the cap, do nothing. It should be judged at or below the cap.
- **The zoo's paid share.** The share of the zoo's cost that visitors pay is the 2025 ratio, applied to the 2021–2025 average; paying visits were likely a smaller share in 2021, after the COVID closures. It should average the five years' visit income over the five years' cost.

### Sources

- [Durrell, Annual report and financial statements 2025](https://www.durrell.org/media/zuhnkimf/dwct-annual-report-2025.pdf)
- [Durrell, Annual report and financial statements 2023](https://durrell.org/media/qg0ggh5l/durrell-annual-report-and-financial-statements-2023.pdf)
- [Durrell, Annual report and financial statements 2021](https://www.durrell.org/media/izyd4ex0/durrell-annual-report-and-financial-statements-2021.pdf)
- [Durrell, Rewild Our World Impact Report 2017-2025](https://www.durrell.org/media/4dlodh3m/6009-impact-report-2025.pdf)
- [Young et al. (2025), Conservation Science and Practice](https://doi.org/10.1111/csp2.70109)
- [Mauritian Wildlife Foundation, Annual Report 2025](https://www.mauritian-wildlife.org/mwf-files/files/files/MWF_Annual%20Report_2025_Full_vF.pdf)
- [Bolam et al. (2021), Conservation Letters](https://doi.org/10.1111/conl.12762)
- [Bates et al. (2024), bioRxiv](https://doi.org/10.1101/2024.02.04.578808)
- [Mooers, Faith & Maddison (2008), PLoS ONE](https://pmc.ncbi.nlm.nih.gov/articles/PMC2577618/)
- [GBIF, IUCN Red List checklist](https://www.gbif.org/dataset/19491596-35ae-4a91-9a98-85cf505f1bd3)
- [Durrell, Nine Mauritian species likely extinct without conservation intervention](https://www.durrell.org/news/nine-mauritian-species-likely-extinct-without-conservation-intervention/)
