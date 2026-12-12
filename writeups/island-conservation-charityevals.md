### Summary

Island Conservation removes invasive rats, mice and cats from islands, with the islands' governments and local partners, so that threatened native species can recover. Our model of its programme spending, set against the eradications it carried out from 2021 to 2025, comes to **{{result}} years of healthy life per $1,000**.

Nearly all of it is species kept from extinction, counted for their own sake at a value the reader sets:

- Most of it is Floreana in the Galápagos, where the 2023 eradication helps two Critically Endangered birds found there and nowhere else or mostly there, a third that can return to the island, dozens of threatened plants, and threatened land snails and moths.
- The eleven Pacific atolls and islets add a little: a few threatened birds, and turtles and coconut crabs that nest or live on some of them.
- Against it, a very small harm: the rats and mice die of the poison bait, a worse death than the one they would otherwise have had.

The result moves one for one with the value of a species. At the Nature-focused setting of 1.2 million healthy years a species it is 60 times higher. The model counts each species once, directly, by how much the work cuts its chance of extinction for good. Because the model is an average over five years that include Floreana, an unusually rich island, the next dollar is counted at Island Conservation's own next-dollar figure. It takes the site's missing-data discount, since no extinction outcome is measured.

### What the charity does

Island Conservation, founded in 1994 and based in Santa Cruz, California, plans and runs eradications of invasive mammals on islands, where most recorded extinctions have happened. Rats, mice and cats eat eggs, chicks, seeds and snails; once they are gone, seabirds and native plants recover quickly. The operations are usually led by a government or park agency, with Island Conservation as technical lead. Bait is spread by helicopter or, since 2022, by drone.

From 2021 to 2025 it carried out twelve operations: Floreana in the Galápagos (rats, mice and cats, October to December 2023), and Tetiaroa, Ngerkeklau, Irooj, the Wallis islets, Ulong, Wake Atoll, Bikar and Jemo, the Nukufetau islets, Kelefesia and Tonumea, Takutea and Nu'utele in the Pacific. Floreana, 17,125 hectares with about 150 residents, is the largest inhabited island ever treated for rodents and cats together. Some rodents survived in one area, and a rapid response followed in 2024 and 2025.

In 2025 it spent $13.0 million: $10.4 million on programmes ($9.1 million of conservation operations and $1.3 million of research and innovation), $1.6 million on administration and $1.0 million on fundraising.

### How the impact happens

An island's threatened species are often threatened mainly by the invasive animals. Remove them, and keep them out, and each species' chance of going extinct falls. How much depends on how much of the species lives on that island and how much of its risk the invaders cause.

The model counts this directly, species by species, rather than through hectares. The site's conservation template otherwise reaches species through hectares kept from being cleared: each hectare holds a share of the world's species. Eradication changes no land use, so that route counts nothing here. Counting the islands' hectares as well as their named species would count the same species twice.

### How the model works

The [model](/island-conservation) follows the site's conservation template, with a direct-species path added.

**Cost.** Eradications are lumpy: one large island can take most of a year's money. So all the operations of 2021 to 2025 are set against average programme spending over the same five years: about {{row:program_spend}} a year in 2025 dollars, {{row:cost_total}} with administration and fundraising spread over it.

**Each species' chance of extinction.** A new shared figure gives the chance a species goes extinct within 100 years by its Red List category: {{row:sp_chance_cr}} for Critically Endangered, {{row:sp_chance_en}} for Endangered and {{row:sp_chance_vu}} for Vulnerable. It doubles the extinction rate observed since 1996 (Bates et al. 2024, a preprint) for species already lost but not yet recorded. That doubling is measured for birds only and applied to all species; a published study of which birds have gone extinct (Butchart et al. 2018) supports treating "possibly extinct" species as a real and sizeable group. Its high ends reach the Red List's own criterion for each category, extrapolated to 100 years (Mooers et al. 2008).

**For good, not for 100 years.** An island kept free goes on protecting its species after 100 years, and the site's other way of counting species, through hectares, counts a species lost with no time limit. So the 100-year change is multiplied by a shared factor for a change that lasts, {{row:sp_horizon_factor}}. It is a judgment anchored on the Red List criterion's own chances over 500 years against 100 (Mooers et al. 2008: twice as high for Near Threatened, nearly four times for Vulnerable). The chance the island stays free and the share no one else would have done are judged over the same long horizon.

