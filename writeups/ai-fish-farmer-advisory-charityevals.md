### Summary

This is an idea, not a charity. It is the AI-first version of farm-level fish welfare work: a new charity in Andhra Pradesh, India, would give carp farmers an adviser on WhatsApp, in Telugu and by voice, that reads the water tests they take at dawn and tells them at once how to correct low oxygen and poor water, with a few field officers who recruit farms and check a sample instead of visiting every farm each month. Counting a dollar as part of the new charity's first five years, about {{row:cost_total}}, with the shared chance that a new organisation succeeds, it comes to about **{{result}} years of healthy life per 1,000 dollars**. **This is filed as an animal welfare idea, but at the site's default weights the figure is about evenly split: {{row:farmers_share_of_result}} is the carp farmers' income gain and {{row:fish_share_of_result}} the fish's suffering averted.** The fish's own result is {{row:sads_per_dollar}} suffering-adjusted days averted per dollar (the model's native unit); the farmers' income would dominate at a lower weight of a fish's suffering against a person's. Almost every number is a judgment: no one runs this yet, and no study measures how much better pond water spares a farmed carp.

### What the idea is

The charityevals owner's idea is AI-first versions of animal welfare charities that work well, or new ones, where AI does most of the desk and advisory work so that a small human team reaches more animals at lower cost. This model is one of them: welfare advice for fish farmers, delivered mainly by an AI adviser.

