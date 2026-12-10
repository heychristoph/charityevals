"""Rule cattle-transport (Dec 2026): cattle get their own suffering figures and welfare range, and live transport
is counted, in the replaced meal, the dairy serving and every model that counted cattle as pigs.

The facts behind it (sads_per_dairy_cow_life_2026, sads_per_beef_animal_*_2026, sads_per_dairy_calf_2026,
sads_per_veal_calf_2026, sads_transport_*_2026, aim_sads.cattle_2024) were built and committed first by
scripts/_cattle-transport-facts.py. This script is the rule (run by scripts/rule-change.ts):

1. The replaced meal (sad_factors.sads_per_meal_replaced) is rebuilt as in rule sads-v2, with cattle on the new
   figures instead of Ambitious Impact's (dairy cow 852.9 days, beef cow 76.5), dairy calves counted, and every
   farmed land animal's journeys added (transport facts). Ruminants (cattle, sheep, goats) get their own share
   (meal_sads_share_cattle, stored at the 2024 cattle weight); pigs and other mammals keep meal_sads_share_pig.
   The alternative-protein meal splits its mammal part the same way.
2. The dairy serving (sads_per_dairy_meal_replaced) is restated on the new dairy cow life, her non-replacement
   calves and her and their journeys, stored at the 2024 cattle weight (it was on the pig's).
3. welfare_ranges.cattle_vs_chicken: cattle's own judgment (the pig's Rethink Priorities range times Ambitious
   Impact's cattle-to-pig sentience ratio), no longer the pig's figure as is.
4. Models: every model that counted cattle in its pig row (meal shares, dairy servings) gets sads_cattle and
   ced_cattle (the standard species step at the 2024 cattle weight), adds them to its total and declares the
   species. Compassion in World Farming's other-campaigns model gets a live-export branch (Stena Line's end of
   calf shipments from Ireland to France) on the transport facts, and its catch-all shrinks by that part.
5. assumptions: the meal's chicken days per SAD (meal_ced_per_sad) adds the cattle share; src/engine/templates.ts
   lists the new facts' SAD version.

Facts are re-serialised (they round-trip exactly); models, welfare_ranges.json and templates.ts are edited by raw
string replacement only.
"""
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parent.parent
RULE = "rule cattle-transport, docs/normalization.md 2.4, 10 Dec 2026"
R = lambda x, n=4: float(f"{x:.{n}g}")


def rng(low, best, high, n=4):
    return {"low": R(low, n), "best": R(best, n), "high": R(high, n)}


def load(path):
    p = root / path
    t = p.read_text()
    d = json.loads(t)
    assert json.dumps(d, indent=2, ensure_ascii=False) + "\n" == t, f"{path} does not round-trip"
    return p, d


sf_path, sf = load("facts/sad_factors.json")
by = {r["id"]: r for r in sf["rows"]}
aim = {r["id"]: r["value"] for r in json.loads((root / "facts/aim_sads.json").read_text())["rows"]}
W = {k: (aim[k]["best"] if isinstance(aim[k], dict) else aim[k]) for k in ("fish_2024", "chicken_2024", "pig_2024", "cattle_2024")}
F = lambda rid: by[rid]["value"]

dairy_life, calf, veal = F("sads_per_dairy_cow_life_2026"), F("sads_per_dairy_calf_2026"), F("sads_per_veal_calf_2026")
feedlot, pasture = F("sads_per_beef_animal_feedlot_2026"), F("sads_per_beef_animal_pasture_2026")
T = {k: F(f"sads_transport_{k}_2026") for k in ("broiler", "pig_short", "pig_long", "cattle_short", "cattle_long",
                                                "cattle_sea_export", "sheep_short", "sheep_sea_export")}
Q = ("low", "best", "high")

# --- the replaced meal, as in rule sads-v2 (scripts/_sads-v2.py in its commit), cattle and transport new ----
V2 = {"broiler_fast": 5.2, "sow_hic": 103.7, "piglet_hic": 17.3, "sheep": 8.8, "wild_fish": 0.027,
      "battery_hen": 29.5, "cage_free_hen": 12.6}
wild_direct, reduction_share = 78.77, 0.56
wild_count = {k: wild_direct / (1 - reduction_share) * (1 + u) for k, u in {"low": 0.10, "best": 0.25, "high": 0.50}.items()}
wild_count["low"] = wild_direct * 1.6 * 1.1
farmed_fish_count = 13.76 + 0.06
farmed_fish_days = {"low": 10.0, "best": 14.0, "high": 25.0}
broilers_py, hens_py = 10.97, 0.65
pigs_py, dairy_py, beef_py, small_ruminants_py, other_mammals_py = 0.17, 0.0067, 0.037, 0.136, 0.26
hen_mix_days = 0.7 * V2["battery_hen"] + 0.3 * V2["cage_free_hen"]
pig_life_days = V2["piglet_hic"] + V2["sow_hic"] / 24

# Per dairy cow's life: 4.5 calvings, one heifer kept to replace her, 3.5 calves sold (veal, beef or killed
# young): each counts the dairy-calf figure; journeys: the cow once to slaughter, each sold calf once.
CALVES_SOLD = 3.5
FEEDLOT_SHARE, DAIRY_BRED_BEEF = 0.35, 0.10  # world beef: feedlot-finished share; dairy-bred share (calfhood in dairy)
JOURNEYS = {"pig_short": 0.92, "pig_long": 0.08, "beef_short": 2.5, "beef_long": 0.15, "beef_sea": 0.012,
            "sheep_short": 1.5, "sheep_sea": 0.02}


def dairy_cow_total(k):
    return dairy_life[k] + CALVES_SOLD * calf[k] + (1 + CALVES_SOLD) * T["cattle_short"][k]


def beef_animal(k):
    life = (1 - DAIRY_BRED_BEEF) * (FEEDLOT_SHARE * feedlot[k] + (1 - FEEDLOT_SHARE) * pasture[k]) + DAIRY_BRED_BEEF * veal[k]
    trips = JOURNEYS["beef_short"] * T["cattle_short"][k] + JOURNEYS["beef_long"] * T["cattle_long"][k] + JOURNEYS["beef_sea"] * T["cattle_sea_export"][k]
    return life + trips


def sheep_animal(k):
    return V2["sheep"] + JOURNEYS["sheep_short"] * T["sheep_short"][k] + JOURNEYS["sheep_sea"] * T["sheep_sea_export"][k]


