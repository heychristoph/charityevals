"""Shared cattle and live-transport suffering figures (rule cattle-transport, Dec 2026): the facts.

Builds, in hours of pain by intensity (annoying, hurtful, disabling, excruciating) at Ambitious Impact's 2026
(v2) pain weights (annoying 0.057, hurtful 0.245, disabling 1, excruciating 11.17 days of disabling pain a day:
ACE's 2026 SADs summary, Pain Scaling tab), suffering per dairy cow-year, per dairy cow life, per beef animal
(feedlot- and pasture-finished), per dairy calf and per veal calf, and per animal per journey for live
transport (broilers, pigs, cattle, sheep; road and sea). Each component is sourced in the row's note.

Where Ambitious Impact's v2 summary has a figure for the same animal (dairy cow 852.9 days a life, beef cow
76.5), the best guess follows docs/normalization.md 2.4's rule for an itemised build against an evaluator's figure
that differ more than twofold and cannot be reconciled item by item: their geometric middle, taken at the level
the evaluator publishes (a dairy cow's whole life, a beef animal), the larger the high end. AIM publishes no
breakdown, and its totals are 3 to 6 times our itemised ones (its annoying pain alone is 4,756 days in a dairy
cow's life, chronic low-level states we cannot source item by item).

Ranges (rule cattle-transport-fixes): each row's low and high are the 5th and 95th percentiles of its components
combined, each component drawn independently between its own low and high as the site's simulation draws a ranged
number (log-normal split at its best guess, its low and high the 5th and 95th percentiles; a normal split, floored
at zero, where its low is zero), 200,000 draws, seed 1. Where AIM's figure is higher, it is the high end.

The first run wrote the new rows into facts/sad_factors.json and facts/aim_sads.json by raw text insertion and
dropped the duplicate aim_sads.cattle_2026 row; once the rows exist, a run restates them in place (rule
cattle-transport-fixes, through scripts/_cattle-transport-fixes.py, which also imports this file's figures).
  python3 scripts/_cattle-transport-facts.py [--print]
"""
import json
import math
import sys
from pathlib import Path

import numpy as np

root = Path(__file__).resolve().parent.parent
W = {"A": 0.057, "H": 0.245, "D": 1.0, "E": 11.17}  # AIM v2 pain scaling (ACE's 2026 summary, Pain Scaling tab)
V2_URL = "https://docs.google.com/spreadsheets/d/14D-LlxdO88dVXyY9FlNJd6oJfX9PCCIJCKavTERTQEU/edit"
RET = "2026-12-10"
AIM_DAIRY_LIFE, AIM_BEEF = 852.9, 76.5  # ACE's 2026 SADs summary: Dairy cows, Beef cows (days a life)
DAIRY_LIFE_YEARS = 2.3 + 4.5 * 13.5 / 12  # first calving at about 28 months, 4.5 lactations, 13.5-month interval
PRODUCTIVE_YEARS = 4.5 * 13.5 / 12
REARING_YEARS = 2.3 - 8 / 52  # after the calf period (8 weeks)


def days(h):
    return sum(h.get(k, 0) * W[k] for k in W) / 24


def R(x, n=4):
    return float(f"{x:.{n}g}")


def hstr(h):
    parts = [f"{k} {h[k]:.3g} h" for k in "AHDE" if h.get(k)]
    return ", ".join(parts) if parts else "0 h"


class Item:
    """One component: hours by intensity at the best guess, low and high, and its source."""

    def __init__(self, name, best, low, high, how, src):
        self.name, self.h, self.how, self.src = name, {"best": best, "low": low, "high": high}, how, src
        self.d = {k: days(v) for k, v in self.h.items()}

    def text(self, i):
        return (f"({i}) {self.name}: {self.how} Best {hstr(self.h['best'])} = {self.d['best']:.3g} days "
                f"(low {self.d['low']:.3g}, high {self.d['high']:.3g}). Source: {self.src}")


def total(items, k):
    return sum(i.d[k] for i in items)


Z90 = 1.6448536269514722
N_DRAWS, SEED = 200_000, 1


def draw(low, best, high, z):
    """A ranged number drawn as src/engine/montecarlo.ts draws one: split at the best guess, low and high the 5th
    and 95th percentiles; log-normal where all three are positive, else normal floored at zero."""
    if low > 0 and best > 0 and high > 0:
        lo, hi = math.log(best / low) / Z90, math.log(high / best) / Z90
        return best * np.exp(z * np.where(z < 0, lo, hi))
    lo, hi = max(0.0, best - low) / Z90, max(0.0, high - best) / Z90
    return np.maximum(0.0, best + z * np.where(z < 0, lo, hi))


def combined(parts, seed=SEED):
    """Draws of a sum of components, each (Item or {low, best, high}, multiplier), drawn independently."""
    gen = np.random.default_rng(seed)
    tot = np.zeros(N_DRAWS)
    for it, mult in parts:
        d = it.d if isinstance(it, Item) else it
        tot += mult * draw(d["low"], d["best"], d["high"], gen.standard_normal(N_DRAWS))
    return tot


def p5_p95(x):
    return float(np.percentile(x, 5)), float(np.percentile(x, 95))


def mc(items):
    """{low, best, high}: the components' 5th and 95th percentiles combined, the sum of their best guesses."""
    lo, hi = p5_p95(combined([(i, 1) for i in items]))
    return {"low": lo, "best": total(items, "best"), "high": hi}


def per_case(rate, hours):
    return {k: rate * v for k, v in hours.items()}


def add(*hs):
    out = {}
    for h in hs:
        for k, v in h.items():
            out[k] = out.get(k, 0) + v
    return out


Y = 8760  # hours a year