Indian major carp (rohu and catla) are grown for about a year in still-water ponds. Andhra Pradesh has about 80,000 hectares of them, mostly around Kolleru Lake, stocked at 5,500 to 7,500 fish a hectare ([FAO 2013](https://www.fao.org/4/i3146e/i3146e.pdf)). In the hot months, ponds rich in algae run short of oxygen before dawn: a third of farmers report fish gasping at the surface, and they usually aerate only in a crisis. Below 3 mg/L of dissolved oxygen, rohu feed less and respond more slowly ([Fish Welfare Initiative's tolerance study](https://www.fishwelfareinitiative.org/post/do-findings)).

The new charity's farmers get a cheap dissolved-oxygen, ammonia and pH test kit, send their dawn readings to the adviser by voice note or photo, and get an answer in Telugu: aerate now, stop feeding today, exchange water, lime. The adviser is built on published water-quality ranges and corrective actions and checked by an aquaculture scientist; a field officer signs the farm up, trains the farmer and comes back on sample checks.

We chose carp in Andhra Pradesh over shrimp in India, Indonesia or Vietnam because that is where the evidence is: Fish Welfare Initiative has advised carp farmers there since 2021 on exactly this practice and publishes its ranges, protocols and data. Shrimp farmers are already served by commercial productivity apps, and the site has no shared figure for how much better water spares a shrimp. A shrimp version would need its own model.

### How the impact would happen

Every route by which the charity could do good or harm, listed before the chain was chosen and sized roughly (shares of the total by the quick estimates; the route audit of 2026-12-03):

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Carp farmers act on dawn water tests: fewer days of low oxygen | modelled | 2% | the owner's idea; about 2% of the result |
| Farmers lose fewer fish and make fewer distress sales: income | modelled | 87% | about 98% of the result |
| Intensification: surer oxygen lets farmers stock more fish | in a catch-all | under 1% | -10% of the fish part, a side-effect row |
| Wrong AI answers harm fish and farms | in a catch-all | 3% | -3% of both parts, a side-effect row |
| A state fisheries department or a feed company distributes the adviser to more farms | left out | 9% | about +8% to +10%, no anchor for the chance; a branch once a partner is named |
| Fish Welfare Initiative or others use the adviser to scale their own work | left out | 3% | about +3%, no anchor |
| Aggregated dawn readings improve the shared carp water-quality figure and others' targeting | left out | unsized | unsized; the fish are 2% of the result |
| Stocking density and harvest handling advice | left out | under 1% | a few percent of the fish part |
| Antibiotic and chemical use | left out | unsized | sign unclear, small |
| Farm workers and consumers | left out | unsized | small, sign unclear |
| Reputational harm from an AI error | left out | unsized | unsized |
| Spread to shrimp and other states | ruled out | — | plausibly ×1.5 to 2.5, but no anchor for losses advice can avert: its own idea model |
| Version: poorer smallholders (Bangladesh, Nigeria), where a dollar of income weighs more | ruled out | — | higher value per dollar of income, no evidence base: unsized |

These shares are the route audit's quick estimates; since the 2026 SADs rule the fish are about half of the result.

**The version modelled.** Carp farmers in Andhra Pradesh, where Fish Welfare Initiative's published water-quality ranges give the fish figure. At the site's default weights the model is about half a farm-income programme, so the version that does the most good is the one with the largest avertable loss per poor household. A shrimp version or one for poorer smallholders elsewhere might do more, but nothing anchors the losses advice could avert there; each would need its own model.

**Counting each change once, and the ceiling.** The fish and the farmers share the same farms and practice, each counted once in its own unit with its own credit share. A partner's distribution would count only farms beyond the charity's own. The farms served ({{row:animals_affected_per_year}} fish a year) are a small fraction of the state's carp farming.

A farm that tests its water and corrects it promptly spares its fish days of low oxygen, high ammonia and the disease poor water brings. Fish Welfare Initiative does this work by visiting each of its roughly 180 farms monthly (weekly for farms with repeated problems), testing the water itself and asking for corrective action ([2025 report](https://www.fishwelfareinitiative.org/post/m-e-january2026)); its farm programme cost about $112,000 in 2023 for about 150 farms, some $750 a farm-year.

What the AI changes:

- **Who tests, and how often.** The farmer tests at dawn, when oxygen is lowest, every day in the hot months; a monthly visit catches water out of range on few days (7% of Fish Welfare Initiative's visits in 2025).
- **Who answers.** The adviser answers each reading at once, at any hour, in the farmer's language; a person reviews a sample of answers and every answer about chemicals, drugs or mass deaths.
- **What the field staff do.** They recruit and train farms and re-check a sample, about {{row:farms_per_field_officer}} farms each, where an officer who visits every farm monthly can cover only a few dozen.
- **Costs.** The AI itself costs a few dollars a farm a year at today's published prices; field officers, test kits and human review make up the rest of the programme's costs, about {{row:variable_costs_later_years}} a year at full size on top of the small team.
- **Reach.** About {{row:farms_reached}} farms by year five, about 2.7 times the fish a visit-based programme monitors after five years.

What it may lose: farmers may act less on a bot's advice than a visitor's, and a wrong answer can harm fish. Both are explicit rows below.

Farmers also gain: fewer fish lost to oxygen crashes and disease, fewer emergency harvests sold at under half price. That gain is counted too, and at the site's default weights it is about half of the result.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years (the site's shared span for ideas). Year one costs the shared first-year budget of an incubated charity, spent building and piloting the adviser; later years the shared fixed costs plus the programme's own costs, growing into full size. Those costs are built from their parts: field officers at about {{row:field_officer_cost}} a year each, one for every {{row:farms_per_field_officer}} farms; test kits at {{row:test_kit_cost_per_farm}}, AI running costs at {{row:ai_cost_per_farm}} and human review at {{row:review_cost_per_farm}} a farm a year. That is about {{row:cost_total}} in all.
- **Reach**: {{row:share_reached}} of Andhra Pradesh's carp ponds by year five, about {{row:farms_reached}} farms with {{row:fish_per_farm}} fish each; {{row:share_not_yet_compliant}} of those fish are on farms that do not already test and correct their water.
- **Effect**: the shared figure for this change, {{row:sads_per_animal_year}} suffering-adjusted days averted a fish-year (our judgment: about 25 days a year of poor water, a few hours of distress on each, three fifths averted, plus chronic stress and disease).
- **Years**: the farm-years served within the budget, {{row:years_served_per_farm}} for each farm on the adviser in year five (a delivery flow, never capped by the setting for won reforms), plus the {{row:practice_kept_after_share}} of the practice farms keep after the service ends, counted until the site's standard years a change counts run out from adoption: {{row:years_of_impact}} years in all, from about {{row:years_until_effect}} years after the money is given, discounted.
- **Adjustments**: no study's effect is used, so there is no validity adjustment; the thin evidence is the site's missing-data discount. Then other advisers reaching the same farms during the years served ({{row:counterfactual_adj}} left; after them, the years-counted setting answers when the kept practice would have come anyway) and the charity's share among those doing the work; for the fish, also the mobiliser's share for the farmers who carry the change out (not for their own income, where they are a service's users); the share of the full practice a farm keeps up under visit-based advice ({{row:implementation_adj}}); and the **AI-quality row**, {{row:ai_vs_visit_adoption}} of that under the AI-first design, anchored on a randomised trial in which a smartphone app achieved about two thirds of in-person extension's effect on adoption.
- **Side effects**: farmers stocking or growing more fish once they can keep oxygen up ({{row:intensification_side_effect}} of the result), and harm from wrong AI answers ({{row:ai_error_side_effect}}).
- **Farmers**: the same farm-years and adjustments without the mobiliser's share, times the crop's value per fish ({{row:crop_value_usd_per_fish}}) and the net gain at full practice, {{row:farmer_net_gain_share}} of it: built from the FAO survey's own figures as {{row:crop_lost_to_water_share}} of the crop lost to poor water (deaths and emergency harvests), {{row:loss_averted_share}} of it averted, {{row:averted_loss_margin_share}} of a saved fish's value left after the feed and harvest it still needs (feed and harvest are 47% of the crop's value, and kills come when about half the feed is eaten), less {{row:added_pumping_cost_share}} of added pumping (all power and diesel is 1.7% of the crop): about {{row:farmer_gain_per_farm_year}} a farm a year at full practice, and about {{row:farmer_gain_achieved_per_farm_year}} at the share of the practice a farm achieves (the visit-based share times the AI-quality row). Valued on the site's log scale of consumption, like every income gain to the people who get it: the household's consumption, about {{row:farm_household_consumption_multiple}} times India's survey mean per person from the survey's margins for lessees and owners on 5 hectares, is shared by {{row:farm_household_size}} people (India's shared mean household, which a farming family of several hectares in Andhra Pradesh, where households average 3.5, about matches), {{row:farmer_consumption_multiple}} times the mean each; less the losses wrong AI answers cause.
- **Success**: the shared chance that a new organisation succeeds, in two parts. The new charity keeps going past its first two years with the shared chance of {{row:organisation_success}}, drawn as one event; a running charity reaches {{row:scale_share_if_running}} of the hoped-for scale on average. A charity that closes spends part of its budget first, so the success step is {{row:success_adj}}.
- **Animals**: the fish's suffering is counted in fish's days of pain and converted with the site's fish welfare range; the farmers' gain enters through the site's money conversion.

### What drives the result

- the suffering better water spares a carp (about half the result at the defaults);
- the missing-data discount (shared);
- the share of the crop poor water costs an ordinary farm, and how much of it testing saves;
- the share of the state's carp farms the charity signs up;
- how many farmers act on the AI's advice, and how much a visited farm does;
- how well-off the farmers are, and the conversion of money into healthy years (shared);
- at other weights of a fish against a person, the suffering better water spares a carp.

About one draw in five of the simulation is zero, where the new charity closes.

### Biggest uncertainties

- **How much better water spares a fish.** No study measures it; the shared figure runs from 0.3 to 10 suffering-adjusted days a fish-year.
- **Whether farmers act on a bot.** The trials compare phone and app advice with in-person extension for crops, not fish, and generative advisers are new; one trial of an AI mentor found it helped stronger businesses and hurt weaker ones.
- **The farmers' gain.** No study measures what Andhra Pradesh carp farms lose to poor water; the model builds it from the FAO survey's harvest weights, emergency-harvest prices and pumping costs. The crop-advice trials (yields up about 4% on average, none in a voice-hotline trial in India) are averages over all farmers offered advice and only context. This decides about half of the result at the default weights.
- **Reach.** Whether about four field officers can sign up some {{row:farms_reached}} farms that keep testing is a guess.

### What isn't modelled

- **AI getting better and cheaper** over the five years: costs and the AI-quality row are today's.
- **Provider, platform and data rules**: a model provider's or WhatsApp's terms and prices, and India's data-protection rules for farmers' data.
- **Reputational harm from an AI error**: a fish kill blamed on the bot could cost farmers' trust; the direct harm to fish is a row, the loss of trust is not.
- **Density and handling advice**: the adviser would also give density limits and gentler netting, but density cannot be checked by phone and the shared figure covers water only.
- **Farms served after year five**: later money's. The part of the practice farms keep after the service ends is counted, with a judged share.
- **Shrimp and other states**: a shrimp version needs its own figure and model.
- **Others distributing the adviser**: a state fisheries department or a feed company taking it to more farms (about +8% to +10%, no anchor for the chance), or Fish Welfare Initiative using it (about +3%): left out.
- **What the readings teach**: aggregated dawn readings could narrow the shared carp figure; unsized.
- **Antibiotics and chemicals**: better water may cut treatments, or advice may prompt them.
- **Farm workers and consumers**: small, sign unclear.
- **Founders' and funders' alternatives**: not subtracted, as for every charity on the site; the founders' forgone pay counts when credit by share of resources is on.

### How this model was checked

Preflight passes. An independent audit (audit-cea, idea models) found in its first round: the farmers' own income gain cut by the mobiliser's share, as if they were a third party in their own gain (now credited as a service's users, the fish keeping the mobiliser's share); the years a farm is served capped by the setting for won reforms (the served years are now a delivery flow, never capped; only the part of the practice kept after the service ends is counted until that setting runs out, a better fix than dropping the setting, which the template requires and which has a real question to answer there); the farmers' net gain a bare judgment (now built from the FAO survey's own losses and pumping costs, which raised it); the farmers' consumption above the survey's margins (now from them, lowered); and, smaller, the years served per farm, the reach against Fish Welfare Initiative's in fish, the AI-error harm to farmers, the shared figure's case against fewer poor-water days, and some sources. Its second round accepted those fixes and found one more: the saved losses were counted at their full sale value, though a saved fish still eats feed and is harvested (now netted, {{row:averted_loss_margin_share}} of the value kept, which lowered the farmers' gain by about 30%). Smaller: the gain is now valued on the log scale of the household's consumption rather than at the marginal rate (about 7% lower), the share of practice kept after service now allows for farms leaving carp farming (20% to 15%), and some leftover text was corrected. Its third round accepted those and found the household a typed five that also fixed the consumption per person: it now reads India's shared household size times a judged ratio anchored on Andhra Pradesh's 3.5, and the consumption per person follows from the household's, so a smaller household shares the same income (about 12% lower). Smaller: the log is now taken of the gain each farm actually gets at the practice it achieves, rather than of the full-practice gain scaled afterwards (about 5% higher). A steelman route audit (2026-12-03) listed every route again from the owner's row and the lenses and found nothing large to add; the routes table above records each, with the shrimp and poorer-farmer versions flagged as possible models of their own.

### Sources

- Fabregas et al. (2024), [six experiments in East Africa](https://doi.org/10.2139/ssrn.4709123); Larochelle et al. (2019), [text reminders](https://doi.org/10.1080/00220388.2017.1393522): whether advice lasts.
- Fish Welfare Initiative, [2025 Monitoring and Evaluation Report](https://www.fishwelfareinitiative.org/post/m-e-january2026), [July 2026 report](https://www.fishwelfareinitiative.org/post/m-e-july2026), [programme updates](https://www.fishwelfareinitiative.org/post/ara-updates), [dissolved-oxygen study](https://www.fishwelfareinitiative.org/post/do-findings), [data release](https://www.fishwelfareinitiative.org/post/data-release-2026) and [Form 990s](https://projects.propublica.org/nonprofits/organizations/852065536): the non-AI version of the work.
- FAO Fisheries and Aquaculture Technical Paper 578, [Feeding and feed management of Indian major carps in Andhra Pradesh](https://www.fao.org/4/i3146e/i3146e.pdf) (2013): area, stocking, yields, low oxygen.
- Giulivi et al. (2022), [Getting the message out](https://doi.org/10.1111/ajae.12348); Gouroubera et al. (2025), [mobile phone-mediated scaling of agricultural technologies](https://doi.org/10.3389/fsufs.2024.1514546); Fabregas, Kremer and Schilbach (2019), [the case of agricultural advice](https://doi.org/10.1126/science.aay3038); Cole and Fernando (2021), ['Mobile'izing agricultural advice](https://doi.org/10.1093/ej/ueaa084); Otis et al. (2024), [the uneven impact of generative AI on entrepreneurial performance](https://doi.org/10.1287/mnsc.2024.06909): phone and AI advice against in-person.
- Digital Green, [Farmer.Chat](https://arxiv.org/abs/2409.08916): a generative adviser's answer rates and human review.
- Existing AI and digital work netted out: Aquaconnect ([Krishi Jagran](https://krishijagran.com/agriculture-world/aquaconnect-launches-pond-diary-for-aqua-farmers)), RORE (One Health and Development Initiative, [World Aquaculture Safari 2025](https://was.org/Meeting/Program/PaperDetail/167004)), eFishery's copilot ([Microsoft](https://news.microsoft.com/source/asia/features/to-keep-fish-and-shrimp-healthy-farmers-in-indonesia-now-have-a-copilot-to-help/)), ICAR-CIFA's Matsya Setu.
- Costs: [Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing), [WhatsApp Business pricing](https://developers.facebook.com/docs/whatsapp/pricing/), test-kit listings ([Moglix](https://www.moglix.com/aquasol-05-80mg-l-as-o2-dissolved-oxygen-test-kit-for-labs-industrial-use-ae-do8/mp/msno5wnmqyvr51)), field pay ([Indeed India](https://in.indeed.com/salaries/Field-Supervisor-Salaries,-Andhra-Pradesh)), carp prices ([NaPanta](https://www.napanta.com/agri-commodity-prices/andhra-pradesh/fish/30-Aug-2025/)).