k = "best"
fish_days = {q: wild_count[q] * V2["wild_fish"] + farmed_fish_count * farmed_fish_days[q] for q in Q}
bird_days = broilers_py * (V2["broiler_fast"] + T["broiler"][k]) + hens_py * hen_mix_days
pig_days = pigs_py * (pig_life_days + JOURNEYS["pig_short"] * T["pig_short"][k] + JOURNEYS["pig_long"] * T["pig_long"][k]) + other_mammals_py * V2["sheep"]
dairy_part, beef_part, sheep_part = dairy_py * dairy_cow_total(k), beef_py * beef_animal(k), small_ruminants_py * sheep_animal(k)
cattle_days = dairy_part + beef_part + sheep_part
transport_days = (broilers_py * T["broiler"][k] + pigs_py * (JOURNEYS["pig_short"] * T["pig_short"][k] + JOURNEYS["pig_long"] * T["pig_long"][k])
                  + dairy_py * (1 + CALVES_SOLD) * T["cattle_short"][k]
                  + beef_py * (JOURNEYS["beef_short"] * T["cattle_short"][k] + JOURNEYS["beef_long"] * T["cattle_long"][k] + JOURNEYS["beef_sea"] * T["cattle_sea_export"][k])
                  + small_ruminants_py * (JOURNEYS["sheep_short"] * T["sheep_short"][k] + JOURNEYS["sheep_sea"] * T["sheep_sea_export"][k]))
units = {q: (fish_days[q] * W["fish_2024"], bird_days * W["chicken_2024"], pig_days * W["pig_2024"], cattle_days * W["cattle_2024"]) for q in Q}
person_year = {q: sum(v) for q, v in units.items()}
share = [x / person_year["best"] for x in units["best"]]
meal = {q: v / 1095 for q, v in person_year.items()}
old_meal = F("sads_per_meal_replaced")["best"]

# --- alternative-protein meal: as sads-v2, mammals' factor from pigs and ruminants together, their part split ---
cons = {"fish": 0.922 / 3.0, "chicken": 0.065 / 0.23, "mammal": 0.013 / 0.031}
fac = {"fish": share[0] / cons["fish"], "chicken": share[1] / cons["chicken"], "mammal": (share[2] + share[3]) / cons["mammal"]}
mix = {"fish": 0.03, "chicken": 0.35, "mammal": 0.62}
alt = sum(mix[s] * fac[s] for s in mix)
alt_low = 0.01 * fac["fish"] + 0.35 * fac["chicken"] + 0.64 * fac["mammal"]
alt_high = 0.10 * fac["fish"] + 0.35 * fac["chicken"] + 0.55 * fac["mammal"]
pig_of_mammal = share[2] / (share[2] + share[3])
alt_share = {"fish": mix["fish"] * fac["fish"] / alt, "chicken": mix["chicken"] * fac["chicken"] / alt,
             "pig": mix["mammal"] * fac["mammal"] * pig_of_mammal / alt, "cattle": mix["mammal"] * fac["mammal"] * (1 - pig_of_mammal) / alt}

# --- dairy serving: the cow's life, her sold calves and their journeys over her milk ------------------------
lactations, kg_serving = 4.5, 0.25
dairy_serving_days = {"low": dairy_cow_total("low") / (lactations * 9000) * kg_serving,
                      "best": dairy_cow_total("best") / (lactations * 2750) * kg_serving,
                      "high": dairy_cow_total("high") / (lactations * 2000) * kg_serving}
dairy_serving = {q: dairy_serving_days[q] * W["cattle_2024"] for q in Q}

# --- cattle's welfare range: the pig's, times AIM's cattle-to-pig sentience ratio (mean of its 2024 and 2025 tabs) ---
sent_ratio = (0.84701 / 0.9141304348 + 0.91 / 0.925) / 2
pig_wr = {"low": 0.01506, "best": 1.5512, "high": 3.1054}
cattle_wr = {"low": R(pig_wr["low"] * sent_ratio), "best": R(pig_wr["best"] * sent_ratio), "high": pig_wr["high"]}

NOTE = f"Restated with cattle's own figures and live transport ({RULE}): "


def restate(row, value, why, explain=None):
    row["value"] = value
    src = row.setdefault("source", {})
    src["note"] = NOTE + why + (" Before: " + src["note"] if src.get("note") else "")
    if explain:
        row["explainer"] = explain


def after(rows, anchor_id, new_row):
    i = next(n for n, r in enumerate(rows) if r["id"] == anchor_id)
    assert not any(r["id"] == new_row["id"] for r in rows)
    rows.insert(i + 1, new_row)


meal_txt = (f"wild-caught fish {wild_count['best']:.0f} a year x 0.027 days and farmed fish 13.82 x 14 days, as before; birds 10.97 broilers x (5.2 + "
            f"{T['broiler']['best']:.3f} for catching and the journey) and 0.65 hens x {hen_mix_days:.1f}; pigs 0.17 x ({pig_life_days:.1f} + their journeys) and other "
            f"mammals 0.26 x 8.8; ruminants: dairy cows 0.0067 x {dairy_cow_total('best'):.0f} (her life {dairy_life['best']:.0f}, 3.5 calves sold x {calf['best']:.2f}, "
            f"journeys), beef animals 0.037 x {beef_animal('best'):.1f} (90% beef-bred: 35% feedlot {feedlot['best']:.1f}, 65% pasture {pasture['best']:.1f}; 10% dairy-bred "
            f"at the veal figure {veal['best']:.2f}, their calfhood in the dairy part; 2.5 short, 0.15 long and 0.012 sea journeys), sheep and goats 0.136 x "
            f"{sheep_animal('best'):.2f} (8.8 plus journeys): {fish_days['best']:.0f} + {bird_days:.0f} + {pig_days:.1f} + {cattle_days:.1f} days (transport "
            f"{transport_days:.2f} of them), {person_year['best']:.1f} in 2024 units (each group's days x its 2024 weight; ruminants at the cattle weight "
            f"0.586453), {meal['best']:.4f} a meal (was {old_meal}).")

restate(by["sads_per_meal_replaced"], rng(0.05, meal["best"], 0.15),
        meal_txt + " Range 0.05 to 0.15 for meal composition, as before.",
        by["sads_per_meal_replaced"]["explainer"]
        .replace("A person-year of the average diet (ACE's 105 vertebrates) is about 288 days of disabling-pain equivalents: farmed fish about 193, broilers and hens about 73, mammals about 16 (dairy cows, pigs and their sows, beef cattle, sheep), wild-caught fish about 6",
                 f"A person-year of the average diet (ACE's 105 vertebrates) is about {fish_days['best'] + bird_days + pig_days + cattle_days:.0f} days of disabling-pain equivalents: farmed fish about 193, broilers and hens about {bird_days:.0f}, pigs and other mammals about {pig_days:.0f}, cattle, sheep and goats about {cattle_days:.0f} (on cattle's own figures, sad_factors.sads_per_dairy_cow_life_2026 and the beef ones), wild-caught fish about 6")
        .replace("the animals no longer bred, raised and caught for it,", "the animals no longer bred, raised, transported and caught for it,"))
assert "cattle, sheep and goats about" in by["sads_per_meal_replaced"]["explainer"], "meal explainer text not found"