**The share of that chance the eradication removes.** This is a judgment for each species or group, anchored on McCreless et al. (2016): managing invasive mammals would prevent 41% to 75% of the predicted losses of island populations of threatened vertebrates. That share is scaled by how much of each species lives on the island and what else threatens it:

- the Galápagos petrel, 63% of whose breeding birds nest on Floreana: {{row:flo_petrel_risk_removed}};
- the medium tree finch, found only on Floreana but mainly threatened by a parasitic fly the eradication doesn't touch: {{row:flo_finch_risk_removed}};
- the Floreana mockingbird, a few hundred birds on two islets nearby, which the eradication allows to return to Floreana: {{row:flo_mockingbird_risk_removed}}, discounted for the return coming about {{row:flo_mockingbird_wait_years}} years after the spending;
- five other threatened vertebrates, which live mostly elsewhere: {{row:flo_vert_risk_removed}};
- Floreana's threatened plants, which face goats' legacy, invasive plants and farming too: {{row:flo_plant_risk_removed}}. The 2013 feasibility study listed 32 from the 2006 Red List; counted once per species at today's categories, {{row:flo_plant_n_cr}} are Critically Endangered, {{row:flo_plant_n_en}} Endangered and {{row:flo_plant_n_vu}} Vulnerable;
- its threatened land snails and moths, for which rats are among the main predators, as on the Ogasawara Islands, where black rats drove many land snails into steep decline (Chiba 2010): {{row:flo_invert_risk_removed}}.

The site counts every species alike, named or not. So threatened invertebrates the Red List has never assessed count too, from the share of assessed Galápagos invertebrates that are threatened: about {{row:flo_invert_unassessed}} living only or mostly on Floreana, at the snails' share, and about {{row:flo_invert_unassessed_wide}} more that also live on other islands, at the much smaller share Floreana holds of each.

**Whether the island stays free.** On Floreana, {{row:flo_success}}. Of all eradications, 88% succeed (Spatz et al. 2022), and about a fifth of successful rodent eradications in the global database were later reinvaded. Floreana is lower for its remnant rodents, its size and its people. On the Pacific islets, {{row:pac_success}}. Both are taken over the long run: reinvasion grows over centuries, but rodents found early can be removed again.

Together, within 100 years: about {{row:flo_species}} species-equivalents on Floreana and {{row:pac_species}} on the Pacific islets over the five years. For good, and with the credit for eradications others would have done later (below): about {{row:sp_species_kept}} a year.

**Adjustments.**

- **What would have happened anyway:** {{row:counterfactual_adj}} of the eradications would never have happened without Island Conservation. The park and the governments wanted them. Island Conservation leads about a fifth of the rodent eradications on comparable islands outside New Zealand and Australia, by the global eradications database, so others could have done many of the islets. Very few groups have run an operation the size of Floreana's on an inhabited island. Over centuries someone might have done the rest; for those, only the years they came sooner count, about {{row:sp_years_brought_forward}} years, worth a small part of a lasting change.
- **Credit:** {{row:attribution_share_shared}}, Island Conservation's share among the park, governments, co-executing foundations and funders.
- **Leverage and funging:** {{row:leverage_funging_adj}}, as part of its money is government grants and fees that might have reached eradications through others.
- **Missing data:** the site's discount, as the change in each species' risk is a judgment.
- **The next dollar:** {{row:marginal_vs_past_average}}. The model divides five years of spending by everything those years achieved, and Floreana gives nearly all of it. So what a dollar given now pays for, work in 2027 and later, is counted the same way, species by species at the shared chances, against what it costs. That is Savana in the US Virgin Islands, a seven-year German-funded project on 58 islands and islets in Palau, Samoa, Tonga and Wallis and Futuna, and two penguin islets in Chile. Most of them are islets like the Pacific ones of 2021 to 2025, whose wildlife is mostly seabirds that are not threatened. The richest project, Alto Velo in the Dominican Republic, has two Critically Endangered lizards found nowhere else. But its operation was set for May and June 2026 under another organisation's grant, with Island Conservation one of three leads. So it counts only for the chance it is still to be paid from Island Conservation's own money in 2027 or later, and at a co-lead's share; Sonsorol and Niulakita, also run in 2026, are counted the same way. Per dollar, what the next dollar buys keeps about a fifth as many species as the 2021-2025 average. Money is fairly tight: 2025 spending was above revenue, with a few months of spending in free reserves.

The model page's story shows the share of a threatened species each $1,000 keeps after all of these.

