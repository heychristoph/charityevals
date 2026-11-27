### Summary

Disabled American Veterans (DAV) is a congressionally chartered US veterans' organisation whose benefits advocates file and argue VA disability claims for veterans free of charge, whose volunteers drive veterans to VA medical care, and which runs job fairs, caregiver support, disaster relief and lobbying. Our model of every programme in calendar 2025 comes to **{{result}} years of healthy life per $1,000**.

Almost all of it is the benefits service: DAV's advocates filed {{row:ben_claims}} claims in 2025, and the awards they help win raise veterans' household incomes for years. But the help goes to US households that already consume about {{row:ben_baseline_consumption}} a person, the awards are paid by taxpayers who are on average better off, and much of what DAV wins another free representative would have won as soon. What is left after those three steps is small for each dollar of award, and the range runs from net harm to several times the central figure.

### What the charity does

DAV's Form 990 for 2025 reports $162.0M of spending, $108.1M of it on programmes; its annual report adds $141M of donated airtime, volunteers' time and VA office space, which no donor pays for. The programmes:

- **Service programme** ($40.8M in cash): about 300 national and transition service officers, all veterans, in more than 100 offices, mostly inside VA regional offices, who file claims and appeals for any veteran. With department, chapter and county officers accredited through DAV, 4,100 advocates filed 567,000 claims and counselled 245,000 claimants; 37,000 service members leaving the military were helped and 20,100 people attended information seminars.
- **Communications** ($11.8M): DAV Magazine to nearly a million members, media and digital outreach telling veterans about free claims help. **Public service announcements** cost DAV about $1.0M in cash; the $89.9M of donated airtime is not DAV's cost.
- **Public awareness outreach** ($27.1M): the programme share of the joint costs of DAV's direct-mail appeals. This model counts it as fundraising.
- **Voluntary services** (about {{row:vol_cash}} in cash): the DAV Transportation Network's volunteer drivers gave 230,000 rides (9.6 million miles) to 228 VA medical centres and clinics, mostly in vans DAV buys for the VA; other volunteering in VA facilities, the Winter Sports and Golf Clinics DAV co-presents with the VA, and scholarships.
- **Membership** ($9.3M), **state services and disaster relief** ($5.1M: $3.7M of grants to DAV's state departments, $0.32M of cash to 450 disaster-hit veterans' households), **legislation** ($2.9M), **employment** ($2.5M: 113 job fairs, 39,373 attendees), **caregiver support** ($0.9M: about 1,000 new caregivers in 2025) and **entrepreneurship** ($0.6M: Patriot Boot Camp).
- Grants of $1.39M to Camp Corral (camps for children of injured and fallen service members) and $1.2M to Boulder Crest (retreats for veterans with combat stress).

### How the impact happens

A VA disability award adds monthly payments for life; DAV's advocates help veterans file, gather evidence and appeal, so some awards come that wouldn't have, or come years sooner. Rides save money and get some veterans to appointments they would otherwise miss. Job fairs speed hiring a little; caregiver support and the grantees' camps and retreats lift wellbeing for months; disaster grants tide households over. DAV's lobbying helped pass the VA Home Loan Program Reform Act in 2025, which lets VA pay delinquent borrowers' arrears so they keep their homes.

### How the model works

One model (domestic-services template) with a branch per programme, each on the site's log-income or life-satisfaction scale, every dollar of spending in the cost and overhead spread over all of it (the joint-cost appeals as fundraising: an overhead multiplier of {{row:overhead_ratio}}).

- **Benefits.** DAV counts claims filed, not awards. We take half of them as ending in an added award (the VA granted 64.6% of the claims it decided in 2024), 1.3 claims a veteran, and $4,500 a year of added payments per granted claim (VA's 2025 rates: $175.51 a month at 10%, each step up between 30% and 90% about $240-370 a month), lasting 8 years on average over the awards DAV's help changes (paid for life, but often only brought forward). The gain is valued at the veterans' consumption, 0.8 of the US average, less the same dollars' cost to federal taxpayers at the site's cost of public funds, and less a small delay to other claimants. 40% of the awards wouldn't have come as soon through another free representative, and DAV's credit is shared with the VA's offices it uses, the other officers who file under its name and the VA's cost of deciding the claims ({{row:ben_attribution_share}}).
- **Rides**: 230,000 rides of about 42 miles at what the alternative would cost (70 cents a mile), at the site's in-kind rate, plus appointments kept for one ride in ten at about 0.001 healthy years each; credit shared with the volunteer drivers' time and the VA's running costs ({{row:attribution_share_shared}}).
- **Job fairs**: 5% of attendees hired, their net pay gain for about a year, a quarter of it due to the fair. **Caregivers** and the **grants**: small life-satisfaction gains for months. **Disaster grants** (measured: cash paid): $711 a household spent over about five weeks.
- **Legislation**: CBO's 12,200 partial claims under the Home Loan Act (spread over its five years), each worth the subsidy plus the household's own loss from foreclosure avoided, plus CBO's net saving to taxpayers; 40% of the Act due to the groups' advocacy, 5% of that to DAV's 2025 work, the shared years of a won law and the mobiliser's share; the rest of the year's agenda as much again.
- **Reserves**: DAV holds about 3.5 years of spending in unrestricted net assets, so a gift is spent on average that much later; the reserves' real return offsets most of the discount.

### What drives the result

The benefits service is about 95% of the result. Its net value is the veterans' gain less the taxpayers' cost, two large figures with a small difference, so the swings are: how well off the veterans helped are against the taxpayers (the veterans' consumption share and how progressive federal taxes are), the missing-data discount, how many years an award brings forward, the site's value of a healthy year, and the size of an award.

### Biggest uncertainties

- What share of DAV's 567,000 claims end in an added award, and how large; DAV publishes no approval rate or award figure.
- How many of those awards the American Legion, the VFW, county officers or the veteran alone would have won as soon.
- Whether veterans helped are poorer than the taxpayers who fund their awards: if they consume as much as the average, the transfer does almost no net good on the site's scale.

### What isn't modelled

The VA health care and other benefits a service connection opens; transition counselling and seminars that lead to claims filed later or elsewhere; the clinics, scholarships and other volunteering; against these, disability pay's small effect on work and funging between programmes. Together a small net share (unmodelled_benefits_adj).

### How this model was checked

Built from DAV's 2025 Form 990 and annual report, CBO's estimate of the Home Loan Act and the literature on each programme; the mechanical checks (preflight: lint, invariants, units, simulation, sources) pass. The independent audit has not been run yet.

### Sources

- DAV, Form 990 for 2025 (IRS e-file), and 2025 and 2024 annual reports.
- House Report 119-104 with CBO's cost estimate of H.R. 1815; VA's 2025 compensation rates (Federal Register 2025-13484); VA's 2024 grant rate (reported by the American Legion).
- Card, Kluve and Weber (2018); Sörensen, Pinquart and Duberstein (2002); Hughes-Cromwick et al. (2005); Autor et al. (2016).
