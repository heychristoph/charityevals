"""Rule sads-v2 (Dec 2026): every shared suffering figure restated on Ambitious Impact's 2026 SADs (method v2).

Owner decision 2026-12-09: one SAD method everywhere, the newest. The shared facts that sat on 2024 or 2025
SADs are restated as v2 days (days in disabling-pain equivalents, ACE's 2026 SADs summary), then written back
in their stated basis (x Ambitious Impact's species weight of that version), so every model formula that
divides them by that weight now yields v2 days. The chicken slider is re-anchored on the v2 hen-year.
The replaced-meal mix is rebuilt from v2 per-animal figures and a full count of fish affected (feed fish and
unrecorded catch added). docs/normalization.md 2.4 "2026 basis" says the same.
"""
import json
from pathlib import Path

root = Path(__file__).resolve().parent.parent
V2_URL = "https://docs.google.com/spreadsheets/d/14D-LlxdO88dVXyY9FlNJd6oJfX9PCCIJCKavTERTQEU/edit"
W = {"chicken_2024": 0.463966, "chicken_2025": 0.347334, "pig_2024": 0.632926, "fish_2024": 0.273548}

# ACE's 2026 SADs summary (AIM v2), days in disabling-pain equivalents per animal.
V2 = {
    "battery_hen": 29.5, "furnished_hen": 23.3, "cage_free_hen": 12.6,
    "broiler_fast": 5.2, "broiler_slow": 4.3,
    "sow_hic": 103.7, "sow_crate_free": 72.2, "piglet_hic": 17.3,
    "beef_cow": 76.5, "dairy_cow": 852.9, "sheep": 8.8,
    "salmon": 44.3, "trout": 26.5, "tilapia": 12.7, "pangasius": 13.7, "catfish": 9.7,
    "wild_fish": 0.027,
}
R = lambda x, n=4: float(f"{x:.{n}g}")


def rng(low, best, high, n=4):
    return {"low": R(low, n), "best": R(best, n), "high": R(high, n)}


# --- hens ---------------------------------------------------------------------------------------------
cage_to_aviary_days = V2["battery_hen"] - V2["cage_free_hen"]  # 16.9
enriched_to_aviary_days = V2["furnished_hen"] - V2["cage_free_hen"]  # 10.7
hen_mix_days = 0.7 * V2["battery_hen"] + 0.3 * V2["cage_free_hen"]  # about 70% of hens caged
old_hen_mix_days = 0.7 * 28.94 / W["chicken_2024"] + 0.3 * 11.45 / W["chicken_2024"]

# --- broilers (2025 basis) ----------------------------------------------------------------------------
bcc_breed_v2 = V2["broiler_fast"] - V2["broiler_slow"]  # 0.9: breed change alone in ACE's v2 summary
bcc_wfp_v2 = 33 / 24 + 79 / 24 * 0.245  # Welfare Footprint's averted hours at v2 weights: 2.18
bcc_best_days = (bcc_breed_v2 * bcc_wfp_v2) ** 0.5  # 1.40
bcc_high_days = bcc_wfp_v2 * 1.3  # plus space, enrichment and slaughter: 2.8
bcc_new = rng(bcc_breed_v2 * W["chicken_2025"], bcc_best_days * W["chicken_2025"], bcc_high_days * W["chicken_2025"])
bcc_scale = bcc_new["best"] / 0.64

# --- sows (2024 basis) --------------------------------------------------------------------------------
crate_free_gap_v2 = V2["sow_hic"] - V2["sow_crate_free"]  # 31.5 days
old_gap_days = (95.28 - 51.75) / W["pig_2024"]
group_share = 16.71 / (95.28 - 51.75)  # group housing's part of the full crate-free gap in AIM's 2024 tab
sow_scale = crate_free_gap_v2 / old_gap_days
group_days = group_share * crate_free_gap_v2

# --- dairy (2024 pig basis) ---------------------------------------------------------------------------
lactations, kg_per_lactation, kg_per_serving = 4.5, 2750, 0.25
dairy_days_per_serving = V2["dairy_cow"] / (lactations * kg_per_lactation) * kg_per_serving

