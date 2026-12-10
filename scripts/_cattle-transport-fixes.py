"""Rule cattle-transport-fixes (Dec 2026): the fixes from the audit of rule cattle-transport
(inventory/rule-changes/cattle-transport-audit-r1.md), applied as a follow-up rule by scripts/rule-change.ts.

1. The lives-added channel counts the person-year's cattle, sheep and goats: the five
   animal_dalys_per_person_year_* rows (assumptions/default.json) add the cattle term, scaled by the group's beef,
   buffalo, sheep and goat meat over the world's (lives.bovine_supply_*, FAOSTAT via Our World in Data).
2. The dairy cow's geometric middle with Ambitious Impact's figure is taken over her life, the level AIM publishes
   (sads_per_dairy_cow_life_2026); the cow-year is derived from it. The dairy serving and the meal follow.
3. Every new cattle and transport row's range is the 5th to 95th percentile of its components combined
   (scripts/_cattle-transport-facts.py, which this script runs to restate the rows); the dairy serving's range
   draws the cow's figures, her calves sold and the milk yield separately and combines them the same way.
4. The meal-mix parameters are ranged judgments with anchors (FAO GLEAM, EU TRACES via EFSA, USDA NASS, FAOSTAT);
   dairy-bred beef animals are valued at the feedlot figure without the dam's share, not the veal figure.
5. The four species shares of the meal are stored to four figures (the cattle share computed, not one minus).
6. Compassion in World Farming's live-export branch: the catch-all back to +10%, the route's share 0.002, 2.21's
   standard line for a cost no analysis gives, and one cut for the calf in le_evidence_adj, not two.
7. PETA's dairy-serving explainer names cattle.

  python3 scripts/_cattle-transport-fixes.py --facts   # once, before the rule: the lives.bovine_supply_* facts
  npx tsx scripts/rule-change.ts cattle-transport-fixes --apply scripts/_cattle-transport-fixes.py
Facts are re-serialised (they round-trip exactly); assumptions and models are edited by raw string replacement only.
"""
import importlib.util
import json
import sys
from pathlib import Path

import numpy as np

sys.dont_write_bytecode = True
root = Path(__file__).resolve().parent.parent
RULE = "rule cattle-transport-fixes, docs/normalization.md 2.4, 10 Dec 2026"
OLD_PREFIX = "Restated with cattle's own figures and live transport (rule cattle-transport, docs/normalization.md 2.4, 10 Dec 2026): "
NEW_PREFIX = ("Restated with cattle's own figures and live transport (rule cattle-transport, docs/normalization.md 2.4, 10 Dec 2026; "
              "corrected by rule cattle-transport-fixes the same day): ")
R = lambda x, n=4: float(f"{x:.{n}g}")
Q = ("low", "best", "high")


def load(path):
    p = root / path
    t = p.read_text()
    d = json.loads(t)
    assert json.dumps(d, indent=2, ensure_ascii=False) + "\n" == t, f"{path} does not round-trip"
    return p, d


def save(p, d):
    p.write_text(json.dumps(d, indent=2, ensure_ascii=False) + "\n")


def sub1(t, a, b):
    assert t.count(a) == 1, (a[:120], t.count(a))
    return t.replace(a, b)


# --- lives.bovine_supply_*: FAOSTAT Food Balance Sheets via Our World in Data, 2023 ---------------------------
OWID = "https://ourworldindata.org/grapher/per-capita-meat-type"
# kg per person a year, 2023 (beef and buffalo, sheep and goat), from OWID's CSV of the chart, retrieved 2026-12-10
BOVINE = {"low_income": (3.376119, 2.6710515), "lower_middle_income": (4.3712444, 1.9882263),
          "upper_middle_income": (9.965249, 2.9073052), "high_income": (19.841278, 1.7064888), "world": (9.077431, 2.3316343)}