# ------------------------------------------------------------------------------------------------------------
# Sources (URL, quote). Each was read on 2026-12-10.
S = {
    "thomsen": "Thomsen, Shearer and Houe (2023), Prevalence of lameness in dairy cows: a literature review, The Veterinary Journal 295:105975, https://doi.org/10.1016/j.tvjl.2023.105975: 'the mean prevalence of lameness (typically defined as score 3-5 on a 1-5 scale) was 22.8%' and 'The mean prevalence of severely lame cows (typically defined as score 4-5 on a 1-5 scale) was 7.0%'.",
    "mastitis": "Santman-Berends et al. (2015), J Dairy Sci 98:6965, https://doi.org/10.3168/jds.2015-9642: 'The model estimated a CMI per 100 cows per year of 32.5 cases'; Gonçalves et al. (2022), Pathogens 11:1282, https://doi.org/10.3390/pathogens11111282: 'the mean IR (cases per 100 cow-lactations) was 24.4 for clinical mastitis'; the course of pain: de Boyer des Roches et al. (2017), J Dairy Sci 100:8385, https://doi.org/10.3168/jds.2017-12796: 'cows may have experienced discomfort in the preclinical phase (phase 1) and pain in the acute phase (phase 2)' (phase 2 is 12 to 24 hours after infection); high end Abebe et al. (2023), Sci Rep 13:10945, https://doi.org/10.1038/s41598-023-37328-1: '83.72 (95% CI: 63.2-98.2) cases per 100 cow-years'.",
    "subclinical": "Peters, Silveira and Fischer (2015), Impact of subclinical and clinical mastitis on sensitivity to pain of dairy cows, animal 9:2024, https://doi.org/10.1017/s1751731115001391: 'Subclinical mastitis might be a welfare issue as it tended to decrease nociceptive thermal threshold.'",
    "transition": "Gonçalves et al. (2022), Pathogens 11:1282, https://doi.org/10.3390/pathogens11111282: '14.5 for foot disorders (FD), 11.2 for metritis (ME), 8.6 for ketosis (KE), 7.4 for retained fetal membranes (RFM), 4.5 for diarrhea (DI), 3.1 for displaced abomasum (DA), 2.9 for pneumonia (PN) and 1.9 for milk fever (MF)' (cases per 100 cow-lactations); durations ours.",
    "calving": "Mainau and Manteca (2011), Pain and discomfort caused by parturition in cows and sows, Applied Animal Behaviour Science 135:241, https://doi.org/10.1016/j.applanim.2011.10.020: 'The principal factors affecting parturition pain are parity and dystocia'; dystocia 2 to 7% of calvings (Roche et al. 2025, Animals 15:877, https://doi.org/10.3390/ani15060877: 'Reports of dystocia prevalence in dairy cattle range from 2 to 7%').",
    "separation": "Johnsen et al. (2015), The effect of physical contact between dairy cows and calves during separation on their post-separation behavioural response, Applied Animal Behaviour Science 166:11, https://doi.org/10.1016/j.applanim.2015.03.002: 'Most of the post-separation responses occurred during day 0–2'; separation within a day of birth draws a weaker response than later (Mac, Lomax and Clark 2023, Animal Bioscience 36:810, https://doi.org/10.5713/ab.22.0257: 'Greater stress response of cows and calves to full separation has been reported when maintained together for 4, 14, and 63 days as compared to the industry common practice of separation within 24 h').",
    "efsa_dairy": "EFSA AHAW Panel (2023), Welfare of dairy cows, EFSA Journal 21(5):7993, https://doi.org/10.2903/j.efsa.2023.7993: 'there is substantive evidence that cows permanently tied in stalls have impaired welfare due to behavioural restriction compared to loose-housing systems' and 'the proportion of cows tethered at least temporarily during winter in Europe was estimated to be between 20% in the lowlands and 80% in higher, marginal regions'; Beaver, Weary and von Keyserlingk (2021), J Dairy Sci 104:9383, https://doi.org/10.3168/jds.2020-19609: '74% of Canadian dairy farms and 39% of US dairy farms use tiestall facilities as their primary housing type'.",
    "heat": "Schuck-Paim et al. (2026), The welfare impact of heat stress in South American beef cattle and the cost-effectiveness of shade provision, Animals 16:231 (Welfare Footprint Institute), https://doi.org/10.3390/ani16020231: 'cattle without shade spent an average of 58, 280, 997, and 2879 h per year, respectively, in moderate to intense (Hurtful plus Disabling) thermal discomfort' (moderate, high, very high and extreme annual thermal load) and 'Very high-risk areas (Very High ATL) reached 10.2 h of thermal discomfort daily, of which 1 h in Disabling intensity'.",
    "hunger_cow": "EFSA AHAW Panel (2023), Welfare of dairy cows, https://doi.org/10.2903/j.efsa.2023.7993 (metabolic disorders, one of the five welfare consequences assessed); hours ours.",
    "disbudding": "Adcock and Tucker (2018), The effect of disbudding age on healing and pain sensitivity in dairy calves, J Dairy Sci 101:10361, https://doi.org/10.3168/jds.2018-14987: 'Wounds took 62 ± 10 d (mean ± SD) to re-epithelialize and were more painful than new epithelium throughout this time'; Adcock, Cruz and Tucker (2020), J Dairy Sci 103:8518, https://doi.org/10.3168/jds.2020-18337: 'calves experience ongoing pain 11 d after hot-iron disbudding'; with a nerve block and analgesic, pain on day 2 (Ledger et al. 2026, Animal Welfare, https://doi.org/10.1017/awf.2026.10082: 'they were in more pain on day 2 than in the hours following the procedure').",
    "castration": "Nogues et al. (2025), Efficacy of pain management for cattle castration: a systematic review and meta-analysis, Animal Welfare, https://doi.org/10.1017/awf.2025.10016: 'multimodal analgesia reduced blood cortisol concentrations in the first hour following surgical castration ... this effect was diminished but still evident at 3 and 4 h'; band castration: Garcia et al. (2025), Translational Animal Science 9:txaf094, https://doi.org/10.1093/tas/txaf094: 'castration by banding during the post-weaning period was painful regardless of attempts and pain abatement with Mel' (lying and steps differed on days 2-3 and 16-19).",
    "branding": "Adcock and Tucker (2018), https://doi.org/10.3168/jds.2018-14987, citing Tucker et al. (2014) on hot-iron brands: 'injury can cause prolonged inflammation that can persist until the wound is healed, which can take months for burns such as hot-iron brands in cattle'.",
    "weaning": "Stěhulová et al. (2017), Weaning reactions in beef cattle are adaptively adjusted to the state of the cow and the calf, J Anim Sci 95:1023, https://doi.org/10.2527/jas2016.1207: 'Abrupt weaning as practiced in beef cattle husbandry is stressful for both the cow and her offspring' and 'In calves, vocalizations steadily increased until 24 to 26 h'.",
    "brd": "Blakebrough-Hall, McMeniman and González (2020), J Anim Sci 98:skaa005, https://doi.org/10.1093/jas/skaa005: 'There was an 18% morbidity rate and a 2.1% BRD mortality rate'; Snowder et al. (2006), J Anim Sci 84:1999, https://doi.org/10.2527/jas.2006-046: 'the annual observed incidence ranging from 5 to 44%'; EFSA AHAW Panel (2012), beef cattle and intensive calf farming, https://doi.org/10.2903/j.efsa.2012.2669: 'Chronic pneumonia results in very poor welfare with pain, asphyxiation and ill-thrift.'",
    "efsa_beef": "EFSA AHAW Panel (2012), Scientific Opinion on the welfare of cattle kept for beef production and the welfare in intensive calf farming systems, EFSA Journal 10(5):2669, https://doi.org/10.2903/j.efsa.2012.2669: 'Major welfare problems in cattle kept for beef production ... were respiratory diseases ..., digestive disorders linked to intensive concentrate feeding, lack of physically effective fibre in the diet, and behavioural disorders linked to inadequate floor space'.",
    "calf_hunger": "de Paula Vieira et al. (2008), Behavioural indicators of hunger in dairy calves, Applied Animal Behaviour Science 109:180, https://doi.org/10.1016/j.applanim.2007.03.006: 'Dairy calves are typically fed only about half of their ad libitum milk intake and are highly motivated to drink more milk'; Rosenberger et al. (2017), J Dairy Sci 100:504, https://doi.org/10.3168/jds.2016-11195: 'A recent survey indicated that 53% of farms in the United States provide dairy heifer calves with just 4 to 5 L/d'.",
    "efsa_calves": "EFSA AHAW Panel (2023), Welfare of calves, EFSA Journal 21(3):7896, https://doi.org/10.2903/j.efsa.2023.7896: 'Fifteen highly relevant welfare consequences were identified, with respiratory disorders, inability to perform exploratory or foraging behaviour, gastroenteric disorders and group stress being the most frequent across husbandry systems.'",
    "veal_ulcers": "EFSA AHAW Panel (2012), https://doi.org/10.2903/j.efsa.2012.2669: 'Non-perforating abomasal lesions affect more than half the population of veal calves' and 'Major hazards for white veal calves were considered to be iron-deficiency anaemia, a direct consequence of dietary iron restriction'; Cozzi et al. (2025), Frontiers in Veterinary Science 12:1729514, https://doi.org/10.3389/fvets.2025.1729514 (at least one pyloric lesion in 92% of abomasa).",
    "efsa_transport": "EFSA AHAW Panel (2022), Welfare of cattle during transport, EFSA Journal 20(9):7442, https://doi.org/10.2903/j.efsa.2022.7442: '11 welfare consequences were identified as being highly relevant for the welfare of cattle during transport ... group stress, handling stress, heat stress, injuries, motion stress, prolonged hunger, prolonged thirst, respiratory disorders, restriction of movement, resting problems and sensory overstimulation'.",
    "gonzalez": "González et al. (2012), Relationships between transport conditions and welfare outcomes during commercial long haul transport of cattle in North America, J Anim Sci 90:3640, https://doi.org/10.2527/jas.2011-4796: 'Overall 0.012% of assessed animals became lame, 0.022% non-ambulatory and 0.011% died onboard' and 'The likelihood of cattle becoming non-ambulatory, lame, or dead increased sharply after animals spent over 30 h on truck'.",
    "navarro": "Navarro, Pavez-Muñoz and Phillips (2026), Mortality of beef cattle during long-distance transport by ship or truck, Animals 16:738, https://doi.org/10.3390/ani16050738: 'cattle arriving at export abattoirs after truck transport in Australia ... there were many more cattle arriving with welfare issues: 33 times as many. The most common issues were handling problems, lameness, other injuries and blindness.'",
    "caulfield": "Caulfield et al. (2014), Heat stress: a major contributor to poor animal welfare associated with long-haul live export voyages, The Veterinary Journal 199:223, https://doi.org/10.1016/j.tvjl.2013.09.018: 'Voyages carrying sheep and cattle to the Middle East take an average of 21 days' and 'maximum WBT levels of 34-35 °C and severe heat stress were recorded in all sheep (over 69,000) for at least 7 days'.",
    "sheep_export": "Carnovale and Phillips (2020), The effects of heat stress on sheep welfare during live export voyages from Australia to the Middle East, Animals 10:694, https://doi.org/10.3390/ani10040694: 'In 2018, of 1,259,860 live sheep that were loaded to be exported from Australia, 6629 (0.53%) died' and 'many sheep may suffer considerable distress without necessarily dying on shipments. Other welfare concerns that have been recognized include irritation of eye, nose and mouth mucosal surfaces because of ammonia, loss of balance and fatigue as a result of ship motion and stress during exposure to high temperatures'.",
    "broiler_doa": "Saraiva et al. (2020), Impact of pre-slaughter factors on welfare of broilers, Veterinary and Animal Science 10:100146, https://doi.org/10.1016/j.vas.2020.100146: 'The average DoA was 0.29%, ranging from 0.02% to 1.89% per batch' and 'Bruises were observed in 3.37% of birds'; Allen et al. (2023), Poultry Science 102:102634, https://doi.org/10.1016/j.psj.2023.102634: 'The overall mean DOA rate was 0.08%' and 'the DOA rate was 16.89 ... times higher for loads loaded in external ambient temperatures >30.0°C'.",
    "pig_losses": "Ritter et al. (2020), Transport losses in market weight pigs: II. U.S. incidence and economic impact, Translational Animal Science 4:txaa041, https://doi.org/10.1093/tas/txaa041: 'The 4-yr weighted averages for total dead, non-ambulatory, and total losses were 0.26%, 0.63%, and 0.88%, respectively. Total dead consisted of 0.15% DOA'.",
    "nielsen_duration": "Nielsen, Dybkjær and Herskin (2011), Road transport of farm animals: effects of journey duration on animal welfare, animal 5:415, https://doi.org/10.1017/s1751731110001989: 'We identify four aspects of animal transport, which have increasing impact on welfare as transport duration increases ... (i) the physiological and clinical state of the animal before transport; and - during transport - to (ii) feeding and watering; (iii) rest and (iv) thermal environment.'",
}