# --- replaced meal: a person-year of the average diet (ACE's 105 vertebrates) on v2 ---------------------
wild_direct = 78.77
reduction_share = 0.56  # Mood & Brooke 2024: reduction fisheries' share of wild finfish caught, by number
unrecorded = {"low": 0.10, "best": 0.25, "high": 0.50}  # discards, illegal and unreported catch
wild_count = {k: wild_direct / (1 - reduction_share) * (1 + u) for k, u in unrecorded.items()}
wild_count["low"] = wild_direct * 1.6 * 1.1  # if ACE's count already holds part of the feed fish
farmed_fish_count = 13.76 + 0.06  # farmed fishes, reptiles and amphibians (ACE's salmon stand-in)
farmed_fish_days = {"low": 10.0, "best": 14.0, "high": 25.0}
broilers_per_py, hens_per_py = 10.97, 0.65
pigs_py, dairy_py, beef_py, small_ruminants_py, other_mammals_py = 0.17, 0.0067, 0.037, 0.136, 0.26
pig_life_days = V2["piglet_hic"] + V2["sow_hic"] / 24
fish_days = {k: wild_count[k] * V2["wild_fish"] + farmed_fish_count * farmed_fish_days[k] for k in wild_count}
bird_days = broilers_per_py * V2["broiler_fast"] + hens_per_py * hen_mix_days
mammal_days = (pigs_py * pig_life_days + dairy_py * V2["dairy_cow"] + beef_py * V2["beef_cow"]
               + (small_ruminants_py + other_mammals_py) * V2["sheep"])
units = {k: (fish_days[k] * W["fish_2024"], bird_days * W["chicken_2024"], mammal_days * W["pig_2024"]) for k in fish_days}
person_year = {k: sum(v) for k, v in units.items()}
share = [x / person_year["best"] for x in units["best"]]
meal = {k: v / 1095 for k, v in person_year.items()}

# alternative-protein meal: product mix (mammals 62%, birds 35%, seafood 3%) against the reference meal,
# per-type suffering = new share over the type's consumption share (unchanged: old share / old factor)
cons = {"fish": 0.922 / 3.0, "chicken": 0.065 / 0.23, "pig": 0.013 / 0.031}
fac = {"fish": share[0] / cons["fish"], "chicken": share[1] / cons["chicken"], "pig": share[2] / cons["pig"]}
mix = {"fish": 0.03, "chicken": 0.35, "pig": 0.62}
alt = sum(mix[s] * fac[s] for s in mix)
alt_share = {s: mix[s] * fac[s] / alt for s in mix}
alt_low = 0.01 * fac["fish"] + 0.35 * fac["chicken"] + 0.64 * fac["pig"]
alt_high = 0.10 * fac["fish"] + 0.35 * fac["chicken"] + 0.55 * fac["pig"]

NOTE = "Restated on Ambitious Impact's 2026 SADs (ACE's 2026 SADs summary, " + V2_URL + "; rule sads-v2, docs/normalization.md 2.4, 9 Dec 2026): "


def restate(row, value, why, explain=None):
    row["value"] = value
    src = row.setdefault("source", {})
    src["note"] = NOTE + why + (" Before: " + src["note"] if src.get("note") else "")
    if explain:
        row["explainer"] = explain + "\n\n" + row.get("explainer", "")


def edit(path, fn):
    p = root / path
    d = json.loads(p.read_text())
    by = {r["id"]: r for r in d["rows"]}
    fn(by)
    p.write_text(json.dumps(d, indent=2, ensure_ascii=False) + "\n")


