# Audit: china-animal-welfare-charityevals, round 3
Result: 0.2179 ced/$ = 5.781e-4 years of healthy life per 1,000 dollars. The page shows a range of 0.000–0.006907, with 20% of draws at or below zero, but audit-model reads that range from generated/distributions.json, which is stale for this rebuilt model. A fresh simulation (`simulate`, 1,000 draws, seeded) gives 0.000–0.00821 with 20.1% of draws at zero, a mean of 3.5× the best guess, and 85.9% of the result in the middle. Cause median 0.001225 (×0.47). Verdict: **fix needed**.
Model-sha: 4fa8e1f9363ec0282953e537d917503ea7176a74a76f538e2e496747eda14403
Rules: 0.8.0
Scope: this is an idea model (`theoretical`, no `runs`), so there are no accounts. AIM's title is "animal welfare work in China" (its preliminary 2027 list), with no programme named. The model treats it as I11's "Explore, then pick". A new China-based charity that works with producers compares three branches and runs the one it picks:
- sow group housing with pig producers (`sow_`);
- water-quality management on carp pond farms (`fish_`);
- in-ovo sexing at layer hatcheries (`ovo_`).

The budget is $1.876M over five years: the shared year-1 budget, plus $50k for exploration, plus 4 × ($400k shared fixed + $130k programme) × 0.8. At the best guesses each branch, if picked, gives fish 0.262, pig 0.115 and chicken 0.089 ced/$. The pick weights are 0.7, 0.3 and 0, so the result is 0.7 × 0.262 + 0.3 × 0.115 = 0.218. Over 2,000 draws the fish branch ranks first in 47%, in-ovo in 28% and sows in 26%.
Preflight: pass. There are two lows: the stale simulation in generated/distributions.json and stale usage.json, both fixed by `scripts/summaries.ts`, which is not run here. The INV-2b waiver for `never_started_good` (`$daly_per_sad`) is a checked false positive. It uses the same recipe as the waivers in welfare-technology-charityevals and keel-bone-fractures, and the row is marked `never_started` and is 0 at the defaults.
Previous round: rounds 1–2 audited the old sow-only model. Round 1's high #1 (ARE's sow initiative) and its mediums #2–#4 were resolved in round 2, and the rebuild keeps those fixes in the sow branch:
- `sow_counterfactual_adj` 0.6 and `sow_attribution_share_shared` 0.5, both naming ARE, HWA, CIWF and WAP;
- the reach labels for agreeing producers;
- the shared `later_years_scale_share`;
- the theoretical/summary wording about AIM's preliminary list.

This round judges the rebuilt model fresh.

**Pick mechanics** match I11 and the reference model welfare-technology-charityevals:
- `exploration_extra_cost` is in `total_expenses`, and `exploration_delay` is added to each branch's wait.
- There is one success step (`success_adj` in each `<b>_total_adj`, `scale_share_if_running` in each reach), and `organisation_success` is the single event.
- Each `ced_<s>_if_picked` row uses the branch's own species step and SAD version: pig 2024, fish 2026, chicken 2026.
- The three-branch `pick_weight` is exactly I11's form, with `@new_charity.pick_accuracy`.
- The output is guarded by `if(outcome_total > 0 …)`, and the canonical rows are pick-weighted, for reading only.
- I checked numerically that `ced_per_donor_dollar` = Σ pick_weight × `ced_*_if_picked`.

**Distinctness**:
- The in-ovo branch is in China, while welfare-technology's is in India (its gaps say "in-ovo sexing in China is the China idea's candidate").
- The fish branch is on Chinese carp ponds, while welfare-technology's water-quality branch is in Bangladesh.
- Shrimp stunning in China is welfare-technology's branch and is rightly excluded here.

The two new facts check out:
- `@lives.layer_chicks_per_hen_year`: Faunalytics' "annual culling is about 91% of flock size" (P = 62 weeks, M₀ 3.5%, M₁ 8%) is verified.
- `@new_charity.pick_accuracy` is a shared judgment, anchored only on AIM's "frontier problems" phrase (low #9).