share_txt = f"share of the rebuilt meal (sads_per_meal_replaced) in 2024 units: fish {share[0]:.3f}, chickens {share[1]:.3f}, pigs and other mammals {share[2]:.4f}, cattle, sheep and goats {share[3]:.4f}."
for i, s in enumerate(("fish", "chicken", "pig")):
    restate(by[f"meal_sads_share_{s}"], R(share[i], 3), share_txt)
by["meal_sads_share_pig"]["explainer"] = ("The share of a replaced meal's suffering-adjusted days that falls on pigs and other non-ruminant mammals (rabbits and others, "
                                          "counted as pigs). Cattle, sheep and goats have their own share (meal_sads_share_cattle) since rule cattle-transport; until then "
                                          "every mammal was counted as a pig. See the fish share for the source and caveats.")
by["meal_sads_share_pig"]["label"] = "Share of a replaced meal's suffering that falls on pigs and other non-ruminant mammals"
cattle_share_row = json.loads(json.dumps(by["meal_sads_share_pig"]))
cattle_share_row.update({
    "id": "meal_sads_share_cattle",
    "label": "Share of a replaced meal's suffering that falls on cattle, sheep and goats",
    "value": R(1 - R(share[0], 3) - R(share[1], 3) - R(share[2], 3), 3),
    "explainer": ("The share of a replaced meal's suffering-adjusted days that falls on cattle, sheep and goats (dairy cows and their calves, beef "
                  "animals, sheep and goats, with their journeys), stored at Ambitious Impact's 2024 cattle weight (aim_sads.cattle_2024), so a "
                  "model's ced_cattle row divides by it. One minus the other three shares, so the four add up to 1."),
})
cattle_share_row["source"] = {**cattle_share_row["source"], "note": NOTE + share_txt + " Stored as one minus the other three rounded shares."}
after(sf["rows"], "meal_sads_share_pig", cattle_share_row)

restate(by["alt_protein_meal_vs_reference"], rng(alt_low, alt, alt_high, 3),
        f"per-type suffering against the rebuilt reference meal: seafood {fac['fish']:.2f}, birds {fac['chicken']:.2f}, mammals {fac['mammal']:.3f} (pigs and ruminants "
        f"together over mammals' share of consumption, as before); product mix as before.")
for s in ("fish", "chicken", "pig"):
    restate(by[f"alt_protein_meal_sads_share_{s}"], R(alt_share[s], 3),
            f"from the restated alt_protein_meal_vs_reference; the mammal part split between pigs and ruminants as in the reference meal ({pig_of_mammal:.2f} pigs).")
by["alt_protein_meal_sads_share_pig"]["label"] = "Share of an alternative-protein meal's suffering that falls on pigs and other non-ruminant mammals"
by["alt_protein_meal_sads_share_pig"]["explainer"] = "Pigs' share (pork analogues and the pig part of mixed products); beef's is alt_protein_meal_sads_share_cattle."
alt_cattle = json.loads(json.dumps(by["alt_protein_meal_sads_share_pig"]))
alt_cattle.update({
    "id": "alt_protein_meal_sads_share_cattle",
    "label": "Share of an alternative-protein meal's suffering that falls on cattle, sheep and goats",
    "value": R(1 - R(alt_share["fish"], 3) - R(alt_share["chicken"], 3) - R(alt_share["pig"], 3), 3),
    "explainer": "Ruminants' share (beef analogues), stored at Ambitious Impact's 2024 cattle weight like the reference meal's cattle share. One minus the other three.",
})
alt_cattle["source"] = {**alt_cattle["source"], "note": NOTE + f"the analogues' mammal part (62%) split as the reference meal's mammals ({1 - pig_of_mammal:.2f} ruminants). One minus the other three rounded shares."}
after(sf["rows"], "alt_protein_meal_sads_share_pig", alt_cattle)

d = by["sads_per_dairy_meal_replaced"]
restate(d, rng(dairy_serving["low"], dairy_serving["best"], dairy_serving["high"]),
        f"a dairy cow's life {dairy_life['best']:.0f} days (sads_per_dairy_cow_life_2026), her 3.5 calves sold at {calf['best']:.2f} each (sads_per_dairy_calf_2026) and "
        f"her and their journeys ({T['cattle_short']['best']:.3f} each): {dairy_cow_total('best'):.0f} days over 4.5 lactations of 2,750 kg, {dairy_serving_days['best']:.4f} "
        f"days a 0.25 kg serving, x the 2024 cattle weight 0.586453 (it was on the pig's). Low end: the low figures over high-yield herds (9,000 kg a lactation); high end: "
        f"the high figures (Ambitious Impact's 852.9 for her life) over low-yield herds (2,000 kg).",
        f"Suffering averted per serving of dairy (about 0.25 kg of milk) replaced: a dairy cow's life on the farm is about {dairy_life['best']:.0f} days of disabling-pain "
        f"equivalents (sads_per_dairy_cow_life_2026: lameness, heat stress and confinement the largest parts), her 3.5 calves sold over her life add their first weeks "
        f"({calf['best']:.1f} days each: disbudding, hunger on restricted milk, separation, individual pens) and their journeys a little, about {dairy_cow_total('best'):.0f} "
        f"days over 4.5 lactations of 2,750 kg (world average), stored at Ambitious Impact's 2024 cattle weight. Range from the low figures in high-yield herds (9,000 kg) to "
        f"Ambitious Impact's own 852.9 days in low-yield herds. Her slaughter is in the slaughter rows, not here. Until rule cattle-transport (10 December 2026) it was "
        f"Ambitious Impact's 852.9 days at the pig weight (0.0109); before rule sads-v2, a judgment anchored on a crated sow (0.002).")
d["label"] = "SADs averted per dairy meal replaced by a plant-based or fermentation-made one"
sf_path.write_text(json.dumps(sf, indent=2, ensure_ascii=False) + "\n")

# --- lives: the person-year -----------------------------------------------------------------------------
lv_path, lv = load("facts/lives.json")
lby = {r["id"]: r for r in lv["rows"]}
restate(lby["sads_per_person_year"], R(person_year["best"]),
        f"the rebuilt person-year (see sad_factors.sads_per_meal_replaced): fish {units['best'][0]:.1f}, birds {units['best'][1]:.1f}, pigs and other mammals "
        f"{units['best'][2]:.1f}, cattle, sheep and goats {units['best'][3]:.1f} in 2024 units.")
lv_path.write_text(json.dumps(lv, indent=2, ensure_ascii=False) + "\n")

# --- aim_sads: cattle_2025's explainer named the pig stand-in --------------------------------------------
as_path, asd = load("facts/aim_sads.json")
for r in asd["rows"]:
    if r["id"] == "cattle_2025":
        old = "Rethink Priorities didn't estimate cattle, sheep or goats; our view puts the pig's weight in (welfare_ranges.cattle_vs_chicken)."
        assert old in r["explainer"]
        r["explainer"] = r["explainer"].replace(old, "Rethink Priorities didn't estimate cattle, sheep or goats; our view puts in our judgment for cattle (welfare_ranges.cattle_vs_chicken: the pig's range times Ambitious Impact's cattle-to-pig sentience ratio).")