GROUP_LABEL = {"low_income": "low-income countries", "lower_middle_income": "lower-middle-income countries",
               "upper_middle_income": "upper-middle-income countries", "high_income": "high-income countries", "world": "the world"}


def bovine_facts():
    p, d = load("facts/lives.json")
    rows = d["rows"]
    for g, (beef, small) in BOVINE.items():
        rid = f"bovine_supply_{g}"
        if any(r["id"] == rid for r in rows):
            continue
        i = next(n for n, r in enumerate(rows) if r["id"] == f"pig_supply_{g}")
        pig = rows[i]
        rows.insert(i + 1, {
            "id": rid, "domain": "positive", "section": pig["section"],
            "label": f"Beef, buffalo, sheep and goat meat available per person a year, {GROUP_LABEL[g]}",
            "unit": "kg / person / year", "format": "number", "value": R(beef + small), "kind": "observed",
            "source": {"title": "FAO Food Balance Sheets via Our World in Data: beef and buffalo meat plus sheep and goat meat, food available for consumption, kilograms per person per year, 2023",
                       "url": OWID, "retrieved": "2026-12-10",
                       "note": f"Beef and buffalo {beef:.3f} kg plus sheep and goat {small:.3f} kg (2023, FAOSTAT items 2731 and 2732, as Our World in Data's chart carries them). Scales the meal's cattle, sheep and goat share (sad_factors.meal_sads_share_cattle), dairy cows included, by meat as the pig and poultry rows scale theirs; dairy is not scaled separately. This vintage's 2023 pig figures sit up to 4% below the pig_supply rows retrieved on 2026-11-18, so the ratios are each taken within one vintage."},
            "explainer": "Scales the animals a person eats, and their suffering, from the world's average diet to this group's.",
        })
    save(p, d)
    print("lives.bovine_supply_*:", {g: R(a + b) for g, (a, b) in BOVINE.items()})


if "--facts" in sys.argv:
    bovine_facts()
    sys.exit(0)

# --- 1. The shared cattle and transport facts, restated (life-level blend, ranges as combined percentiles) ------
spec = importlib.util.spec_from_file_location("cattle_facts", root / "scripts/_cattle-transport-facts.py")
ctf = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ctf)
ctf.restate()

sf_path, sf = load("facts/sad_factors.json")
by = {r["id"]: r for r in sf["rows"]}
aim = {r["id"]: r["value"] for r in json.loads((root / "facts/aim_sads.json").read_text())["rows"]}
W = {k: (aim[k]["best"] if isinstance(aim[k], dict) else aim[k]) for k in ("fish_2024", "chicken_2024", "pig_2024", "cattle_2024")}
F = lambda rid: by[rid]["value"]

dairy_life, calf, veal = F("sads_per_dairy_cow_life_2026"), F("sads_per_dairy_calf_2026"), F("sads_per_veal_calf_2026")
feedlot, pasture = F("sads_per_beef_animal_feedlot_2026"), F("sads_per_beef_animal_pasture_2026")
T = {k: F(f"sads_transport_{k}_2026") for k in ("broiler", "pig_short", "pig_long", "cattle_short", "cattle_long",
                                                "cattle_sea_export", "sheep_short", "sheep_sea_export")}
assert dairy_life["best"] == 342.0, dairy_life