# ------------------------------------------------------------------------------------------------------------
# Dairy cow-year: an adult cow in the milking herd (lactation and dry period), per year. Excludes her journeys
# and slaughter (transport and slaughter rows) and her calves' own suffering (dairy calf figure).
lam = lambda mod, sev, mod_h, sev_d: {"A": mod * Y * (1 - mod_h), "H": mod * Y * mod_h + sev * Y * (1 - sev_d), "D": sev * Y * sev_d}
mast = lambda rate, sev, mild, severe: {k: rate * ((1 - sev) * mild.get(k, 0) + sev * severe.get(k, 0)) for k in "AHD"}
trans_cases = {  # cases per lactation (Gonçalves et al. 2022) and hours per case (ours)
    "metritis": (0.112, {"H": 60, "A": 60}), "ketosis": (0.086, {"H": 24, "A": 72}), "retained membranes": (0.074, {"A": 72}),
    "displaced abomasum": (0.031, {"D": 12, "H": 48}), "pneumonia": (0.029, {"H": 72, "A": 48}),
    "milk fever": (0.019, {"D": 12, "H": 12}), "diarrhoea": (0.045, {"A": 48}),
}
LACT = 0.92  # lactations (calvings) per cow-year at a 13-month calving interval
trans_best = {k: LACT * sum(r * h.get(k, 0) for r, h in trans_cases.values()) for k in "AHD"}
scale = lambda h, f: {k: v * f for k, v in h.items()}
calving = add({"D": 1, "H": 4, "A": 12}, scale({"D": 3, "H": 24}, 0.07))
dairy_items = [
    Item("Lameness", lam(0.158, 0.07, 1 / 3, 0.1), lam(0.08, 0.035, 1 / 6, 0.05), lam(0.25, 0.12, 0.5, 0.2),
         "22.8% of cows lame at any time, 7.0% severely; a moderately lame cow (15.8%) in hurtful pain a third of the time and annoying the rest, a severely lame one (7.0%) disabling a tenth of the time and hurtful the rest. Low: half the prevalence, milder; high: the worse herds' 25% and 12%, hurtful half the time and disabling a fifth.", S["thomsen"]),
    Item("Clinical mastitis", mast(0.35, 0.15, {"H": 12, "A": 36}, {"D": 12, "H": 36, "A": 48}),
         mast(0.2, 0.1, {"H": 6, "A": 24}, {"D": 6, "H": 24, "A": 24}), mast(0.8, 0.2, {"H": 24, "A": 72}, {"D": 24, "H": 72, "A": 72}),
         "0.35 cases a cow-year with repeat cases (24 to 33 first cases per 100); a mild or moderate case 12 h hurtful and 36 h annoying, a severe one (15%) 12 h disabling, 36 h hurtful, 48 h annoying. Low 0.2 cases, shorter; high 0.8 cases (low-income herds), twice as long.", S["mastitis"]),
    Item("Subclinical mastitis", {"A": 0.25 * Y * 0.25}, {}, {"A": 0.35 * Y * 0.5},
         "about a quarter of cows at any time, annoying a quarter of the time. Low: no pain; high: 35% of cows, half the time.", S["subclinical"]),
    Item("Transition and other diseases", trans_best, scale(trans_best, 0.5), scale(trans_best, 2.5),
         "per lactation, metritis 11.2% (60 h hurtful, 60 h annoying), ketosis 8.6% (24 h hurtful, 72 h annoying), retained membranes 7.4% (72 h annoying), displaced abomasum 3.1% (12 h disabling, 48 h hurtful), pneumonia 2.9% (72 h hurtful), milk fever 1.9% (12 h disabling), diarrhoea 4.5% (48 h annoying); 0.92 lactations a cow-year. Range half to 2.5 times.", S["transition"]),
    Item("Calving", scale(calving, LACT), scale(calving, LACT * 0.5), scale(calving, LACT * 2),
         "each calving 1 h disabling (the expulsive stage), 4 h hurtful, 12 h annoying, and a dystocia (7%) 3 h disabling and 24 h hurtful more; 0.92 calvings a cow-year. Range half to twice.", S["calving"]),
    Item("Separation from her calf", scale({"H": 6, "A": 24}, LACT), scale({"H": 2, "A": 12}, LACT), scale({"H": 12, "A": 48}, LACT),
         "the calf taken within a day of birth: 6 h hurtful and 24 h annoying over the next two days (calling, searching), 0.92 times a year. Low 2 and 12 h; high 12 and 48 h.", S["separation"]),
    Item("Restriction of movement and resting problems", {"A": (0.3 * 8 + 0.5 * 2) * 365}, {"A": (0.15 * 4 + 0.5 * 1) * 365},
         {"A": (0.5 * 12 + 0.4 * 3) * 365, "H": 0.5 * 1 * 365},
         "about 30% of the world's dairy cows tethered (tie-stalls, smallholder tethering), annoying 8 h a day (unable to walk, groom or lie down easily, hock and knee lesions); 50% in zero-grazing loose housing, 2 h a day; 20% at pasture. Low: 15% tethered, 4 h; 1 h loose. High: half tethered, 12 h annoying and 1 h hurtful; 40% loose, 3 h.", S["efsa_dairy"]),
    Item("Heat stress", {"D": 30, "H": 220, "A": 400}, {"D": 5, "H": 53, "A": 100}, {"D": 100, "H": 897, "A": 1200},
         "250 h a year hurtful or disabling (30 disabling) and 400 h annoying: the world's dairy cows sit between the Welfare Footprint Institute's moderate- and high-risk regions (58 and 280 h), with many in hot South Asia, Brazil and the southern US but most high-yield herds cooled or shaded, and high-yielding cows less heat-tolerant than Nelore. Low: the moderate region; high: the very high one.", S["heat"]),
    Item("Hunger in early lactation", {"A": 4 * 60}, {}, {"A": 8 * 100},
         "negative energy balance after calving: 4 h a day annoying for 60 days. Low none; high 8 h for 100 days.", S["hunger_cow"]),
]
dairy_itemised = mc(dairy_items)
aim_dairy_year = AIM_DAIRY_LIFE / DAIRY_LIFE_YEARS  # AIM's life spread evenly over it (for the record only)

# ------------------------------------------------------------------------------------------------------------
# Dairy calf: any dairy-born calf's first 8 weeks (separation, disbudding, early castration, disease, milk
# restriction, individual housing). Excludes its journeys (transport rows).
disb_no = {"D": 1.5, "H": 24, "A": 4 * 60}
disb_yes = {"H": 12, "A": 4 * 60}
calf_items = [
    Item("Separation from the dam", {"H": 6, "A": 36}, {"H": 2, "A": 12}, {"H": 18, "A": 72},
         "taken within a day of birth: 6 h hurtful and 36 h annoying over days 0-2 (high-pitched calling, searching). Low 2 and 12 h; high 18 and 72 h (later separation).", S["separation"]),
    Item("Hot-iron disbudding", scale(add(scale(disb_no, 0.6), scale(disb_yes, 0.4)), 0.6),
         scale(add(scale(disb_no, 0.3), scale(disb_yes, 0.7)), 0.4), scale(add(scale({"D": 2, "H": 36, "A": 6 * 60}, 0.85), scale({"H": 18, "A": 6 * 60}, 0.15)), 0.9),
         "about 60% of dairy-born calves disbudded (kept heifers almost all, males sold young mostly not), 60% of those without a local anaesthetic: then 1.5 h disabling (the burn and first hour), 24 h hurtful (days 1-2) and 4 h a day annoying while the wound heals (about 60 days); with a nerve block, 12 h hurtful on day 2 and the same healing. Low: 40% disbudded, 30% without anaesthetic; high: 90%, 85% without, 2 h disabling, 36 h hurtful, 6 h a day annoying.", S["disbudding"]),
    Item("Early castration of males kept for beef", scale({"D": 1, "H": 24, "A": 120}, 0.15), scale({"D": 0.5, "H": 12, "A": 60}, 0.05), scale({"D": 2, "H": 48, "A": 240}, 0.3),
         "15% of dairy-born calves (males reared for beef) castrated by band or knife without pain relief in their first weeks: 1 h disabling, 24 h hurtful, 120 h annoying (the band's weeks). Low 5%, half; high 30%, twice.", S["castration"]),
    Item("Diarrhoea and pneumonia", add(scale({"D": 0.6, "H": 24, "A": 72}, 0.25), scale({"D": 0.6, "H": 48, "A": 96}, 0.12)),
         add(scale({"H": 12, "A": 48}, 0.12), scale({"H": 24, "A": 48}, 0.06)), add(scale({"D": 3, "H": 48, "A": 120}, 0.4), scale({"D": 3, "H": 96, "A": 168}, 0.25)),
         "a quarter of calves with diarrhoea (24 h hurtful, 72 h annoying) and 12% with pneumonia (48 h hurtful, 96 h annoying) before weaning, a tenth of each severe. Low half the cases and hours; high 40% and 25%, longer.", S["efsa_calves"]),
    Item("Hunger from restricted milk", scale({"A": 6 * 50, "H": 12}, 0.6), scale({"A": 3 * 40}, 0.4), scale({"A": 10 * 56, "H": 24}, 0.8),
         "60% of calves fed about half what they would drink (4 to 6 L a day): 6 h a day annoying for 50 days and 12 h hurtful at abrupt weaning. Low 40% of calves, 3 h a day; high 80%, 10 h.", S["calf_hunger"]),
    Item("Individual housing", {"A": 0.6 * 4 * 56}, {"A": 0.3 * 2 * 56}, {"A": 0.8 * 8 * 56},
         "60% of dairy calves housed alone for their first 8 weeks, unable to play or touch others: 4 h a day annoying. Low 30%, 2 h; high 80%, 8 h.", S["efsa_calves"]),
]
calf = mc(calf_items)