as_path.write_text(json.dumps(asd, indent=2, ensure_ascii=False) + "\n")

# --- welfare range (raw edit) ------------------------------------------------------------------------------
wp = root / "facts/welfare_ranges.json"
t = wp.read_text()
i = t.index('"id": "cattle_vs_chicken"')
j = t.index('"explainer"', i)
j = t.index("\n", j)
old_block = t[i:j]
new_block = old_block
for a, b in [
    ('"label": "A cow\'s capacity to suffer, relative to a chicken (stand-in: pig)"', '"label": "A cow\'s capacity to suffer, relative to a chicken (judgment from the pig\'s)"'),
    ('"value": { "low": 0.01506, "best": 1.5512, "high": 3.1054 }', f'"value": {{ "low": {cattle_wr["low"]}, "best": {cattle_wr["best"]}, "high": {cattle_wr["high"]} }}'),
    ('"title": "Rethink Priorities, welfare range estimates (Fischer et al. 2023): pigs, used for cattle"', '"title": "Rethink Priorities, welfare range estimates (Fischer et al. 2023): pigs; Ambitious Impact, sentience estimates (2024 and 2025 SADs tabs): cattle and pigs"'),
    ('"retrieved": "2026-10-30"\n      },', '"retrieved": "2026-10-30",\n        "note": "' + f"Pig's range (0.515 of a person's, 0.005 to 1.031, over the chicken's 0.332) times Ambitious Impact's chance cattle are sentient over a pig's: 0.84701 / 0.91413 (2024 tabs, Sentience estimates G5/G4) and 0.91 / 0.925 (2025 tabs), mean {sent_ratio:.4f}. High end kept at the pig's 95th percentile: cattle's larger brains (about 3 billion cortical neurons against a pig's 2 billion, Herculano-Houzel's counts in Rethink Priorities' neuron-count model) would put them higher. {RULE}." + '"\n      },'),
]:
    assert a in new_block, a
    new_block = new_block.replace(a, b)
new_block = re.sub(r'"explainer": ".*"$',
                   '"explainer": "Rethink Priorities didn\'t estimate cattle. Our judgment: the pig\'s range (the closest farmed mammal they estimated) times Ambitious Impact\'s chance that cattle are sentient over a pig\'s (0.955, its 2024 and 2025 tabs), about 1.48 chickens, from 0.014 to 3.1 (the pig\'s high end kept: cattle have more cortical neurons). Until rule cattle-transport (10 December 2026) it was the pig\'s 1.55 as is."',
                   new_block)
assert new_block.count("explainer") == 1
wp.write_text(t.replace(old_block, new_block))

# --- assumptions: the meal's chicken days per SAD adds the cattle share ----------------------------------
ap = root / "assumptions/default.json"
t = ap.read_text()
old = "@sad_factors.meal_sads_share_pig / @aim_sads.pig_2024 * if($rp_species_weights, @welfare_ranges.pig_vs_chicken, @aim_sads.pig_2024 / @aim_sads.chicken_2024)\""
assert t.count(old) == 1
t = t.replace(old, old[:-1] + " + @sad_factors.meal_sads_share_cattle / @aim_sads.cattle_2024 * if($rp_species_weights, @welfare_ranges.cattle_vs_chicken, @aim_sads.cattle_2024 / @aim_sads.chicken_2024)\"")
ap.write_text(t)

# --- engine: the new facts' SAD version ---------------------------------------------------------------------
tp = root / "src/engine/templates.ts"
t = tp.read_text()
anchor = '  "sad_factors.sads_per_farmed_octopus_2026": "2026",\n'
assert t.count(anchor) == 1
new_ids = ["sads_per_dairy_cow_year_2026", "sads_per_dairy_cow_life_2026", "sads_per_dairy_calf_2026", "sads_per_veal_calf_2026",
           "sads_per_beef_animal_feedlot_2026", "sads_per_beef_animal_pasture_2026"] + [f"sads_transport_{k}_2026" for k in T]
t = t.replace(anchor, anchor + "".join(f'  "sad_factors.{x}": "2026",\n' for x in new_ids))
tp.write_text(t)

# --- waivers: GiveWell constants that share a new transport or veal figure's value by coincidence (INV-26) ------
wv = root / "src/engine/normalization-waivers.json"
t = wv.read_text()
inv26 = '  "INV-26": {\n'
assert t.count(inv26) == 1
waive = {
    "alima-malnutrition-treatment-combined under_5_mortality_rate_smart_surveys_2020_2022_niger_dakoro 2.49": "Coincidence: an under-5 death rate per 10,000 a day from SMART surveys, not a veal calf's suffering-adjusted days.",
    "dimagi-optionality-mother-baby-wellness post_neonatal_to_neonatal_scaling_factor_direct_delivery_gen 1.11": "Coincidence: GiveWell's post-neonatal to neonatal scaling factor, not a head of cattle's suffering-adjusted days on a live-export voyage.",
    "ird-global-breastfeeding-promotion-pilot-march-2024 postneonatal_to_neonatal_scaling_factor_trials 1.11": "Coincidence: GiveWell's post-neonatal to neonatal scaling factor, not a head of cattle's suffering-adjusted days on a live-export voyage.",
    "ird-global-breastfeeding-promotion-pilot-march-2024 postneonatal_to_neonatal_scaling_factor_best_guess 1.11": "Coincidence: GiveWell's post-neonatal to neonatal scaling factor, not a head of cattle's suffering-adjusted days on a live-export voyage.",
    "evidence-action-in-line-chlorination-india-2023 proportion_of_population_5_14_15 0.127": "Coincidence: a share of India's population by age, not a cattle journey's suffering-adjusted days.",
}
t = t.replace(inv26, inv26 + "".join(f"    {json.dumps(k)}: {json.dumps(v, ensure_ascii=False)},\n" for k, v in waive.items()))
wv.write_text(t)
json.loads(t)

# --- models ------------------------------------------------------------------------------------------------
SP, SC = "@sad_factors.meal_sads_share_pig", "@sad_factors.meal_sads_share_cattle"
AP, AC = "@sad_factors.alt_protein_meal_sads_share_pig", "@sad_factors.alt_protein_meal_sads_share_cattle"
CATTLE = "cattle, sheep and goats"


def generic(f):
    return f.replace(SP, SC).replace(AP, AC)