**The rodents.** About {{row:sp_rodents_killed}} rats and mice were killed over the five years. Each counts the extra suffering of a poison death over a natural one, on the site's shared figure for a rodenticide death, as a side effect. The rodents that are never born once an island is free count neither way, by the site's rule on wild animals' numbers.

### What drives the result

At the default value of a species, the species are essentially all of the result; Floreana is about nine tenths and the Pacific islets about a tenth. The rodents' suffering takes off well under 1%. The biggest swings are:

- the value of a species kept from extinction, the reader's setting, which moves the result one for one;
- the missing-data discount;
- what the next dollar does compared with the 2021-2025 average;
- the shared factor for a change that lasts beyond 100 years;
- the shared chances of extinction for Critically Endangered and Endangered species;
- how much of Floreana's threatened snails' and moths' extinction chance the eradication removes;
- what share of the eradications no one else would have done;
- whether Floreana stays free;
- Island Conservation's share of the credit.

### Biggest uncertainties

- **How much each species' risk falls.** No study measures it for these islands. Seabirds, ground doves and plants recover after eradications, but recovery is not the same as a lower chance of extinction. The shares are judgments anchored on one modelling study of vertebrates, applied with less confidence to plants and invertebrates.
- **Floreana's outcome.** Rodents survived the 2023 baiting in one area, and cats were still being removed in 2025. If the island is reinvaded, most of the result goes.
- **The unassessed invertebrates.** They are about a quarter of Floreana's count. No island checklist was read to say how many live only on Floreana, so the split is a judgment.
- **How long the protection counts.** The shared chances of extinction stop at 100 years; the factor that makes them lasting is a judgment, from 1.2 to 4, and moves the result in proportion.
- **The next dollar.** It rests on the accounts and on a species count of the next projects. Most of that count is one islet's two lizards, whose taxonomy is disputed, and whether that operation still needs Island Conservation's money after 2026 is a judgment: if it slipped into 2027 unfunded, the next dollar would do more than twice as much. Only one project's budget is public, so the others are costed at the average 2021-2025 islet.
- **Credit.** No project budgets were found to split the credit among the partners.

The result fits what others have found. Island eradications have benefited 236 native species, 107 of them highly threatened, across 251 eradications (Jones et al. 2016). The 107 islands where eradication would most help highly threatened vertebrates hold 151 populations of 80 Critically Endangered and Endangered species (Holmes et al. 2019), Floreana among them; at the shared chances, a typical one of those islands would count well under a tenth of a species-equivalent, and Floreana nearly one.

### What isn't modelled

- Seabirds' nutrients feeding nearby reefs and their fish (more fish biomass beside rat-free islands, Graham et al. 2018), in effects not modelled.
- Food and income for islanders from coconut crabs, coconuts and Floreana's farms, and less rat-borne disease on Floreana, in effects not modelled.
- Native animals poisoned by the bait, a negative share in effects not modelled.
- Carbon in island forest that grows back, left out: small, and unmeasured.
- Others' eradications that use Island Conservation's drone baiting, its eradication database and its advice, left out.
- Unassessed species on the Pacific islets, left out.
- The other species to be returned to Floreana from 2026 (among them the giant tortoise lineage, the lava gull and the Galápagos hawk), left out: about 1%.

### How this model was checked

An independent audit (round 1, 11 December 2026) found two high, three medium and six low findings, all addressed:

- The model counted each species' change in extinction chance within 100 years only, while the site's habitat path counts a species with no time limit. A shared factor for a change that lasts now makes the two alike, and the chance the island stays free and the counterfactual are judged over the same horizon.
- The model is a past average (five years of spending over what they achieved), not a price per item, so it now takes Island Conservation's own next-dollar figure.
- The counterfactual now counts only eradications no one else would have done; those others would have done later count the years they came sooner.
- The never-assessed invertebrates are split between those living only on Floreana and those also on other islands, at a much smaller share each.
- The doubling of the shared chances of extinction is stated as measured for birds only, with a published cross-check.
- Smaller changes: a land-snail study as the snails' reference class; Floreana's plants counted once per species at today's Red List categories; the mockingbird's later return discounted; the other species to be returned listed among the things not modelled.

A scoped second round (11 December 2026) confirmed these fixes and found one medium and three low findings, all addressed:

- The next-dollar figure's "use" part was a judgment between two premises that gave very different values. It is now built from the 2026-2028 projects' threatened species per dollar against 2021-2025's, which puts it a little higher than before.
- A species' lasting chance of extinction (the 100-year chance times the factor that makes it lasting) could pass 1 at the ends of the ranges. It is now capped at 1. This changes the range, not the central result.
- The share of eradications no one else would have done is now set against a reference class: who led the rodent eradications on comparable islands since 2000, from the global eradications database.

A scoped third round (11 December 2026) confirmed these fixes and found one medium and one low finding, both addressed:

- The next-dollar figure counted in full Alto Velo, whose eradication was scheduled for May and June 2026 under a grant to American Bird Conservancy, with Island Conservation one of three leads. A dollar given now pays for work in 2027 and later. Alto Velo, and the other operations of 2026, now count only for the chance they are still to be paid from Island Conservation's own money then, and Alto Velo at a co-lead's share of the credit. This lowers the next-dollar figure, and the result, by nearly two thirds.
- This section now reports the third round.

A fourth round checked these changes and found no high or medium finding, so the model passes.

### Sources

- [Island Conservation, audited financial statements, years ended December 31, 2025 and 2024](https://www.islandconservation.org/wp-content/uploads/2026/06/Island-Conservation-12.31.2025-Financial-Statements-Final.pdf)
- [Island Conservation, Form 990 for 2025](https://www.islandconservation.org/wp-content/uploads/2026/12/Island-Conservation-2025-Public-Disclosure-Copy.pdf)
- [Island Conservation, financial statements for 2023 and 2022](https://www.islandconservation.org/wp-content/uploads/2024/10/Island-Conservation-Financial-Statements-2023.pdf)
- [Island Conservation, financial statements for 2022 and 2021](https://www.islandconservation.org/wp-content/uploads/2024/10/Island-Conservation-Financial-Statements-2022.pdf)
- [Floreana Island Ecological Restoration: Rodent and Cat Eradication Feasibility Analysis (2013)](https://www.cbd.int/doc/lifeweb/Ecuador/images/FeasibilityAnalysis.pdf)
- [McCreless et al. (2016), Nature Communications](https://doi.org/10.1038/ncomms12488)
- [Spatz et al. (2022), Scientific Reports](https://doi.org/10.1038/s41598-022-14982-5)
- [Jones et al. (2016), PNAS](https://doi.org/10.1073/pnas.1521179113)
- [Holmes et al. (2019), PLOS ONE](https://doi.org/10.1371/journal.pone.0212128)
- [Spatz et al. (2017), Science Advances](https://doi.org/10.1126/sciadv.1603080)
- [Bates et al. (2024), bioRxiv](https://doi.org/10.1101/2024.02.04.578808)
- [Mooers, Faith & Maddison (2008), PLoS ONE](https://pmc.ncbi.nlm.nih.gov/articles/PMC2577618/)
- [Butchart et al. (2018), Biological Conservation](https://doi.org/10.1016/j.biocon.2018.08.014)
- [Chiba (2010), Biological Conservation](https://doi.org/10.1016/j.biocon.2010.03.040)
- [Fondation Segré, eradication of remnant rodents on Floreana](https://www.fondationsegre.org/eradication-of-remnant-rodents-on-floreana-island-implementation-of-the-rapid-response-plan/)
- [GBIF, IUCN Red List checklist](https://www.gbif.org/dataset/19491596-35ae-4a91-9a98-85cf505f1bd3)
- [Database of Island Invasive Species Eradications](http://diise.islandconservation.org/)
- [IKI, Restoring Pacific Islands for Nature and People: project description (Annex 2)](https://www.islandconservation.org/wp-content/uploads/2025/11/Annex-2-Project_Description.pdf)
- [Island Conservation, Restoring Alto Velo Island](https://www.islandconservation.org/restoring-alto-velo-island-reviving-a-critical-island-ocean-connection/)
- [Island Conservation, Restoring Savana Island](https://www.islandconservation.org/restoring-savana-island-a-haven-for-the-endangered-virgin-islands-tree-boa/)
- [Island Conservation, Niulakita prepares for ecosystem restoration (2026)](https://www.islandconservation.org/protecting-niulakitas-future-tuvaluan-island-prepares-for-holistic-ecosystem-restoration/)
- [Island Times, Palau leads restoration of Sonsorol's islands](https://islandtimes.org/palau-leads-restoration-to-revive-sonsorols-islands-and-enable-communities-to-return/)
