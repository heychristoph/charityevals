### Summary

This is an idea, not a charity. The site's owner, Christoph, proposes tracking what illicit actors can actually do with AI: the tools, services and prices on dark-web forums and Telegram markets. The aim is to give governments and labs ground truth on misuse instead of speculation.

This model fills the idea in as a small US team that automates the work: agents and pipelines crawl and classify those markets, and the team (with analysts only for review and counsel for legal questions) samples them, and the uncensored open-weight models and free Tor-hosted assistants illicit actors use, tests the tools it finds against ordinary models (the testing run by agents), and publishes an open, independent series. The model counts only what commercial threat-intelligence firms, labs' own threat reports and academics don't already cover.

A dollar counts as part of the new charity's first five years, about {{row:cost_total}} in all, with the shared chance that a new organisation succeeds. On that basis the idea comes to about **{{result}} years of healthy life per 1,000 dollars**. Most of that figure is uncertainty, for three reasons:

- most of what these markets sell is ordinary fraud and malware;
- commercial firms already watch them closely;
- publishing what works can advertise it.

The idea is the owner's. Ideas of his like this one, outside his own businesses, are modelled the same way, critically.

**Conflict of interest and safeguards.** The owner proposes this idea and would build and direct it, so the model is checked more critically, not less. His time is counted in kind at fair value, not at zero; no fee, licence or payment goes from the project to him or his companies; the series' methods and its rules on what is held back are reviewed each year by an outside group (a cost in the budget); and every figure below is labelled in the table of assumptions as the owner's planning assumption or as evidenced. An alternative that briefs only labs and AI security institutes is modelled separately.

| Assumption | Whose | Best guess (range) |
|---|---|---|
| Agents and pipelines do the crawling, classification and tool testing; analysts review | owner's plan | {{row:automation_share}} of the work; the owner's "mostly automated" is the high end |
| Time the owner puts in | owner's plan, priced by us | {{row:owner_build_share}} of a year to build, {{row:owner_run_share}} a year after, at fair value |
| Team and costs | ours, from published pay and prices | about {{row:cost_total}} over five years |
| Quality of automated findings | ours, judgment | {{row:automated_quality}} of analysts' |
| Share of findings that bear on catastrophe, uptake, counterfactual, harm | ours | see the sections below |

### What the idea is

Since 2023, criminal forums and Telegram channels have sold AI tools under names like WormGPT and FraudGPT. Here is what has been found about them so far:

- **Mostly wrappers.** Trend Micro [found](https://www.trendmicro.com/vinfo/us/security/news/cybercrime-and-digital-threats/back-to-the-hype-an-update-on-how-cybercriminals-are-using-genai) that most were not models of their own but wrappers that send jailbreak prompts to mainstream models, a "jailbreak-as-a-service".
- **212 services catalogued.** Academics [catalogued 212 such services](https://www.usenix.org/conference/usenixsecurity24/presentation/lin-zilong) and found eight models behind them.
- **More interest.** KELA, a threat-intelligence firm, [counted](https://prnewswire.co.uk/news-releases/kela-cyber-finds-200-surge-in-cybercriminals-seeking-ai-to-launch-attacks-302410479.html) a 200% rise in mentions of malicious AI tools on cybercrime forums in 2024.
- **A maturing market.** Google's Threat Intelligence Group [reported](https://cloud.google.com/blog/topics/threat-intelligence/threat-actor-usage-of-ai-tools) in November 2025 that the market had matured into subscription tools for phishing, malware and vulnerability research.
- **Prices.** Palo Alto Networks' Unit 42 found WormGPT 4 selling at $50 a month or [$220 for life](https://www.theregister.com/2025/11/25/wormgpt_4_evil_ai_lifetime_cost_220_dollars/), still short of a fully automated attack pipeline. Anthropic [traced](https://www.anthropic.com/news/detecting-countering-misuse-aug-2025) AI-built ransomware sold on forums for $400 to $1,200.

The owner's pitch: "track what illicit actors can actually do with AI (tools, services, prices) to give governments and labs ground truth on misuse capabilities instead of speculation." His one line gives no team, budget or place. Delivery is the owner's planning assumption: automated crawling, classification and tool testing, with human analysts for review and for legal questions. The team, place and costs are ours: a US team of the owner's part-time work, {{row:engineer_fte_year_1}} engineer and {{row:analyst_fte_year_1}} analyst in the first year, then about {{row:analyst_fte_later}} analysts (review, the work agents don't do) and {{row:engineer_fte_later}} engineer, with part-time counsel. About {{row:open_weight_effort_share}} of its work goes to the openly distributed uncensored and fine-tuned open-weight models and the free Tor-hosted assistants that illicit actors use, such as DIG AI, which [Resecurity found](https://www.resecurity.com/en/blog/article/dig-ai-uncensored-darknet-ai-assistant-at-the-service-of-criminals-and-terrorists) in September 2025, a free assistant on Tor that by its author's account runs on a commercial model ("ChatGPT Turbo"), so nearer the market tools than an open-weight model; Resecurity also reports open-source models fine-tuned and jailbroken for illegal content, the open-weight case. The pitch's "what illicit actors can actually do with AI" covers both. This part needs no test purchases, and it is where chemical or biological help would show first. The team publishes trends and tested capabilities rather than names and links, and holds back working prompts until the developer has patched.

**Closest existing work, and where the gap is.** These markets are watched already, by four groups:

- **Commercial threat-intelligence firms** (KELA, Flashpoint, Recorded Future, Intel 471, Trend Micro, Unit 42, Cato Networks) sell this coverage to governments and companies, and publish free summaries. More of them now publish recurring free series on exactly these markets: Group-IB's [report on weaponised AI](https://www.group-ib.com/media-center/press-releases/weaponised-ai-cybercrime) (2026); Halcyon's Ransomware Research Center, which [studied close to 4,000 posts](https://cxotoday.com/cybersecurity/hackers-on-the-dark-web-are-shopping-for-ai-tools-halcyon-report/) across 77 Telegram channels, 20 forums and five markets and counted AI-tool ads rising from under 50 a month to about 1,400 by February 2026; Resecurity, on DIG AI (December 2025); Flare's [quantitative analysis of AI models in cybercrime](https://flare.io/learn/resources/blog/ai-models-cybercrime-quantitative-analysis) (20 October 2026: 100,000+ Telegram channels and 100 forums searched, abliterated-model sellers counted; a single analysis as far as its page shows), ThreatDown's [Cybercrime in the Age of AI report](https://www.threatdown.com/blog/criminal-ai-powered-by-openrouter/) (July 2026: 6,644 openly published models labelled abliterated, uncensored or unfiltered; its August 2026 post ties criminal AI storefronts to OpenRouter), and GreyNoise's AI Threats Tracker (4 December 2026, a 90-day public view of AI-agent behaviour seen by its sensors).
- **Labs** report what they disrupt on their own platforms (OpenAI's [periodic reports](https://openai.com/global-affairs/disrupting-malicious-uses-of-ai-october-2025/), Anthropic's threat reports, Google's group).
- **Academics** catalogue the services.
- **Public bodies** report on AI-enabled crime: the Alan Turing Institute's centre for security research [reported](https://www.lancaster.ac.uk/news/uk-law-enforcement-inadequately-equipped-to-tackle-ai-enabled-crime) on it and called for an AI crime taskforce in the UK's National Crime Agency, and Europol does too.

Most of the facts would be found anyway, and several vendors now track the same markets over time. Of about eleven public series, none is known to test the tools it finds against baselines and publish the data. That, and independence from a vendor's reason to sell alarm or a lab's view of its own platform, is the gap. The model counts it at {{row:misuse_counterfactual}} of the market monitoring as work no one else would do, and {{row:open_weight_counterfactual}} of the work on open models, which AI security institutes and academics already evaluate.

**Nearby ideas.** The site also models two of Coefficient Giving's ideas:

- "Rogue incident detection" catches AI agents attacking or acting beyond their mandate in the wild.
- "AI incident investigations" investigates incidents once they surface.

Neither tracks the markets where criminals buy AI tools. Both are ideas, not running work, so neither is netted out here, and this model doesn't read their results.

### How the impact would happen

Every route by which the charity could do good or harm was listed before the chain was chosen, and each was sized roughly. The shares are each route's share of the total by those quick estimates.

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Labs tighten safeguards and misuse evaluations, and governments set misuse policy, on ground truth | modelled | 47% | the owner's pitch, both actors it names; one change, counted once at the misuse cut |
| Staff who go on to other AI-safety jobs | modelled | 23% | counted by the site's rule for staff alumni: only the extra field work the job causes ({{row:fb_staff_share_working}} of their later work-years, 3% to 25%), at this model's own mix of work and capped at {{row:alumni_cap_share}} of the result without it; adds about 30% |
| Police and platforms disrupt criminal AI services sooner (fraud, phishing, ransomware) | in a catch-all | 4% | +8%, no anchor |
| Defenders and vendors use the open data | in a catch-all | 2% | +4%, the increase only |
| Researchers and evaluators calibrate uplift studies on the series | in a catch-all | 1% | +3% |
| Journalists and the public: the series corrects hype or raises concern | left out | 1% | about ±2%, either way |
| Information value: finding that criminals gain little frees effort for other threats | left out | 1% | about +3%, no anchor |
| Harm: publishing which tools work, their prices and where they are sold advertises them | in a catch-all | 5% | about −11%: −6% on its own chain, which runs through buyers, not through uptake and credit |
| Harm: false reassurance, since forums show small criminals' tools, not capable groups' | in a catch-all | 2% | about −5%, no anchor |
| Harm: test purchases pay criminals; legal and personal risk to analysts | in a catch-all | 1% | about −2% |
| Harm: open data of working jailbreak prompts and tested tools gives uplift until patched | in a catch-all | 1% | about −2%, held back until patched at the best guess |
| Harm: naming which uncensored open models and assistants work signposts free, unpatchable tools | in a catch-all | 2% | about −4%; model versions and download sources held back at the best guess |
| Harm: hiring from the few experienced cybercrime analysts | left out | under 1% | under 2% |
| Version: also track the uncensored open-weight models and Tor-hosted assistants illicit actors use | modelled | — | within the pitch; nearer the frontier and legal to collect, but already tested by others and a signpost to free tools; about −5% against markets alone, kept (below) |
| Alternative version: confidential briefings for labs and AI security institutes only | left out here, modelled as its own idea (an alternative: one or the other would be founded, never both) | — | restricted sharing lowers the advertising and prompt-leak harms, but they already buy commercial intelligence;  |
| Delivery: automated crawling, classification and tool testing, with analysts for review and legal | modelled | — | the owner's plan; a judgment of how much agents can do, with review, maintenance and compute counted as costs |
| Version: extend to illicit markets for biological and chemical help | ruled out | — | no such AI services found on these markets; under +5% |

**The version modelled** is the owner's own, a public series for governments and labs, widened to the uncensored open models illicit actors use as well as the paid market tools. By a quick estimate the widening does about 5% less good per dollar than the markets alone: none of the documented uncensored models shows weapons help, others already test open-weight models, and naming which free models work is a signpost that can't be patched. We keep it because that is well inside the model's uncertainty and the pitch's own words ("what illicit actors can actually do with AI") cover it, its collection is legal without paying criminals, and it is where an uncensored model nearer the frontier would first show the catastrophe-relevant help the markets have not, the upper tail the markets alone would miss. For the open part the series holds back model versions and where to download them, not only working prompts until they are patched, since open weights can't be patched.

**Counting each change once, and the ceiling.** Labs' and governments' responses end in the same change, lower misuse risk, so they share one count and one uptake judgment. The catch-alls count only others' improved work, never the charity's own findings again. The whole is a typical small AI misuse project's cut, scaled down by evidence, counterfactual and credit, plus {{row:unmodelled_benefits_adj}} for the catch-alls, so it stays below what the same money would buy at a typical project.

The chain runs like this. Governments and labs set their misuse defences on what they believe criminals can do: safeguards, misuse evaluations and their thresholds, law-enforcement priorities and rules on releasing models. Better evidence about what is actually sold and what it actually does moves those decisions, in either direction. The model values this as the site values all AI safety work: a typical small misuse project's cut in the yearly risk of an AI catastrophe per dollar, from Rethink Priorities' cross-cause model, applied to this charity's spending. That cut is then scaled by the share of findings that bear on catastrophe and by how far they are acted on. For the markets that share is {{row:catastrophe_relevant_share}}: only evidence that low-skill actors gain autonomous or self-propagating attack capability, or chemical or biological help, bears on a catastrophe that kills over a tenth of people, and no market study has found either. For the open models it is {{row:open_weight_relevant_share}}. Ransomware against hospitals and infrastructure is serious crime, counted with the ordinary harm in the catch-all.

### How the model works

- **What a dollar is.** A dollar is a share of the new charity's budget over its first five years, the site's shared span for ideas. The budget is built from roles, pay and prices, not from the shared new-charity figures (which come from charities in low-income countries on stipend pay) or a default catastrophic-risk work-year:
  - Pay: US median pay for information security analysts ($129,180), software developers ($135,980) and lawyers ($159,670), May 2025 ([Bureau of Labor Statistics](https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm)), times a specialist premium of {{row:pay_premium}} and employer costs of {{row:employer_cost_load}}: an analyst year is {{row:analyst_cost}}, an engineer year {{row:engineer_cost}}.
  - Year one is the owner's build time at fair value ({{row:owner_time_year_1}}), {{row:engineer_fte_year_1}} engineer, {{row:analyst_fte_year_1}} analyst, part-time counsel, compute, hosting and the third-party review: about {{row:budget_year_1}}.
  - Once running, {{row:analyst_fte_later}} analysts review the output and do what agents don't, {{row:engineer_fte_later}} engineer keeps the pipeline working, and compute ({{row:compute_per_year}} a year, from [published prices](https://platform.claude.com/docs/en/about-claude/pricing)), hosting and an isolated test environment ({{row:hosting_per_year}}), commercial data access ({{row:data_licences_per_year}}), test purchases ({{row:test_purchases_per_year}}) and the outside review ({{row:independent_evaluation_per_year}}) are paid. The charity grows into that full size at the shared pace.
  - That is about {{row:cost_total}} in all, against about $6.0 million in the earlier plan of founders, operations staff and three analysts and evaluators at a catastrophic-risk work-year each.
- **Automation.** What the team's work would take by hand is {{row:manual_work_fte}} analysts and evaluators. Agents and pipelines do {{row:automation_share}} of it; analysts do the rest and review the machine's work ({{row:review_fte}} analyst). That leaves {{row:analyst_fte_later}} analysts, plus an engineer and compute, which is {{row:automation_efficiency}} times more output per dollar than doing the same by hand, a factor applied in the adjustment for how far a typical project's effect applies, with a quality factor of {{row:automated_quality}} because automated labels and tests are less reliable than a specialist's. At the low end of the automation range (40%) the efficiency falls close to 1: the engineer and compute are added to analysts who are still needed.
- **The effect.** All of the spending is AI misuse work. It takes Rethink Priorities' typical misuse cut per $1 million of the yearly risk of AI extinction, and of a catastrophe that kills over a tenth of people. These are the site's shared figures, with the AI chance your slider. A running new charity gets {{row:scale_share_if_running}} of the hoped-for effect, the shared share for new charities that keep going but stay small.
- **Timing.** The money is spent on average about {{row:spend_wait_years}} years after the gift. A finding changes what labs and governments do about {{row:detection_to_effect_years}} year(s) later ({{low:detection_to_effect_years}} to {{high:detection_to_effect_years}}). The change then counts for {{row:years_of_impact}} years, the site's slider "years a won change would have happened anyway" (default 5, from 1 to 20): these are two different numbers, a lag of about a year and a lasting effect of five, both discounted from the gift.
- **Adjustments.**
  - *How far the work beats or trails a typical project* ({{row:ai_evidence_adj}}): the share of findings that bear on catastrophe ({{row:catastrophe_relevant_share}} for the markets, {{row:open_weight_relevant_share}} for the open models, weighted by the work on each) times the uptake of those findings, {{row:detection_uptake_adj}}, times the output per dollar of automation ({{row:automation_efficiency}}) and its quality ({{row:automated_quality}}).
  - *The share no one else would have done*, {{row:ai_counterfactual_adj}}: {{row:misuse_counterfactual}} for the markets and {{row:open_weight_counterfactual}} for the open models.
  - *Its share of the credit* among those who produce the same findings ({{row:ai_attribution_share_shared}}), times the site's mobiliser share for the labs, governments and police who act on them.
  - *The site's missing-data discount.*
  - *The success step.* The charity keeps going with the shared chance {{row:organisation_success}}, drawn as one event. One that closes stops publishing. Kept at the shared figure: a search found no survival rate by an organisation's size or yearly spending (one study of US nonprofits found those with revenue of $50,000 to $99,999 most likely to close, without five-year rates), so nothing moves it; a small, low-spending team may close more often or be cheaper to keep going, and the range doesn't say which.
  - *Side effects.* Other good of {{row:unmodelled_benefits_adj}}: crime disrupted sooner, defenders' and researchers' use of the data. Harm of {{row:hazard_harm_share}}: advertising the tools, false reassurance, test purchases, and working prompts in the open data. These harms run through criminals rather than through labs' uptake and the charity's credit, so they are sized on their own chain.

**Staff who move on.** The people the new charity employs (about {{row:fb_staff_people}} over the five years, from the engineers, analysts and legal staff, counted directly from the model's team (the owner's own time left out)) may later do AI-safety work elsewhere. Only the extra field work the job causes beyond what they would do anyway is counted ({{row:fb_staff_share_working}} of their later work-years, 3% to 25%, below the share a fellowship's alumni show, because staff are hired from the field), after a wait of about {{row:fb_years_until_effect}} years, and valued at this model's own mix of misuse and misalignment work, not the field's: staff keep their specialisation, and the field's mix would make misalignment alumni worth many times their own work. The rest of their later work is their next employer's, counted in that employer's model. The route is capped at {{row:alumni_cap_share}} of the value of the model's other routes (10% to 50%): the owner's decision of 9 December 2026 is to count staff alumni only at a small cap.

### What drives the result

- The shared chance of an AI catastrophe, and a typical misuse project's cut in it per dollar (your slider and the site's shared figures).
- The share of findings that bear on catastrophe rather than ordinary fraud and malware, {{row:catastrophe_relevant_share}} for the markets.
- How much of the monitoring commercial firms, labs and academics would do anyway, {{range:misuse_counterfactual}}, and how far labs and governments act on it, {{range:detection_uptake_adj}}.
- The harm of publishing what works, {{range:hazard_harm_share}}.
- How much of the work agents can do, {{row:automation_share}}, and how good their output is, {{row:automated_quality}}.
- The weight you give to future generations (none by default, the site's setting for lives that never start) and the discount rate.

The staff alumni route adds about 30% to the result (0.0871 to 0.113 years of healthy life per $1,000); the cap binds at the defaults, so its size is set by the cap ({{row:alumni_cap_share}}, 10% to 50%) more than by the uplift share.

### Biggest uncertainties

- **Whether criminal markets tell us much about catastrophic misuse.** What is sold on forums lags the frontier and is aimed at fraud and commodity malware. Capable and state-backed groups don't shop there. Ground truth from these markets may say little about the misuse that matters most, and may even reassure falsely. The share of market findings that bear on catastrophe spans {{row:catastrophe_relevant_share}}. Halcyon's study of the markets found no AI system sold that could run fully autonomous attacks.
- **How much is new.** Commercial firms already sell this coverage and publish summaries, and labs publish their own threat reports. The independent public series is the gap, and how much decision makers value it over what they already buy is a judgment.
- **How much agents can really do.** The owner's plan is mostly automated; the evidence is strong for classifying forum posts (an LLM system reached 96% accuracy on one forum sample) and absent for agents running and judging criminal tools or entering closed forums. The best guess is {{row:automation_share}}; the low end ({{row:automation_share}}) is a half-automated series, and review, maintenance and compute are costs throughout.
- **Publishing without advertising.** A public monitor has to describe capabilities and trends without becoming a buyer's guide. The hazard share's low end, {{low:hazard_harm_share}}, is the case where it fails: working prompts published before they are patched, or the uncensored open models that work named with where to get them.
- The result as a whole is mostly this kind of uncertainty: a chain of judgments and forecasts, each with a wide range.

### What isn't modelled

- **Staff who go on to other AI-safety jobs** are counted only for the extra field work the job causes; the rest of their later work is credited to their next employers' models, not here.
- **Other good in a catch-all share** of {{row:unmodelled_benefits_adj}} of the modelled value:
  - criminal services disrupted sooner;
  - defenders' and vendors' use of the open data;
  - researchers' calibration of uplift studies.
- **Harms in the hazard share** of {{row:hazard_harm_share}}: advertising the tools, false reassurance, test purchases, and working jailbreak prompts and tested tools in the open data.
- **Left out:** public concern or reassurance (about ±2%), the information value of finding little (about +3%), and hiring from a small pool of analysts (under 2%).
- **Smaller AI disasters**, killing fewer than a tenth of people: no published forecast, so not counted.
- **The confidential-briefings variant** is a separate model, an alternative to this one, not an addition.
- **Agents running criminal tools:** the isolation of the test environment is in the hosting cost; a breach or leak is not modelled (under 1% by a quick estimate, no anchor).
- **Founders' and funders' alternatives** are not subtracted, as for every charity on the site. The owner's time is counted at fair value, in kind; the staff's forgone pay counts as part of the cost when credit by share of resources is on.

### How this model was checked

Built with the build-idea-cea skill on the catastrophic-risk template. It uses the site's shared figures for AI risk, the typical misuse project's cut per dollar and a new charity's success. Preflight passes. The builder checked the key sources against their pages (and fixed quotes that didn't match) and listed the impact routes again from the lenses.

Round 1 of the independent audit (audit-cea, idea models) found two high-severity problems and three medium ones, all fixed:

- The share of findings that bear on catastrophe counted ransomware against hospitals and infrastructure, which is serious crime but not a step toward a catastrophe that kills over a tenth of people. It now counts only autonomous or self-propagating attack capability and chemical or biological help, at {{row:catastrophe_relevant_share}}, anchored on the market studies, none of which found either.
- The credit share cut again the vendors and academics that the counterfactual had already netted. It is now {{row:attr_misuse}}, for unpaid co-authors and reviewers only.
- The counterfactual is now {{row:misuse_counterfactual}}, anchored on a count of the public recurring series (Group-IB, Halcyon and Resecurity added), none of which tests tools against baselines.
- The harm share is now {{row:hazard_harm_share}}: the advertising harm sized on its own chain, and the harm of publishing working prompts added.
- The version that also tracks the uncensored open-weight models and Tor-hosted assistants illicit actors use is now the one modelled, with its own share of the work, relevance and counterfactual.

The lows were fixed too: the counterfactual's source and this section. Together these lowered the result by about half.

Round 2, an independent check of these fixes, found two medium and two low problems, all fixed. The open part's two judgments had no reference class: the share bearing on catastrophe is now {{row:open_weight_relevant_share}} (was 20%), anchored on a count of the documented uncensored assistants and maliciously fine-tuned open models, none showing weapons or autonomous-attack help (OpenAI's worst-case fine-tuning of gpt-oss among them), and its counterfactual, {{row:open_weight_counterfactual}}, on a count of who already tests them. The harm share had not been re-judged for the open part: naming which free, unpatchable models work is a signpost, now about −4% in {{row:hazard_harm_share}} (was −20%), with its own route and gap. With both, the widened version does about 5% less good than the markets alone; it is kept, for the reasons above. Lows: DIG AI is now described as a hosted assistant on a commercial model, and the story asks about the open part. Together these lowered the result by about a tenth.

Reworked on 9 December 2026 to the owner's new plan: delivery by automated crawling, classification and tool testing with analysts for review and legal; the cost rebuilt from roles, pay and prices (the $6 million of the earlier plan resized for automation); the timing text made consistent with the slider; and the confidential-briefings variant modelled as its own idea, an alternative to this one. Independent audit pending.

9 December 2026: staff alumni counted by the site's new family rule (counterfactual uplift, capped); verification audit pending.

### Sources

- The site's owner, the idea's one-line pitch on the [Ideas page](https://charityevals.org/ideas) (December 2026).
- KELA, [2025 AI Threat Report](https://prnewswire.co.uk/news-releases/kela-cyber-finds-200-surge-in-cybercriminals-seeking-ai-to-launch-attacks-302410479.html) (press release); Trend Micro, [Back to the Hype](https://www.trendmicro.com/vinfo/us/security/news/cybercrime-and-digital-threats/back-to-the-hype-an-update-on-how-cybercriminals-are-using-genai); The Register on [Unit 42's WormGPT 4 research](https://www.theregister.com/2025/11/25/wormgpt_4_evil_ai_lifetime_cost_220_dollars/); Group-IB, [Weaponised AI](https://www.group-ib.com/media-center/press-releases/weaponised-ai-cybercrime) (press release); CXOToday on [Halcyon's report](https://cxotoday.com/cybersecurity/hackers-on-the-dark-web-are-shopping-for-ai-tools-halcyon-report/) (October 2026); Resecurity, [DIG AI](https://www.resecurity.com/en/blog/article/dig-ai-uncensored-darknet-ai-assistant-at-the-service-of-criminals-and-terrorists) (December 2025): commercial coverage of the markets and of uncensored assistants.
- Google Threat Intelligence Group, [Advances in threat actor usage of AI tools](https://cloud.google.com/blog/topics/threat-intelligence/threat-actor-usage-of-ai-tools); Anthropic, [Detecting and countering misuse of AI: August 2025](https://www.anthropic.com/news/detecting-countering-misuse-aug-2025); OpenAI, [Disrupting malicious uses of AI](https://openai.com/global-affairs/disrupting-malicious-uses-of-ai-october-2025/): labs' own threat reports.
- Lin, Cui, Liao and Wang, [Malla](https://www.usenix.org/conference/usenixsecurity24/presentation/lin-zilong) (USENIX Security 2024); Burton et al., [AI and Serious Online Crime](https://www.lancaster.ac.uk/news/uk-law-enforcement-inadequately-equipped-to-tackle-ai-enabled-crime) (Alan Turing Institute, 2025): academic and public work.
- U.S. Bureau of Labor Statistics, Occupational Outlook Handbook, [information security analysts](https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm), [software developers](https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm) and [lawyers](https://www.bls.gov/ooh/legal/lawyers.htm) (May 2025 median pay); Anthropic, [Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing): the cost rows.
- [The Use of Large Language Models for Cyber Threat Intelligence in Cybercrime Forums](https://arxiv.org/abs/2408.03354) (arXiv 2408.03354; abstract read, authors to check against the page): the evidence on automated classification. A search summary also lists a 2025 Future Internet study of fine-tuned small models on hacker-forum posts and a study of a relevance filter that blocked hacking content (not read; to check against the pages).
- Palisade Research's [Form 990s via ProPublica](https://projects.propublica.org/nonprofits/organizations/931591014); METR's [Form 990 for 2024](https://projects.propublica.org/nonprofits/organizations/991219864) and the other young AI-risk organisations' returns the site reads: the budget check and the programme share.
