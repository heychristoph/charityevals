### Summary

Island Conservation removes invasive rats, mice and cats from islands, with the islands' governments and local partners, so that threatened native species can recover. Our model of its programme spending, set against the eradications it carried out from 2021 to 2025, comes to **{{result}} years of healthy life per $1,000**.

Nearly all of it is species kept from extinction, counted for their own sake at a value the reader sets:

- Most of it is Floreana in the Galápagos, where the 2023 eradication helps two Critically Endangered birds found there and nowhere else or mostly there, a third that can return to the island, dozens of threatened plants, and threatened land snails and moths.
- The eleven Pacific atolls and islets add a little: a few threatened birds, and turtles and coconut crabs that nest or live on some of them.
- Against it, a very small harm: the rats and mice die of the poison bait, a worse death than the one they would otherwise have had.

The result moves one for one with the value of a species. At the Nature-focused setting of 1.2 million healthy years a species it is about 60 times higher. The model counts each species once, directly, by how much the work cuts its chance of extinction within 100 years. It takes the site's missing-data discount, since no extinction outcome is measured.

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

**Each species' chance of extinction.** A new shared figure gives the chance a species goes extinct within 100 years by its Red List category: {{row:sp_chance_cr}} for Critically Endangered, {{row:sp_chance_en}} for Endangered and {{row:sp_chance_vu}} for Vulnerable. It doubles the extinction rate observed since 1996 (Bates et al. 2024) for species already lost but not yet recorded. Its high ends reach the Red List's own criterion for each category, extrapolated to 100 years (Mooers et al. 2008).

**The share of that chance the eradication removes.** This is a judgment for each species or group, anchored on McCreless et al. (2016): managing invasive mammals would prevent 41% to 75% of the predicted losses of island populations of threatened vertebrates. That share is scaled by how much of each species lives on the island and what else threatens it:

- the Galápagos petrel, 63% of whose breeding birds nest on Floreana: {{row:flo_petrel_risk_removed}};
- the medium tree finch, found only on Floreana but mainly threatened by a parasitic fly the eradication doesn't touch: {{row:flo_finch_risk_removed}};
- the Floreana mockingbird, a few hundred birds on two islets nearby, which the eradication allows to return to Floreana: {{row:flo_mockingbird_risk_removed}};
- five other threatened vertebrates, which live mostly elsewhere: {{row:flo_vert_risk_removed}};
- Floreana's 32 threatened plants, which face goats' legacy, invasive plants and farming too: {{row:flo_plant_risk_removed}};
- its threatened land snails and moths, for which rats are among the main predators: {{row:flo_invert_risk_removed}}.

The site counts every species alike, named or not. So threatened invertebrates the Red List has never assessed count too: about {{row:flo_invert_unassessed}} more on Floreana, from the share of assessed Galápagos invertebrates that are threatened.

**Whether the island stays free.** On Floreana, {{row:flo_success}}. Of all eradications, 88% succeed (Spatz et al. 2022), and about a fifth of successful rodent eradications in the global database were later reinvaded. Floreana is lower for its remnant rodents, its size and its people. On the Pacific islets, {{row:pac_success}}.

Together: about {{row:flo_species}} species-equivalents on Floreana and {{row:pac_species}} on the Pacific islets over the five years, about {{row:sp_species_kept}} a year.

**Adjustments.**

- **What would have happened anyway:** {{row:counterfactual_adj}} of the eradications wouldn't have happened without Island Conservation. The park and the governments wanted them, but few groups can plan and run them.
- **Credit:** {{row:attribution_share_shared}}, Island Conservation's share among the park, governments, co-executing foundations and funders.
- **Next dollar:** {{row:leverage_funging_adj}}, as part of its money is government grants and fees.
- **Missing data:** the site's discount, as the change in each species' risk is a judgment.

After all of these, each $1,000 keeps about one millionth of a threatened species from extinction. Put the other way, about $950 million of Island Conservation's spending per species-equivalent kept at its share of the credit, or about $110 million per species-equivalent for the eradications as a whole.

**The rodents.** About {{row:sp_rodents_killed}} rats and mice were killed over the five years. Each counts the extra suffering of a poison death over a natural one, on the site's shared figure for a rodenticide death, as a side effect. The rodents that are never born once an island is free count neither way, by the site's rule on wild animals' numbers.

