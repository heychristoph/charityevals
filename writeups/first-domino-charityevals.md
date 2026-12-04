### Summary

This is an idea, not a charity: First Domino exists, but it started in October 2026 and none of its projects has reported results yet, so we model its plan as we would an idea no one runs yet. It is a venture studio that founds organisations to bring talent and money to high-impact work. Counting a dollar as part of its first five years' budget, our model comes to **{{result}} years of healthy life per $1,000** ({{range}}), if the studio succeeds as often as a new organisation does. Two thirds of that comes from the career changes its talent organisations would make, and over a quarter from the donations its giving organisations would move. The figure moves most with the share of credit the site gives an organisation that brings in others' people and money (a slider in Your values), how much we discount for missing outcome data, and how many career changes a small new talent organisation makes. The range is wide, because the result is mostly uncertainty about organisations that don't exist yet.

### What the idea is

First Domino was announced on 27 October 2026 by Devon Fritz (a co-founder of High Impact Professionals and a former chief operating officer of Ambitious Impact) and Romain Barbe (a co-founder of Mieux Donner, a French effective giving organisation). It is a team of two, fiscally sponsored by Sparkwell, with a two-year grant from Coefficient Giving whose amount isn't published.

It looks for gaps in the field's infrastructure that no organisation has made its priority, mostly by asking the heads of organisations what they lack. For each gap it recruits one founder, pays a stipend of $2,000 to $5,000 a month for about three months, and one of its two founders works on the project one day a week. After about three months the project spins out as an organisation, pivots or stops. It says it will found mainly talent organisations, and some one-off "plumbing" projects.

Its first round chose three projects from over 130 ideas:

- **Effective Legacy**: helping people leave part of their estate to effective charities. A founder has started.
- **Profesionales con Impacto**: a Spanish-language programme for mid-career professionals in Latin America, adapted from High Impact Professionals' Impact Accelerator Program. Planned seed: about $76,000 to $100,000 for the first year.
- **Stories that recruit**: films made to recruit people into organisations short of staff. Planned seed: about $125,000.

### How the impact would happen

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Talent organisations it founds move professionals into high-impact jobs | modelled | 69% | the main route, by its own plan |
| Giving organisations it founds move donations and bequests | modelled | 28% | its first round includes one |
| The founded organisations run on other funders' money | modelled (a cost) | 9% | that money would have done some good elsewhere |
| Participants of its talent organisations take giving pledges | catch-all | 7% | its model, High Impact Professionals, counts about 70 pledges a year |
| One-off projects provide public goods many organisations use | catch-all | 4% | no anchor for the size |
| The field learns what works in this kind of work | catch-all | 2% | its bets are framed as tests |
| Founders it works with later lead other organisations | catch-all | 2% | a few founders |
| Duplicate or weak organisations, partners' time, reputational risk | catch-all (harm) | 4% | no anchor for the size |
| Accelerating projects it didn't start | left out | about 5% | planned for later, nothing to size it from |
| Participants found organisations through other incubators | left out | about 1% | small, and mostly the incubators' credit |
| Recruitment films reach the public beyond applicants | left out | about 1% | nothing to size it from, either way |
| Strong candidates it doesn't pick go to a talent directory | left out | under 1% | tiny |
| Absorbing new money from AI wealth faster | ruled out | | the same change as the talent and giving routes |
| Talent and funders drawn from other work | ruled out | | already netted by the career and money rules |
| Founding cause-area charities too | ruled out (version) | | not its plan |
| Talent organisations only | ruled out (version) | | its first round includes a giving project |
| A giving-heavy studio of national giving organisations | ruled out (version) | | about the same value per organisation, and not its plan |

The model follows First Domino's own plan: about two thirds talent organisations and a third giving organisations. Only the first two routes and the founded organisations' costs are modelled directly. The rest are small, or are the same change counted once.

**Ceiling.** At the defaults the organisations it founds make about {{row:careers_changed}} career changes credited to the studio, by their own count, and cause about {{row:gh_money_moved}} of donations over their lives, after the share the studio caused and its share of the credit, before the missing-data discount. That is a vanishing share of the people working in the field and of the money given to it.

### How the model works