# path: (new pig formula or None to keep, cattle formula or None for generic, new pig label/explainer, cattle label, cattle explainer)
M = {}
for p in ["animal-welfare/ai-diet-coach-charityevals", "animal-welfare/ai-plant-based-menus-charityevals", "animal-welfare/align-ai-models-animal-welfare-charityevals",
          "animal-welfare/animal-clauses-ai-policy-charityevals", "animal-welfare/animal-equality-charityevals-diet-change",
          "animal-welfare/animal-equality-charityevals-other-programmes", "animal-welfare/compassion-in-world-farming-charityevals-other",
          "animal-welfare/dansk-vegetarisk-forening", "animal-welfare/good-food-fund", "animal-welfare/humane-society-of-the-united-states-charityevals-plant-based",
          "animal-welfare/lever-foundation-charityevals-plant-based", "animal-welfare/project-slingshot-charityevals", "animal-welfare/sociedade-vegetariana-brasileira",
          "grants/ace/albert-schweitzer-foundation-ace-2016", "grants/ace/humane-society-of-the-united-states-ace-2016",
          "grants/ace/proveg-deutschland-ace-2016", "grants/ace/vegan-outreach-ace-2016"]:
    M[p] = {}
M["animal-welfare/sinergia-animal"] = {
    "cattle": f"mr_sads * production_response * {SC} / cost_total * donor_cost_share * marginal_vs_past_average"}
for p, mm in [("animal-welfare/alt-protein-scale-up-funding-charityevals", "meat_sads_share"), ("animal-welfare/good-food-institute-charityevals", "meat_sads_share")]:
    M[p] = {"pig": (f"sads_per_donor_dollar * (meat_sads_share * {AP} + dairy_sads_share)", f"sads_per_donor_dollar * meat_sads_share * {AP}"),
            "cattle": f"sads_per_donor_dollar * (meat_sads_share * {AC} + dairy_sads_share)",
            "pig_explainer": "The meat and seafood meals' SADs times the shared share for pigs and other non-ruminant mammals.",
            "cattle_explainer": "The meat and seafood meals' SADs times the shared ruminant share, plus the dairy meals' SADs (stored at the 2024 cattle weight)."}
M["animal-welfare/supermarket-plant-protein-ratio-charityevals"] = {
    "pig": (f"sads_per_donor_dollar * (meat_sads_share * {SP} + dairy_sads_share)", f"sads_per_donor_dollar * meat_sads_share * {SP}"),
    "cattle": f"sads_per_donor_dollar * (meat_sads_share * {SC} + dairy_sads_share)",
    "pig_explainer": "The meat and seafood meals' SADs times the shared share for pigs and other non-ruminant mammals.",
    "cattle_explainer": "The meat and seafood meals' SADs times the shared ruminant share, plus the dairy servings' SADs (stored at the 2024 cattle weight)."}
for p in ["animal-welfare/free-vegan-food-charityevals"]:
    M[p] = {"pig": (f"sads_per_donor_dollar * (meat_sads_share * {SP} + 1 - meat_sads_share - egg_sads_share)", f"sads_per_donor_dollar * meat_sads_share * {SP}"),
            "cattle": f"sads_per_donor_dollar * (meat_sads_share * {SC} + 1 - meat_sads_share - egg_sads_share)",
            "pig_label": "SADs averted per dollar you give: pigs and other mammals", "pig_explainer": "The meat meals' share for pigs and other non-ruminant mammals.",
            "cattle_explainer": "The meat meals' ruminant share plus the dairy meals (dairy cows and their calves)."}
M["global-health/prosocial-movement-charityevals"] = {
    "pig": (f"diet_sads * (meat_sads_share * {SP} + 1 - meat_sads_share - egg_sads_share)", f"diet_sads * meat_sads_share * {SP}"),
    "cattle": f"diet_sads * (meat_sads_share * {SC} + 1 - meat_sads_share - egg_sads_share)",
    "pig_explainer": "The meat meals' share for pigs and other non-ruminant mammals.",
    "cattle_label": "Cattle, sheep and goats: SADs averted", "ced_label": "Cattle, sheep and goats: chicken-equivalent pain days",
    "cattle_explainer": "The meat meals' ruminant share and the dairy (dairy cows and their calves)."}
M["animal-welfare/mercy-for-animals-charityevals-plant-based"] = {
    "pig": (f"sads_per_donor_dollar * (meal_share_of_sads * {SP} + (1 - meal_share_of_sads))", f"sads_per_donor_dollar * meal_share_of_sads * {SP}"),
    "cattle": f"sads_per_donor_dollar * (meal_share_of_sads * {SC} + (1 - meal_share_of_sads))",
    "pig_label": "SADs averted per dollar you give: pigs and other mammals", "pig_explainer": "The meals' share for pigs and other non-ruminant mammals.",
    "cattle_explainer": "The meals' ruminant share plus the dairy servings (dairy cows and their calves; the shared dairy figure is stored at the 2024 cattle weight)."}
M["animal-welfare/peta-charityevals-vegan-outreach"] = {
    "pig": (f"sads_per_donor_dollar * mixed_meal_share * {SP} + sads_per_donor_dollar * (1 - mixed_meal_share)", f"sads_per_donor_dollar * mixed_meal_share * {SP}"),
    "cattle": f"sads_per_donor_dollar * mixed_meal_share * {SC} + sads_per_donor_dollar * (1 - mixed_meal_share)",
    "pig_label": "SADs averted per dollar you give: pigs and other mammals", "pig_explainer": "Mixed meals split by the site's species shares of a replaced meal: pigs and other non-ruminant mammals.",
    "cattle_explainer": "Mixed meals' ruminant share, and the dairy servings (cows and their calves) all here."}
M["animal-welfare/the-humane-league-charityevals-other-programmes"] = {
    "pig": (f"sads_per_donor_dollar * (def_sads_sows + apa_sads_mixed * {SP} + apa_sads_dairy) / branch_sads", f"sads_per_donor_dollar * (def_sads_sows + apa_sads_mixed * {SP}) / branch_sads"),
    "cattle": f"sads_per_donor_dollar * (apa_sads_mixed * {SC} + apa_sads_dairy) / branch_sads",
    "pig_explainer": "Sows under Proposition 12 and pigs' share of a replaced mixed meal (2024 SADs).",
    "cattle_explainer": "Ruminants' share of a replaced mixed meal and the dairy servings (2024 SADs, at the cattle weight)."}
M["animal-welfare/the-humane-league-charityevals-owa-grants"] = {
    "pig": (f"sads_per_donor_dollar * (apalocal_sads_mixed * {SP} + apalocal_sads_dairy + apadef_sads_sows) / branch_sads", f"sads_per_donor_dollar * (apalocal_sads_mixed * {SP} + apadef_sads_sows) / branch_sads"),
    "cattle": f"sads_per_donor_dollar * (apalocal_sads_mixed * {SC} + apalocal_sads_dairy) / branch_sads",
    "pig_explainer": "The share of the mixed meals replaced for pigs and other non-ruminant mammals, and the sows under Proposition 12.",
    "cattle_explainer": "The ruminant part of the mixed meals replaced and the dairy servings (2024 SADs, at the cattle weight)."}