def sad_factors(by):
    restate(by["sads_per_hen_year_cage_to_aviary"],
            rng(cage_to_aviary_days * W["chicken_2024"] * 10.59 / 17.49, cage_to_aviary_days * W["chicken_2024"], V2["battery_hen"] * W["chicken_2024"]),
            f"a battery-caged hen 29.5 days, a cage-free hen 12.6: 16.9 days spared, x the 2024 hen weight 0.463966 = {cage_to_aviary_days * W['chicken_2024']:.3f}. High end: the whole battery-caged hen, 29.5 days. Low end: the old low's ratio to the best guess (0.61).",
            "On the 2026 basis: about 16.9 days of disabling-pain equivalents a year (battery cage 29.5, cage-free 12.6), stored on the 2024 basis.")
    restate(by["sads_per_hen_year_enriched_to_aviary"],
            rng(enriched_to_aviary_days * W["chicken_2025"] * 1.5 / 3.05, enriched_to_aviary_days * W["chicken_2025"], enriched_to_aviary_days * W["chicken_2025"] * 2),
            f"a furnished-cage hen 23.3 days, a cage-free hen 12.6: 10.7 days, x the 2025 hen weight 0.347334 = {enriched_to_aviary_days * W['chicken_2025']:.3f}; ends at the old ends' ratios.")
    restate(by["sads_per_broiler_bcc"], bcc_new,
            f"ACE's 2026 summary puts a fast-growing broiler at 5.2 days and a slower-growing one at 4.3 (breed change 0.9 days); Welfare Footprint's averted 33 h disabling and 79 h hurtful are {bcc_wfp_v2:.2f} days at v2 weights. Best guess the geometric middle, {bcc_best_days:.2f} days; low the breed change alone, high Welfare Footprint's figure x 1.3 for space, enrichment and slaughter. x the 2025 hen weight. Broiler breeders' hunger is not in it (a separate fact).")
    for rid in ("sads_per_broiler_space_only", "sads_per_broiler_welfare_alarms_acted_on", "sads_per_broiler_welfare_selection_per_generation"):
        v = by[rid]["value"]
        restate(by[rid], rng(v["low"] * bcc_scale, v["best"] * bcc_scale, v["high"] * bcc_scale),
                f"anchored on the full Better Chicken Commitment figure, scaled with it (x {bcc_scale:.3f}).")
    restate(by["sads_per_sow_year_group_housing"],
            rng(group_days * W["pig_2024"] / 2, group_days * W["pig_2024"], crate_free_gap_v2 * W["pig_2024"]),
            f"ACE's 2026 summary: a sow in a high-income system 103.7 days, a crate-free sow 72.2 (31.5 days). Group housing keeps farrowing confinement: its share of the full gap as in AIM's 2024 tab (16.71 of 43.53, {group_share:.3f}) gives {group_days:.1f} days, x the 2024 pig weight 0.632926. High end: fully crate-free, 31.5 days. Low end: half.")
    v = by["sads_per_sow_year_free_farrowing"]["value"]
    restate(by["sads_per_sow_year_free_farrowing"], rng(v["low"] * sow_scale, v["best"] * sow_scale, v["high"] * sow_scale),
            f"anchored on the sow figures per day, scaled as they moved (x {sow_scale:.3f}).")
    v = by["sads_per_egg_meal_replaced"]["value"]
    s = hen_mix_days / old_hen_mix_days
    restate(by["sads_per_egg_meal_replaced"], rng(v["low"] * s, v["best"] * s, v["high"] * s),
            f"the hen mix (70% caged) is {hen_mix_days:.1f} days a hen on v2 against {old_hen_mix_days:.1f} before; scaled x {s:.3f}.")
    restate(by["sads_per_dairy_meal_replaced"],
            rng(V2["dairy_cow"] / (lactations * 9000) * kg_per_serving * W["pig_2024"], dairy_days_per_serving * W["pig_2024"], 0.03),
            f"ACE's 2026 summary has a dairy cow at 852.9 days over her life (calves' separation, lameness and mastitis among them); over {lactations} lactations of {kg_per_lactation} kg (world average) a 0.25 kg serving carries {dairy_days_per_serving:.4f} days, x the 2024 pig weight (mammals counted on it). Low end: high-yield herds (9,000 kg a lactation); high end: cheese and low-yield herds.",
            "On the 2026 basis a dairy cow's life is 852.9 days of disabling-pain equivalents (ACE's 2026 SADs summary), no longer anchored on a sow.")
    restate(by["sads_per_meal_replaced"], rng(0.05, meal["best"], 0.15),
            "rebuilt from a person-year of the average diet (ACE's 105 vertebrates a year, its global meal sheet) on v2 days per animal, divided by 1,095 meals: "
            f"wild-caught fish {wild_count['best']:.0f} a year (ACE's 78.77 eaten, plus fish caught for fishmeal and oil, 56% of wild finfish by number, Mood & Brooke 2024, https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10951671/, plus 25% unrecorded catch and discards) x 0.027 days; "
            f"farmed fish 13.82 x 14 days (tilapia 12.7, pangasius 13.7, catfish 9.7, salmon 44.3; carps, the most numerous, taken as tilapia); "
            f"birds 10.97 broilers x 5.2 and 0.65 hens x {hen_mix_days:.1f}; mammals 0.61 (pigs incl. sows' share, dairy cows 852.9 a life, beef 76.5, sheep 8.8): {fish_days['best']:.0f} + {bird_days:.0f} + {mammal_days:.0f} days, "
            f"{person_year['best']:.1f} in 2024 units, {meal['best']:.4f} a meal. Range 0.05 to 0.15 for meal composition. ACE's 2024 figures (wild-caught fish 19.17 SADs, farmed fish 78.9) are v1 method; v2 cut fish most.",
            "On the 2026 basis: a meal swapped from the average diet spares about 0.26 days of disabling-pain equivalents, mostly farmed fish and broilers. Earlier figures (ACE 2024/2025) rested on the v1 method, under which fish counted many times more.")
    for i, s in enumerate(("fish", "chicken", "pig")):
        restate(by[f"meal_sads_share_{s}"], R(share[i], 3), f"share of the rebuilt v2 meal (sads_per_meal_replaced) in 2024 units: fish {share[0]:.3f}, chickens {share[1]:.3f}, mammals {share[2]:.3f}.")
    restate(by["alt_protein_meal_vs_reference"], rng(alt_low, alt, alt_high, 3),
            f"per-type suffering against the rebuilt reference meal: seafood {fac['fish']:.2f}, birds {fac['chicken']:.2f}, mammals {fac['pig']:.3f} (each type's v2 share of the meal over its share of consumption, as before); product mix as before.")
    for s in ("fish", "chicken", "pig"):
        restate(by[f"alt_protein_meal_sads_share_{s}"], R(alt_share[s], 3), "from the restated alt_protein_meal_vs_reference.")