# --- 2. The meal-mix judgments, each with its anchor and range ---------------------------------------------------
J = {  # (low, best, high)
    "calvings": (3, 4.5, 6), "calves_sold": (2, 3.5, 5), "dairy_bred": (0.15, 0.25, 0.35), "feedlot": (0.2, 0.3, 0.45),
    "beef_short": (1.5, 2.5, 4), "beef_long": (0.08, 0.15, 0.3), "beef_sea": (0.008, 0.015, 0.025),
    "pig_long": (0.03, 0.08, 0.15), "sheep_short": (1, 1.5, 2.5), "sheep_sea": (0.004, 0.01, 0.02),
}
b = {k: v[1] for k, v in J.items()}
ANCHORS = (
    "The meal-mix judgments (rule cattle-transport-fixes), each a best guess with a range and its anchor: "
    "(a) calvings per dairy cow 4.5 (3 to 6): FAO GLEAM's herd parameters (Opio et al. 2013, Greenhouse gas emissions from ruminant supply chains, "
    "Table B2, https://www.fao.org/3/i3461e/i3461e.pdf) put the replacement rate of adult dairy cows at 10% (sub-Saharan Africa) to 35% (North America) "
    "and fertility at 72 to 84%, 2.2 to 7.2 calvings a cow, about 4 to 4.5 weighted by where the world's milking cows are (most in South Asia, Africa "
    "and Latin America); "
    "(b) calves sold per dairy cow 3.5 (2 to 5): her calvings less the one heifer kept to replace her; each counts the dairy calf figure (an upper "
    "bound for those killed young); "
    "(c) dairy-bred share of beef animals 25% (15 to 35%): GLEAM, 'of which 56 percent of beef was produced by the specialized beef sector and 44 percent "
    "by the dairy herd' (surplus calves and culled cows; the culled cows are the dairy part here, so about half of it); valued at the feedlot figure "
    f"without its dam's share ({1 - ctf.feedlot_dam_share:.0%} of it: its dam is a dairy cow, in the dairy part, and its first 8 weeks the dairy calf figure); "
    "(d) feedlot-finished share of beef-bred animals 30% (20 to 45%): US feedlots marketed 23.5 million fed cattle in 2025 (USDA NASS, Cattle on Feed, "
    "February 2026, https://esmis.nal.usda.gov/sites/default/release-files/795783/cofd0226.pdf), against 298 million cattle slaughtered worldwide in 2023 "
    "(FAOSTAT via Our World in Data, https://ourworldindata.org/grapher/animals-slaughtered-for-meat): the US alone is 8%; with Canada, Australia, "
    "Brazil's and Argentina's feedlots, China and Europe's housed finishing, a quarter to two fifths; "
    "(e) journeys per beef animal: 2.5 short (1.5 to 4), the US path from ranch to stocker or backgrounding to feedlot to slaughter (USDA ERS, Cattle & "
    "Beef sector at a glance: 'After being weaned, the calves may enter a stocker program ... before being placed in a feedlot'), fewer in pastoral systems; "
    "0.15 long (0.08 to 0.3), 'around 4.3 million cattle were transported between Member States per year in the period from 2019 to 2021' (EU TRACES, "
    "EFSA AHAW Panel 2022, Welfare of cattle during transport, https://doi.org/10.2903/j.efsa.2022.7442) against about 25 million slaughtered in the EU, "
    "with North America's long hauls; 0.015 by sea (0.008 to 0.025), 'the EU exports ~ 3 million cattle by sea' (same opinion) with Australia's and Brazil's "
    "trade, over 298 million slaughtered; "
    "(f) pigs: one journey to slaughter each, 8% of them long (3 to 15%; no world count by length found, our judgment), weaner and breeding-pig moves "
    "left out; "
    "(g) sheep and goats: 1.5 short journeys (1 to 2.5; 'around 3 million sheep were transported annually between member states', EFSA AHAW Panel 2022, "
    "Welfare of small ruminants during transport, https://doi.org/10.2903/j.efsa.2022.7404) and 0.01 by sea (0.004 to 0.02): 'the EU exports approximately "
    "3 million sheep and goats by sea' (same opinion) and Australia 1.26 million loaded in 2018 (Carnovale and Phillips 2020), with the Horn of Africa's "
    "trade to the Gulf, over 1,279 million sheep and goats slaughtered in 2023 (FAOSTAT via Our World in Data). "
    "Each moves the meal by under 1% across its range (the beef part is under 1% of the meal, transport about 0.2%)."
)