# ------------------------------------------------------------------------------------------------------------
# Veal calf: a calf reared for veal from 8 weeks to slaughter at about 6.5 months (140 days); its first 8 weeks
# are the dairy calf figure.
veal_items = [
    Item("Respiratory disease", scale({"D": 6, "H": 72, "A": 120}, 0.4), scale({"D": 2, "H": 36, "A": 72}, 0.25), scale({"D": 12, "H": 120, "A": 240}, 0.6),
         "40% of veal calves treated for pneumonia, 6 h disabling, 72 h hurtful, 120 h annoying. Low 25%, shorter; high 60%, longer.", S["brd"]),
    Item("Abomasal ulcers", scale({"A": 2 * 60, "H": 12}, 0.6), scale({"A": 60}, 0.4), scale({"A": 4 * 100, "H": 48}, 0.8),
         "more than half of veal calves with abomasal lesions, painful 2 h a day for about two months. Low 40%, 1 h; high 80%, 4 h for 100 days.", S["veal_ulcers"]),
    Item("Anaemia from iron restriction", {"A": 0.5 * 140}, {"A": 0.2 * 140}, {"A": 2 * 140},
         "white veal kept low in iron: lethargy and weakness, about half an hour a day annoying over 140 days on average. Low a fifth; high 2 h.", S["veal_ulcers"]),
    Item("Barren pens and too little roughage", {"A": 4 * 140}, {"A": 2 * 140}, {"A": 8 * 140, "H": 0.5 * 140},
         "unable to ruminate, explore or forage (tongue rolling, bar biting), slatted floors: 4 h a day annoying. Low 2 h; high 8 h and half an hour hurtful.", S["efsa_calves"]),
    Item("Diarrhoea and mixing on arrival", add(scale({"H": 24, "A": 72}, 0.3), {"H": 6, "A": 24}), add(scale({"H": 12, "A": 48}, 0.15), {"H": 2, "A": 12}),
         add(scale({"D": 3, "H": 48, "A": 120}, 0.5), {"H": 12, "A": 48}),
         "30% with diarrhoea after arrival (24 h hurtful, 72 h annoying) and the fights and fear of mixing with strangers (6 h hurtful, 24 h annoying). Range half to about twice.", S["efsa_calves"]),
]
veal = mc(veal_items)

# ------------------------------------------------------------------------------------------------------------
# Heifer rearing (8 weeks to first calving, about 2.15 years), per year: part of the dairy cow life.
rearing_items = [
    Item("Heifer rearing (per year)", {"A": 150 + 365 + 0.05 * Y * 2 / 3, "H": 45 + 0.05 * Y / 3 + 24, "D": 5}, {"A": 40 + 120 + 0.025 * Y * 5 / 6, "H": 10 + 0.025 * Y / 6, "D": 1},
         {"A": 600 + 730 + 0.1 * Y / 2, "H": 300 + 0.1 * Y / 2 + 72, "D": 30},
         "heat stress at about a third of the adult cow's hours (D 5, H 45, A 150), restriction an hour a day annoying, lameness in 5% (a third of the time hurtful), and a day of hurtful illness a year. Low and high about a quarter and twice to four times.", S["heat"] + " " + S["thomsen"]),
]
rearing_year = {k: total(rearing_items, k) for k in ("low", "best", "high")}
# The geometric middle with AIM's figure at the level AIM publishes, a dairy cow's whole life (rule
# cattle-transport-fixes); the cow-year in the milking herd is what that life leaves once her calf weeks and
# rearing years are taken out, at our itemised figures for those.
life_draws = combined([(i, 1) for i in calf_items] + [(i, REARING_YEARS) for i in rearing_items] + [(i, PRODUCTIVE_YEARS) for i in dairy_items])
life_itemised = {"best": calf["best"] + REARING_YEARS * rearing_year["best"] + PRODUCTIVE_YEARS * dairy_itemised["best"]}
life_itemised["low"], life_itemised["high"] = p5_p95(life_draws)
dairy_life = {"low": life_itemised["low"], "best": math.sqrt(life_itemised["best"] * AIM_DAIRY_LIFE),
              "high": max(life_itemised["high"], AIM_DAIRY_LIFE)}
before_milk = calf["best"] + REARING_YEARS * rearing_year["best"]
aim_milk_year = (AIM_DAIRY_LIFE - before_milk) / PRODUCTIVE_YEARS
dairy_year = {"low": dairy_itemised["low"], "best": (dairy_life["best"] - before_milk) / PRODUCTIVE_YEARS,
              "high": max(dairy_itemised["high"], aim_milk_year)}

# ------------------------------------------------------------------------------------------------------------
# Beef: one animal raised for beef, birth to slaughter, with its dam's share (a suckler cow-year per calf
# weaned, 1.15). Excludes journeys and slaughter.
suckler_year = add({"D": 1, "H": 4, "A": 12}, scale({"D": 3, "H": 24}, 0.05), {"H": 6, "A": 24},
                   {"A": 0.05 * Y * 2 / 3, "H": 0.05 * Y / 3}, {"D": 15, "H": 135, "A": 300}, {"A": 200})
dam = lambda f: Item("Its dam's year (suckler cow)", scale(suckler_year, 1.15 * f), scale(suckler_year, 1.15 * f * 0.4), scale(suckler_year, 1.15 * f * 2.2),
                     "1.15 suckler cow-years per calf weaned: calving (1 h disabling, 4 h hurtful, 12 h annoying; dystocia 5%), losing her calf at weaning (6 h hurtful, 24 h annoying), lameness in 5% (a third of the time hurtful), heat stress at the pasture rate (15 h disabling, 135 h hurtful, 300 h annoying) and 200 h annoying of winter or dry-season hunger and cold. Range 0.4 to 2.2 times.", S["heat"] + " " + S["weaning"])
castr = lambda share: Item("Castration without pain relief", scale({"D": 2, "H": 22 + 48, "A": 14 * 12}, share), scale({"D": 1, "H": 24, "A": 60}, share * 0.6), scale({"D": 3, "H": 120, "A": 21 * 16}, min(1, share * 1.4)),
                           f"{share:.0%} of beef animals castrated (about half are males, most castrated) without anaesthetic or analgesic (the norm outside parts of Europe): 2 h disabling, 70 h hurtful over three days and 12 h a day annoying for two weeks (bands for longer). Low 60% as many, shorter; high 1.4 times, three weeks.", S["castration"])
brand = lambda share: Item("Hot-iron branding", scale({"D": 0.5, "H": 24, "A": 4 * 60}, share), scale({"D": 0.25, "H": 12, "A": 2 * 45}, share * 0.5), scale({"D": 1, "H": 48, "A": 6 * 75}, min(1, share * 1.5)),
                           f"{share:.0%} of animals branded: half an hour disabling (the burn), 24 h hurtful, 4 h a day annoying while the burn heals (about two months). Range half to 1.5 times as many, shorter or longer.", S["branding"])
dehorn = Item("Dehorning or disbudding", scale({"D": 1.3, "H": 24, "A": 240}, 0.25), scale({"D": 0.5, "H": 12, "A": 120}, 0.1), scale({"D": 2, "H": 36, "A": 360}, 0.5),
              "about a quarter of beef calves dehorned or disbudded (many beef breeds are polled), mostly without anaesthetic: as a dairy calf's disbudding. Low 10%; high half.", S["disbudding"])
weaning = Item("Weaning separation (calf)", {"H": 12, "A": 60}, {"H": 4, "A": 24}, {"H": 24, "A": 120},
               "abrupt weaning at 6 to 8 months: 12 h hurtful and 60 h annoying over 3 to 4 days of calling and pacing. Low a third; high twice.", S["weaning"])
