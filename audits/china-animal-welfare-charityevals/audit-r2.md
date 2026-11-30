# Audit: china-animal-welfare-charityevals, round 2
Result: 0.1225 ced/$ = 1.398e-5 years of healthy life per 1,000 dollars (range 0.000–1.667e-4, 19% of draws at or below zero, as audit-model prints them: the page's); cause median 1.517e-4 (×0.092). Verdict: pass.
Model-sha: af2535041bd6acf985041d2a4382293d38acd1ebc234230333fac33b79bb3c1f
Rules: 0.5.4
Scope: this round is a scoped verification of round 1's high and mediums and of the changes made for them (`git diff be4c1fb9 aa3023ec`), plus any new high or medium those changes introduced. The scope itself is unchanged: an idea model (`theoretical`, no `runs`) of a new China-based charity that gives pig producers on-farm support to move gestating sows from crates to groups. The budget is $1.79M over five years (the shared first-year budget, then four later years at 80% of the shared fixed costs plus $120k of programme costs). It now names Asia Research and Engagement's (ARE) sow-housing initiative as existing work and claims only what the charity adds to it.
Preflight: pass (no blocking line). The preflight's medium `shared-fact later_years_scale_share` (the 0.8 ramp is typed both here and in juvenile-fish-welfare-charityevals) is being made a shared fact in the skill branch. It is handled centrally, so it is listed as low #1 and does not block. The other preflight lows are the stale simulation (#3) and the `@welfare_ranges.pig_vs_chicken` spread, which is the shared range and not an error.
Previous round:
- **#1 high (ARE already does this work in China): resolved** through option (b).
  - The write-up has a section, "Work already under way", that names ARE (forum, cost calculator, training through Pig Signals), Humane World for Animals, CIWF's two awards and WAP's December 2016 grant. It states what the new charity adds: on-farm conversion support for mid-sized producers. The summary and the inventory row name ARE too.
  - `counterfactual_adj` is now 0.6 (0.3–0.9). Its explainer reads "the share of the same producers' sows that existing work would not bring to group housing in the years counted", and its source is ARE's page. This is named work reaching the same units in the years counted, not a trend (I8, normalization.md 2.9).
  - `attribution_share_shared` is now 0.5 (0.3–0.8), with ARE's calculator, forum and training among the co-workers. The two adjustments answer different questions (what would happen without the charity, and the credit for joint work), as I8 prescribes. They don't double count.
  - Measured effect ×0.44, as round 1 predicted.
- **#2 medium (the cited AIM page doesn't list the idea): resolved.** `theoretical.reason`, the model summary, charities/china-animal-welfare.json `summary` and the write-up now say the idea is "on Ambitious Impact's preliminary list of ideas for its 2027 animal welfare round (titles shared with charityevals; AIM's public post names the round's categories, not this idea)". "A Forum comment" is now "a reader's comment under the post". The inventory row says the same.
- **#3 medium (China's slower growth lowered the budget but not the reach): resolved.**
  - `later_years_scale_share` is the generic 0.8 (0.6–1). The explainer anchors it on Fish Welfare Initiative's years 2–5. I recomputed that from round 1's verified Form 990 figures: (278,071 + 493,269 + 705,135 + 589,622) / 4 ÷ 705,135 = 73%.
  - The China registration constraint now sits only in `share_reached`'s low end ("the charity held back by the rules on foreign-funded groups").
  - The stale "$280,000 at scale" anchor is gone from the row.
  - Effect ×0.89.
- **#4 medium (reach labelled as delivered, then cut for delivery again): resolved.**
  - `share_reached` is now "Share of China's sows at producers that agree with the charity to move gestating sows to groups by year 5", and its explainer reads "about 100,000 sows at the producers that agree … implementation_adj's question, the only delivery step".
  - `animals_per_year` is now "Sows a year at those producers", and `animals_affected_per_year` "Sows a year at agreeing producers, not already in groups".
  - `implementation_adj`'s label names the agreeing producers. Its explainer gives the shared 0.77 cage-free rate and 0.3 broiler rate as the ends of its reference class, and notes there is no buyer pressure.
  - The story steps were relabelled to match. The numbers didn't change.
- Round 1's lows: #5, #6, #7, #8 and #9 are fixed. For #10, the write-up now describes round 1, but the simulation is still stale (low #3 below).

Result 3.658e-5 → 1.398e-5. That matches the fixes multiplied together: ×0.44 (credit and counterfactual) × 0.89 (ramp) × 0.98 (sow count) ≈ ×0.38.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | normalization | `later_years_scale_share` | The generic 0.8 ramp (0.6–1) is typed both here and in juvenile-fish-welfare-charityevals. The preflight reports this as a shared-fact medium. It is being made a shared fact in the skill branch. | Preflight r2. | Read the new shared fact (for example `@new_charity.later_years_scale_share`) once it lands, keeping the explainer's China note. Cite FWI's Form 990s (https://projects.propublica.org/nonprofits/organizations/852065536) for the 73% anchor rather than the AIM template cells. Those cells verify $130,000 / $280,000, not the ramp. | none (same value) |
| 2 | low | source | `national_sows` | The quote "breeding sows fell to 39.04 million" is on the Caixin page, but only in its AI-generated "Digest Hub" ("Breeding sows fell to 39.04 million end-March (down 3.3% YoY)"). The article body is paywalled and quotes the Vice Agriculture Minister without the figure. The explainer still says "The quote is from search summaries of the article, to check against the page". The low end, 37.5M ("the government's lowered target for the normal herd, May 2026"), has no source. | Caixin page (fetched 2026-11-30, HTTP 200). | Replace the explainer's last sentence with "the figure is in the page's digest of the article (the Vice Agriculture Minister's quarterly briefing)". Cite the May 2026 target for the 37.5M low end, or set the low to 38M (the earlier planned cut). | none (not in the top 12) |
| 3 | low | presentation | generated/distributions.json | The stored simulation is still out of date (preflight low). | Preflight r2. | Run `npx tsx scripts/summaries.ts`. | none |
| 4 | low | presentation | write-up "How this model was checked" | The write-up says "A second round checks the fixes." | This round passes. | Change it to "The second round confirmed the fixes; no high or medium finding remains." | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `national_sows` | https://www.caixinglobal.com/2026-04-24/chinas-pork-prices-show-signs-of-bottoming-after-prolonged-decline-102437399.html | verified (in the page's AI digest) | "Breeding sows fell to 39.04 million end-March (down 3.3% YoY)" (low #2). |
| `later_years_scale_share` | https://docs.google.com/spreadsheets/d/1i3RAtRytLMSrSRFB6mHGxRI6B2XDS2Ok1fiKniOszwk/edit (Main CEA!B21:B22, CSV export) | verified | "Fixed costs in [first] year … $130,000"; "Ongoing annual fixed costs when at scale … $280,000". The cells don't give the 0.8 ramp, which is a judgment anchored on FWI (low #1). |
| `counterfactual_adj` | https://asiareengage.com/unlocking-productivity-the-business-case-for-early-sow-group-housing/ | verified in round 1 | The row quotes the passage round 1 verified (Stella Chang, the cost calculator). |
| `share_not_yet_compliant` | https://www.chinadaily.com.cn/a/201808/09/WS5b6b7667a310add14f384b48_3.html | verified in round 1 | "About 95 percent of mother pigs in China are crammed so tightly in cages that they can't turn round". |
| `years_until_effect` | https://pigprogress.net/pigs/qinglian-food-chinas-pioneer-for-sow-group-housing | verified in round 1 (visible part) | "Deadline for this conversion is 2025". |

## Drivers
1. `@welfare_ranges.pig_vs_chicken` (shared estimate): 1.4e-7 to 2.8e-5.
2. `chicken_vs_person` (shared judgment): 1.2e-6 to 1.0e-4.
3. `share_reached` (judgment, 0.05%–1.5%): 2.8e-6 to 8.4e-5. This is the model's own main driver, anchored on Chinese producers' herds and Lever China's two-producer project.
4. `$mobiliser_share` (shared): 2.3e-6 to 4.7e-5.
5. `$win_years_counted` (shared): 3.0e-6 to 4.3e-5.

Next come `daly_per_sad`, `$missing_data_discount` and the shared sow figure, then `counterfactual_adj` (7.0e-6 to 2.1e-5) and `attribution_share_shared` (8.4e-6 to 2.2e-5), both judgments anchored on ARE's named work. What would most improve the model: what ARE's initiative has converted so far (producers and sows), which would anchor both `counterfactual_adj` and `share_reached`.

Peers: audit-model flags the result as under a tenth of the cause's median (×0.092; it was ×0.24 in round 1). Traced:
- **Reach per dollar.** About 98,000 sows for $1.79M, against the corporate-campaign sow and hen models' millions of animals under company pledges.
- **Round 1's counterfactual and credit fix.** 0.6 × 0.5 = 0.3, against 0.9 for the juvenile-fish idea pilot.
- **Shared steps.** The new-charity success split (×0.65), the missing-data discount (0.5) and `implementation_adj` 0.55.

The scope, programme and counting rules are the site's, and the evidence supports each step: hands-on technical support reaches one producer at a time, and named groups already do part of the work. So this is noted here, not a finding, and it stays out of the summary and write-up.

Re-stamped (30 Nov 2026): later_years_scale_share reads the shared fact new_charity.later_years_scale_share (same 0.8, 0.6-1); value-preserving. Mechanical: headline unchanged, against aa3023ec.
