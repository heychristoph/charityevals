### Summary

This is an idea, not a charity. It is the AI-first version of farm-level fish welfare work: a new charity in Andhra Pradesh, India, would give carp farmers an adviser on WhatsApp, in Telugu and by voice, that reads the water tests they take at dawn and tells them at once how to correct low oxygen and poor water, with a few field officers who recruit farms and check a sample instead of visiting every farm each month. Counting a dollar as part of the new charity's first five years, about {{row:cost_total}}, with the shared chance that a new organisation succeeds, it comes to about **{{result}} years of healthy life per 1,000 dollars**. At the site's default weight of a fish against a person, most of that is the farmers' income gain; the fish's own part is {{row:sads_per_dollar}} suffering-adjusted days averted per dollar. Almost every number is a judgment: no one runs this yet, and no study measures how much better pond water spares a farmed carp.

### What the idea is

The charityevals owner's idea is AI-first versions of animal welfare charities that work well, or new ones, where AI does most of the desk and advisory work so that a small human team reaches more animals at lower cost. This model is one of them: welfare advice for fish farmers, delivered mainly by an AI adviser.

Indian major carp (rohu and catla) are grown for about a year in still-water ponds. Andhra Pradesh has about 80,000 hectares of them, mostly around Kolleru Lake, stocked at 5,500 to 7,500 fish a hectare ([FAO 2013](https://www.fao.org/4/i3146e/i3146e.pdf)). In the hot months, ponds rich in algae run short of oxygen before dawn: a third of farmers report fish gasping at the surface, and they usually aerate only in a crisis. Below 3 mg/L of dissolved oxygen, rohu feed less and respond more slowly ([Fish Welfare Initiative's tolerance study](https://www.fishwelfareinitiative.org/post/do-findings)).

The new charity's farmers get a cheap dissolved-oxygen, ammonia and pH test kit, send their dawn readings to the adviser by voice note or photo, and get an answer in Telugu: aerate now, stop feeding today, exchange water, lime. The adviser is built on published water-quality ranges and corrective actions and checked by an aquaculture scientist; a field officer signs the farm up, trains the farmer and comes back on sample checks.

We chose carp in Andhra Pradesh over shrimp in India, Indonesia or Vietnam because that is where the evidence is: Fish Welfare Initiative has advised carp farmers there since 2021 on exactly this practice and publishes its ranges, protocols and data. Shrimp farmers are already served by commercial productivity apps, and the site has no shared figure for how much better water spares a shrimp. A shrimp version would need its own model.

### How the impact would happen

A farm that tests its water and corrects it promptly spares its fish days of low oxygen, high ammonia and the disease poor water brings. Fish Welfare Initiative does this work by visiting each of its roughly 180 farms monthly (weekly for farms with repeated problems), testing the water itself and asking for corrective action ([2025 report](https://www.fishwelfareinitiative.org/post/m-e-january2026)); its farm programme cost about $112,000 in 2023 for about 150 farms, some $750 a farm-year.

What the AI changes:

- **Who tests, and how often.** The farmer tests at dawn, when oxygen is lowest, every day in the hot months; a monthly visit catches water out of range on few days (7% of Fish Welfare Initiative's visits in 2025).
- **Who answers.** The adviser answers each reading at once, at any hour, in the farmer's language; a person reviews a sample of answers and every answer about chemicals, drugs or mass deaths.
- **What the field staff do.** They recruit and train farms and re-check a sample, about {{row:farms_per_field_officer}} farms each rather than the farms one officer can visit every month.
- **Costs.** The AI itself costs a few dollars a farm a year at today's published prices; field officers, test kits and human review make up the rest of the programme's costs, about {{row:variable_costs_later_years}} a year at full size on top of the small team.
- **Reach.** About {{row:farms_reached}} farms by year five, several times what a visit-based programme reaches in the same time.

What it may lose: farmers may act less on a bot's advice than a visitor's, and a wrong answer can harm fish. Both are explicit rows below.

Farmers also gain: fewer fish lost to oxygen crashes and disease, fewer emergency harvests sold at half price. That gain is counted too.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years (the site's shared span for ideas). Year one costs the shared first-year budget of an incubated charity, spent building and piloting the adviser; later years the shared fixed costs plus the programme's own costs, growing into full size. Those costs are built from their parts: field officers at about {{row:field_officer_cost}} a year each, one for every {{row:farms_per_field_officer}} farms; test kits at {{row:test_kit_cost_per_farm}}, AI running costs at {{row:ai_cost_per_farm}} and human review at {{row:review_cost_per_farm}} a farm a year. That is about {{row:cost_total}} in all.
- **Reach**: {{row:share_reached}} of Andhra Pradesh's carp ponds by year five, about {{row:farms_reached}} farms with {{row:fish_per_farm}} fish each; {{row:share_not_yet_compliant}} of those fish are on farms that do not already test and correct their water.
- **Effect**: the shared figure for this change, {{row:sads_per_animal_year}} suffering-adjusted days averted a fish-year (our judgment: about 30 days a year of poor water, a few hours of distress on each, three fifths averted, plus chronic stress and disease).
- **Years**: each farm counts the years it uses the adviser within the budget, {{row:years_served_per_farm}} on average, capped by the site's standard years a change counts, from about {{row:years_until_effect}} years after the money is given, discounted.
- **Adjustments**: no study's effect is used, so there is no validity adjustment; the thin evidence is the site's missing-data discount. Then other advisers reaching the same farms ({{row:counterfactual_adj}} left), the charity's share among those doing the work and the mobiliser's share for the farmers who act; the share of the full practice a farm keeps up under visit-based advice ({{row:implementation_adj}}); and the **AI-quality row**, {{row:ai_vs_visit_adoption}} of that under the AI-first design, anchored on a randomised trial in which a smartphone app achieved about two thirds of in-person extension's effect on adoption.
- **Side effects**: farmers stocking or growing more fish once they can keep oxygen up ({{row:intensification_side_effect}} of the result), and harm from wrong AI answers ({{row:ai_error_side_effect}}).
- **Farmers**: the same fish-years and adjustments, times the crop's value per fish ({{row:crop_value_usd_per_fish}}), the net gain at full practice ({{row:farmer_net_gain_share}} of it) and its value to a carp-farming household, whose consumption is about {{row:farmer_consumption_multiple}} times India's survey mean.
- **Success**: the shared chance that a new organisation succeeds, in two parts. The new charity keeps going past its first two years with the shared chance of {{row:organisation_success}}, drawn as one event; a running charity reaches {{row:scale_share_if_running}} of the hoped-for scale on average. A charity that closes spends part of its budget first, so the success step is {{row:success_adj}}.
- **Animals**: the fish's suffering is counted in fish's days of pain and converted with the site's fish welfare range; the farmers' gain enters through the site's money conversion.

### What drives the result

- the farmers' net gain from keeping their water right, and how well-off they are;
- the mobiliser's share and the missing-data discount (shared);
- the share of the state's carp farms the charity signs up;
- how many farmers act on the AI's advice, and how much a visited farm does;
- at other weights of a fish against a person, the suffering better water spares a carp.

About one draw in five of the simulation is zero, where the new charity closes, and some more are below zero, where pumping costs outweigh the fish saved.

### Biggest uncertainties

- **How much better water spares a fish.** No study measures it; the shared figure runs from 0.3 to 10 suffering-adjusted days a fish-year.
- **Whether farmers act on a bot.** The trials compare phone and app advice with in-person extension for crops, not fish, and generative advisers are new; one trial of an AI mentor found it helped stronger businesses and hurt weaker ones.
- **The farmers' gain.** Phone advice raised crop yields about 4% on average, but a voice hotline in India found no yield gain; this row decides most of the result at the default weights.
- **Reach.** Whether five field officers can sign up a thousand farms that keep testing is a guess.

### What isn't modelled

- **AI getting better and cheaper** over the five years: costs and the AI-quality row are today's.
- **Provider, platform and data rules**: a model provider's or WhatsApp's terms and prices, and India's data-protection rules for farmers' data.
- **Reputational harm from an AI error**: a fish kill blamed on the bot could cost farmers' trust; the direct harm to fish is a row, the loss of trust is not.
- **Density and handling advice**: the adviser would also give density limits and gentler netting, but density cannot be checked by phone and the shared figure covers water only.
- **Practices kept afterwards and farms served after year five**: later money's, or uncounted.
- **Shrimp and other states**: a shrimp version needs its own figure and model.
- **Antibiotics and chemicals**: better water may cut treatments, or advice may prompt them.
- **Founders' and funders' alternatives**: not subtracted, as for every charity on the site; the founders' forgone pay counts when credit by share of resources is on.

### How this model was checked

Preflight passes. The independent audit (audit-cea, idea models) is run by the orchestrator of this batch; its rounds will be recorded here.

### Sources

- Fish Welfare Initiative, [2025 Monitoring and Evaluation Report](https://www.fishwelfareinitiative.org/post/m-e-january2026), [July 2026 report](https://www.fishwelfareinitiative.org/post/m-e-july2026), [programme updates](https://www.fishwelfareinitiative.org/post/ara-updates), [dissolved-oxygen study](https://www.fishwelfareinitiative.org/post/do-findings), [data release](https://www.fishwelfareinitiative.org/post/data-release-2026) and [Form 990s](https://projects.propublica.org/nonprofits/organizations/852065536): the non-AI version of the work.
- FAO Fisheries and Aquaculture Technical Paper 578, [Feeding and feed management of Indian major carps in Andhra Pradesh](https://www.fao.org/4/i3146e/i3146e.pdf) (2013): area, stocking, yields, low oxygen.
- Giulivi et al. (2022), [Getting the message out](https://doi.org/10.1111/ajae.12348); Gouroubera et al. (2025), [mobile phone-mediated scaling of agricultural technologies](https://doi.org/10.3389/fsufs.2024.1514546); Fabregas, Kremer and Schilbach (2019), [the case of agricultural advice](https://doi.org/10.1126/science.aay3038); Cole and Fernando (2021), ['Mobile'izing agricultural advice](https://doi.org/10.1093/ej/ueaa084); Otis et al. (2024), [the uneven impact of generative AI on entrepreneurial performance](https://doi.org/10.1287/mnsc.2024.06909): phone and AI advice against in-person.
- Digital Green, [Farmer.Chat](https://arxiv.org/abs/2409.08916): a generative adviser's answer rates and human review.
- Existing AI and digital work netted out: Aquaconnect ([Krishi Jagran](https://krishijagran.com/agriculture-world/aquaconnect-launches-pond-diary-for-aqua-farmers)), RORE (One Health and Development Initiative, [World Aquaculture Safari 2025](https://was.org/Meeting/Program/PaperDetail/167004)), eFishery's copilot ([Microsoft](https://news.microsoft.com/source/asia/features/to-keep-fish-and-shrimp-healthy-farmers-in-indonesia-now-have-a-copilot-to-help/)), ICAR-CIFA's Matsya Setu.
- Costs: [Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing), [WhatsApp Business pricing](https://developers.facebook.com/docs/whatsapp/pricing/), test-kit listings ([Moglix](https://www.moglix.com/aquasol-05-80mg-l-as-o2-dissolved-oxygen-test-kit-for-labs-industrial-use-ae-do8/mp/msno5wnmqyvr51)), field pay ([Indeed India](https://in.indeed.com/salaries/Field-Supervisor-Salaries,-Andhra-Pradesh)), carp prices ([NaPanta](https://www.napanta.com/agri-commodity-prices/andhra-pradesh/fish/30-Aug-2025/)).