feedlot_items = [
    castr(0.425), dehorn, brand(0.4), weaning,
    Item("Respiratory disease", scale({"D": 12, "H": 72, "A": 120}, 0.18), scale({"D": 6, "H": 48, "A": 72}, 0.08), scale({"D": 24, "H": 120, "A": 240}, 0.35),
         "18% of feedlot cattle with bovine respiratory disease (5 to 44% by year), 12 h disabling, 72 h hurtful, 120 h annoying a case. Low 8%, shorter; high 35%, chronic cases.", S["brd"]),
    Item("Lameness and foot disorders", scale({"D": 6, "H": 84, "A": 168}, 0.05), scale({"D": 2, "H": 48, "A": 96}, 0.02), scale({"D": 12, "H": 168, "A": 336}, 0.12),
         "5% lame in the feedlot (foot rot, injuries), a week hurtful half the time and two weeks annoying. Low 2%; high 12%, twice as long. Our judgment.", S["efsa_beef"]),
    Item("Digestive disorders", {"H": 12, "A": 120}, {"A": 40}, {"D": 6, "H": 48, "A": 360},
         "acidosis and bloat on high-concentrate diets: about 12 h hurtful and 120 h annoying over the finishing period. Low 40 h annoying; high three times and some severe cases.", S["efsa_beef"]),
    Item("Heat stress", {"D": 15, "H": 135, "A": 300}, {"D": 2, "H": 28, "A": 60}, {"D": 80, "H": 700, "A": 1000},
         "about 150 h hurtful or disabling over an 18-month life (half a moderate-to-high-risk year a year), 300 h annoying. Low a fifth; high the very high-risk regions.", S["heat"]),
    Item("Feedlot pens: crowding, mud, cold, no grazing", {"A": 2 * 200}, {"A": 0.5 * 200}, {"A": 6 * 200, "H": 0.3 * 200},
         "about 200 days in a feedlot pen, 2 h a day annoying. Low half an hour; high 6 h and some hurtful.", S["efsa_beef"]),
    dam(1),
]
pasture_items = [
    castr(0.3), brand(0.8), weaning,
    Item("Heat stress", {"D": 60, "H": 520, "A": 1500}, {"D": 10, "H": 110, "A": 300}, {"D": 300, "H": 2200, "A": 3000},
         "about 2.5 years on pasture at about 230 h a year hurtful or disabling, under half the Welfare Footprint Institute's South American average (about 600 h a year across its risk regions: 35% moderate, 35% high, 20% very high, 10% extreme): 580 h in all, a tenth of it disabling, and 1,500 h annoying (600 a year). Low a fifth; high about the South American average itself.", S["heat"]),
    Item("Ticks, flies and worms", {"A": 2 * 900}, {"A": 0.5 * 900}, {"A": 4 * 900, "H": 0.5 * 900},
         "on tropical pasture, 2 h a day annoying over 900 days. Low half an hour; high 4 h and half an hour hurtful. Our judgment.", S["efsa_beef"]),
    Item("Dry-season hunger", {"A": 4 * 120 * 2}, {"A": 1 * 120 * 2}, {"A": 8 * 150 * 2, "H": 2 * 150 * 2},
         "two dry seasons of 120 days with too little forage, 4 h a day annoying. Low 1 h; high 8 h and 2 h hurtful over 150 days. Our judgment.", S["efsa_beef"]),
    Item("Respiratory disease, lameness and injuries", scale({"D": 12, "H": 72, "A": 120}, 0.06), scale({"D": 6, "H": 48, "A": 72}, 0.02), scale({"D": 24, "H": 120, "A": 240}, 0.15),
         "6% a case over the life. Low 2%; high 15%.", S["brd"]),
    dam(1),
]
feedlot_itemised = mc(feedlot_items)
pasture_itemised = mc(pasture_items)
# A dairy-bred animal finished for beef: the feedlot figure without its dam's share (its dam is a dairy cow, in the
# dairy part; its first 8 weeks are the dairy calf figure).
feedlot_dam_share = feedlot_items[-1].d["best"] / feedlot_itemised["best"]
assert feedlot_items[-1].name.startswith("Its dam")
blend = lambda it: {"low": it["low"], "best": math.sqrt(it["best"] * AIM_BEEF), "high": max(it["high"], AIM_BEEF)}
feedlot, pasture = blend(feedlot_itemised), blend(pasture_itemised)