# --- 3. The replaced meal, as in rule cattle-transport with the fixes ----------------------------------------
V2 = {"broiler_fast": 5.2, "sow_hic": 103.7, "piglet_hic": 17.3, "sheep": 8.8, "wild_fish": 0.027, "battery_hen": 29.5, "cage_free_hen": 12.6}
wild_direct, reduction_share = 78.77, 0.56
wild_count = wild_direct / (1 - reduction_share) * 1.25
farmed_fish_count = 13.76 + 0.06
broilers_py, hens_py = 10.97, 0.65
pigs_py, dairy_py, beef_py, small_ruminants_py, other_mammals_py = 0.17, 0.0067, 0.037, 0.136, 0.26
hen_mix_days = 0.7 * V2["battery_hen"] + 0.3 * V2["cage_free_hen"]
pig_life_days = V2["piglet_hic"] + V2["sow_hic"] / 24
dairy_bred_value = feedlot["best"] * (1 - ctf.feedlot_dam_share)
k = "best"
dairy_cow_total = dairy_life[k] + b["calves_sold"] * calf[k] + (1 + b["calves_sold"]) * T["cattle_short"][k]
beef_trips = b["beef_short"] * T["cattle_short"][k] + b["beef_long"] * T["cattle_long"][k] + b["beef_sea"] * T["cattle_sea_export"][k]
beef_animal = ((1 - b["dairy_bred"]) * (b["feedlot"] * feedlot[k] + (1 - b["feedlot"]) * pasture[k]) + b["dairy_bred"] * dairy_bred_value + beef_trips)
pig_trips = (1 - b["pig_long"]) * T["pig_short"][k] + b["pig_long"] * T["pig_long"][k]
sheep_trips = b["sheep_short"] * T["sheep_short"][k] + b["sheep_sea"] * T["sheep_sea_export"][k]
sheep_animal = V2["sheep"] + sheep_trips
fish_days = wild_count * V2["wild_fish"] + farmed_fish_count * 14.0
bird_days = broilers_py * (V2["broiler_fast"] + T["broiler"][k]) + hens_py * hen_mix_days
pig_days = pigs_py * (pig_life_days + pig_trips) + other_mammals_py * V2["sheep"]
dairy_part, beef_part, sheep_part = dairy_py * dairy_cow_total, beef_py * beef_animal, small_ruminants_py * sheep_animal
cattle_days = dairy_part + beef_part + sheep_part
transport_days = (broilers_py * T["broiler"][k] + pigs_py * pig_trips + dairy_py * (1 + b["calves_sold"]) * T["cattle_short"][k]
                  + beef_py * beef_trips + small_ruminants_py * sheep_trips)
units = (fish_days * W["fish_2024"], bird_days * W["chicken_2024"], pig_days * W["pig_2024"], cattle_days * W["cattle_2024"])
person_year = sum(units)
share = [x / person_year for x in units]
meal = person_year / 1095
old_meal = F("sads_per_meal_replaced")["best"]
old_py = 95.03


def renote(row, txt):
    src = row["source"]
    note = src["note"]
    assert note.startswith(OLD_PREFIX), (row["id"], note[:80])
    i = note.find(" Before: ")
    src["note"] = NEW_PREFIX + txt + (note[i:] if i >= 0 else "")


