# Audit: rule cattle-lows, round 1

Verdict: **fix needed** (0 high, 1 medium, 5 lows).
Audited: HEAD 78c4c795 on claude/project-thread-wmjb2k; `git diff HEAD~2 HEAD` is the whole rule (scripts/_cattle-lows.py,
facts/sad_factors.json, facts/lives.json, assumptions/default.json, audits/versions.json 0.19.3, inventory/rule-changes/cattle-lows.md).
Rules: 0.19.3
Scope: the two lows it fixes (inventory/rule-changes/cattle-transport-audit-r2.md, the open note and findings 1 and 2), recomputed
independently from the stored facts (scratch script that reads only facts/*.json, not the rule's scripts); the milk facts against the source;
the five `animal_dalys_per_person_year_*` formulas; notes, explainers, docs and tests that describe either change; the veal overlap r2 named.

## Checks

1. **Finding 1, culled dairy cows out of the beef count: done as asked.** `beef_py` 0.037 → 0.0303 (FAOSTAT's 298,177,696 cattle
   slaughtered in 2023, OWID animals-slaughtered-for-meat, fetched; / 8.06 billion = 0.0370; less `dairy_py` 0.0067). Recomputed by hand
   from the stored facts: fish 199.52, birds 73.35, pigs and other mammals 5.976, cattle, sheep and goats 4.580 days (dairy cows 0.0067 ×
   348.63 = 2.336, beef animals 0.0303 × 34.187 = 1.036, sheep and goats 0.136 × 8.886 = 1.209), 283.4 raw; in 2024 units 95.077 a person-year,
   0.086829 a meal; shares 0.574046 / 0.357924 / 0.039779 / 0.028251; transport 0.4627 days. Stored: `sads_per_meal_replaced` 0.08683,
   shares 0.574 / 0.3579 / 0.03978 / 0.02825 (sum 0.99993), `lives.sads_per_person_year` 95.08, the note's "4.6 days", "transport 0.46",
   "95.1", "0.0868", explainer "about 283 days". All match, and match r2's prediction (0.08683; 0.5740 / 0.3579 / 0.03978 / 0.02825; 95.08).
   The fish share is stored as 0.574 (JSON drops the fourth figure's zero; harmless).
2. **Alternative-protein meal.** Recomputed: per-type factors seafood 1.8678, birds 1.2665, mammals 0.1622; ratio 0.59989 (0.56578–0.71928);
   pigs 0.5847 of mammals; shares 0.09341 / 0.73893 / 0.09804 / 0.06963. Stored 0.6 (0.566–0.719), 0.09341 / 0.7389 / 0.09804 / 0.06963,
   notes "1.87, 1.27, 0.162", "0.58 pigs". Match.
3. **Dairy part.** 2.336 / 4.580 = 0.50998; stored `meal_cattle_dairy_part` 0.51, note 0.5100 (0.486 before finding 1, as r2 said; the rule
   computes it after the beef fix, correctly). **Sheep and goats are in the rest**: the rest (1 − 0.51) is beef animals 1.036 + sheep and
   goats 1.209, and it is scaled by `bovine_supply_*`, which is beef and buffalo plus sheep and goat meat (items 2731 + 2732), so they are
   scaled by meat that includes their own. Correct as r2 specified; but inside the rest sheep and goats are 54% of the suffering and 20%
   of the world's tonnes, so the pooled ratio is beef's in practice (finding 4).
4. **Milk figures: verified to every digit.** OWID CSV (https://ourworldindata.org/grapher/per-capita-milk-consumption.csv?v=1&csvType=full&useColumnShortNames=true),
   column `milk__excluding_butter__00002848__food_available_for_consumption__0645pc__kilograms_per_year_per_capita`, 2023: Low-income
   30.954767, Lower-middle-income 77.821976, Upper-middle-income 63.242123, High-income 192.08466, World 87.994286. Stored 30.95 / 77.82 /
   63.24 / 192.1 / 87.99 (notes 30.955 … 87.994), item 2848, year 2023, unit kg a person a year: match. `bovine_supply_*` unchanged.
5. **Formulas.** All four group rows read `@sad_factors.meal_sads_share_cattle * (@sad_factors.meal_cattle_dairy_part * @lives.dairy_supply_<g> /
   @lives.dairy_supply_world + (1 - @sad_factors.meal_cattle_dairy_part) * @lives.bovine_supply_<g> / @lives.bovine_supply_world) /
   @aim_sads.cattle_2024 * if(...)`: parentheses right, each group reads its own two supplies, nothing else in the rows changed. The world row
   is untouched and stays consistent (both ratios are 1 there, so D + (1 − D) = 1). Effective cattle ratios, by hand: low-income 0.439 (was
   0.530), lower-middle 0.724 (0.557), upper-middle 0.919 (1.128), high-income 2.039 (1.889). A person-year in chicken days, both changes
   together: low-income 26.19 → 25.39 (−3.0%), lower-middle 51.63 → 52.57 (+1.8%), upper-middle 186.70 → 184.91 (−1.0%), high-income
   241.07 → 241.45 (+0.2%), world 133.31 → 132.97 (−0.3%). Explainers of the five rows now say "and, for dairy cows, milk".
6. **Model moves.** The record lists 656 models; one over 1% with a receipt (ai-consultation-engagement-charityevals, +13%, verified
   separately: audits/ai-consultation-engagement-charityevals/audit-r12.md). Decomposed there in a scratch copy: finding 1 alone −21.5%,
   finding 2 alone +34.8%, both +13.3%, as r2 predicted. community-health-worker-contraception-aim also moves +1.6% (an import without a
   receipt: the low-income lives-added channel, −3.0%, offsets less of its value); no receipt to re-stamp, direction right. Every other
   model moves under 0.3%.
7. **Veal and bobby calves inside the slaughter count (r2's note).** FAOSTAT's cattle head count includes calves: its EU-27 2023 figure,
   22.52 million (OWID, fetched), matches Eurostat's bovine total 21.92 million (apro_mt_pann, fetched), which holds 3.99 million calves
   (under 8 months) slaughtered; New Zealand's 4.64 million carries its bobby calves. These calves are in the dairy part already (3.5 calves
   sold a cow at the calf figure, 1.73 days, "an upper bound for those killed young") and again in the 0.0303 beef animals at 34.2 days.
   World calf slaughter is about 10 million (EU 4.0 million, New Zealand about 2, the US, Australia and others the rest; 6 to 20 million):
   0.00124 a person-year. Taking them out: the cattle share −0.9% (0.028251 → 0.027997), the meal −0.026%. An overlap the other way is as
   large: `dairy_py` 0.0067 is the dairy-cow lives behind the world's milk, buffalo milk and India's cows included, and those do not end in
   FAOSTAT's cattle slaughter (buffalo are item 947; cow slaughter is banned in most Indian states), so subtracting all of 0.0067 takes
   out more than the culled cows actually counted; at 20% of them, +0.00134 a person-year, the meal +0.028%. Net about zero. Finding 3.
8. **Stale text and tests.** Grep of facts/, docs/normalization.md, models/, writeups/, src/: no other place uses 0.037 for beef animals
   (the hits are crude death rates and unrelated figures). Places that still describe the old state: findings 1 and 2.
9. **Tests.** `npx vitest run src/engine/audit-receipts.test.ts src/engine/lives-added.test.ts`: 1 failed, 356 passed (finding 1).
   src/lib/exchange-rates.test.ts's ratio check still passes (0.08683 / 0.104 = 0.835, `toBeCloseTo(0.836, 2)`).

## Findings

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | structure | src/engine/lives-added.test.ts, "count every species of the person-year … scaled by the group's own meat" | The rule changed the five formulas but not the test that checks them by hand: it still scales the cattle share by `bovine_supply` alone, so it fails (low-income: expected 1.1696e-4, got 1.1418e-4, −2.4%, the milk split). The guard r2 relied on ("checks every group by hand") is red, and the rule record does not say so. | `npx vitest run src/engine/lives-added.test.ts`: "AssertionError: low_income: expected 0.00011417797233492888 to be close to 0.00011695255167066343" | In the test, give the cattle species its split ratio: `ratio = sp === "cattle" && g !== "world" ? D * fact("lives.dairy_supply_"+g) / fact("lives.dairy_supply_world") + (1 - D) * fact("lives.bovine_supply_"+g) / fact("lives.bovine_supply_world") : …` with `D = fact("sad_factors.meal_cattle_dairy_part")`; use the same ratio in the "cattle term is in it" line; add `expect(D).toBeCloseTo(0.51, 2)` and a check that the low-income cattle ratio (0.439) differs from its meat ratio (0.530); rename the test "…scaled by the group's own meat and, for dairy cows, milk". | None on results; the test passes again |
| 2 | low | presentation | docs/normalization.md 2.4 (lines 305–311) and 2.25 (line 1969); `lives.bovine_supply_*` notes; src/lib/exchange-rates.test.ts comment | The rules document still says what the site did before: 2.4 gives the shares 0.5732 / 0.3574 / 0.0397 / 0.0296, "0.0870 SADs a meal", person-year 95.2, the lives-added cattle share "scaled by the group's beef, buffalo, sheep and goat meat", and never says beef animals are the slaughter count less the culled dairy cows; 2.25 says "ACE's 2,820 suffering-adjusted days … scaled to the group's fish, poultry and pig meat" (stale since rule sads-v2). The five `bovine_supply_*` notes say "dairy cows included, by meat … dairy is not scaled separately", now false. The exchange-rates test comment says 0.0870. | grep above | 2.4: "…fish 0.5740, chickens 0.3579, pigs and other non-ruminant mammals 0.0398, and cattle, sheep and goats 0.0283 …, 0.0868 SADs a meal (`lives.sads_per_person_year` 95.1); beef animals are FAOSTAT's cattle slaughtered less the culled dairy cows, which are the dairy part (rule cattle-lows) … the lives-added rows read the cattle share too, its dairy cows' part (`sad_factors.meal_cattle_dairy_part`, 0.51) scaled by the group's milk over the world's (`lives.dairy_supply_*`, FAOSTAT item 2848) and the rest by its beef, buffalo, sheep and goat meat (`lives.bovine_supply_*`): a person-year of the world's average diet is 133 chicken days". 2.25: "Animals: a person-year of the world's average diet, 95.1 suffering-adjusted days (`lives.sads_per_person_year`), each species' share scaled to the group's fish, poultry, pig meat, ruminant meat and, for dairy cows, milk (FAO) …". `bovine_supply_*` notes: replace "Scales the meal's cattle, sheep and goat share …, dairy cows included, by meat …; dairy is not scaled separately" with "Scales the part of the meal's cattle, sheep and goat share that is not dairy cows (1 − sad_factors.meal_cattle_dairy_part) by meat; the dairy cows scale by milk (dairy_supply, rule cattle-lows)". Comment: 0.0868. | Text only |
| 3 | low | double-counting | `sads_per_meal_replaced` beef count (`beef_py` 0.0303) | Two smaller overlaps of the same kind, in opposite directions: veal and bobby calves slaughtered (about 10 million, 0.00124 a person-year) are in the dairy part and again among the beef animals at 34.2 days; and the 0.0067 subtracted includes dairy-cow lives that never enter FAOSTAT's cattle slaughter (buffalo, India's cows). | Check 7 (Eurostat 3.99 million EU calves 2023; FAOSTAT EU 22.52 million vs Eurostat 21.92 million bovine) | Say both in the meal note ("the head count also holds about 10 million calves slaughtered young, 6 to 20 million: EU 4.0 million, Eurostat 2023, and New Zealand's bobby calves, already in the dairy part; and the 0.0067 includes dairy lives, buffalo and India's cows, that end outside it; the two offset within 0.03% of the meal, so neither is taken out"); or, if taken out, `beef_py` 0.037 − 0.8 × 0.0067 − 0.00124 = 0.0304. | Meal −0.026% and +0.028%, net under 0.01%; cattle share ±0.9% |
| 4 | low | normalization | `lives.bovine_supply_*` in the five `animal_dalys_per_person_year_*` rows (the rest of the cattle term) | The rest of the cattle term pools two kinds of animal with very different suffering per kg, the same mistake the rule fixed for dairy: sheep and goats are 54% of the rest's suffering (1.209 of 2.245 days) but 20% of the world's beef, buffalo, sheep and goat meat (2.33 of 11.41 kg), so the pooled ratio follows beef. Low-income countries eat 1.15× the world's sheep and goat meat but 0.37× its beef. Milk (item 2848) likewise includes goat, sheep, buffalo and camel milk, a larger part of it in low-income countries. | Scratch: rest ratio by beef and by sheep and goat separately (weights 0.4615 / 0.5385, OWID items 2731, 2732 in the `bovine_supply` notes): low-income 0.530 → 0.789, lower-middle 0.557 → 0.681, upper-middle 1.128 → 1.178, high-income 1.889 → 1.403 | Split the rest in two: add `sad_factors.meal_cattle_sheep_part` (sheep and goats' part of the cattle share, 1.209 / 4.580 = 0.264) and `lives.beef_supply_<g>` / `lives.sheep_goat_supply_<g>` (the figures already in the `bovine_supply` notes: 3.376 / 2.671, 4.371 / 1.988, 9.965 / 2.907, 19.841 / 1.706, world 9.077 / 2.332), and read `dairy_part × milk ratio + sheep_part × sheep and goat ratio + (1 − dairy_part − sheep_part) × beef ratio`; update the test with it. | Lives-added channel: low-income +3.4%, lower-middle +0.8%, upper-middle +0.1%, high-income −0.7%; ai-consultation-engagement −5.609e-6 → −9.17e-6 (same sign, the cancelling net); other models under 0.1% |
| 5 | low | process | generated/usage.json, browser-facts.json, distributions.json, browser-models.json | Not regenerated: they lack `lives.dairy_supply_*` and `sad_factors.meal_cattle_dairy_part`; preflight flags usage.json and distributions.json as out of date. The site's browser would read the new formulas without the facts until they are. | `npx tsx scripts/preflight.ts ai-consultation-engagement-charityevals`; `grep -c dairy_supply generated/*.json` = 0 | Run `npx tsx scripts/summaries.ts` before merging, as the earlier rules' merges did. | None once regenerated |

No high. The recomputed meal, shares, person-year, alternative-protein figures and dairy part, the milk facts, and the formula split are
correct and do what r2's findings 1 and 2 asked; the rule record's before-and-after table matches the engine. Finding 1 (the test) is the
only open item that blocks a pass.

## Sources checked

| Row / component | URL | Status | Note |
|---|---|---|---|
| `lives.dairy_supply_*` (5 rows) | https://ourworldindata.org/grapher/per-capita-milk-consumption | verified | CSV, 2023, item 2848, every value to the stored digits |
| Cattle slaughtered 298.2 million (`beef_py` 0.037) | https://ourworldindata.org/grapher/animals-slaughtered-for-meat | verified | World 2023: 298,177,696; EU-27 22,523,000; New Zealand 4,635,418 |
| EU calves slaughtered 2023 (finding 3) | https://ec.europa.eu/eurostat/databrowser/view/apro_mt_pann/default/table | verified | API: calves (B1110) 3,985.53 thousand head, bovine (B1000) 21,922.42, adult cattle 16,486.38 |
| Beef and buffalo, sheep and goat meat by group (finding 4) | https://ourworldindata.org/grapher/per-capita-meat-type | not re-fetched | Values from the `bovine_supply` notes, verified to every digit in r2 |