# ------------------------------------------------------------------------------------------------------------
# Live transport, per animal per journey: from loading (or catching) to unloading at the destination, with the
# feed and water withdrawal and waiting on the vehicle; not lairage after unloading, stunning or slaughter
# (sad_factors' slaughter rows; Ambitious Impact's per-animal figures, which for broilers include stunning and
# slaughter, Welfare Footprint's broiler book).
T = {}
T["broiler"] = [
    Item("Catching and crating", {"D": 10 / 60, "H": 20 / 60}, {"D": 3 / 60, "H": 10 / 60}, {"D": 30 / 60, "H": 1},
         "caught by the legs and pushed into crates or modules: 10 minutes disabling (fear, wing flapping) and 20 hurtful. Low 3 and 10 minutes; high 30 minutes and an hour.", S["broiler_doa"]),
    Item("Injuries", add(scale({"H": 6}, 0.034), scale({"D": 3, "H": 3}, 0.01)), add(scale({"H": 3}, 0.004), scale({"D": 1}, 0.002)), add(scale({"H": 12}, 0.08), scale({"D": 6, "H": 6}, 0.03)),
         "3.4% bruised (mostly wings; 6 h hurtful until slaughter) and about 1% with dislocations or fractures (3 h disabling, 3 h hurtful). Low and high: the batch range.", S["broiler_doa"]),
    Item("Heat or cold on the vehicle", {"H": 1}, {"H": 0.25}, {"H": 3, "D": 0.2},
         "an hour hurtful on average (DOA 17 times higher when loaded above 30 °C). Low a quarter hour; high 3 h and some disabling.", S["broiler_doa"]),
    Item("Feed and water withdrawal", {"A": 6}, {"A": 3}, {"A": 12, "H": 2},
         "8 to 12 h without feed or water, about 6 h of it annoying beyond a normal night. Low 3 h; high 12 h and 2 h hurtful.", S["nielsen_duration"]),
    Item("Death on the way", scale({"D": 2}, 0.002), scale({"D": 1}, 0.0008), scale({"D": 3}, 0.008),
         "0.08% to 0.29% dead on arrival, about 2 h disabling before death. Range 0.08% to 0.8%.", S["broiler_doa"]),
]
pig_short = [
    Item("Loading and handling", {"D": 0.25, "H": 0.5}, {"D": 0.1, "H": 0.25}, {"D": 0.75, "H": 1.5},
         "driven up ramps with boards and prods, slipping: a quarter hour disabling and half an hour hurtful. Low 6 and 15 minutes; high three times.", S["pig_losses"]),
    Item("Mixing fights, motion and heat", {"H": 2, "A": 2}, {"H": 0.5, "A": 1}, {"H": 5, "A": 4},
         "fights with unfamiliar pigs, motion sickness and heat: 2 h hurtful and 2 h annoying. Low a quarter; high 2.5 times.", S["nielsen_duration"]),
    Item("Feed and water withdrawal", {"A": 8}, {"A": 4}, {"A": 16, "H": 2},
         "feed withdrawn 12 to 18 h before slaughter, about 8 h of it annoying hunger. Low 4 h; high 16 h and 2 h hurtful.", S["nielsen_duration"]),
    Item("Non-ambulatory and dead pigs", add(scale({"D": 4}, 0.0063), scale({"D": 2}, 0.0015)), add(scale({"D": 2}, 0.003), scale({"D": 1}, 0.0006)), add(scale({"D": 8}, 0.014), scale({"D": 3}, 0.004)),
         "0.63% non-ambulatory (4 h disabling) and 0.15% dead on arrival (2 h disabling before death). Low and high from the published ranges.", S["pig_losses"]),
]
pig_long = [
    Item("Loading and handling", {"D": 0.3, "H": 0.75}, {"D": 0.1, "H": 0.25}, {"D": 1, "H": 2},
         "as on a short journey, plus unloading at breaks or a market.", S["pig_losses"]),
    Item("Fatigue, motion, heat and crowding", {"H": 6, "A": 10}, {"H": 2, "A": 5}, {"H": 16, "A": 20},
         "a journey of about 24 h (piglets and breeding pigs across Europe): 6 h hurtful, 10 h annoying. Low a third; high 2.5 times.", S["nielsen_duration"]),
    Item("Hunger and thirst", {"H": 4, "A": 12}, {"H": 1, "A": 6}, {"H": 10, "A": 20},
         "water from drinkers that many pigs do not use while the vehicle moves: 4 h hurtful thirst or hunger, 12 h annoying. Range a quarter to 2.5 times.", S["nielsen_duration"]),
    Item("Non-ambulatory and dead pigs", add(scale({"D": 6}, 0.015), scale({"D": 3}, 0.003)), add(scale({"D": 3}, 0.006), scale({"D": 2}, 0.001)), add(scale({"D": 12}, 0.03), scale({"D": 6}, 0.008)),
         "about twice the short journey's losses, longer before help.", S["pig_losses"]),
]
cattle_short = [
    Item("Loading, handling and markets", {"D": 0.5, "H": 1}, {"D": 0.15, "H": 0.5}, {"D": 1.5, "H": 3},
         "prods, shouting, slipping and blows at loading, at auction markets and at unloading: half an hour disabling and an hour hurtful. Low a third; high three times.", S["navarro"]),
    Item("Standing in a moving vehicle", {"H": 3, "A": 2}, {"H": 1, "A": 1}, {"H": 6, "A": 4},
         "cattle seldom lie down in a moving truck: balance and fatigue, 3 h hurtful and 2 h annoying over a journey of up to 8 h. Low a third; high twice.", S["efsa_transport"]),
    Item("Hunger and thirst", {"A": 8}, {"A": 4}, {"A": 16, "H": 2},
         "8 h annoying of feed and water withdrawal before and during the journey. Low half; high twice and 2 h hurtful.", S["nielsen_duration"]),
    Item("Bruises and injuries", scale({"H": 12}, 0.3), scale({"H": 6}, 0.15), scale({"H": 24, "D": 1}, 0.5),
         "about 30% bruised in loading and transit, 12 h hurtful until slaughter. Low 15%, 6 h; high half, a day and an hour disabling. Our judgment.", S["efsa_transport"]),
    Item("Heat or cold", {"H": 0.5}, {"H": 0.1}, {"H": 2, "D": 0.2},
         "half an hour hurtful on average. Low a tenth; high 2 h and some disabling.", S["efsa_transport"]),
]
cattle_long = [
    Item("Loading, handling and markets", {"D": 0.6, "H": 1.5}, {"D": 0.2, "H": 0.5}, {"D": 2, "H": 4},
         "as on a short journey, with unloading and reloading at control posts or markets.", S["navarro"]),
    Item("Standing, fatigue and no rest", {"H": 12, "A": 12}, {"H": 5, "A": 6}, {"H": 24, "A": 24},
         "a journey of about 30 h (North America's long hauls; the EU's 29 h with a break, or longer): 12 h hurtful and 12 h annoying, as cattle cannot rest on board. Low 5 and 6 h; high twice.", S["gonzalez"]),
    Item("Hunger and thirst", {"H": 8, "A": 12}, {"H": 2, "A": 8}, {"H": 18, "A": 24},
         "prolonged hunger and thirst, rising with the hours: 8 h hurtful, 12 h annoying. Low 2 and 8 h; high 18 and 24 h.", S["nielsen_duration"]),
    Item("Bruises, injuries and heat or cold", add(scale({"H": 12}, 0.35), {"H": 2}), add(scale({"H": 6}, 0.2), {"H": 0.5}), add(scale({"H": 24, "D": 2}, 0.5), {"H": 6, "D": 0.5}),
         "35% bruised (12 h hurtful) and 2 h hurtful heat or cold. Range about a third to twice. Losses rise sharply after 30 h on a truck.", S["gonzalez"]),
]
sea_day = {"A": 14, "H": 3, "D": 0.2}
cattle_sea = [
    Item("The voyage", scale(sea_day, 12), scale({"A": 10, "H": 1.5, "D": 0.05}, 7), scale({"A": 18, "H": 6, "D": 0.6}, 21),
         "about 12 days at sea (Europe to the Middle East and North Africa 5 to 14, Australia to South-East Asia about 10, to the Middle East about 21): each day 14 h annoying (crowding, ammonia, motion, novel feed), 3 h hurtful and 0.2 h disabling (heat stress, slipping, standing in faeces). Low 7 days, milder; high 21 days at 6 h hurtful and 0.6 h disabling a day.", S["caulfield"]),
    Item("Road legs and port", add(cattle_short[0].h["best"], {"H": 13 + 2, "A": 12 + 8}), add(cattle_short[0].h["low"], {"H": 5, "A": 8}), add(cattle_short[0].h["high"], {"H": 36, "A": 40, "D": 1}),
         "a long road journey to the export port or assembly feedlot and a short one at the destination, with loading at the port: about one long and one short road journey.", S["efsa_transport"]),
    Item("Death and severe illness on board", scale({"D": 24}, 0.002), scale({"D": 12}, 0.0007), scale({"D": 48}, 0.01),
         "0.07% (Australian exports) to about 0.2% (longer and hotter voyages) dying, a day disabling before death. High 1%.", S["navarro"]),
    Item("Slaughter at the destination without stunning", scale({"E": 0.5 / 60, "D": 5 / 60}, 0.7), scale({"E": 0.25 / 60, "D": 2 / 60}, 0.4), scale({"E": 2 / 60, "D": 30 / 60}, 0.9),
         "the change export makes at the end, not domestic slaughter (the slaughter rows): 70% killed without stunning where they land, conscious about half a minute after the cut (excruciating) and 5 minutes disabling restraint and handling. Low 40%; high 90%, 2 minutes and rough handling for half an hour.", S["caulfield"]),
]
sheep_short = [
    Item("Gathering, loading and markets", {"D": 0.2, "H": 0.5}, {"D": 0.05, "H": 0.2}, {"D": 0.6, "H": 1.5},
         "dogs, handling and markets: 12 minutes disabling, half an hour hurtful.", S["efsa_transport"]),
    Item("Journey, hunger and thirst", {"H": 1.5, "A": 8}, {"H": 0.5, "A": 4}, {"H": 4, "A": 16},
         "a journey of up to 8 h with feed withdrawn: 1.5 h hurtful, 8 h annoying.", S["nielsen_duration"]),
]
sheep_sea = [
    Item("The voyage", scale({"A": 14, "H": 4, "D": 0.3}, 15), scale({"A": 10, "H": 2, "D": 0.1}, 7), scale({"A": 18, "H": 8, "D": 1}, 21),
         "about 15 days at sea (Australia to the Middle East about 21 with ports; Europe to the Middle East and North Africa 5 to 12): 14 h annoying, 4 h hurtful (heat stress, ammonia, inanition: some sheep never eat the pellets), 0.3 h disabling a day. Low 7 days, milder; high 21 days, severe heat.", S["sheep_export"]),
    Item("Road legs and assembly feedlot", {"D": 0.3, "H": 6, "A": 20}, {"D": 0.1, "H": 2, "A": 10}, {"D": 1, "H": 16, "A": 40},
         "to the assembly feedlot and port, and at the destination.", S["efsa_transport"]),
    Item("Death on board", scale({"D": 48}, 0.0053), scale({"D": 24}, 0.002), scale({"D": 72}, 0.02),
         "0.53% died on Australia's 2018 voyages, about 2 days disabling before death (inanition, heat). Low 0.2%; high 2%.", S["sheep_export"]),
    Item("Slaughter at the destination without stunning", scale({"E": 0.4 / 60, "D": 5 / 60}, 0.7), scale({"E": 0.2 / 60, "D": 2 / 60}, 0.4), scale({"E": 1.5 / 60, "D": 30 / 60}, 0.9),
         "as for cattle: the change export makes at the end of the journey.", S["caulfield"]),
]
T.update({"pig_short": pig_short, "pig_long": pig_long, "cattle_short": cattle_short, "cattle_long": cattle_long,
          "cattle_sea": cattle_sea, "sheep_short": sheep_short, "sheep_sea": sheep_sea})
TV = {k: mc(v) for k, v in T.items()}

# ------------------------------------------------------------------------------------------------------------
PAIN = ("2026 SADs (days in disabling-pain equivalents, no species weight), built in hours by pain intensity at Ambitious "
        "Impact's 2026 (v2) weights: annoying 0.057, hurtful 0.245, disabling 1, excruciating 11.17 days of disabling pain a "
        f"day (ACE's 2026 SADs summary, Pain Scaling tab, {V2_URL}; sad_factors.pain_weight_annoying_2026 and "
        "pain_weight_hurtful_2026). The low and high are the 5th and 95th percentiles of the components combined: each "
        "component drawn independently between its own low and high, as the site's simulation draws a ranged number (log-normal "
        "split at its best guess, its low and high the 5th and 95th percentiles; normal, floored at zero, where its low is zero), "
        "200,000 draws (scripts/_cattle-transport-facts.py). ")


def items_note(items):
    return " ".join(i.text(n + 1) for n, i in enumerate(items))


def top3(items):
    s = sorted(items, key=lambda i: -i.d["best"])[:3]
    return ", ".join(f"{i.name.lower()} ({i.d['best']:.2g} days)" for i in s)


def rng(v, n=4):
    return {"low": R(v["low"], n), "best": R(v["best"], n), "high": R(v["high"], n)}