m = by["sads_per_meal_replaced"]
meal_txt = (f"wild-caught fish {wild_count:.0f} a year x 0.027 days and farmed fish 13.82 x 14 days, as before; birds 10.97 broilers x (5.2 + "
            f"{T['broiler']['best']:.3f} for catching and the journey) and 0.65 hens x {hen_mix_days:.1f}; pigs 0.17 x ({pig_life_days:.1f} + {pig_trips:.3f} for "
            f"their journey) and other mammals 0.26 x 8.8; ruminants: dairy cows 0.0067 x {dairy_cow_total:.0f} (her life {dairy_life['best']:.0f}, "
            f"{b['calves_sold']} calves sold x {calf['best']:.2f}, journeys), beef animals 0.037 x {beef_animal:.1f} ({1 - b['dairy_bred']:.0%} beef-bred: "
            f"{b['feedlot']:.0%} feedlot {feedlot['best']:.1f}, {1 - b['feedlot']:.0%} pasture {pasture['best']:.1f}; {b['dairy_bred']:.0%} dairy-bred at the "
            f"feedlot figure without its dam's share, {dairy_bred_value:.1f}, their calfhood in the dairy part; {b['beef_short']} short, {b['beef_long']} long "
            f"and {b['beef_sea']} sea journeys), sheep and goats 0.136 x {sheep_animal:.2f} (8.8 plus journeys): {fish_days:.0f} + {bird_days:.0f} + "
            f"{pig_days:.1f} + {cattle_days:.1f} days (transport {transport_days:.2f} of them), {person_year:.1f} in 2024 units (each group's days x its "
            f"2024 weight; ruminants at the cattle weight 0.586453), {meal:.4f} a meal (0.08982 before rule cattle-transport). Range 0.05 to 0.15 for meal "
            f"composition, as before. " + ANCHORS)
m["value"] = {"low": 0.05, "best": R(meal), "high": 0.15}
renote(m, meal_txt)
ex = m["explainer"]
import re
ex2 = re.sub(r"is about \d+ days of disabling-pain equivalents: farmed fish about 193, broilers and hens about \d+, pigs and other mammals about \d+, cattle, sheep and goats about \d+",
             f"is about {fish_days + bird_days + pig_days + cattle_days:.0f} days of disabling-pain equivalents: farmed fish about 193, broilers and hens about "
             f"{bird_days:.0f}, pigs and other mammals about {pig_days:.0f}, cattle, sheep and goats about {cattle_days:.0f}", ex)
assert ex2 != ex
m["explainer"] = ex2

share_txt = (f"share of the rebuilt meal (sads_per_meal_replaced) in 2024 units, to four figures: fish {R(share[0]):.4g}, chickens {R(share[1]):.4g}, "
             f"pigs and other mammals {R(share[2]):.4g}, cattle, sheep and goats {R(share[3]):.4g}.")
for i, s in enumerate(("fish", "chicken", "pig", "cattle")):
    row = by[f"meal_sads_share_{s}"]
    row["value"] = R(share[i])
    renote(row, share_txt)
by["meal_sads_share_cattle"]["explainer"] = by["meal_sads_share_cattle"]["explainer"].replace(
    "One minus the other three shares, so the four add up to 1.", "Computed like the other three and stored to four figures; the four add up to 1.")
assert "four figures" in by["meal_sads_share_cattle"]["explainer"]

# --- alternative-protein meal, as rule cattle-transport (mammals' factor from pigs and ruminants together) ---------
cons = {"fish": 0.922 / 3.0, "chicken": 0.065 / 0.23, "mammal": 0.013 / 0.031}
fac = {"fish": share[0] / cons["fish"], "chicken": share[1] / cons["chicken"], "mammal": (share[2] + share[3]) / cons["mammal"]}
mix = {"fish": 0.03, "chicken": 0.35, "mammal": 0.62}
alt = sum(mix[s] * fac[s] for s in mix)
alt_low = 0.01 * fac["fish"] + 0.35 * fac["chicken"] + 0.64 * fac["mammal"]
alt_high = 0.10 * fac["fish"] + 0.35 * fac["chicken"] + 0.55 * fac["mammal"]
pig_of_mammal = share[2] / (share[2] + share[3])
alt_share = {"fish": mix["fish"] * fac["fish"] / alt, "chicken": mix["chicken"] * fac["chicken"] / alt,
             "pig": mix["mammal"] * fac["mammal"] * pig_of_mammal / alt, "cattle": mix["mammal"] * fac["mammal"] * (1 - pig_of_mammal) / alt}