Effects below come from scratch copies run through the engine's `compute` (point 0.2179 ced/$).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | missing-route | `routes` "Carp farmers' income" (left-out, share 0.04), `gaps`, fish branch | **The farmers' income gain from managing pond water is left out as "a few per cent", but at the site's own valuation it is about as large as the fish branch's animal good.** The sibling model of the same physical change, ai-fish-farmer-advisory-charityevals (Andhra Pradesh carp farms, same shared SAD figure), counts it: `farmers_share_of_result` is 0.667 there, twice the fish. It uses losses averted of about 2.9% of crop value, valued by the log of household consumption, with the farmers' credit share and no mobiliser's share (2.24). Scaled to China: Chinese farms hold about 2.6× the fish per farm (≈84k fish-years on 10 ha, below), carp are worth about $1.65/kg, and carp-farm households consume about 2× China's rural average. That gives ≈0.6× India's log gain per fish, so the farmers' good is ≈0.8–1.2× the fish branch's animal good, not 4% of the result. This is the branch that is picked most often, and "every way the work does good is a row" (section 2). A route at a fifth or more of the total left out is high. | ai-fish-farmer-advisory-charityevals rows `farmer_net_gain_share` (0.029), `farmer_ln_gain_per_farm_year`, `farmers_attribution_share`, `farmers_share_of_result` = 0.667 (computed). Liu Xingguo (2025), *Acta Hydrobiologica Sinica*, doi:10.7541/2025.2024.0368: "2023年我国有内陆池塘养殖面积262.86万hm², 养殖产量达2453.2万吨" (9.3 t/ha). | Add the farmer-income rows to the fish branch exactly as ai-fish-farmer-advisory builds them:<br>- `fish_crop_value_usd_per_fish` = `carp_kg_per_fish` × a sourced Chinese pond-carp farm-gate price (CNY/kg) × `@fx.usd_per_cny_2024`;<br>- `fish_farmer_net_gain_share`: read the sibling's loss shares, which are better moved to shared facts under I7, since both models now need them;<br>- `fish_per_farm` from the reach anchor (#2);<br>- a new shared fact for China's rural consumption per person (normalization 2.14; none exists for CHN) × a sourced carp-farm-household multiple;<br>- `fish_farmers_attribution_share` = `fish_attribution_share_shared`, with no mobiliser's share;<br>- `farmers_uov` → ced through the same bridge the sibling uses, added inside `ced_fish_if_picked` so the pick ranks on it.<br>Then mark the route `modelled` and drop it from `gaps`. | ≈×2.0 alone (fish branch ×2.2 in a scratch copy: 0.218 → 0.438 ced/$). With #2, ≈+8%. |
| 2 | high | plausibility | `fish_share_reached` (top-7 driver) | **The reach anchor's fish density is about 2× China's pond yields, and inconsistent with the model's own 1 kg per fish. The 0.1% best guess is also over 3× the nearest comparable organisation's reach (I3).** The explainer says Chinese ponds "hold some 15,000 to 30,000 fish a hectare … a 10-hectare farm holds some 200,000 fish", so 100 farms make "about 15 million fish-years a year". China's ponds yield 9.3 t/ha (24.53 Mt on 2.63M ha in 2023). At the model's `carp_kg_per_fish` of 1 kg and `carp_growout_years` of 0.9, that is ≈8,400 fish-years per hectare. A 10-ha farm then holds ≈84k fish-years, and 100 farms ≈8.4M fish-years, or 0.055%. The comparator is Fish Welfare Initiative's ARA, the model's own cited anchor: "onboarded 195 farms—135 of which are still active … improved the lives of an estimated 1.8 million fishes" in nearly three years. The model's expected reach of a running charity (15.3M × 0.70 = 10.7M fish-years a year) is about 6× that, on a smaller budget. | Liu (2025), quoted in #1 (p. 2: also "2020年 … 单产 8.68 t/hm2"). FWI, ARA updates (https://www.fishwelfareinitiative.org/post/ara-updates, fetched): the quote above. | Set `fish_share_reached` to best 0.0005, low 0.0001, high 0.003. In the explainer, replace the density sentence with "China's ponds yield about 9.3 t/ha (Liu 2025), about 8,400 fish-years a hectare at 1 kg a fish, so 100 medium farms of about 10 ha hold about 8 million fish-years". Cite FWI's 135 active farms and 1.8 million fish in its first three years as the pace anchor, and Liu (2025) as the source. | ×0.58 (0.218 → 0.126 ced/$). The fish branch stays first at the best guesses (0.131 against the sow branch's 0.115). |
| 3 | medium | normalization | `fish_sads_per_animal_year` (`@sad_factors.sads_per_carp_year_water_quality_management`), `fish_share_not_yet_compliant`, gaps "Indian carp figure" | **The shared figure was built for unaerated, "generally well oxygenated" Andhra Pradesh ponds, and the model applies it in full to Chinese ponds whose farmers mostly run aerators by habit. The model says itself that this "may overstate the gain per fish-year" but sets no best guess for it.** `fish_share_not_yet_compliant` (0.6) puts the farms that aerate "by habit or at night on a timer" among those *not* managed, so they get the whole Indian 1.8 SADs. Its explainer claims the share carries the difference, but it only separates farms that already test from farms that don't. The figure's step (1) (25 days a year below 3 mg/L), set for unaerated Indian ponds, is not checked against denser, aerated Chinese ponds (Liu 2025: mechanical aeration is a basis of China's pond expansion, and management is "以经验化管理为主", mainly by experience). The direction is unknown: density pushes it up, aerators push it down. But the figure is on the branch that carries ≈85% of the result, and its application to China has no reference class. | The fact's note: "'Aeration using purpose-built mechanical aerators is not used; the pond waters generally remain well oxygenated'". The model's `gaps` entry. | Under I7, add a China version of the shared figure, `@sad_factors.sads_per_carp_year_water_quality_management_aerated`. Use the same four steps, with step (1)'s days of poor water re-anchored on aerated Chinese ponds (Liu 2025, plus any Chinese dawn-DO survey) and step (3) set as the share testing adds over weather-rule aeration. Read it in `fish_sads_per_animal_year`. If the builder judges the steps unchanged for China, say so with the anchors in that row's explainer and delete "may overstate" from the gaps and write-up. A model-side scaling factor is not the fix, because that would retype a shared figure. | Unknown sign. At half the figure the result moves ×0.64; at 1.5× it moves ×1.36. |
| 4 | low | double-counting | `ovo_share_reached` label and explainer, `ovo_counterfactual_adj` | The reach is labelled "hatched with in-ovo sexing *because of the charity*" and explained as "beyond what hatcheries adopt on their own", and then `ovo_counterfactual_adj` (0.55) takes out the lines that "would adopt … anyway" a second time. The numbers read as gross reach, so the label is wrong. | Row label and explainer. | Relabel to "share of China's layer chicks at the hatchery lines the charity engages by year 5" and delete "beyond what hatcheries adopt on their own". `ovo_counterfactual_adj` stays the only counterfactual step. | None if relabelled. If the reach was meant as net (counterfactual 1): ×1.06. |
| 5 | low | source | `ovo_counterfactual_adj`, routes "Standards and guidance" actor, write-up | MyDrivers says the *maker* leads the standard: "魔芋科技目前已牵头编制国内首个卵内无损性别鉴定行业团体标准" (Moyu Technology). It does not say Xiaoming drafts it. The article (24 July 2026) also says production at Xiaoming "将于2026年8月下旬…正式交付投产", which is a plan, while the write-up says it "went into production". The page does say the device is on MARA's 2025 recommended list of smart-farming equipment and has Beijing agriculture bureau support, which belongs in the counterfactual's reasons. | MyDrivers (fetched, quoted). | Write "the maker, Beijing Moyu, leads drafting the first industry group standard". Write "was to go into production at Ningxia Xiaoming from late August 2026", unless a later source confirms it did. Add the MARA recommended list to `ovo_counterfactual_adj`'s reasons. | none |
| 6 | low | source | `fish_counterfactual_adj`, write-up "No organisation works with Chinese carp farmers on welfare" | FAI (an aquaculture R&D organisation) released a free Chinese-language *Grass Carp Welfare Indicators* course for farmers (May 2024) and plans a Chinese Grass Carp Aquaculture Manual. That is not on-farm water management, so 0.85 can stand, but I8 asks for existing work to be named. | The Fish Site, "Online training launched for Chinese grass carp farmers" (8 May 2024); worldfishing.net, "Raising carp welfare standards in China". | Name FAI's course and manual in `fish_counterfactual_adj` and the write-up ("no organisation works with carp farmers on their farms"). | none |
| 7 | low | source | `china_pond_carp_tonnes`, `carp_kg_per_fish`, `fish_share_reached`, `fish_years_until_effect`, `fish_share_not_yet_compliant` | The MDPI review is unreachable (403 here too). `carp_kg_per_fish` and `fish_years_until_effect` cite sources whose quotes don't bear on the number (the MDPI "over 20 million tonnes"; AIM's "frontier problems"). `fish_share_reached` and `fish_implementation_adj` quote only "dissolved oxygen". | Fetch attempts; row sources. | Cite Liu (2025) for pond output (24.53 Mt in 2023, which bounds the 17 Mt of carp at about 69% of pond output) and for experience-based management (`fish_share_not_yet_compliant`). Cite FWI's onboarding pace for `fish_years_until_effect`. Quote real sentences, for example FWI's "Once farmers have enrolled, we visit their farms regularly to take measurements". | none |
| 8 | low | missing-route | `gaps` (candidates considered) | The list of candidates considered leaves out several China-sized versions. Each would at most become runner-up, adding ≤5%, so it is not a finding on the number. The list should still name them:<br>- finishing-pig enrichment or intact tails with the same pig producers (shared `sads_per_finishing_pig_enrichment_2026`, `sads_per_pig_tail_docking_2026`; ≈700M pigs a year; a quick estimate puts it about at the sow branch);<br>- meat ducks (≈4 billion a year, moving into multi-tier cages; no shared figure);<br>- carp hatchery nurseries in China and black soldier fly farming in China, which are candidates of juvenile-fish-welfare and insect-farming-lmics and are kept out for distinctness, like shrimp stunning;<br>- an AI-first (WeChat) version of the fish branch, as ai-fish-farmer-advisory designs it for India. | Shared facts list; sibling models' `beneficiaries` (juvenile-fish CHN 0.33, insect-farming CHN 0.33). | Add these to `gaps` and the write-up's "Candidates considered and not modelled", each with its quick estimate or its reason. | ≤ +5% (as runner-up) |
| 9 | low | comparability | `pick_accuracy` (shared), I11 | This is a note for the owner. Over 2,000 draws, the expected value of exploring and picking (mean 1.08 ced/$) is *below* always running the fish branch (1.37). The fixed 0.3 weight on the runner-up applies even when the best leads by 100×, which happens in high-fish-weight draws. So the write-up's "leans the result up by a few per cent" does not describe this model. `@new_charity.pick_accuracy` has no reference class beyond AIM's "frontier problems" phrase. | Fresh simulation (`sampleDraws` + `compute`). | Change the write-up sentence to "the ranking in each draw also uses figures the exploration can't learn; this moves the result by a few per cent either way". Owner decision: whether `pick_accuracy` should rise with the gap between the candidates. | none |
| 10 | low | presentation | write-up "How this model was checked"; generated/ | It says "The rebuilt model has not yet had an independent audit round", and the stored simulation and usage are stale. | Preflight. | Record round 3 and its fixes. Run `npx tsx scripts/summaries.ts` once the auditors are done. | none |

