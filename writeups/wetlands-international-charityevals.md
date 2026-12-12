### Summary

Wetlands International is a global nonprofit based in the Netherlands. It restores and protects mangroves, peatlands, rivers and lakes with communities and governments, and runs coalitions such as the Mangrove Breakthrough, the Freshwater Challenge and the new Peatland Breakthrough. Our model of its Global Office's work comes to **{{result}} years of healthy life per $1,000**.

Three things shape this figure:

- Nearly all of the result, about 95% at the default value of a species, is the species that the wetlands kept or restored hold. They are counted for their own sake, at a value the reader sets. A hectare of mangrove counts at about twice the species of average land, under tropical forest's 3.5: mangroves hold few species found nowhere else.
- Carbon is about 4%. The site values a tonne of CO₂ at little in healthy years, and rewetted peat gives back part of its gain as methane.
- Wetlands International is one of many parties behind most of its wins. Governments carry out the protections and the EU's rules, and others run the big restoration programmes that use its methods.

By branch, the mangroves it restored itself give about two fifths of the result, and others' restoration and the Mangrove Breakthrough about two fifths too. The EU's peat target and the freshwater protected areas give about 6% each, mangrove protection about 5%, and the peatland sites and villagers' incomes almost nothing.

No branch is measured against a comparison, so every branch takes the site's missing-data discount, and the result is mostly uncertainty.

Giving Green named Wetlands International a top biodiversity nonprofit for 2025-26 but chose not to estimate its cost-effectiveness. Its evaluation is one of our sources; the model is ours.

### What the charity does

The audited consolidated accounts of the Global Office (Stichting and Vereniging Wetlands International) show 13.6 million euros of spending in 2025, 11.7 million of it on three objectives:

- **Vibrant Coasts & Deltas (6.6 million euros).** Mangrove restoration and protection in Guinea-Bissau, Senegal, Kenya, Tanzania, Indonesia, the Philippines and Panama. Also the Global Mangrove Alliance, the Mangrove Breakthrough and Global Mangrove Watch.
- **Peatland Treasures (2.6 million euros).** European peatland policy and tools, the Peatland Breakthrough, and site work in Argentina, Peru, Mongolia and Uganda.
- **Rivers & Lakes (2.5 million euros).** The Freshwater Challenge, management plans for protected floodplains and lakes in South America, and work in the Sahel and East Africa.

Independent network offices in Africa, Asia, Latin America and Europe raise another 6.5 million euros outside these accounts. The results the charity reports are the network's, so the model credits the Global Office its share of the network's money, {{row:go_share}}.

### How the impact happens

The work becomes seven branches. Each counts its outcomes in its own unit, and the site's bridges turn them into healthy years:

- **Its own mangrove restoration.** It reopens the tide to abandoned fish ponds and rice fields so mangroves can seed themselves again: about 3,000 hectares restored directly by the end of 2025, 2,502 of them in Guinea-Bissau. Restored mangroves hold species once they have grown back, and take up CO₂ while they grow.
- **Others' mangroves.** Indonesia's restoration agency and large programmes such as the World Bank's are taking up its ecological methods, which succeed more often than planting. The Mangrove Breakthrough it helped launch had tracked 750 million dollars of mangrove investment by December 2025, and a share of that money is new.
- **Mangrove protection.** It supported the protection of 75,000 hectares in Panama, better protection of 80,000 hectares in Guinea-Bissau's parks, and the Rufiji-Mafia-Kilwa biosphere reserve in Tanzania.
- **The EU's peat target.** It helped get a mandatory peatland target into the EU's Nature Restoration Regulation: by 2050, a sixth of the EU's drained farm peat is to be rewetted.
- **Freshwater protected areas.** It improved management plans for about 1.1 million hectares in Argentina, Peru and Brazil's Pantanal.
- **Peatland sites.** It supported the Ramsar listing of Península Mitre, at the tip of Tierra del Fuego, which holds most of Argentina's peat. It also works on grazing over 5,600 hectares of High Andean peat.
- **Livelihoods.** Savings groups, small enterprises and mangrove-friendly rice and fishing for more than 10,000 people in 36 villages in Guinea-Bissau.

### How the model works

The cost is the three objectives' spending with overhead, averaged over 2020-2025 in 2025 money: {{row:cost_total}}. The wins are counted as a yearly average over the same years.

