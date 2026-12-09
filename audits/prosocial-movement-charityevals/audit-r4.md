# Audit: prosocial-movement-charityevals, round 4
Result: 0.02815 uov/$ = 0.5513 years of healthy life per 1,000 dollars (range 0.07042–3.575, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3244 (×1.70). Verdict: fix needed.
Model-sha: d11120783d369c9475331eb2a4f25cbbbb635430144f7409f47a622b34957762
Rules: 0.8.0
Scope: unchanged from rounds 1 to 3. This is an idea model (`theoretical`, no `runs`), filed under policy-research-meta, and five years of budget ($2.37M) count against what those years buy. This round is a scoped verification of the changes since round 3's re-stamp, which the owner asked for. They add a long-shot route, sized and left beside the result: the movement takes off into a mass movement of a million members or more. The changes are `routes[2]`, a new `gaps` entry, one sentence in the summary, and write-up text (Summary, route table, Biggest uncertainties, What isn't modelled, Sources). No row or value changed, and the result is unchanged at 0.5513.
Preflight: pass, no blocking line. It prints one low: generated/distributions.json is out of date (run `npx tsx scripts/summaries.ts`). Round 3's prose-number low (R3-4) is gone.
Previous round: round 3 had no high or medium. Its lows R3-1 to R3-4 were fixed by the re-stamp. I spot-checked two: the survey is now attributed to LEAN and Rethink Priorities, and the giving note now says "about 60,000".

## What changed, checked

**1. The quick estimate's arithmetic (verified).** I took the builder's counted version (/tmp/ps/build-takeoff-counted.py), grafted its ten takeoff rows onto the audited model, and evaluated it with the engine at the defaults:

| Term | Note says | Engine |
|---|---|---|
| organisation_success × takeoff_given_success | 55.7% × 0.5% ≈ 1 in 360 | 0.5574 × 0.005 = 0.002787 (1 in 359) |
| Value per member, giving and careers, given success | — | (59,967 + 7,725) / (591 × 0.8167) = 140.2 |
| Less the movement's own cost of reaching each member | net about 130 | 25,000 / 15 × 0.01633 × 0.3 = 8.17, so net 132.1 |
| Extra wait, 1.04^−(20 − 3) | 0.51 | 0.5134 |
| Scale × credit | 0.5 × 30% | 0.15 |
| takeoff_value | ≈ 85,000 | 85,030 |
| Against the base case | 1.3 times 66,710 | 1.275 |

The terms are consistent with the model:
- The value per member carries the model's own steps: own effect, GiveWell's share, the effective share, the mobiliser's share and missing data.
- It divides out the success step only once.
- The wait is counted beyond the base case's three years.

"More than double the expected value" (2.27 times) and "+130%" are right.

**2. The long-shot weighting (not verified as stated).** The power is right: a = 2 − log10 3 = 1.523. At that power, the top p of outcomes weighs p^a, so the weight relative to the odds is p^0.52 = 0.0468, about a twentieth. The "about 6%" is 0.0468 × 1.27. That divides the takeoff's weighted value by the base case's best guess.

The site counts the base case below its best guess. Its own risk-weighted value is 0.589 of the best guess (the stored `rw` at a = 1.52), so the same sketch gives about +10%.

I also simulated both versions with the engine's own `simulate()`:

| Draws | Version | Default setting (3) | Expected value (10) |
|---|---|---|---|
| 20,000 | Audited model, takeoff left out | 0.4710 | 1.200 |
| 20,000 | Takeoff counted | 0.4157 | 3.626 |
| 1,000 (the page's) | Audited model, takeoff left out | 0.4717 | 1.209 |
| 1,000 (the page's) | Takeoff counted | 0.3812 | 1.119 |

The table shows three things:
- **The risk-weighted value.** Counting the takeoff raises it by about 11% (0.589 → 0.655 of the base case's best guess), not 6%.
- **The figure the page would show.** At the default setting it would fall, by about 12%. The headline is the best guess × the weighted value ÷ the middle of the smooth draws. Counting the takeoff raises the best guess by 2.25 times but that middle by 2.84 times.
- **The page's 1,000 draws.** They hold no takeoff at all, so even at expected value (setting 10) the counted page would show less (1.119 against 1.209). That bears out "too rare for the page's simulation to represent".

So the claim that the site's default setting "would add about 6%" doesn't match what the site computes (R4-2). The share of 0.06 rests on that claim (R4-1).

**3. The routes rules (not met as written).** Leaving the takeoff beside the result is right, but for a reason the model doesn't give. Idea rule I1 says "Never reach or flows bought after the budget ends." The ordinary-growth route (0.15) is already left out under that rule.

The `share`, though, is not the share impact-routes.md defines. Section 2 says to multiply "× the chance it happens" and take "its absolute size over the sum of all routes' absolute sizes", which is the expected value. On that basis the takeoff is about 85,000 of about 158,000: 0.54 of the total, far above a fifth.

Section 3 then says a route of a fifth or more is "never left out". The one allowed exception is section 3's "one consistent way" rule: keep it `left-out` with its size and with `pending` naming a template proposal. Recording 0.06 instead takes the route under the threshold that preflight checks (`share >= 0.2 && !pending`, high). Both the route table, whose header says "shares of the total by the quick estimates", and the gaps entry (`of: result`) mix a risk-weighted figure with expected-value ones.

**Base rates and sources.** The fetched figures:

| Claim | Status | Note |
|---|---|---|
| Barker (1999) counts | verified | Fetched the accepted version from LSE Research Online. It says "two or more thousand" new religions in the West and "probably somewhere in the lower tens of thousands" worldwide. On size it says "a few (but only a very few with any credibility) claiming millions". "Only a few dozen have ever reached a million" is the builder's judgment, not Barker's (R4-3). |
| Alcoholics Anonymous, about 2 million | verified | Wikipedia: "By 2018, AA had 2,087,840 members and 120,300 AA groups worldwide", origin 1935, so "about 2 million in 80 years" holds. Wikipedia also calls its steps "spiritually inclined", so "the nearest secular case" overstates (R4-3). |
| Ethical Culture, under 10,000 | verified | Wikipedia: "As of 2014, there were fewer than 10,000 official members". Adler's sermon was in 1876; the New York society was founded in 1877 (infobox 1877). |
| Sunday Assembly lost close to half of its 70 chapters | mismatch (minor) | Wikipedia: "about ninety cities" ever, a 2017–18 self-description of "70+ Cities", and 48 locations in December 2019. 48 of 70 is a loss of under a third. Close to half is right only against the ninety, which is what the write-up's own Resource bullet says (R4-3). |
| Latter-day Saints | not used | It appears in the shipped model and write-up neither as a figure nor as a source. |

**Honesty and consistency.** The new text compares the idea with no charity, median or peer. The new religions, Alcoholics Anonymous, Ethical Culture and Sunday Assembly are a reference class for the chance, and they're used that way. No new text names "effective altruism" as a movement. Units are consistent: units of value in the notes, and years of healthy life per $1,000 for the result. The open issues are the 6% figure and the share's basis.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| R4-1 | high | missing-route | routes[2], gaps (takeoff), write-up route table | The takeoff's `share` (0.06) is a risk-weighted figure, not the expected-value share impact-routes.md section 2 defines. At expected value the route is about 0.54 of the total. That is above a fifth, and it is `left-out` without `pending`. A rule is broken under other words: a figure on another basis keeps the route under the threshold that preflight's routes check enforces. The `decision` reason given (too rare to simulate, small at the default setting) is not the rules' reason. The rules' reason is I1, and one consistent way across idea models. | Quick estimate 85,030 against about 73,000 for the base case's routes (moved_value 59,967 = the giving route's 82%) gives 0.54. preflight.ts line 735: `left-out && share >= 0.2 && !pending` is high. idea-rows.md I1: "Never reach or flows bought after the budget ends." | (a) Write `.claude/skills/build-cea/templates/proposals/2026-12-04-idea-reach-after-budget.md`. It should propose, for every idea model, how reach after the budget is counted or ruled out: ordinary growth and a takeoff (a single event, valued per member as here). (b) In `routes[2]`, set `share` to 0.54 and `pending` to that file. In the note, give I1 as the reason for leaving it out, and drop "the share given here". (c) Rescale the other routes' shares to the new total (× 0.46: giving 0.38, careers 0.05, growth 0.07, and so on), or say in the table header that shares are of the base case with the takeoff beside it. (d) Set the gaps entry's `share` to 1.27 (`of: result`, up). (e) In the route table, write "left out (idea rule; long shot)" and "54% at its expected value". | none (beside the result) |
| R4-2 | medium | presentation | summary, write-up Summary, route table, What isn't modelled, routes[2] note, gaps note | "At the site's default setting for long shots it would add about 6%" doesn't match what the site computes. The sketch divides the takeoff's weighted value by the base case's best guess rather than by its own risk-weighted value. Counted, the risk-weighted value rises about 11%. The page's figure would fall about 12% (20,000 draws), and at the page's 1,000 draws it would not represent the takeoff at all. | Engine simulation of the counted version, in the table above. The stored rw at a = 1.52 is 0.589 of the best guess. | Replace each "about 6%" with: "the site's default setting for long shots weighs a 1-in-360 chance at about a twentieth of its odds (a chance p at about p to the power 1.5), and the page's simulation of a thousand worlds can't represent it". Keep "more than double at its expected value". State no percentage the page can't reproduce. | none |
| R4-3 | low | source | write-up Biggest uncertainties, routes[2] note | Three of the base-rate wordings stretch their sources. (a) "Only a few dozen have ever reached a million members" is attached to Barker, who says only "a very few with any credibility" claim millions. His counts are of movements in existence around 1999, while "ever" spans two centuries. (b) Alcoholics Anonymous is "spiritually inclined", not secular. (c) "Sunday Assembly lost close to half of its 70 chapters": from 70+ to 48 is under a third. | Barker (1999), page 3. Wikipedia pages for Alcoholics Anonymous, Ethical movement and Sunday Assembly, as above. | (a) Write "Barker (1999) counts two thousand or more in the West and the low tens of thousands worldwide, with only a very few credibly claiming millions; by our count a few dozen have ever passed a million". (b) Write "the nearest non-religious case (spiritual but not a religion)". (c) Write "Sunday Assembly held assemblies in about ninety cities and had 48 active by December 2019", as in the Resource bullet. Optionally, "founded in 1876–77" for Ethical Culture. | none |
| R4-4 | low | missing-route | routes[2] note, growth route | Two small gaps in the takeoff entry. (a) The route counts only gains. Harms at the scale of a mass movement (cult dynamics, polarisation, backlash) get no mention. (b) The ordinary-growth route (0.15) doesn't say it stops short of a takeoff, though the quick estimates are disjoint in practice. | impact-routes.md: "Harms get the same search as gains". The builder's counted variant had a gaps entry for harms at scale, which the shipped version dropped. | (a) In the note, add "net of harms at scale, which backlash's −5% (up to −20%) would cut". (b) Rename the growth route "…short of a takeoff" in routes, gaps and the write-up. | none |
| R4-5 | low | plausibility | — (site code; note for the owner) | If the owner wants the takeoff counted, the site's risk factor would lower the headline at the default setting. The factor is the weighted value over the middle of the smooth draws, and a long shot raises that middle (2.84 times) more than the best guess (2.25 times). The page's 1,000 draws also miss a 1-in-360 event. This is a property of src/engine/model.ts `riskNode` and the draw count, not of this model. | The simulations above. | Owner decision. Before any model counts a long shot below about 1 in 100, check that the risk factor can't turn a positive branch into a lower headline: for instance, anchor it on the best guess with each chance at its value, and draw rare single events with more draws or importance sampling. | none now |

## Routes

I didn't re-derive the list this round. The round-1 list and its statuses stand. The owner's question adds one route, the takeoff. I had sized it on my own before reading the note, using the same base rates and the model's per-member value. It agrees with the note's expected value to within rounding. Its status: sized and left out. That's right under I1, but its share and `pending` need fixing (R4-1).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| takeoff route (base rate) | https://researchonline.lse.ac.uk/id/eprint/11887 (accepted-version PDF) | verified | "two or more thousand" in the West; "lower tens of thousands" worldwide; "only a very few with any credibility claiming millions" (R4-3a) |
| takeoff route | https://en.wikipedia.org/wiki/Alcoholics_Anonymous | verified | "By 2018, AA had 2,087,840 members"; founded 1935; "spiritually inclined" (R4-3b) |
| takeoff route | https://en.wikipedia.org/wiki/Ethical_movement | verified | "fewer than 10,000 official members" (2014); founded 1876–77 |
| takeoff route | https://en.wikipedia.org/wiki/Sunday_Assembly | mismatch (minor) | about ninety cities ever, "70+ Cities" in 2017–18, 48 in December 2019 (R4-3c) |
| result (unchanged) | — | not re-checked | No value or source on the result's path changed |

## Drivers
These are unchanged from round 3: `$mobiliser_share`, `$missing_data_discount`, new_regulars_per_chapter_year, pledge_share and chapters_full_size, all judgments or shared sliders. The takeoff is beside the result.

If it were counted, its own drivers would be takeoff_given_success (0.1% to 2%) and takeoff_members (1 million to 20 million). Both are judgments, on base rates of new movements. The site's long-shot setting would matter more than either.