## Routes
My own list, from the title and impact-routes.md's lenses (quick estimates at the best guesses, in ced/$):

| Route | Status | Note |
|---|---|---|
| Producers adopt the picked programme: sows, carp water, in-ovo | modelled | fish 0.26, pig 0.12, chicken 0.09 if picked |
| Carp farmers' income from fewer fish lost (fish branch) | **missed in size** (#1) | ≈0.8–1.2× the fish branch's animal good at the site's log-consumption valuation; the route is listed at 4% |
| Pig producers' productivity or costs | modelled (side effect, 0) | fine; ARE's business case says it is cost-neutral on new builds |
| Precedent: other producers copy | left out (~6%) | holds; unanchored |
| Standards: Moyu's in-ovo group standard, ICCAW, extension guidance | left out (~4%) | holds; correct the actor (#5) |
| Never-started male chicks | modelled (0 by default) | fine |
| Harm: more fish survive to harvest, cheaper carp, more eaten | not listed | small; the loss shares are a few per cent of output; add one line ruling it out |
| Harm: aeration electricity (climate) | not listed | sibling's added pumping is ≈0.7% of the crop; negligible; add a line |
| Harm: group housing fights at mixing | inside the SAD figure | fine |
| Public campaigns | ruled out | holds (Foreign NGO Law) |
| Versions: broiler density, cage-free (Lever runs it), fish/tilapia stunning, shrimp stunning (welfare-tech's) | ruled out | the reasons hold |
| Versions: pig enrichment/tails, ducks, China carp nurseries, China BSF, AI-first fish adviser | not listed | #8 |

**Steelman of the candidates.** Three branches across pigs, fish and chickens is not too narrow. The fish branch is the right lead: China holds most of the world's farmed carp, no charity works on farms there, and a shared figure exists. No clearly stronger credible candidate is missing; the ones I found would at most be runner-up (#8). None of the three is already run by a charity in China:
- sows: ARE, CIWF and WAP do adjacent work, handled under I8;
- in-ovo: no charity works on it in China;
- fish: only FAI's online course (#6).

Two places inflate the numbers: the fish reach (#2) and, possibly, the Indian stand-in (#3). One understates them: the farmers' income route (#1). With both #1 and #2 fixed, the result is about +8%.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `fish_share_reached` (anchor) | https://www.fishwelfareinitiative.org/post/ara-updates | verified (anchor) / unsupported (quote) | "onboarded 195 farms—135 … still active … 1.8 million fishes"; DO out of range 20%/27%/12% (2023), 2%/3%/4% (2024). The row quotes only "dissolved oxygen". |
| `china_pond_carp_tonnes` | https://www.mdpi.com/2071-1050/17/12/5593 | unreachable (403) | Bounded by Liu (2025), below. |
| (new) pond yield | https://files.sciengine.com/pdfs/1000-3207/A1397926966B49328A00C2225F528E19.pdf (doi:10.7541/2025.2024.0368) | verified | 2.6286M ha and 24.532 Mt in 2023; 8.68 t/ha in 2020; "养殖生产以经验化管理为主". |
| `fish_counterfactual_adj`, `fish_attribution_share_shared` | https://thefishsite.com/articles/stepping-up-tilapia-welfare-in-china-fai-farms | verified | "IQC will assess ten farms". |
| (new) FAI carp course | https://thefishsite.com/articles/online-training-launched-for-chinese-grass-carp-farmers | verified | 8 May 2024; Chinese-language grass carp welfare course (#6). |
| `ovo_share_reached`, `ovo_share_not_yet_compliant`, `ovo_years_until_effect`, `ovo_counterfactual_adj` | https://news.mydrivers.com/1/1138/1138870.htm | verified, with two corrections | 100+ days at Hebei Jinming, over 5 million eggs, 98%, 60,000/h, day 12, "国内首个…商业化落地"; Xiaoming production *planned* for late August; the maker leads the standard (#5). |
| `@lives.layer_chicks_per_hen_year` (new fact) | https://faunalytics.org/global-chick-culling-2019-2024 | verified | "annual culling is about 91% of flock size" (P = 62 weeks, M₀ 3.5%, M₁ 8%). Also: China 38.8% of culling; China's flock "may be inflated"; males from backyard flocks in China and India often raised; China has "zero in-ovo sexing adoption". |
| `share_males_killed` | same | verified (qualitative) | No commercial-hatchery figure, as the row says. |
| `layer_hens` | https://www.efeedlink.com/contents/07-10-2025/b5d7629a-3db3-4f28-bd55-b9397bd16442-0022.html | unreachable (redirects to the home page) | The builder flagged it too. Not a driver (the in-ovo branch has 0 pick weight at the best guesses). Cite MARA or NBS layer stock, or Faunalytics' flock with its caveat. |
| `@new_charity.pick_accuracy` (new fact) | https://ambitiousimpact.substack.com/p/aims-first-ever-dedicated-animal | verified (phrase only) | "frontier problems rather than fully-scoped solutions": no anchor for 0.7 (#9). |
| sow rows | as in rounds 1–2 | verified in earlier rounds | unchanged. |

## Drivers
Top inputs (tornado), with the shared ones marked:
- `$mobiliser_share` (shared);
- `$win_years_counted` (shared);
- `@welfare_ranges.fish_vs_chicken` (shared; it decides whether the fish branch leads);
- `$daly_per_sad` (shared);
- `$missing_data_discount` (shared);
- `@sad_factors.sads_per_carp_year_water_quality_management` (shared judgment, 0.3–10; its use for China is #3);
- `fish_share_reached` (the model's own judgment; its anchor is wrong, #2);
- `sow_share_reached` (judgment).

The model's own ranges still span about 8,900× with shared figures at their best (audit-model medium), and the summary says the result is mostly uncertainty.

What would most improve the model:
1. The farmers' income route on the fish branch (#1).
2. The fish reach re-anchored on China's pond yields and FWI's pace (#2).
3. A China-specific version of the water-quality figure, or an explicit reason why the Indian one stands (#3).