M["grants/ambitious-impact/supermarket-plant-protein-ratio-aim"] = {
    "pig": ("sads_per_donor_dollar * (meat_fish_sads * meal_share_mammals + dairy_sads) / meal_sads_per_year", "sads_per_donor_dollar * meat_fish_sads * meal_share_pigs / meal_sads_per_year"),
    "cattle": "sads_per_donor_dollar * (meat_fish_sads * meal_share_ruminants + dairy_sads) / meal_sads_per_year",
    "pig_label": "SADs averted per dollar you give: pigs", "ced_pig_label": "Chicken-equivalent pain days averted per dollar you give: pigs",
    "pig_explainer": "The meat and fish meals' SADs times the pigs' share of Ambitious Impact's meat and fish SADs.",
    "cattle_explainer": "The meat and fish meals' SADs times beef cattle's and sheep's share of Ambitious Impact's meat and fish SADs, plus the dairy servings' SADs (the shared dairy figure, at the 2024 cattle weight)."}


def block_at(t, rid):
    """(start, end) of the row object with this id: from its '{' line to its closing '}'."""
    i = t.index(f'"id": "{rid}",')
    s = t.rindex("{", 0, i)
    line_start = t.rindex("\n", 0, s) + 1
    indent = t[line_start:s]
    e = t.index("\n" + indent + "}", i) + len(indent) + 2
    field_indent = len(t[t.rindex("\n", 0, i) + 1:i])
    return line_start, e, indent, field_indent - len(indent)


def dump_row(row, indent, unit):
    return "\n".join(indent + ln for ln in json.dumps(row, indent=unit, ensure_ascii=False).split("\n"))


def sub1(t, a, b):
    assert t.count(a) == 1, (a, t.count(a))
    return t.replace(a, b)


report = {}
for p, spec in M.items():
    path = root / "models" / f"{p}.json"
    t = path.read_text()
    model = json.loads(t)
    rows = {r["id"]: r for r in model["rows"]}
    pig = rows["sads_pig"]
    pig_formula = pig["formula"]
    if "pig" in spec:
        a, b = spec["pig"]
        assert pig_formula == a, (p, pig_formula)
        t = sub1(t, json.dumps(a), json.dumps(b))
    cattle_formula = spec.get("cattle") or generic(pig_formula)
    assert cattle_formula != pig_formula and ("cattle" in cattle_formula or "ruminants" in cattle_formula), p
    for key, field in (("pig_label", "label"), ("pig_explainer", "explainer")):
        if key in spec and pig.get(field):
            s0, e0, _, _ = block_at(t, "sads_pig")
            blk = t[s0:e0]
            olds = [o for o in (json.dumps(pig[field], ensure_ascii=False), json.dumps(pig[field])) if o in blk]
            assert olds, (p, field)
            t = t[:s0] + blk.replace(olds[0], json.dumps(spec[key], ensure_ascii=False), 1) + t[e0:]
    if "ced_pig_label" in spec:
        s0, e0, _, _ = block_at(t, "ced_pig")
        t = t[:s0] + t[s0:e0].replace(json.dumps(rows["ced_pig"]["label"]), json.dumps(spec["ced_pig_label"])) + t[e0:]
    ced_pig = rows["ced_pig"]
    sads_cattle = {k: v for k, v in pig.items()}
    sads_cattle["id"] = "sads_cattle"
    sads_cattle["label"] = spec.get("cattle_label", f"SADs averted per dollar you give: {CATTLE}")
    sads_cattle["formula"] = cattle_formula
    sads_cattle["explainer"] = spec.get("cattle_explainer", "The shared split of a replaced meal's SADs by species: cattle, sheep and goats (dairy cows and their calves, beef animals, with their journeys), stored at Ambitious Impact's 2024 cattle weight.")
    sads_cattle.pop("published", None)
    ced_cattle = {k: v for k, v in ced_pig.items()}
    ced_cattle["id"] = "ced_cattle"
    ced_cattle["label"] = spec.get("ced_label", f"Chicken-equivalent pain days averted per dollar you give: {CATTLE}")
    ced_cattle["formula"] = "sads_cattle / @aim_sads.cattle_2024 * if($rp_species_weights, @welfare_ranges.cattle_vs_chicken, @aim_sads.cattle_2024 / @aim_sads.chicken_2024)"
    ced_cattle["explainer"] = "Ambitious Impact's 2024 cattle weight (the one the shared meal and dairy figures are stored at) taken out and our cattle welfare range relative to a chicken (welfare_ranges.cattle_vs_chicken) put in. The standard species step (docs/normalization.md 2.4)."
    ced_cattle.pop("published", None)
    s0, e0, indent, unit = block_at(t, "ced_pig")
    t = t[:e0] + ",\n" + dump_row(sads_cattle, indent, unit) + ",\n" + dump_row(ced_cattle, indent, unit) + t[e0:]
    # totals: every sum naming ced_pig adds ced_cattle; route row lists too
    n_before = len(re.findall(r"ced_cattle", t))
    t = re.sub(r"(?:(?<=[+(] )|(?<=[({]))ced_pig(?!\w)(?! \+ ced_cattle\b)(?=\s*[+)}\"])|\bced_pig(?= \+ (?!ced_cattle\b))", "ced_pig + ced_cattle", t)
    t = re.sub(r'(\n(\s*)"ced_pig")(,?)(?=\n)', lambda m: f'{m.group(1)},\n{m.group(2)}"ced_cattle"{m.group(3)}', t)
    # species
    if model.get("output", {}).get("species"):
        oi = t.index('"output": {')
        si = t.index('"species": [', oi)
        ei = t.index("]", si)
        arr = t[si:ei]
        assert '"cattle"' not in arr
        last = arr.rstrip()
        m = re.search(r'\n(\s*)"[a-z]+"\s*$', arr)
        if m:
            t = t[:si] + arr.rstrip() + f',\n{m.group(1)}"cattle"' + arr[len(arr.rstrip()):] + t[ei:]
        else:
            t = t[:ei] + ', "cattle"' + t[ei:]
    report[p] = len(re.findall(r"ced_cattle", t)) - n_before
    path.write_text(t)
    json.loads(t)

# --- AIM supermarket import: split the sheet's mammal share into pigs and ruminants -------------------------
p = root / "models/grants/ambitious-impact/supermarket-plant-protein-ratio-aim.json"
t = p.read_text()
t = sub1(t, '"id": "meal_share_mammals",\n   "label": "Share of a meat or fish meal\'s SADs on cattle, sheep and pigs",\n   "section": "meals",\n   "formula": "(sads_total_beef_cows + sads_total_sheep + sads_total_pigs) / meat_fish_sads_sheet",\n   "format": "percent"\n  }',
         '"id": "meal_share_pigs",\n   "label": "Share of a meat or fish meal\'s SADs on pigs",\n   "section": "meals",\n   "formula": "sads_total_pigs / meat_fish_sads_sheet",\n   "format": "percent"\n  },\n  {\n   "id": "meal_share_ruminants",\n   "label": "Share of a meat or fish meal\'s SADs on beef cattle and sheep",\n   "section": "meals",\n   "formula": "(sads_total_beef_cows + sads_total_sheep) / meat_fish_sads_sheet",\n   "format": "percent"\n  }')