def lives(by):
    restate(by["sads_per_person_year"], R(person_year["best"]),
            f"the rebuilt v2 person-year (see sad_factors.sads_per_meal_replaced): fish {units['best'][0]:.1f}, birds {units['best'][1]:.1f}, mammals {units['best'][2]:.1f} in 2024 units (each species' v2 days x its 2024 weight).")
    restate(by["sads_per_broiler"], R(V2["broiler_fast"] * W["chicken_2024"]), "a fast-growing broiler, 5.2 days, x the 2024 hen weight.")
    restate(by["sads_per_laying_hen"], R(V2["battery_hen"] * W["chicken_2024"]), "a battery-caged hen, 29.5 days, x the 2024 hen weight.")
    restate(by["sads_per_piglet"], R(V2["piglet_hic"] * W["pig_2024"]), "a piglet raised in a high-income system, 17.3 days, x the 2024 pig weight.")


def aim_wp(by):
    r = by["pain_days_per_wp_year"]
    v = r["value"]
    best = cage_to_aviary_days / 17.86
    restate(r, rng(v["low"] * best / v["best"], best, v["high"], 3),
            f"the same move (cage to aviary, 17.86 points a year) spares 16.9 v2 days: {best:.3f} days a point-year; low scaled alike; high Vasco Grilo's reading, unchanged.")


edit("facts/sad_factors.json", sad_factors)
edit("facts/lives.json", lives)
edit("facts/aim_wp.json", aim_wp)

# --- chicken slider: re-anchored on the v2 hen-year ----------------------------------------------------
p = root / "assumptions/default.json"
a = json.loads(p.read_text())
row = next(r for r in a["rows"] if r["id"] == "chicken_vs_person")
daly = next(r for r in a["rows"] if r["id"] == "daly_per_sad")["value"]["best"]
cal = lambda hy: 1 / (hy * cage_to_aviary_days * daly)
row["value"] = {"low": R(cal(16000), 5), "best": R(cal(10000), 5), "high": R(cal(4000), 5)}
ex = row["explainer"]
ex = ex.replace("The default, about 430,", f"The default, about {round(1 / row['value']['best'])},")
ex = ex.replace("a year out of a battery cage spares a hen about 38 days of disabling pain (17.49 suffering-adjusted days over Ambitious Impact's 2024 hen weight, 0.464)",
                "a year out of a battery cage spares a hen about 17 days of disabling pain (Ambitious Impact's 2026 figures: 29.5 days in a battery cage, 12.6 cage-free)")
ex = ex.replace("10,000 × 38 × 10 hours ÷ a year ≈ 430 chickens', from 170 to 690.",
                f"10,000 × 17 × 10 hours ÷ a year ≈ {round(1 / row['value']['best'])} chickens', from {round(1 / row['value']['high'])} to {round(1 / row['value']['low'])}.")
ex = ex.replace("Until December 2026 the default was 10,000 itself",
                "Until 9 December 2026 it was anchored on AIM's 2024 figures (38 days, about 430 chickens); before 3 December the default was 10,000 itself")
row["explainer"] = ex
p.write_text(json.dumps(a, indent=2, ensure_ascii=False) + "\n")

print(json.dumps({"meal": meal, "person_year": person_year, "share": share, "alt": alt, "alt_share": alt_share,
                  "bcc": bcc_new, "sow_scale": sow_scale, "group_days": group_days, "chicken_vs_person": row["value"],
                  "dairy_serving_days": dairy_days_per_serving, "fish_days": fish_days, "bird_days": bird_days, "mammal_days": mammal_days}, indent=1))