rows = []
rows.append({
    "id": "sads_per_dairy_cow_year_2026", "domain": "positive",
    "label": "SADs per dairy cow-year in the milking herd",
    "change": "a year of an adult dairy cow's life in the herd (lactation and dry period), world average; not her journeys or slaughter (the transport and slaughter rows) nor her calves' own suffering (sads_per_dairy_calf_2026)",
    "unit": "SADs / cow-year", "format": "number", "value": rng(dairy_year, 3), "kind": "judgment",
    "source": {"title": "Our itemised build from the dairy-cow literature, with Ambitious Impact's 2026 SADs for a dairy cow (ACE's 2026 SADs summary)",
               "url": V2_URL, "quote": "Dairy cows ... SADs 852.9",
               "note": PAIN + items_note(dairy_items) + f" Itemised: {dairy_itemised['best']:.1f} days a cow-year ({dairy_itemised['low']:.1f} to {dairy_itemised['high']:.1f}). Ambitious Impact's 2026 summary has a dairy cow at 852.9 days over her life (annoying 4,756 days, hurtful 2,315, disabling 14.6; no breakdown by condition is public). Best guess by the rule docs/normalization.md 2.4 sets for an itemised build and an evaluator's figure for the same animal that differ more than twofold and cannot be reconciled item by item: their geometric middle, taken at the level the evaluator publishes, the larger the high end: the life (sads_per_dairy_cow_life_2026), itemised {life_itemised['best']:.1f}, best √({life_itemised['best']:.1f} x 852.9) = {dairy_life['best']:.0f}. This cow-year is derived from it: what that life leaves for her {PRODUCTIVE_YEARS:.2f} years in milk (4.5 lactations 13.5 months apart) once her calf weeks ({calf['best']:.2f}) and {REARING_YEARS:.2f} rearing years ({rearing_year['best']:.2f} a year) are taken out at our itemised figures: ({dairy_life['best']:.1f} - {before_milk:.2f}) / {PRODUCTIVE_YEARS:.2f} = {dairy_year['best']:.1f}. Low: the itemised 5th percentile; high: the larger of the itemised 95th and AIM's life split the same way ((852.9 - {before_milk:.2f}) / {PRODUCTIVE_YEARS:.2f} = {aim_milk_year:.0f}). MECE with the other cattle rows: slaughter-plant handling and stunning are sads_slaughter_violations_cattle and sads_per_livestock_slaughter_gap_closed (breaches only, at the plant); lawful slaughter, lairage and stunning are in no row; journeys are the sads_transport_cattle_* rows, her calves sads_per_dairy_calf_2026; none of those is in this figure.",
               "retrieved": RET},
    "explainer": f"How much a dairy cow suffers in a year in the herd, in days of disabling-pain equivalents (2026 SADs, no species weight): about {dairy_year['best']:.0f}, from {dairy_year['low']:.0f} to {dairy_year['high']:.0f}. Itemised from the studies, the largest parts are {top3(dairy_items)}; mastitis, calving, metabolic disease and losing her calf add less, each a day or less a year. Ambitious Impact's 2026 figure for a dairy cow's life is about {AIM_DAIRY_LIFE / life_itemised['best']:.0f} times our itemised life, so the best guess sits between the two: their geometric middle over her life, with what it leaves for her years in milk here.\n\nUntil December 2026 the site had no cattle figure of its own: the dairy meal took Ambitious Impact's lifetime total, counted at a pig's weight.",
})
rows.append({
    "id": "sads_per_dairy_cow_life_2026", "domain": "positive",
    "label": "SADs per dairy cow life, birth to cull",
    "change": "one dairy cow's life from birth to her last day on the farm: her first 8 weeks as a calf, about 2.15 years of rearing, 4.5 lactations (world average); not her journeys or slaughter",
    "unit": "SADs / cow", "format": "number", "value": rng(dairy_life, 3), "kind": "judgment",
    "source": {"title": "Our itemised build (calf weeks, heifer rearing, years in milk) with Ambitious Impact's 2026 SADs for a dairy cow (ACE's 2026 SADs summary)", "url": V2_URL, "quote": "Dairy cows ... SADs 852.9",
               "note": PAIN + f"Itemised: calf (sads_per_dairy_calf_2026) {calf['best']:.2f} + rearing {REARING_YEARS:.2f} years x {rearing_year['best']:.2f} a year + {PRODUCTIVE_YEARS:.2f} years in milk x the itemised cow-year {dairy_itemised['best']:.2f} (sads_per_dairy_cow_year_2026's note) = {life_itemised['best']:.1f} ({life_itemised['low']:.1f} to {life_itemised['high']:.0f}). Ambitious Impact's 2026 summary has a dairy cow at 852.9 days over her life. Best guess by the rule docs/normalization.md 2.4 sets for an itemised build and an evaluator's figure for the same animal that differ more than twofold and cannot be reconciled item by item: their geometric middle, taken at the level the evaluator publishes, the larger the high end: √({life_itemised['best']:.1f} x 852.9) = {dairy_life['best']:.0f}; sads_per_dairy_cow_year_2026 is derived from it. Low: the itemised 5th percentile; high: AIM's 852.9. Rearing: " + items_note(rearing_items),
               "retrieved": RET},
    "explainer": f"A dairy cow's whole life on the farm, in days of disabling-pain equivalents (2026 SADs): about {dairy_life['best']:.0f}, from {dairy_life['low']:.0f} to {dairy_life['high']:.0f}, almost all of it her {PRODUCTIVE_YEARS:.1f} years in milk. The geometric middle of our itemised life ({life_itemised['best']:.0f}) and Ambitious Impact's (852.9). Used for the suffering behind a serving of milk (sads_per_dairy_meal_replaced) and the replaced meal.",
})
rows.append({
    "id": "sads_per_dairy_calf_2026", "domain": "positive",
    "label": "SADs per dairy-born calf in its first 8 weeks",
    "change": "a calf born on a dairy farm, from birth to 8 weeks old, whether a replacement heifer or a male reared on for veal or beef; not its journeys",
    "unit": "SADs / calf", "format": "number", "value": rng(calf, 3), "kind": "judgment",
    "source": {"title": "EFSA AHAW Panel (2023), Welfare of calves, EFSA Journal 21(3):7896, with the studies itemised", "url": "https://doi.org/10.2903/j.efsa.2023.7896",
               "quote": "respiratory disorders, inability to perform exploratory or foraging behaviour, gastroenteric disorders and group stress being the most frequent across husbandry systems",
               "note": PAIN + items_note(calf_items) + " No Ambitious Impact figure exists for calves. A male calf killed at birth or within days counts only the first items, so the figure is an upper bound for them.",
               "retrieved": RET},
    "explainer": f"How much a dairy-born calf suffers in its first 8 weeks, in days of disabling-pain equivalents (2026 SADs): about {calf['best']:.1f}, from {calf['low']:.1f} to {calf['high']:.1f}. The largest parts: {top3(calf_items)}. Its later life as a veal calf or beef animal is in those figures.",
})
rows.append({
    "id": "sads_per_veal_calf_2026", "domain": "positive",
    "label": "SADs per veal calf, 8 weeks to slaughter",
    "change": "a calf reared for veal from 8 weeks old to slaughter at about 6.5 months (140 days), in European-style group pens; its first 8 weeks are sads_per_dairy_calf_2026, its journeys the transport rows",
    "unit": "SADs / calf", "format": "number", "value": rng(veal, 3), "kind": "judgment",
    "source": {"title": "EFSA AHAW Panel (2012), welfare of cattle kept for beef production and in intensive calf farming systems, EFSA Journal 10(5):2669",
               "url": "https://doi.org/10.2903/j.efsa.2012.2669", "quote": "Non-perforating abomasal lesions affect more than half the population of veal calves.",
               "note": PAIN + items_note(veal_items), "retrieved": RET},
    "explainer": f"How much a veal calf suffers from 8 weeks old to slaughter, in days of disabling-pain equivalents (2026 SADs): about {veal['best']:.1f}, from {veal['low']:.1f} to {veal['high']:.1f}. The largest parts: {top3(veal_items)}.",
})
for sid, label, it_items, it_tot, val, sysdesc in (
    ("sads_per_beef_animal_feedlot_2026", "SADs per beef animal finished in a feedlot", feedlot_items, feedlot_itemised, feedlot,
     "a beef animal from a cow-calf herd, weaned at 6 to 8 months and finished in a feedlot for about 200 days, slaughtered at about 18 months, with its dam's suckler cow-year (1.15 per calf weaned); not its journeys or slaughter"),
    ("sads_per_beef_animal_pasture_2026", "SADs per beef animal raised and finished on pasture", pasture_items, pasture_itemised, pasture,
     "a beef animal raised and finished on pasture over about 2.5 years (the tropical and South American systems that raise most of the world's beef), with its dam's suckler cow-year; not its journeys or slaughter"),
):
    rows.append({
        "id": sid, "domain": "positive", "label": label, "change": sysdesc,
        "unit": "SADs / animal", "format": "number", "value": rng(val, 3), "kind": "judgment",
        "source": {"title": "Our itemised build from the beef-cattle literature, with Ambitious Impact's 2026 SADs for a beef cow (ACE's 2026 SADs summary)",
                   "url": V2_URL, "quote": "Beef cows ... SADs 76.5",
                   "note": PAIN + items_note(it_items) + f" Itemised: {it_tot['best']:.1f} days ({it_tot['low']:.1f} to {it_tot['high']:.1f}). Ambitious Impact's 2026 summary has a beef cow at 76.5 days (annoying 1,013 days, hurtful 48, disabling 5.2, excruciating 0.2; no breakdown is public, and the summary does not say whether it counts the dam); best guess by the rule docs/normalization.md 2.4 sets for an itemised build and an evaluator's figure for the same animal that differ more than twofold and cannot be reconciled item by item: their geometric middle, taken at the level the evaluator publishes, the larger the high end: √({it_tot['best']:.1f} x 76.5) = {val['best']:.1f}. Low: the itemised 5th percentile; high: the larger of the itemised 95th and AIM's figure. MECE: slaughter-plant handling and stunning are sads_slaughter_violations_cattle and sads_per_livestock_slaughter_gap_closed (breaches only, at the plant); lawful slaughter, lairage and stunning are in no row; journeys are the sads_transport_cattle_* rows.",
                   "retrieved": RET},
        "explainer": f"How much one animal raised for beef suffers ({'feedlot-finished' if 'feedlot' in sid else 'pasture-raised'}), with its share of its mother's year, in days of disabling-pain equivalents (2026 SADs): about {val['best']:.0f}, from {val['low']:.0f} to {val['high']:.0f}. Itemised, the largest parts are {top3(it_items)}. Castration, branding and dehorning without pain relief and weaning add less than a day each.",
    })