assert "meal_share_mammals" not in t
p.write_text(t)
json.loads(t)

# --- Compassion in World Farming, other campaigns: a live-export branch ------------------------------------
p = root / "models/animal-welfare/compassion-in-world-farming-charityevals-other.json"
t = p.read_text()
FP = {"title": "FOUR PAWS UK, Stena Line ends calf exports from Ireland to France (7 July 2025)",
      "url": "https://www.four-paws.org.uk/our-stories/campaign-successes/stena-line-ends-calf-exports", "retrieved": "2026-12-10"}
CIWF = {"title": "Compassion in World Farming International, Report and Financial Statements for the year ended 31 March 2026 (audited group accounts)",
        "url": "https://opencharities.uk/ew/1095050/files/2026-03-31-accounts.md", "page": "Advancing the fight to end live animal exports", "retrieved": "2026-12-10"}
le_rows = [
    {"id": "le_calves_route", "domain": "positive", "section": "reach", "label": "Live exports: unweaned calves a year shipped on the Rosslare–Cherbourg route Stena Line left",
     "format": "integer", "value": {"low": 150000, "best": 200000, "high": 260000}, "kind": "estimate",
     "source": {**FP, "quote": "In 2025 alone, the route transported more than 260,000 cattle, including over 200,000 unweaned calves."},
     "explainer": "A campaigner's count, not an official one: over 200,000 unweaned calves (260,000 cattle) on the route in 2025. 200,000, from 150,000 (the count overstated, or calves on other operators' sailings in it) to 260,000 (all its cattle).",
     "unit": "calves / year"},
    {"id": "le_share_not_displaced", "domain": "share", "section": "reach", "label": "Live exports: share of those calves that no longer make the journey, lasting",
     "format": "percent", "value": {"low": 0.03, "best": 0.15, "high": 0.4}, "kind": "judgment",
     "source": {"title": "Irish Farmers Journal, Blow to calf exports as Stena cuts livestock from Rosslare to Cherbourg route (10 March 2025)",
                "url": "https://www.farmersjournal.ie/blow-to-calf-exports-as-stena-cuts-livestock-from-rosslare-to-cherbourg-route-859563",
                "quote": "exporter space will almost be cut in half", "retrieved": "2026-12-10"},
     "explainer": "Our judgment: Stena's Horizon was the largest ferry licensed for calves, and exporters lost about half their space; Brittany Ferries took calves on the route from March 2025 and Irish Ferries carries them still, so most calves found other sailings. Brittany Ferries' own exit from 1 September 2026 (announced in August 2026, after the year) tightens it further. The calves that no longer go are raised or killed in Ireland. 15%, from 3% to 40%."},
    {"id": "le_calf_journey_multiple", "domain": "positive", "section": "effect", "label": "Live exports: an unweaned calf's export journey against the shared long cattle journey",
     "format": "multiple", "value": {"low": 1, "best": 1.5, "high": 3}, "kind": "judgment",
     "source": {"title": "FOUR PAWS UK, No harbour for cruelty: Brittany Ferries ends live animal transport (5 August 2026)",
                "url": "https://www.four-paws.org.uk/our-stories/blog-news/no-harbour-for-cruelty-brittany-ferries-ends-live-animal-transport",
                "quote": "calves, some just a few weeks old, on journeys that could last up to 50 hours", "retrieved": "2026-12-10"},
     "explainer": "Our judgment: the shared long journey (sads_transport_cattle_long_2026) is about 30 hours for grown cattle; a calf of a few weeks travels up to 50 hours by road and sea with one milk feed at a French control post, and young calves cope worse with hunger, cold and motion. 1.5 times, from 1 to 3."},
    {"id": "le_sads_per_calf", "section": "effect", "label": "Live exports: SADs averted per calf not exported (2026 SADs)", "format": "number",
     "formula": "le_calf_journey_multiple * (@sad_factors.sads_transport_cattle_long_2026 - @sad_factors.sads_transport_cattle_short_2026)",
     "explainer": "The export journey less the short journey a calf kept in Ireland still makes (to a mart, a farm or slaughter), from the shared transport figures (rule cattle-transport). Its life after the journey is left out: raised in Ireland or in a Dutch or Spanish veal or beef unit, it is about as long and as hard.",
     "unit": "SADs / calf"},
    {"id": "le_raw", "section": "effect", "label": "Live exports: SADs averted before adjustments", "format": "number",
     "formula": "le_calves_route * le_share_not_displaced * le_sads_per_calf * discounted_years_pledges",
     "explainer": "The calves a year no longer exported, times the journey spared, for the years a won company pledge counts (years_pledges: a ferry operator's decision is a company's, and lasts as one); already in effect, so no wait.",
     "unit": "SADs"},
    {"id": "le_evidence_adj", "domain": "share", "section": "adjustments", "label": "Live exports: validity of the reach and the change per animal", "format": "percent",
     "value": {"low": 0.5, "best": 0.7, "high": 0.9}, "kind": "judgment",
     "explainer": "Our judgment: the calf count is a campaigner's, and the per-journey figure is built for grown cattle. 70%, from 50% to 90%."},
    {"id": "le_counterfactual_adj", "domain": "share", "section": "adjustments", "label": "Live exports: share of the change that wouldn't have come without the campaigns", "format": "percent",
     "value": {"low": 0.2, "best": 0.5, "high": 0.8}, "kind": "judgment",
     "source": {**FP, "quote": "In July 2025, Stena Line confirmed it would withdraw from the route"},
     "explainer": "Our judgment: Stena had already moved its largest licensed vessel off the route in March 2025 (Irish Farmers Journal, 10 March 2025), so the route's economics played a part; the campaigners' pressure on the ferry companies is the other. 50%, from 20% to 80%."},
    {"id": "le_attribution_share_shared", "domain": "share", "section": "adjustments", "label": "Live exports: the charity's share of the credit, for its 2025/26 work", "format": "percent",
     "value": {"low": 0.1, "best": 0.25, "high": 0.4}, "kind": "judgment",
     "source": {**CIWF, "quote": "We achieved a major breakthrough with ferry operator Stena Line ending live animal exports on routes from Ireland to France"},
     "explainer": "Our judgment: the charity claims the breakthrough, with FOUR PAWS and Welfarm in its international campaign; FOUR PAWS UK led the public pressure on Stena, with Ethical Farming Ireland and the Norwegian Animal Protection Alliance. 25%, from 10% to 40%."},
    {"id": "le_attribution_share", "section": "adjustments", "label": "Live exports: share credited", "format": "percent", "formula": "le_attribution_share_shared * mobiliser_share",
     "explainer": "The share among those who did the same work, times the mobiliser's share for good done through the companies, governments or people who carry the change out (docs/normalization.md 2.24).", "credit": "win"},
    {"id": "le_implementation_adj", "section": "adjustments", "label": "Live exports: share carried out", "format": "percent", "formula": "1",
     "explainer": "1: the route closed in July 2025."},
    {"id": "le_missing_data_adj", "section": "adjustments", "label": "Live exports: missing-data step", "format": "percent", "formula": "$missing_data_discount",
     "explainer": "The shared missing-data step (docs/normalization.md 2.12): no one counted the calves that stopped going against what would have happened without the campaign."},
    {"id": "le_total_adj", "section": "adjustments", "label": "Live exports: all adjustments", "format": "small",
     "formula": "le_evidence_adj * le_counterfactual_adj * le_attribution_share * le_implementation_adj * le_missing_data_adj"},
    {"id": "le_outcome", "section": "outcome", "label": "Live exports: SADs averted (2026 SADs)", "format": "number", "formula": "le_raw * le_total_adj",
     "explainer": "No compliance cost (docs/normalization.md 2.21): a ferry operator's choice of cargo is a company's voluntary decision, like the corporate fish policies; the lower calf prices Irish farmers get are a market move the site leaves out in every model alike.",
     "unit": "SADs"},
]
s0, e0, indent, unit = block_at(t, "bb_compliance_uov")
t = t[:e0] + "".join(",\n" + dump_row(r, indent, unit) for r in le_rows) + t[e0:]
SUM = "fc_outcome + fu_outcome + fe_outcome + oc_outcome + dt_outcome + en_outcome + bb_outcome"
assert t.count(SUM) == 9, t.count(SUM)  # 8 rows and the new sads_cattle
t = t.replace(SUM, SUM + " + le_outcome")
t = sub1(t, '"formula": "fc_raw + fu_raw + fe_raw + oc_raw + dt_raw + en_raw + bb_raw"', '"formula": "fc_raw + fu_raw + fe_raw + oc_raw + dt_raw + en_raw + bb_raw + le_raw"')
cat26 = [
    {"id": "sads_cattle_2026", "section": "species", "label": "SADs averted per dollar you give: calves no longer exported (2026 SADs)", "format": "number",
     "formula": f"sads_per_donor_dollar / ({SUM} + le_outcome) * le_outcome",
     "explainer": "The live-export branch's share of the SADs, on the 2026 transport figures (no species weight in them)."},
    {"id": "ced_cattle_2026", "section": "species", "label": "Chicken pain days per dollar you give: calves no longer exported", "format": "number",
     "formula": "sads_cattle_2026 / @aim_sads.cattle_2026 * if($rp_species_weights, @welfare_ranges.cattle_vs_chicken, @aim_sads.cattle_2026 / @aim_sads.chicken_2024)",
     "explainer": "The standard species step on the 2026 figures (weight 1 out, our cattle welfare range in)."},
]
s0, e0, indent, unit = block_at(t, "ced_cattle")
t = t[:e0] + "".join(",\n" + dump_row(r, indent, unit) for r in cat26) + t[e0:]
t = t.replace("ced_pig + ced_cattle", "ced_pig + ced_cattle + ced_cattle_2026")
old_un = ("Good not modelled: the live-export campaign (the UK banned live exports for slaughter in 2024; the charity's awareness day spanned 21 countries) and investigations;")
new_un = ("Good not modelled: the rest of the live-export campaign (the awareness day across 21 countries, the call on Namibia, pressure on Brittany Ferries, which left the trade after the year; Stena Line's exit is the live-export branch; the UK's 2024 ban came before the year) and investigations;")
t = sub1(t, old_un, new_un)
t = sub1(t, "fish not caught for an octopus farm's feed (small: forage fisheries are under quotas, so extra demand mostly moves fishmeal between uses): +12%.",
         "fish not caught for an octopus farm's feed (small: forage fisheries are under quotas, so extra demand mostly moves fishmeal between uses): +10%.")