### What drives the result

At the default value of a species, the species are essentially all of the result; Floreana is about nine tenths and the Pacific islets about a tenth. The rodents' suffering takes off well under 1%. The biggest swings are:

- the value of a species kept from extinction, the reader's setting, which moves the result one for one;
- the missing-data discount;
- how much of Floreana's threatened snails' and moths' extinction chance the eradication removes;
- what share of the eradications wouldn't have happened without Island Conservation;
- the shared chances of extinction for Endangered and Critically Endangered species;
- whether Floreana stays free;
- Island Conservation's share of the credit.

### Biggest uncertainties

- **How much each species' risk falls.** No study measures it for these islands. Seabirds, ground doves and plants recover after eradications, but recovery is not the same as a lower chance of extinction. The shares are judgments anchored on one modelling study of vertebrates, applied with less confidence to plants and invertebrates.
- **Floreana's outcome.** Rodents survived the 2023 baiting in one area, and cats were still being removed in 2025. If the island is reinvaded, most of the result goes.
- **The unassessed invertebrates.** They are a third of Floreana's count. Leaving them out would lower the result by about a third; counting more would raise it.
- **The 100-year horizon.** Each species counts only the change in its chance of extinction within 100 years. An island that stays free goes on protecting it after that, so the model counts this work lower than the site's habitat path, which counts a species-equivalent with no time limit.
- **Credit.** No project budgets were found to split the credit among the partners.

The result fits what others have found. Island eradications have benefited 236 native species, 107 of them highly threatened, across 251 eradications (Jones et al. 2016). The 107 islands where eradication would most help highly threatened vertebrates hold 151 populations of 80 Critically Endangered and Endangered species (Holmes et al. 2019), Floreana among them; at the shared chances, a typical one of those islands would count well under a tenth of a species-equivalent, and Floreana nearly one.

### What isn't modelled

- Seabirds' nutrients feeding nearby reefs and their fish (more fish biomass beside rat-free islands, Graham et al. 2018), in effects not modelled.
- Food and income for islanders from coconut crabs, coconuts and Floreana's farms, and less rat-borne disease on Floreana, in effects not modelled.
- Native animals poisoned by the bait, a negative share in effects not modelled.
- Carbon in island forest that grows back, left out: small, and unmeasured.
- Others' eradications that use Island Conservation's drone baiting, its eradication database and its advice, left out.
- Unassessed species on the Pacific islets, left out.

### How this model was checked

Not yet audited. The model passes the site's automatic checks; the independent audit rounds are still to be run.

### Sources

- [Island Conservation, audited financial statements, years ended December 31, 2025 and 2024](https://www.islandconservation.org/wp-content/uploads/2026/06/Island-Conservation-12.31.2025-Financial-Statements-Final.pdf)
- [Island Conservation, Form 990 for 2025](https://www.islandconservation.org/wp-content/uploads/2026/12/Island-Conservation-2025-Public-Disclosure-Copy.pdf)
- [Island Conservation, financial statements for 2023 and 2022](https://www.islandconservation.org/wp-content/uploads/2024/10/Island-Conservation-Financial-Statements-2023.pdf)
- [Floreana Island Ecological Restoration: Rodent and Cat Eradication Feasibility Analysis (2013)](https://www.cbd.int/doc/lifeweb/Ecuador/images/FeasibilityAnalysis.pdf)
- [McCreless et al. (2016), Nature Communications](https://doi.org/10.1038/ncomms12488)
- [Spatz et al. (2022), Scientific Reports](https://doi.org/10.1038/s41598-022-14982-5)
- [Jones et al. (2016), PNAS](https://doi.org/10.1073/pnas.1521179113)
- [Holmes et al. (2019), PLOS ONE](https://doi.org/10.1371/journal.pone.0212128)
- [Spatz et al. (2017), Science Advances](https://doi.org/10.1126/sciadv.1603080)
- [Bates et al. (2024), bioRxiv](https://doi.org/10.1101/2024.02.04.578808)
- [Database of Island Invasive Species Eradications](http://diise.islandconservation.org/)