- **Budget.** The site's shared first-year budget for a new charity, plus its first round's three projects, then four years at the shared later-year size. The projects add {{row:programme_cost_per_project}} each: the founder's stipend, coaching and recruiting, and the studio's own part of the first year's seed.
- **Projects.** The first round's three, plus {{row:projects_per_year}} a year at full size in the later years: about {{row:projects_started}} in all. {{row:spin_out_share}} go ahead as organisations, so about {{row:orgs_founded}} are founded.
- **Each organisation.** It runs {{row:org_years_running}} if it succeeds, discounted, starting about {{row:founding_wait_years}} after the gift. It succeeds with the site's one chance for a new organisation; one that falls short still achieves a fifth as much while it runs. The studio is credited with {{row:founding_counterfactual_share}} of its existence, because Ambitious Impact, High Impact Professionals and others could start some of the same organisations. It also shares the credit for what each organisation moves with the organisation itself, by the site's one split for two organisations that cause the same outcome: the studio takes {{row:founded_credit_share}}, as Ambitious Impact does for the giving organisations it founds.
- **Talent organisations** make {{row:careers_per_org_year}} career changes a year, by their own count, each valued by the site's shared career step: the pay given up for the years people stay, the share caused, and the value of a dollar of work in the causes they join.
- **Giving organisations** record {{row:giving_moved_per_org_year}} a year, paid about {{row:giving_wait_years}} later on average because many are bequests. The site's share for a meta charity's own effect, and its rule for money moved, value them. Their money is valued at GiveWell's top charities, since most effective giving goes to global health, as for Ambitious Impact's giving organisations.
- **Where people go.** No founded organisation exists yet, so the field's hiring stands in: the causes of the 2025 hiring rounds Consultants for Impact supported for 76 high-impact organisations, ranged as in our model of it (catastrophic risk 45% to 75%, global health 10% to 35%, animal welfare 5%). Each cause is read live at the figures the rankings show.
- **Costs of the founded organisations.** They run on {{row:founded_org_budget_year}} a year from other funders, for their expected years, including those that close early. That money is valued where it would otherwise have gone and subtracted.
- **Missing data.** Every branch takes the site's discount for missing outcome data, since nothing has been measured yet.
- **The studio's own success.** The site's one chance that a new organisation succeeds, drawn once. A studio that fails still founds a few organisations before it stops.

### What drives the result

- **The mobiliser's share** (a slider in Your values): from 5% to full credit moves the result from about 0.07 to 2.
- **The missing-data discount** (a slider): at full credit the result more than doubles.
- **Career changes a year per talent organisation**: 3 to 25 moves the result about fivefold.
- **The site's career figures** (pay given up, share caused, years stayed): each moves it about threefold across its range.
- **How long the organisations run, the donations a giving organisation records, and how much the studio caused them**: each moves it about threefold.
- **The share of projects that go ahead**, and the site's split of credit between the studio and its organisations: each moves it about two and a half times.

### Biggest uncertainties

- **Whether its organisations do what comparable ones did.** The career counts come from two established talent organisations after four to six years. Its own projects are new, in a new region or with a new method.
- **How much it causes.** Some of its organisations would be started by others, and its first project, a High Impact Professionals programme for Latin America, could have been started by that organisation.
- **Where the people go.** If its talent organisations place more people in AI work than the field's hiring split, the result is lower. Its first talent project names Latin American employers mostly in animal welfare and global health, and more people in global health would raise it.

### What isn't modelled

- **Accelerating projects it didn't start**: planned for later, with nothing to size it from. Leaving it out moves the result down.
- **Giving pledges by participants, public goods, information value and founders who go on to lead**: in the side benefits, {{row:founding_side_benefits}}.
- **Participants who found organisations through other incubators, the films' reach beyond applicants, and candidates passed to a talent directory**: small, and left out.
- **Credit shared with partner giving organisations**: bequests that partner effective giving organisations record share their credit with them too. Not split here; it would lower the result a little.
- **Duplicate or weak organisations, partners' time and reputational risk**: in the side harms, {{row:founding_side_harms}}.
- **Its grant and its own target for projects a year**: neither is published. The budget reads the site's shared figures for a new charity and its own stipend and seed terms.

### How this model was checked

Audit rounds are recorded in audits/first-domino-charityevals/. Round 1 found that the studio took the whole credit for careers and money its organisations also cause, that the giving organisations' donations were valued at the field's hiring split rather than where effective giving goes, and that giving pledges by participants and a few smaller routes were missing. It also asked for a range on where the people go, a best guess of projects a year in line with its own anchors, and fixes to text carried over from another model and to the claim that no project had launched. All were fixed, and the result fell by about a third. Round 2 confirmed the fixes and asked for section texts still carried over from another model, the giving organisations' own costs valued where effective giving money would otherwise go, and the overlap with partner giving organisations named; all were done.

### Sources

- First Domino, [Announcing First Domino: a venture studio for meta projects](https://impactpro.substack.com/p/announcing-first-domino) (27 October 2026; also on the EA Forum).
- First Domino, [Designing an incubator: 7 bets behind First Domino](https://impactpro.substack.com/p/designing-an-incubator-7-bets-behind) (1 December 2026).
- First Domino, [The program](https://firstdomino.ventures/program), [Profesionales con Impacto](https://firstdomino.ventures/projects/profesionales-con-impacto) and [Stories that recruit](https://firstdomino.ventures/projects/stories-that-recruit).
- High Impact Professionals, [2025 report](https://forum-bots.effectivealtruism.org/posts/HGPSfH28Bh9ARvJqD/high-impact-professionals-2025-report).
- Consultants for Impact, [2025 Impact Report](https://cdn.prod.website-files.com/66428464eeb21bddd4d990a0/69a098af4e85614a73eecde3_Consultants%20for%20Impact-2025%20Impact%20Report.pdf) (hiring rounds by cause).
- MATS and Coefficient Giving, [Pitch Week: what happened, what we learned](https://www.lesswrong.com/posts/APRgDaNQjF4DWQhHg/mats-cg-pitch-week-what-happened-what-we-learned) (October 2026).