t = sub1(t, "+10%, from −5% to +30%. A side effect, weighed by the shared slider.", "+8%, from −5% to +28%. A side effect, weighed by the shared slider.")
t = sub1(t, '"value": {\n        "low": -0.05,\n        "best": 0.1,\n        "high": 0.3\n      },\n      "kind": "judgment",\n      "explainer": "Our judgment, signed shares of the modelled animal result. Good not modelled: the rest',
         '"value": {\n        "low": -0.05,\n        "best": 0.08,\n        "high": 0.28\n      },\n      "kind": "judgment",\n      "explainer": "Our judgment, signed shares of the modelled animal result. Good not modelled: the rest')
t = sub1(t, '"note": "In the signed catch-all (+10% net)."', '"note": "In the signed catch-all (+8% net); Stena Line\'s end of calf shipments is modelled (live-export branch)."')
t = sub1(t, "The live-export campaign, investigations, the Czech carp campaign's effect on home slaughter, the FARMS standards banks adopt, the nitrogen gains of fewer animals raised and the fish an octopus farm would not catch for feed are in unmodelled_benefits_adj (+12%)",
         "The rest of the live-export campaign (Stena Line's exit is modelled), investigations, the Czech carp campaign's effect on home slaughter, the FARMS standards banks adopt, the nitrogen gains of fewer animals raised and the fish an octopus farm would not catch for feed are in unmodelled_benefits_adj (+10%)")
route = {"route": "Live exports: Stena Line's end of calf shipments from Ireland to France", "actor": "ferry operators", "outcome": "calves' journey suffering averted",
         "sign": "good", "share": 0.01, "decision": "modelled", "rows": ["le_raw", "le_outcome", "outcome_total", "ced_cattle_2026"],
         "note": "The calves that no longer go once the largest licensed ferry left the route (most found other sailings), at the shared long-journey figure less a short one; the charity's share among the campaigners.",
         "overlap": "Only the journey: the calves' lives on either side are left out, and their slaughter is the slaughter rows'."}
ri = t.index('      "route": "Live exports, investigations, the carp campaign')
rs = t.rindex("    {", 0, ri)
t = t[:rs] + dump_row(route, "    ", 2) + ",\n" + t[rs:]
t = sub1(t, "and broilers and hens at the five companies whose benchmark Impact Rating rose,",
         "broilers and hens at the five companies whose benchmark Impact Rating rose, and calves no longer shipped from Ireland to France once Stena Line left the route,")
p.write_text(t)
json.loads(t)

print(json.dumps({"meal": meal, "share": share, "person_year": person_year, "cattle_days": cattle_days, "pig_days": pig_days, "bird_days": bird_days,
                  "transport_days": transport_days, "dairy_part": dairy_part, "beef_part": beef_part, "sheep_part": sheep_part,
                  "alt": [alt_low, alt, alt_high], "alt_share": alt_share, "dairy_serving": dairy_serving, "cattle_wr": cattle_wr,
                  "sent_ratio": sent_ratio, "models": report}, indent=1))