- **Hectares kept.** Protected or better-managed hectares × a yearly loss rate without the work (our judgments, anchored on loss rates at the sites where they exist, such as the Rufiji Delta's 0.5% a year) × the shared protection effect, {{row:protection_effect}} (Wolf et al. 2021). Better management of land already protected counts at the shared weight, {{row:improved_management_weight}}. A protection counts for the shared years a won policy brings forward.
- **Hectares restored.** Restored hectares count like land kept for good, after the shared restoration lag. A restored mangrove regains {{row:mres_intactness_gained_share}} of what a conversion destroys: restored wetlands stay about a quarter short of untouched ones even a century on (Moreno-Mateos et al. 2012), and tidal mangroves recover faster than most. For the EU target, the hectares rewetted earlier are a flow of years in nature, each counted at the share of land kept for good that the shared discount rate gives.
- **Species.** The intact hectares kept or regained × the share of all species a hectare holds (the site's species-area rule) × the richness weight: the site's mangrove figure, {{row:eco_species_richness_weight}} times average land, for mangroves (from the land vertebrates found only in mangroves, Luther & Greenberg 2009, against mangroves' share of all land, the base of the other richness figures); the temperate figure for peat; a mix of the tropical-forest and temperate figures for the South American floodplains.
- **Carbon.** Mangrove soil and tree carbon released on clearing (Sanderman et al. 2018), uptake while restored mangroves grow, and drained peat's emissions (Wilson et al. 2016). Rewetted and intact peat emits methane; it is netted out and valued at methane's own timing through a negative methane share, {{row:methane_share}}.
- **The cost of the EU's rewetting.** Rewetting farm peat costs farmers their output, and the works and upkeep cost money, much of it paid from public budgets. The Commission's impact assessment gives these costs, and the site turns them into a shared cost per rewetted hectare a year, about {{row:eu_cost_usd_per_ha_year}}, which every model that credits the law reads. The model counts that cost on the hectares the target rewets earlier, through the branch's years, credit and delivered share, as money lost by those who pay. It takes a little off the EU branch.
- **Credit.** Each branch's share among those who paid for or did the work × the Global Office's share of the network's money. Wins that governments or others carry out also take the shared mobiliser's share. Every branch reads the charity's next-dollar figure, {{row:marginal_vs_past_average}}. Its Global Office is short of what it needs for 2026 and its reserves are thin, but an unrestricted gift goes mainly to newer global initiatives.

### What drives the result

At the defaults, its own mangrove restoration and others' mangroves give about two fifths of the result each. The EU target and the freshwater areas give about 6% each, mangrove protection about 5%.

The biggest swings:

- **The value of a species kept from extinction.** This is the reader's setting and the widest driver.
- **Shared settings.** The missing-data discount, the species-area rule, the discount rate, the mobiliser's share, the species richness of a mangrove hectare and the restoration lag.
- **The charity's own inputs.** The next-dollar figure, its share of the credit for others' mangroves, how much restoration by others uses its methods, the years its reported hectares cover, and whether its restored mangroves would have grown back anyway and last.

### Biggest uncertainties

- **Whether its restored mangroves are extra and last.** The charity says planting succeeds on 15-20% of sites. Its ecological method is meant to do better, but no study compares its sites with similar sites it did not work on.
- **Its share of others' restoration.** How much of Indonesia's and the World Bank's restoration follows its methods, and how much more of it succeeds, are our judgments.
- **The hectares.** They are the charity's own counts, reported as progress to date, so the years they cover are a judgment.
- **Wetlands that are not forest.** The protection effect comes from forest studies and stands in for peat, marsh and floodplain.
- **How rich in species a mangrove hectare is.** No figure by biome could be read from the published maps. Ours counts only land vertebrates found nowhere else; the fish, crabs and birds that use mangroves could put it as high as tropical forest's, which would raise the result by about 60%.
- **The freshwater species of the floodplains.** The richness figures are for land, so the fish and other animals that need fresh water are not counted there.

### What isn't modelled

- **The Freshwater Challenge and the Peatland Breakthrough.** No hectare can yet be traced to either. Their cost stays in the cost.
- **Flood and storm protection, fisheries and water.** These are counted only as small shares of each branch.
- **Waterbird monitoring, water quality and bird flu.** There is no anchor for these.
- **The climate effect of restoring freshwater marshes.** These can warm the climate for centuries before they cool it.
- **Wild animals' welfare.** The sign is unresolved.

The model's gaps list says how each is handled.

### How this model was checked

Built with the build-cea skill on 2026-12-10 as one item of a parallel batch. The model passed the mechanical preflight (`scripts/preflight.ts`) and then an independent audit (audit-cea, in a separate session).

Round 1 found one high, one medium and six low issues, and the model was changed for all of them:

- **High: mangroves took the tropical-forest richness weight (3.5).** That figure is anchored on tropical forests' share of land species, and mangroves are a separate biome poor in species found nowhere else. A new shared figure for mangroves, 1.2 times average land (0.5-3.5), is built the same way from the 69 land vertebrates restricted to mangroves (Luther & Greenberg 2009) and mangroves' share of natural land. The freshwater floodplains keep the tropical-forest figure for their subtropical part. The figure is shared, so every model's mangroves read it.
- **Medium: restored mangroves regained all the intactness a conversion destroys.** They now regain 80% of it (60-95%), from a meta-analysis of 621 restored wetlands (Moreno-Mateos et al. 2012), for Wetlands International's own sites and others' extra restored hectares.
- **Lows.** The past average's cost ratio rose from 1.05 to 1.12, from the 2023-2025 spending on objectives in 2025 prices. Others' hectares that never establish were cut twice; the "share that lasts" for them is now 80% (50-95%), for losses after they establish. The restored-hectare count now runs to the end of 2025 (about 3,000 hectares over six years, with Guinea-Bissau's 2,502). The pandemic row's wording now matches the species rows. The missing freshwater species are noted and listed as a gap. Personnel costs match the accounts' note.

Together these took the result from 0.018 years of healthy life per $1,000 to 0.0062, nearly all of it from the first two changes.

Round 2, a scoped check of those changes, found one high, one medium and one low issue, all fixed:

- **High: the new mangrove figure sat on a different land base.** The tropical-forest and temperate figures divide a biome's share of species by its share of all 13.0 billion hectares of ice-free land; the mangrove figure divided by natural land (7.8 billion). On the same base mangroves are 0.113% of land, and 0.23% of land vertebrates ÷ 0.113% = 2.0. The shared figure is now 2.0 (0.8-3.5). This raised the result by about half, to {{result}}. WWF's mangrove branch reads the same figure; its result rose by about 3%.
- **Medium: the EU peat target's share was misstated as about 2%.** It is about 6% now, as large as the freshwater areas'. The 2% came from multiplying the branch's yearly outcomes by a credit that spread the one-off win over the six years a second time. The result counted it once, but the model now spreads the win in one place (the EU's hectare-years), so each branch's outcomes × its credit gives its share.
- **Low: the source quote.** The mangrove figure now quotes Luther & Greenberg's abstract as written (69 vertebrate species endemic to mangroves). Its low end is for uncertainty in that count and for land vertebrates standing in for all taxa.

Since round 2, the EU branch counts the cost of the peat rewetting it credits, which it had left out, from a shared cost per hectare that every model crediting the law reads. The per-hectare figures for the EU's farm peat and its emissions moved to the site's shared figures, with their values unchanged. This lowered the result very slightly. Round 4, a verification of these changes, found one medium: the shared EU farm-peat area had been read from a sentence about seven countries' cropland; it now takes the paper's EU-27 total (4.5 million hectares, from 4.3), which raises the result very slightly, and the cost figure's maintenance part gives its reason. A round 5 checked the fix.

### Sources

- Wetlands International, [The Source: 2025 Annual Review, Annex](https://www.wetlands.org/download/14801/) (audited consolidated accounts 2025) and [Annex 2024](https://www.wetlands.org/download/12800/).
- Wetlands International, [Annual Review 2025](https://www.wetlands.org/download/14438/) and [Annual Review 2024](https://www.wetlands.org/download/12658/): hectares, people and wins.
- Giving Green, [Wetlands International: Top Biodiversity Nonprofit Evaluation](https://www.givinggreen.earth/research/wi-top-biodiversity-nonprofit-evaluation) (December 2025) and [Restoring and Protecting Wetlands](https://www.givinggreen.earth/research/restoring-and-protecting-wetlands).
- Sanderman et al. (2018), [A global map of mangrove forest soil carbon](https://blueventures.org/wp-content/uploads/2021/03/Sanderman_2018_Environ._Res._Lett._13_055002.pdf), Environmental Research Letters.
- Wilson et al. (2016), [Greenhouse gas emission factors associated with rewetting of organic soils](https://nora.nerc.ac.uk/id/eprint/514571/1/N514571JA.pdf), Mires and Peat.
- van Giersbergen et al. (2025), [Hotspots of greenhouse gas emissions from drained peatlands in the EU](https://www.nature.com/articles/s41467-025-65841-6), Nature Communications.
- European Parliament Legislative Observatory, [summary of Regulation (EU) 2024/1991](https://oeil.europarl.europa.eu/oeil/en/document-summary?id=1787312) on nature restoration.
- European Commission, [Impact assessment accompanying the proposal for a regulation on nature restoration, SWD(2022) 167](https://www.parlament.gv.at/dokument/XXVII/EU/106001/imfname_11162431.pdf): the cost of rewetting drained farm peat.
- Ramsar Sites Information Service, [Península Mitre information sheet](https://rsis.ramsar.org/RISapp/files/RISrep/AR2557RIS_2502_es.pdf).
- Bunting et al. (2022), [Global Mangrove Watch version 3.0](https://doi.org/10.3390/rs14153657), Remote Sensing; Monga et al. (2018), mangrove cover change in the Rufiji Delta.