a = by["alt_protein_meal_vs_reference"]
a["value"] = {"low": R(alt_low, 3), "best": R(alt, 3), "high": R(alt_high, 3)}
renote(a, f"per-type suffering against the rebuilt reference meal: seafood {fac['fish']:.2f}, birds {fac['chicken']:.2f}, mammals {fac['mammal']:.3f} "
          f"(pigs and ruminants together over mammals' share of consumption, as before); product mix as before.")
for s in ("fish", "chicken", "pig", "cattle"):
    row = by[f"alt_protein_meal_sads_share_{s}"]
    row["value"] = R(alt_share[s])
    renote(row, f"from the restated alt_protein_meal_vs_reference, to four figures; the analogues' mammal part (62%) split between pigs and ruminants "
                f"as in the reference meal ({pig_of_mammal:.2f} pigs).")
by["alt_protein_meal_sads_share_cattle"]["explainer"] = by["alt_protein_meal_sads_share_cattle"]["explainer"].replace(
    "One minus the other three.", "Computed like the other three, to four figures.")
assert "four figures" in by["alt_protein_meal_sads_share_cattle"]["explainer"]

# --- the dairy serving: the cow's figures, her calves sold and the yield drawn separately, combined ------------------
kg_serving, yield_kg = 0.25, (2000, 2750, 9000)
gen = np.random.default_rng(ctf.SEED)
nd = ctf.N_DRAWS
life_d = ctf.draw(dairy_life["low"], dairy_life["best"], dairy_life["high"], gen.standard_normal(nd))
calf_d = ctf.draw(calf["low"], calf["best"], calf["high"], gen.standard_normal(nd))
trip_d = ctf.draw(T["cattle_short"]["low"], T["cattle_short"]["best"], T["cattle_short"]["high"], gen.standard_normal(nd))
sold_d = ctf.draw(*J["calves_sold"], gen.standard_normal(nd))
yield_d = ctf.draw(*yield_kg, gen.standard_normal(nd))
serving_d = (life_d + sold_d * calf_d + (1 + sold_d) * trip_d) / (b["calvings"] * yield_d) * kg_serving * W["cattle_2024"]
serving_best = dairy_cow_total / (b["calvings"] * yield_kg[1]) * kg_serving * W["cattle_2024"]
s_lo, s_hi = ctf.p5_p95(serving_d)
old_serving = F("sads_per_dairy_meal_replaced")["best"]
d = by["sads_per_dairy_meal_replaced"]
d["value"] = {"low": R(s_lo), "best": R(serving_best), "high": R(s_hi)}
renote(d, f"a dairy cow's life {dairy_life['best']:.0f} days (sads_per_dairy_cow_life_2026: the geometric middle of our itemised life and Ambitious "
          f"Impact's 852.9), her {b['calves_sold']} calves sold (2 to 5) at {calf['best']:.2f} each (sads_per_dairy_calf_2026) and her and their journeys "
          f"({T['cattle_short']['best']:.3f} each): {dairy_cow_total:.0f} days over {b['calvings']} lactations of 2,750 kg, "
          f"{serving_best / W['cattle_2024']:.4f} days a 0.25 kg serving, x the 2024 cattle weight 0.586453. Range: the 5th and 95th percentiles of the cow's "
          f"life, the calf figure, the journey and the calves sold, each drawn between its own low and high, and the yield drawn separately (2,750 kg a "
          f"lactation, from 2,000 in low-yield herds to 9,000 in high-yield ones, as its 5th and 95th), 200,000 draws (scripts/_cattle-transport-fixes.py). "
          f"Calvings and calves sold: see sads_per_meal_replaced's note, (a) and (b).")