trows = [
    ("sads_transport_broiler_2026", "a broiler chicken's journey to slaughter", "broiler", "a broiler caught, crated and driven to slaughter (journeys of 1 to 6 h), to unloading at the plant",
     "Broilers' on-farm figure (Ambitious Impact's, from Welfare Footprint's broiler book) covers stunning and slaughter but not catching or transport, so this adds to it. Laying hens are left out: Welfare Footprint's hens book counts depopulation and transport (its chapter 7, about 42 to 62 h disabling for long journeys) and Ambitious Impact's hen figure is built on it."),
    ("sads_transport_pig_short_2026", "a pig's journey to slaughter (up to 8 h)", "pig_short", "a market pig's journey of up to 8 h from farm to slaughter plant, loading to unloading",
     "Slaughter-plant lairage, handling and stunning are the slaughter rows."),
    ("sads_transport_pig_long_2026", "a pig's long journey (over 8 h)", "pig_long", "a journey of about 24 h (weaners, breeding pigs, cull sows across borders), loading to unloading",
     "Slaughter-plant lairage, handling and stunning are the slaughter rows."),
    ("sads_transport_cattle_short_2026", "a cattle journey of up to 8 h", "cattle_short", "one road journey of up to 8 h (farm to farm, market or slaughter plant), with loading, any auction market and unloading",
     "A beef animal makes 2 to 3 such journeys in its life (to market, feedlot, slaughter). Slaughter-plant lairage, handling and stunning are sads_slaughter_violations_cattle and sads_per_livestock_slaughter_gap_closed, and Grandin's audit figures behind them start at unloading."),
    ("sads_transport_cattle_long_2026", "a long cattle journey by road (over 8 h)", "cattle_long", "one road journey of about 30 h (North American long hauls, EU journeys to other member states), loading to unloading",
     "Slaughter-plant handling and stunning are the slaughter rows."),
    ("sads_transport_cattle_sea_export_2026", "a head of cattle exported live by sea", "cattle_sea", "an animal exported live by sea: road to the port, a voyage of about 12 days, unloading and slaughter at the destination, against domestic slaughter",
     "It includes the difference in slaughter at the destination (unstunned there, stunned at home), which no slaughter row counts; the home slaughter it replaces stays in the slaughter rows."),
    ("sads_transport_sheep_short_2026", "a sheep's journey of up to 8 h", "sheep_short", "one road journey of up to 8 h, with gathering, loading, any market and unloading",
     "Slaughter-plant handling and stunning are the slaughter rows."),
    ("sads_transport_sheep_sea_export_2026", "a sheep exported live by sea", "sheep_sea", "a sheep exported live by sea: assembly feedlot and road, a voyage of about 15 days, unloading and slaughter at the destination, against domestic slaughter",
     "It includes the difference in slaughter at the destination (unstunned there, stunned at home)."),
]
for sid, what, key, change, mece in trows:
    v = TV[key]
    first = T[key][0]
    rows.append({
        "id": sid, "domain": "positive", "label": f"SADs per animal for {what}",
        "change": change + "; not lairage after unloading, stunning or slaughter at a domestic plant (the slaughter rows)",
        "unit": "SADs / animal", "format": "small", "value": rng(v, 3), "kind": "judgment",
        "source": {"title": "Our itemised build from the transport literature (EFSA's transport opinions and the studies cited)",
                   "url": "https://doi.org/10.2903/j.efsa.2022.7442" if "broiler" not in sid else "https://doi.org/10.1016/j.vas.2020.100146",
                   "quote": "group stress, handling stress, heat stress, injuries, motion stress, prolonged hunger, prolonged thirst, respiratory disorders, restriction of movement, resting problems and sensory overstimulation" if "broiler" not in sid else "The average DoA was 0.29%, ranging from 0.02% to 1.89% per batch.",
                   "note": PAIN + items_note(T[key]) + " MECE: " + mece + " No Welfare Footprint estimate of live transport exists for these species (its hens chapter 7 is the only one).",
                   "retrieved": RET},
        "explainer": f"The suffering of {what}, in days of disabling-pain equivalents (2026 SADs, no species weight): about {v['best']:.2g}, from {v['low']:.2g} to {v['high']:.2g}. The largest parts: {top3(T[key])}. Used by the replaced meal and by models of transport and live-export campaigns.",
    })

CATTLE_2024_OLD = "Dairy cows, sheep and goats carry the same two figures in AIM's tabs, so the weight serves cattle and other ruminants."
CATTLE_2024_NEW = ("Dairy cows carry the same two figures; sheep and goats the same welfare range and a sentience of 0.896 (2024 tab, "
                   "against cattle's 0.847), so the cattle weight understates their 2024 weight by 5%; their share of the meal is small.")


def restate():
    """Rule cattle-transport-fixes: the rows exist; replace each in place (facts/sad_factors.json round-trips)."""
    p = root / "facts/sad_factors.json"
    t = p.read_text()
    d = json.loads(t)
    assert json.dumps(d, indent=2, ensure_ascii=False) + "\n" == t, "sad_factors.json does not round-trip"
    at = {r["id"]: n for n, r in enumerate(d["rows"])}
    for r in rows:
        old = d["rows"][at[r["id"]]]
        assert set(old) == set(r), (r["id"], set(old) ^ set(r))
        d["rows"][at[r["id"]]] = r
    p.write_text(json.dumps(d, indent=2, ensure_ascii=False) + "\n")
    a = root / "facts/aim_sads.json"
    t = a.read_text()
    if CATTLE_2024_OLD in t:
        a.write_text(t.replace(CATTLE_2024_OLD, CATTLE_2024_NEW))
    print(f"restated {len(rows)} rows in facts/sad_factors.json")


def main():
    if "--print" in sys.argv:
        for r in rows:
            print(r["id"], r["value"])
        print("dairy itemised", dairy_itemised, "aim/yr", aim_dairy_year)
        print("feedlot itemised", feedlot_itemised, "pasture itemised", pasture_itemised, "rearing", rearing_year)
        for name, its in (("dairy", dairy_items), ("calf", calf_items), ("veal", veal_items), ("feedlot", feedlot_items), ("pasture", pasture_items)):
            print(name, [(i.name, round(i.d["best"], 3)) for i in its])
        for k, v in T.items():
            print(k, [(i.name, round(i.d["best"], 4)) for i in v])
        json.dump({"dairy_year": dairy_year, "dairy_life": dairy_life, "calf": calf, "veal": veal, "feedlot": feedlot, "pasture": pasture, "transport": TV},
                  sys.stdout, indent=1)
        sys.exit(0)
    if f'"id": "{rows[0]["id"]}"' in (root / "facts/sad_factors.json").read_text():
        restate()
        return


    def insert_rows(path, new_rows):
        text = path.read_text()
        tail = "\n  ]\n}"
        assert text.rstrip().endswith("]\n}"), path
        i = text.rstrip().rfind("\n  ]")
        blocks = []
        for r in new_rows:
            assert f'"id": "{r["id"]}"' not in text, r["id"]
            s = json.dumps(r, indent=2, ensure_ascii=False)
            blocks.append("\n".join("    " + line for line in s.split("\n")))
        text = text[:i] + ",\n" + ",\n".join(blocks) + tail + "\n"
        path.write_text(text)


    insert_rows(root / "facts/sad_factors.json", rows)

    aim = root / "facts/aim_sads.json"
    t = aim.read_text()
    # The duplicate cattle_2026 row: identical to the first; drop the second copy.
    first = t.find('"id": "cattle_2026"')
    second = t.find('"id": "cattle_2026"', first + 1)
    if second > 0:
        start = t.rfind("\n    {", 0, second)
        end = t.find("\n    }", second) + len("\n    }")
        block = t[start:end]
        assert t[start - 1] == ",", "expected a comma before the duplicate"
        t = t[:start - 1] + t[end:]
    aim.write_text(t)
    insert_rows(aim, [{
        "id": "cattle_2024", "domain": "share",
        "label": "Ambitious Impact's weight for a cow's suffering against a person's (2024 SADs)",
        "unit": "× a person", "format": "percent", "value": 0.586453, "kind": "estimate",
        "source": {"title": "Ambitious Impact, sentience and welfare range estimates used in its SADs (2024 SADs tabs)",
                   "url": "https://docs.google.com/spreadsheets/d/1bgnTeETRkpnyKZZXDhO5OBl6L2a0OYN1ntnYHL6vz34/edit",
                   "cell": "Sentience estimates (2024 SADs)!G5 × Welfare range estimates (2024 SADs)!E5",
                   "quote": "Beef cows: 0.84701 × 0.69238",
                   "note": "0.84701 × 0.69238 = 0.586453 (the cattle_2025 row's note gives the same 2024 figures). " + CATTLE_2024_NEW,
                   "retrieved": RET},
        "explainer": "The cattle weight inside Ambitious Impact's 2024 SADs: an 84.7% chance cattle are sentient times a welfare range of 69.2% of a person's, 58.6% in all. The replaced meal stores each species' 2026 days times its 2024 weight (docs/normalization.md 2.4), so models divide the meal's cattle share by this weight and put Rethink Priorities'-anchored cattle range in.",
    }])
    print(f"wrote {len(rows)} rows to facts/sad_factors.json and cattle_2024 to facts/aim_sads.json")


if __name__ == "__main__":
    main()
