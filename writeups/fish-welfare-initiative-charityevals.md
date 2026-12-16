### Summary

Fish Welfare Initiative's farm programme, the Alliance for Responsible Aquaculture, tests the water of carp farms in Andhra Pradesh, India, about once a month and tells the farmer what to do when oxygen, ammonia or pH is dangerously out of range. Our model of the programme in 2025 comes to **{{result}} years of healthy life per $1,000**, with a plausible range from {{low}} to {{high}}. About {{row:fish_share_of_result}} of that is the fish, spared days of severe low oxygen or ammonia; the rest, {{row:farmers_share_of_result}}, is the farmers' income, because they lose fewer fish. We count the change in each fish's life, not the charity's count of fish helped, and we include the milder episodes the programme corrected but the charity does not count ({{row:mild_share_of_result}} of the result).

### What the charity does

Fish Welfare Initiative works on farmed fish in India and China. In 2025 it spent $702,529 (Form 990; cash basis, not audited, the charity's only audited statement is for 2022). Of the programme spending, the farm programme had $142,583, research and development in India $321,559 and the China work $149,713. This page covers the farm programme; the research and China work are in [our other model of the charity](/fish-welfare-initiative).

In the farm programme, field staff visit each farm (about 180 active farms in January 2026, holding about 9.5 million fish), measure dissolved oxygen, ammonia and pH, and when a reading crosses the charity's thresholds they recommend a fix: running aerators longer, exchanging water, adding lime or other inputs, or cutting feed. The farmer carries out the fix and pays for it. The programme also keeps farms under a stocking density cap; in 2026 the charity stopped counting density cuts as fish helped, because the evidence that lower density helps carp in these ponds is shallow and the cuts were under 1% of its count.

### How the impact happens

A severe water-quality episode in a carp pond (oxygen low enough that fish gasp at the surface in the early morning, or ammonia high enough to burn the gills) can last days or weeks. When the farmer fixes it, every fish in the pond is spared the rest of that episode. In 2025 the programme acted on {{row:farm_events_per_year}} such episodes in ponds holding {{row:animals_per_year}} fish (the charity's own sheet; repeated episodes in the same pond count again, as each is a separate episode spared). The charity counts only about one in five of the out-of-range readings it acts on; the others got the same advice but the water was only a little out of range, below its thresholds for counting. We count about {{row:mild_episodes_per_year}} of those milder episodes too, each sparing far less.

The charity tested this in a randomised trial in 2026 on 53 farms: when a reading was out of range, it was back in range by the third day 82% of the time on farms that got the advice, against 17% on farms that did not. So most episodes the programme acts on would not have ended so soon without it. The farmers' own attempts on control farms resolved none of the ten events recorded.

The farmers gain too: a severe episode slows growth and kills some fish, so a fixed episode means more fish to sell.

### How the model works

- **Cost.** The farm programme's line of the 2025 Form 990, plus its share of the shared field costs and the organisation's management and fundraising: {{row:cost_total}}.
- **Fish.** {{row:animals_affected_per_year}} fish-episodes. For each, {{row:days_averted_per_fish}} days of poor water spared (range {{range:days_averted_per_fish}}), anchored on the charity's documented duration algorithm, which by its thresholds puts most of the counted fish in episodes of 15 days or more (recovery included), less the days before the fix works and the recovery the per-day figure already counts. Each day spared counts at the shared per-day figure for a carp in poor water, scaled up by {{row:episode_severity_vs_average_day}} because these are the severe episodes, and down for the share of young fish, who feel less by the shared weight for young fish: {{row:sads_per_animal_year}} SADs averted per fish-episode.
- **Milder episodes.** {{row:mild_episodes_per_year}} episodes the programme corrected but did not count, in ponds holding about {{row:mild_animals_per_year}} fish in all, each fish spared about {{row:mild_days_averted_per_fish}} day of poor water (range {{range:mild_days_averted_per_fish}}) at about the shared figure's average day, with the same adjustments as the counted episodes: {{row:mild_sads_per_animal}} SADs averted per fish-episode.
- **Persistence.** The fix ends one episode. A small share of farmers ({{row:learned_practice_share}}) keep testing and correcting on their own afterwards, counted for the shared years a change in practice lasts.
- **Adjustments.** Trust in the trial ({{row:evidence_adj}}: one season, one area, mostly oxygen, measured only to day three); the share of episodes that would not have ended so soon without the charity ({{row:counterfactual_adj}}, from the trial); the charity's share among those behind the fix ({{row:attribution_share_shared}}), times the site's mobiliser share, because the farmers do the work and pay for it; how many counted fish were really in the pond and spared ({{row:implementation_adj}}; the charity found and retracted fabricated data from one of its areas in 2026); and the shared missing-data discount, since the length of an episode without the charity is our judgment, not a measurement. A small negative side effect is counted for farms that stock more once their water is better.
- **Farmers.** A fixed episode spares a share of the year's losses to poor water, valued at the farm-gate price of carp (most counted fish are young stocking fish, worth {{row:counted_fish_value_vs_growout}} of a market carp's value on average) and net of feed and harvest still to pay, as a gain in the household's consumption for the year; the fix itself costs the farmer under a tenth of a cent a fish. A milder episode spares a much smaller share of the year's losses. The farmers get the full share of credit for their own gain.
- **Your dollar.** The farm programme is a cost per unit delivered (it added 59 farms in 2025), so the next dollar is valued at the 2025 cost per fish-episode. The charity has chosen not to grow it, which limits how much new money it takes, not what a visit costs.

### What drives the result

The programme is cheap per fish and its own trial shows the advice works, but each fish is spared only a week or two of severe water, and a fish's suffering carries a small weight against a person's at the site's defaults. The site's weight for a fish's suffering against a chicken's, the per-day figure for a carp in poor water and the days spared move the fish's part of the result most. The farmers' part rests on how much of a year's losses one severe episode causes and on the low value of the young fish most episodes involve.

### Where we differ from the charity's own estimate

- **Fish helped.** The charity counts every fish in a pond whose water improved as helped: about 11 fish per dollar for the farm programme in 2025 by its own sheet (13 at the end of 2025). We count the same fish but value the days of severe water each was spared, net of the episodes that would have ended anyway, at the site's shared suffering figures, and we add the milder episodes it corrected but does not count.
- **Steps of ours.** The species weights, the missing-data discount, the mobiliser's share of credit and the shared discount rate are the site's standard steps for every model.

### Biggest uncertainties

- **How long an episode lasts without the charity** ({{range:days_averted_per_fish}} days). Nobody has followed untreated ponds past the third day.
- **How many milder episodes there were** ({{range:mild_episodes_per_counted}} for each counted episode) and how much each spared. The charity's own ratio says about four uncounted readings for each counted one; how many came back in range is from its trial.
- **How much a carp suffers in poor water.** The shared per-day figure is a judgment with a wide range, and how much worse a severe episode is than an ordinary bad day ({{range:episode_severity_vs_average_day}}) is ours.
- **The weight of a fish's suffering** against a chicken's and a person's, which moves every fish model on the site.
- **How many counted fish were really spared.** The data issue found in 2026 was in an area since dropped from the count; the rest relies on the charity's own staff.

### What isn't modelled

- Stocking density: the charity no longer counts it (shallow evidence in this setting, under 1% of its count).
- Fewer antibiotics and chemicals in healthier ponds: no measure, likely small.
- More fish farmed on farms whose water improves: a small negative side effect is counted, not a full model.
- Nellore's 2025 episodes: the charity retracted them after finding a staffer's fabricated data; we count them at zero and leave their cost out too: Nellore's 41 of 179 farms are about 23% of the farm programme's cost (our estimate, 15% to 25%), about 5% of the charity's spending, a left-out gap, and the result is per dollar of the other farms' work.
- 2026 changes: the Farm Ambassador version (local samplers paid per visit) started in November 2026 and is not yet the programme modelled.

### How this model was checked

The model was built from the corporate-campaign template and passes the site's automatic checks. It was audited independently in December 2026.

- **Round 1** found one high, three medium and seven low issues. High: the model counted only the episodes the charity counts as fish helped, about one in five of the out-of-range episodes it detected and corrected; we added the milder episodes as their own part of the chain, for the fish and the farmers. Medium: a counted fish's crop value was set too high for a count that is mostly young stocking fish (now {{row:counted_fish_value_vs_growout}} of a grow-out carp's, from the charity's breakdown by farm type and a seed price list); the share of young fish rested on brood fish that breed-out ponds do not hold (now {{row:young_fish_share}}, from the same breakdown); and the days spared followed the charity's typed duration classes rather than its documented algorithm (now {{row:days_averted_per_fish}} days, range {{range:days_averted_per_fish}}). Lows fixed: the arithmetic in the shared per-day figure's note, why the next dollar is valued at the 2025 unit cost, Nellore's retracted episodes and the farmers' and next-dollar wording on this page. Kept: the years farmers keep a learned practice read the site's shared years for a change of practice (the site's checks require it; under 2% of the result).

### Sources

- Fish Welfare Initiative, Form 990 for calendar year 2025 (IRS e-file), and Statement of Activity 2025.
- Fish Welfare Initiative, Fishes Helped sheet (2025 tab) and cost-effectiveness sheet (2025 farm programme tab).
- Fish Welfare Initiative, outcome evaluation results (randomised trial, 2026), nomination thresholds and duration classes.
- Fish Welfare Initiative, Monitoring and Evaluation updates (January and July 2026), the full 2025 Monitoring and Evaluation report (fish helped by farm type, stocking densities, the share of improvements counted) and data issues post (2026).
- Karnataka Veterinary, Animal and Fisheries Sciences University, carp seed and fish price list (2018).
- Shared figures: the site's suffering figures for carp in poor water (2026 SADs) and India's carp farm economics.