d["explainer"] = (f"Suffering averted per serving of dairy (about 0.25 kg of milk) replaced: a dairy cow's life on the farm is about {dairy_life['best']:.0f} days "
                  f"of disabling-pain equivalents (sads_per_dairy_cow_life_2026: lameness, heat stress and confinement the largest parts of our itemised "
                  f"build, in the geometric middle with Ambitious Impact's 852.9), her {b['calves_sold']} calves sold over her life add their first weeks "
                  f"({calf['best']:.1f} days each: disbudding, hunger on restricted milk, separation, individual pens) and their journeys a little, about "
                  f"{dairy_cow_total:.0f} days over {b['calvings']} lactations of 2,750 kg (world average), stored at Ambitious Impact's 2024 cattle weight. "
                  f"Range {R(s_lo, 2)} to {R(s_hi, 2)}: the cow's figures and the milk yield (2,000 to 9,000 kg a lactation) drawn separately. Her slaughter "
                  f"is in the slaughter rows, not here. Until rule cattle-transport (10 December 2026) it was Ambitious Impact's 852.9 days at the pig weight "
                  f"(0.0109); before rule sads-v2, a judgment anchored on a crated sow (0.002).")
save(sf_path, sf)

# --- lives: the person-year ----------------------------------------------------------------------------------
lv_path, lv = load("facts/lives.json")
lby = {r["id"]: r for r in lv["rows"]}
assert all(f"bovine_supply_{g}" in lby for g in BOVINE), "run with --facts first"
py = lby["sads_per_person_year"]
py["value"] = R(person_year)
renote(py, f"the rebuilt person-year (see sad_factors.sads_per_meal_replaced): fish {units[0]:.1f}, birds {units[1]:.1f}, pigs and other mammals "
           f"{units[2]:.1f}, cattle, sheep and goats {units[3]:.1f} in 2024 units.")
save(lv_path, lv)

# --- assumptions: the lives-added rows count the person-year's cattle -------------------------------------------
ap = root / "assumptions/default.json"
t = ap.read_text()
PIG_IF = "@aim_sads.pig_2024 * if($rp_species_weights, @welfare_ranges.pig_vs_chicken, @aim_sads.pig_2024 / @aim_sads.chicken_2024))"
CATTLE_IF = "@aim_sads.cattle_2024 * if($rp_species_weights, @welfare_ranges.cattle_vs_chicken, @aim_sads.cattle_2024 / @aim_sads.chicken_2024))"
for g in ("low_income", "lower_middle_income", "upper_middle_income", "high_income"):
    old = f"@sad_factors.meal_sads_share_pig * @lives.pig_supply_{g} / @lives.pig_supply_world / {PIG_IF}"
    t = sub1(t, old, old[:-1] + f" + @sad_factors.meal_sads_share_cattle * @lives.bovine_supply_{g} / @lives.bovine_supply_world / {CATTLE_IF}")
old = f"@sad_factors.meal_sads_share_pig / {PIG_IF}"
t = sub1(t, old, old[:-1] + f" + @sad_factors.meal_sads_share_cattle / {CATTLE_IF}")
EXPL = "scaled to this group's fish, poultry and pig meat (FAO)"
assert t.count(EXPL) == 5, t.count(EXPL)
t = t.replace(EXPL, "scaled to this group's fish, poultry, pig meat and beef, buffalo, sheep and goat meat (FAO)")
ap.write_text(t)
json.loads(t)

# --- Compassion in World Farming, other campaigns: the live-export branch's fixes ----------------------------------
p = root / "models/animal-welfare/compassion-in-world-farming-charityevals-other.json"
t = p.read_text()
t = sub1(t, "fish not caught for an octopus farm's feed (small: forage fisheries are under quotas, so extra demand mostly moves fishmeal between uses): +10%.",
         "fish not caught for an octopus farm's feed (small: forage fisheries are under quotas, so extra demand mostly moves fishmeal between uses): +12%.")
