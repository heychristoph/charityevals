# Proposal: one rule for land-use change in diet-change climate rows (and two related owner questions)

From the AI-first plant-based institutional menus idea model (`ai-plant-based-menus-charityevals`, audit rounds 1 and 2). Rules are frozen during the batch, so this is written here instead of in docs/normalization.md.

## 1. Land-use change in diet-change climate rows

**What.** Add an owner decision to docs/normalization.md section 5, and once decided a line under 2.9 (diet change):

```diff
 ## 5. Decisions for the owner
 ...
+12. **Land-use change in diet-change climate rows.** The shared US figure
+    (`@diet_effects.us_kg_co2e_per_kg_meat`) leaves out land-use change abroad; the Good Food
+    Institute model's Poore and Nemecek global means include it; the Brazilian school-meat figures
+    (`@diet_effects.bra_school_meat_luc_kg_co2_per_kg`, read by `ai-plant-based-menus-charityevals`)
+    count a quarter (0 to 0.8) of Persson et al.'s 66 t CO2 per t of Brazilian beef carcass as a
+    separate, CO2-only figure. Recommend: count land-use change as a separate shared figure per
+    origin, at a judged marginal share of the average attribution, with tonnes that skip the farm
+    methane and ammonia weights (the climate skeleton's fuel_share way); the US figure gains a
+    land-use companion for imported feed, and GFI's global means are split the same way.
```

**Why.** One consistent way: three diet models now treat the same physical effect three ways (none, all of the average, a judged marginal share), which matters most where beef is a large part of the meat: in the menus model the land-use tonnes are 27% of the tonnes avoided. The marginal share of clearing avoided by lower demand has no published estimate (commodity prices drive clearing in the Legal Amazon, Harding et al. 2021; pasture also expands with stable beef prices, Dávalos et al. 2014; cattle and clearing decoupled after 2004 along the BR-163, Gollnow and Lakes 2014), so it needs one site-wide judgment, not one per model.

## 2. The diet-change rule's wording on ACE's meal tabs (2.9), and a Brazilian meal fact (decision 3)

**What.** Correct 2.9's sentence:

```diff
-  canteen meal. ACE's 2025 meal estimates have only Brazil, US and global tabs, in a later SAD version 9× lower, so
-  only their ratio is used:
+  canteen meal. ACE's 2025 meal estimates have only Brazil, US and global tabs; ACE's Brazil meal, restated to
+  2024 SADs, is about 0.11 of the reference, mostly because it has little fish (the SAD version accounts for
+  about 1.2×), so only their ratio is used:
```

and decide under decision 3 whether a Brazilian (school) meal becomes its own shared fact, total and species split from one source on one SAD basis.

**Why.** `sads_per_meal_replaced`'s own note restates ACE's Brazil figure from 0.084 (2025 SADs) to 0.101 (2024 basis), so the version explains about 1.2× of the 9× gap; the rest is what the meals contain, mostly fish (ACE's global split behind `meal_sads_share_*` is 92% fish). Brazilian school menus buy no fish (Lacouth 2024, Paraíba state school menus: "Pescados 0%"); ACE's Brazil meal without fish or shrimp is about 0.07 of the shared total, while the shared chicken part (0.065 × 0.902 = 0.059) already matches ACE's Brazil poultry (0.044 × 1.336 = 0.059). The menus model keeps the shared total and split, as the template requires, and lists this in `gaps`; the animals are a few percent of its result either way. Raised by audit-r2 finding 7.

## 3. Methane share for a beef-heavy Brazilian mix

**What.** Decide whether `@diet_effects.methane_share` (0.45, 0.3 to 0.55) gets a Brazilian companion, or a wider range.

**Why.** Brazilian beef's farm emissions are about 92% methane (Cardoso et al. 2016, Table 10, scenario 2: 76.1 Mg CH4 in 2,077 Mg CO2e a herd), so a half-beef school-meat mix's farm tonnes are near 64% methane, outside the shared range: about +7% on the menus model's result (audit-r2 finding 3). Not changed in the model, since the shared figure is the rule.

## 4. Farm air pollution by origin

**What.** Decide whether `@diet_effects.air_pollution_weight` stays one weight per tonne of CO2e for every origin, or becomes a weight by origin: per kg of meat, or per non-enteric tonne (ammonia and manure, the particulate precursors), times an exposure factor for the population living near the farms.

**Why.** The shared weight is built from US farms, where about half of livestock tonnes are not enteric methane (about 52%). Brazilian beef's farm tonnes are about 92% enteric methane (Cardoso et al. 2016, Table 10, as in section 3), so a Brazilian meat mix's non-enteric part is about 26%, and its pastures are sparsely populated, so less of its ammonia reaches people. The AI diet-coach idea model (`ai-diet-coach-charityevals`, placed in Brazil, audit-r5 finding 3) reads the shared weight on Brazilian tonnes (land-use tonnes already kept off it), where farm air pollution is about two fifths of the result: at half the weight the result would be about 21% lower (about 28% lower at the weight's low end). The same weight favours beef-on-pasture placements in that model's country comparison, without changing the ranking (with Brazil's weight halved and the US's kept, Brazil still scores about 1.5 times the US). Not changed in the model, since the shared figure is the rule; listed in its `gaps`.