t = sub1(t, "+8%, from −5% to +28%. A side effect, weighed by the shared slider.", "+10%, from −5% to +30%. A side effect, weighed by the shared slider.")
t = sub1(t, '"value": {\n        "low": -0.05,\n        "best": 0.08,\n        "high": 0.28\n      },\n      "kind": "judgment",\n      "explainer": "Our judgment, signed shares of the modelled animal result. Good not modelled: the rest',
         '"value": {\n        "low": -0.05,\n        "best": 0.1,\n        "high": 0.3\n      },\n      "kind": "judgment",\n      "explainer": "Our judgment, signed shares of the modelled animal result. Good not modelled: the rest')
t = sub1(t, '"note": "In the signed catch-all (+8% net); Stena Line\'s end of calf shipments is modelled (live-export branch)."',
         '"note": "In the signed catch-all (+10% net, kept: the live-export branch is about 0.25% of the result); Stena Line\'s end of calf shipments is modelled (live-export branch)."')
t = sub1(t, "are in unmodelled_benefits_adj (+10%) with the smaller gain", "are in unmodelled_benefits_adj (+12%) with the smaller gain")
t = sub1(t, '"outcome": "calves\' journey suffering averted",\n      "sign": "good",\n      "share": 0.01,',
         '"outcome": "calves\' journey suffering averted",\n      "sign": "good",\n      "share": 0.002,')
t = sub1(t, '"explainer": "No compliance cost (docs/normalization.md 2.21): a ferry operator\'s choice of cargo is a company\'s voluntary decision, like the corporate fish policies; the lower calf prices Irish farmers get are a market move the site leaves out in every model alike."',
         '"explainer": "No analysis gives a cost (docs/normalization.md 2.21): the change\'s resource cost is the export premium Irish farmers lose on the calves kept at home, raised or killed there, and no study prices it for this route; a ferry operator\'s choice is a company\'s, and \\"voluntary\\" names only who pays."')
t = sub1(t, '"value": {\n        "low": 0.5,\n        "best": 0.7,\n        "high": 0.9\n      },\n      "kind": "judgment",\n      "explainer": "Our judgment: the calf count is a campaigner\'s, and the per-journey figure is built for grown cattle. 70%, from 50% to 90%."',
         '"value": {\n        "low": 0.6,\n        "best": 0.85,\n        "high": 1\n      },\n      "kind": "judgment",\n      "explainer": "Our judgment: the calf count is a campaigner\'s, not an official one (its own range is in le_calves_route). A calf\'s journey against grown cattle\'s is le_calf_journey_multiple, not cut again here. 85%, from 60% to 100%."')
p.write_text(t)
json.loads(t)

# --- PETA vegan outreach: the dairy serving's explainer names cattle --------------------------------------------
p = root / "models/animal-welfare/peta-charityevals-vegan-outreach.json"
t = p.read_text()
t = sub1(t, '"explainer": "The site\'s one figure for a dairy serving (about 250 ml of milk, a latte\'s worth), our judgment in 2024 SADs counted as pigs and other mammals."',
         '"explainer": "The site\'s one figure for a dairy serving (about 250 ml of milk, a latte\'s worth): a dairy cow\'s life, her calves sold and their journeys over her milk (sad_factors.sads_per_dairy_meal_replaced), stored at the 2024 cattle weight and counted as cattle."')
p.write_text(t)
json.loads(t)

print(json.dumps({"meal": [old_meal, R(meal)], "person_year": [old_py, R(person_year)], "share": [R(x) for x in share],
                  "cattle_days": cattle_days, "dairy_part": dairy_part, "beef_part": beef_part, "sheep_part": sheep_part, "transport": transport_days,
                  "beef_animal": beef_animal, "dairy_cow_total": dairy_cow_total, "alt": [alt_low, alt, alt_high], "alt_share": {s: R(v) for s, v in alt_share.items()},
                  "serving": [old_serving, R(s_lo), R(serving_best), R(s_hi)], "dairy_bred_value": dairy_bred_value}, indent=1))
