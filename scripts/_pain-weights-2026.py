"""Rule pain-weights-2026: every figure in 2026 SADs (days of disabling-pain equivalent, no species weight)
weights hurtful pain at 0.245 and annoying at 0.057 of disabling pain (Ambitious Impact's v2 pain scaling,
sad_factors.pain_weight_hurtful_2026 / pain_weight_annoying_2026), not the unsourced 0.1 / 0.01 some of our
judgments used. Restates those judgments from their hours by pain level."""
import re, sys, os

ROOT = os.getcwd()
done = []


def edit(path, pairs=(), values=None):
    p = os.path.join(ROOT, path)
    s = open(p, encoding="utf8").read()
    for old, new in pairs:
        n = s.count(old)
        if n != 1:
            sys.exit(f"{path}: expected 1 of {old[:80]!r}, found {n}")
        s = s.replace(old, new)
    for row, (lo, best, hi) in (values or {}).items():
        i = s.find(f'"id": "{row}"')
        if i < 0 or s.find(f'"id": "{row}"', i + 1) >= 0:
            sys.exit(f"{path}: row {row} not found once")
        m = re.compile(r'"value": \{[^}]*\}').search(s, i)
        nxt = s.find('"id": "', i + 1)
        if not m or (0 <= nxt < m.start()):
            sys.exit(f"{path}: no value block for {row}")
        block = m.group(0)
        for k, v in (("low", lo), ("best", best), ("high", hi)):
            block, c = re.subn(rf'"{k}": [-0-9.e]+', f'"{k}": {v}', block)
            if c != 1:
                sys.exit(f"{path}: {row} {k}")
        s = s[: m.start()] + block + s[m.end():]
    open(p, "w", encoding="utf8").write(s)
    done.append(path)


OLD_SCALE = "2026 SADs: days of pain weighted by intensity only (disabling 1, hurtful about 0.1, annoying about 0.01), with no species weight (normalization.md 2.4)"
NEW_SCALE = "2026 SADs: days of pain weighted by intensity only (disabling 1, hurtful 0.245, annoying 0.057: sad_factors.pain_weight_hurtful_2026 and pain_weight_annoying_2026, Ambitious Impact's v2 pain scaling), with no species weight (normalization.md 2.4)"

# ---------------------------------------------------------------- facts/sad_factors.json
edit("facts/sad_factors.json", [
    # lab rodent
    ("A month of hurtful pain for the 40% and less for the rest is about 2 days of disabling pain, from 0.3 to 10. " + OLD_SCALE + "; Ambitious Impact publishes no figure for this change, so our judgment.",
     "A month of hurtful pain for the 40% (30 × 0.245 × 0.4 = 2.9) and less for the rest (barren housing and the killing, about 2) is about 5 days of disabling pain, from 0.7 to 25. " + NEW_SCALE + "; Ambitious Impact publishes no figure for this change, so our judgment."),
    # lab covered animal
    ("isolated, restrained and dosed. 10 days, from 2 to 40. " + OLD_SCALE + "; Ambitious Impact publishes no figure for this change, so our judgment.",
     "isolated, restrained and dosed. 25 days, from 5 to 100: most of it is hurtful-level distress, so the figure first set at 10 (2 to 40) on a hurtful weight of about 0.1 is restated at 0.245. " + NEW_SCALE + "; Ambitious Impact publishes no figure for this change, so our judgment."),
    # lab primate
    ("hurtful-level distress for most waking hours, about 14 a day, is 365 × 14/24 × 0.1 ≈ 21 days of disabling pain a year, and procedures (surgery and recovery, restraint, dosing; USDA puts about a quarter of primates in procedures with pain relieved and about 1% unrelieved) add about 10: ≈ 30.",
     "hurtful-level distress for most waking hours, about 14 a day, is 365 × 14/24 × 0.245 ≈ 52 days of disabling pain a year, and procedures (surgery and recovery, restraint, dosing; USDA puts about a quarter of primates in procedures with pain relieved and about 1% unrelieved) add about 10: ≈ 62."),
    ("30, from 10 to 90. 2026 SADs: days of pain weighted by intensity only, with no species weight (normalization.md 2.4); Ambitious Impact publishes no figure for this change.",
     "60, from 20 to 180. " + NEW_SCALE + "; Ambitious Impact publishes no figure for this change."),
    # fur
    ("Our judgment, on two anchors that agree. Hours: mink and foxes",
     "Our judgment, between two anchors. Hours: mink and foxes"),
    ("hurtful-level distress (0.1) for most waking hours, about 14 a day, is 210 × 14/24 × 0.1 ≈ 12 days of disabling pain, plus bite wounds and leg and paw lesions (EFSA) and the killing, about 5 more, ≈ 17.",
     "hurtful-level distress (0.245) for most waking hours, about 14 a day, is 210 × 14/24 × 0.245 ≈ 30 days of disabling pain, plus bite wounds and leg and paw lesions (EFSA) and the killing, about 5 more, ≈ 35."),
    ("22 over seven months, for a caged life of a similar barrenness. 20, from 8 to 60. " + OLD_SCALE + "; Ambitious Impact publishes no figure for this change.",
     "22 over seven months, for a caged life of a similar barrenness, on Ambitious Impact's earlier pain scaling. 30, from 12 to 90. " + NEW_SCALE + "; Ambitious Impact publishes no figure for this change."),
    # fibre and skin
    ("a goat's shearing and transport: 10 days, from 2 to 40. " + OLD_SCALE + "; Ambitious Impact publishes no figure for this change, so our judgment.",
     "a goat's shearing and transport: 25 days, from 5 to 100: mostly hurtful-level distress, so the figure first set at 10 (2 to 40) on a hurtful weight of about 0.1 is restated at 0.245. " + NEW_SCALE + "; Ambitious Impact publishes no figure for this change, so our judgment."),
    # dissection frog
    ("wild capture and shipping, about 2 days of hurtful distress for most hours (≈ 0.2), holding at the supplier for 2 to 3 weeks with a few hours a day of hurtful distress (≈ 0.4), and the killing (≈ 0.1 to 0.3): about 0.8, from 0.2 to 4 (long holding, crowding, slow killing). " + OLD_SCALE + "; Ambitious Impact publishes no figure for this change.",
     "wild capture and shipping, about 2 days of hurtful distress for most hours (2 × 0.245 ≈ 0.5), holding at the supplier for 2 to 3 weeks with a few hours a day of hurtful distress (≈ 1.0), and the killing (≈ 0.1 to 0.3): about 1.7, from 0.5 to 9 (long holding, crowding, slow killing). " + NEW_SCALE + "; Ambitious Impact publishes no figure for this change."),
    # turkey footpad
    ("times the pain it causes each day (about a twentieth of a day of disabling pain)",
     "times the pain it causes each day (about a twelfth of a day of disabling pain)"),
    ("2026 SADs (days in disabling-pain equivalents, no species weight; disabling 1, hurtful 0.1, annoying 0.01). Our judgment, three factors.",
     "2026 SADs (days in disabling-pain equivalents, no species weight; disabling 1, hurtful 0.245, annoying 0.057: sad_factors.pain_weight_hurtful_2026 and pain_weight_annoying_2026). Our judgment, three factors."),
    ("(3) Pain per day with a severe lesion: 0.046 days of disabling-pain equivalent (0.015 to 0.1): about 6 hours of hurtful pain (0.6 h disabling-equivalent) while standing and walking and half an hour of disabling pain, over 24 hours.",
     "(3) Pain per day with a severe lesion: 0.082 days of disabling-pain equivalent (0.03 to 0.18): about 6 hours of hurtful pain (6 × 0.245 = 1.5 h disabling-equivalent) while standing and walking and half an hour of disabling pain, (1.5 + 0.5) / 24."),
    ("0.43 × 60 × 0.046 = 1.19, about 1.2. The ends are a fifth and three times the best guess, not the product of every factor's end (0.09 to 5.4), which would assume all three ends at once.",
     "0.43 × 60 × 0.082 = 2.1. The ends are a fifth and three times the best guess (0.4 and 6.3), not the product of every factor's end (0.18 to 9.7), which would assume all three ends at once."),
    # pig tail docking
    ("No study measures the whole, so the figure is our judgment from the studies of each part, from 0.2 to 2.",
     "No study measures the whole, so the figure is our judgment from the studies of each part, 2.4, from 0.5 to 6."),
    ("2026 SADs (days in disabling-pain equivalents, no species weight; disabling 1, hurtful about 0.1, annoying about 0.01). Our judgment from three parts.",
     "2026 SADs (days in disabling-pain equivalents, no species weight; disabling 1, hurtful 0.245, annoying 0.057: sad_factors.pain_weight_hurtful_2026 and pain_weight_annoying_2026). Our judgment from three parts."),
    ("The days after: about two days of hurtful pain for half of each day, 0.1. Tail guarding from day 6 to day 26 (Tallet et al. 2019): about two hours a day of hurtful pain over three weeks, about 0.2.",
     "The days after: about two days of hurtful pain for half of each day, 2 × 0.5 × 0.245 = 0.25. Tail guarding from day 6 to day 26 (Tallet et al. 2019): about two hours a day of hurtful pain over three weeks, 21 × 2/24 × 0.245 ≈ 0.4."),
    ("annoying-level pain for about two thirds of pigs over roughly two to four months, about 0.3. In all 0.6. Low end: the lasting part absent and the acute part short, 0.2. High end: the neuromas painful to the touch for months at hurtful level some hours a day, 2.",
     "annoying-level pain for about two thirds of pigs over roughly two to four months, about 60 days of it for half of each day on average, 60 × 0.5 × 0.057 = 1.7. In all 0.04 + 0.25 + 0.4 + 1.7 = 2.4. Low end: the lasting part absent and the acute part short, 0.5. High end: the neuromas painful at hurtful level about six hours a day for four months in two thirds of pigs (0.67 × 120 × 6/24 × 0.245 = 4.9) on top of the acute part, 6."),
    # finishing pig enrichment
    ("Our judgment, from 0.1 to 2.\"", "Our judgment, 1.3, from 0.25 to 5.\""),
    ("About an hour a day of hurtful-level frustration over about 150 days from weaning to slaughter is 150 × 1/24 × 0.1 = 0.6; daily rooting material and the other measures remove most of it, 0.5. Low end: farms add a little material and nothing else, 0.1. High end: straw, more space and a partly solid floor, which remove hours a day of frustration and some lameness, 2.",
     "About an hour a day of hurtful-level frustration over about 150 days from weaning to slaughter is 150 × 1/24 × 0.245 = 1.5 (hurtful pain weighted at 0.245 of disabling, sad_factors.pain_weight_hurtful_2026); daily rooting material and the other measures remove most of it, 1.3. Low end: farms add a little material and nothing else, 0.25. High end: straw, more space and a partly solid floor, which remove hours a day of frustration and some lameness, 5."),
    # undocked tail biting
    ("the high end, 1.5, is close to that case.", "the high end, 2.5, is close to that case."),
    ("a severe lesion is about 3 days of disabling pain and 3 weeks of hurtful pain for half the day (infection, healing), about 4; a mild one about 0.2; plus the fear and chasing in pens with an outbreak, about 0.08 a pig: 0.05 × 4 + 0.10 × 0.2 + 0.08 = 0.3. Low end: Nordic rates, 0.05.",
     "a severe lesion is about 3 days of disabling pain and 3 weeks of hurtful pain for half the day (infection, healing; 3 + 21 × 0.5 × 0.245, hurtful weighted as sad_factors.pain_weight_hurtful_2026), about 5.6; a mild one about 0.5; plus the fear and chasing in pens with an outbreak, about 0.2 a pig: 0.05 × 5.6 + 0.10 × 0.5 + 0.2 = 0.53, about 0.5. Low end: Nordic rates, 0.1."),
    ("where 41% had tail lesions at slaughter (Menegon et al. 2025, https://doi.org/10.3390/ani15091250), 1.5.",
     "where 41% had tail lesions at slaughter (Menegon et al. 2025, https://doi.org/10.3390/ani15091250), 2.5."),
], {
    "sads_per_lab_rodent_2026": (0.7, 5, 25),
    "sads_per_lab_covered_animal_year_2026": (5, 25, 100),
    "sads_per_lab_primate_year_2026": (20, 60, 180),
    "sads_per_fur_animal_not_farmed_2026": (12, 30, 90),
    "sads_per_fibre_skin_animal_2026": (5, 25, 100),
    "sads_per_dissection_frog_2026": (0.5, 1.7, 9),
    "sads_per_turkey_footpad_standard": (0.4, 2.1, 6.3),
    "sads_per_pig_tail_docking_2026": (0.5, 2.4, 6),
    "sads_per_finishing_pig_enrichment_2026": (0.25, 1.3, 5),
    "sads_per_undocked_pig_tail_biting_2026": (0.1, 0.5, 2.5),
})

# ---------------------------------------------------------------- facts/companion_animals.json
edit("facts/companion_animals.json", [
    ("Our judgment, read by every charityevals companion-animal model, for free-roaming adults: injuries, parasites, skin disease, infections, hunger and cold over a few years of life on the street, on Ambitious Impact's pain scale (no study measures it). 50 days, 15 to 150.",
     "Our judgment, read by every charityevals companion-animal model, for free-roaming adults: injuries, parasites, skin disease, infections, hunger and cold over a few years of life on the street, on Ambitious Impact's 2026 pain scale (disabling 1, hurtful 0.245, annoying 0.057: sad_factors.pain_weight_hurtful_2026; no study measures it). Hurtful-level illness and hunger for a month or two a year over about three years, 3 × 45 × 0.245 ≈ 33 days, plus the injuries, disease and dying at disabling level, about 35: 70 days, 20 to 200."),
    ("Our judgment for free-roaming young: disease, starvation and trauma (the commonest cause of death in the Nutter et al. study) over days to weeks.",
     "Our judgment for free-roaming young: disease, starvation and trauma (the commonest cause of death in the Nutter et al. study) over days to weeks: about 3 days of disabling pain from severe illness or injury plus three weeks of hunger and cold at hurtful level (21 × 0.245 ≈ 5, sad_factors.pain_weight_hurtful_2026), 8 days, 2 to 25."),
    ("Our judgment on Ambitious Impact's pain scale (disabling 1, hurtful 0.1, annoying 0.01): a screened home with vet care against the likely alternative (a crowded shelter, the street, a home that gave the animal up, private resale) is about two hours of hurtful-level distress a day less plus untreated illness, 0.01 days of disabling pain a day, from 0.003 (animals whose alternative was a settled home) to 0.03 (animals with untreated illness or severe stress).",
     "Our judgment on Ambitious Impact's 2026 pain scale (disabling 1, hurtful 0.245, annoying 0.057: sad_factors.pain_weight_hurtful_2026 and pain_weight_annoying_2026): a screened home with vet care against the likely alternative (a crowded shelter, the street, a home that gave the animal up, private resale) is about two hours of hurtful-level distress a day less (0.245 × 2/24 = 0.02) plus untreated illness, 0.022 days of disabling pain a day, from 0.007 (animals whose alternative was a settled home) to 0.07 (animals with untreated illness or severe stress)."),
    ("Our judgment: a treated infection, injury, dental disease or behavioural crisis shortens weeks of hurtful pain (0.1 a day) to days; about a month of hurtful pain spared is 3 days of disabling pain, from 0.5 (vaccinations, check-ups) to 15 (surgery that ends weeks of severe pain).",
     "Our judgment: a treated infection, injury, dental disease or behavioural crisis shortens weeks of hurtful pain (0.245 of a day of disabling pain a day, sad_factors.pain_weight_hurtful_2026) to days; about a month of hurtful pain spared is 7 days of disabling pain (30 × 0.245), from 1.2 (vaccinations, check-ups) to 30 (surgery that ends weeks of severe pain)."),
], {
    "pain_days_unowned_adult_life": (20, 70, 200),
    "placement_suffering_share_avoided": (0.007, 0.022, 0.07),
    "treatment_pain_days_per_animal": (1.2, 7, 30),
})

HURT = "sad_factors.pain_weight_hurtful_2026"
# ---------------------------------------------------------------- models
edit("models/animal-welfare/aspca-charityevals.json", [
    ("rescue removes most of it. 0.1 days of disabling pain a day (a hurtful day), 0.02 to 0.3.",
     f"rescue removes most of it. 0.245 days of disabling pain a day (a hurtful day, {HURT}), 0.05 to 0.7."),
], {"crl_suffering_share_avoided": (0.05, 0.245, 0.7)})

edit("models/animal-welfare/peta-charityevals-companion-animals.json", [
    ("much of the day at hurtful level; removal ends most of it. 0.1, from 0.02 to 0.3.",
     f"much of the day at hurtful level; removal ends most of it. A hurtful day is 0.245 days of disabling pain ({HURT}): 0.245, from 0.05 to 0.7."),
    ("treatment shortens weeks of hurtful pain to days. 4 days, from 0.5 to 20.",
     f"treatment shortens weeks of hurtful pain (0.245 of a day of disabling pain a day, {HURT}) to days. 10 days, from 1.2 to 50."),
], {"crl_suffering_share_avoided": (0.05, 0.245, 0.7), "gcf_pain_days_per_treated": (1.2, 10, 50)})

edit("models/animal-welfare/peta-charityevals-policy.json", [
    ("a sanctuary removes most of it. 0.1 days of disabling pain a day, from 0.03 to 0.25.",
     f"a sanctuary removes most of it. A hurtful day is 0.245 days of disabling pain ({HURT}): 0.245, from 0.07 to 0.6."),
], {"wild_suffering_share_avoided": (0.07, 0.245, 0.6)})

edit("models/animal-welfare/humane-society-of-the-united-states-charityevals.json", [
    ("are spared hours of hurtful or worse pain a day: a tenth of a day of disabling pain a day, 0.02 to 0.3.",
     f"are spared hours of hurtful or worse pain a day: about a quarter of a day of disabling pain a day (a hurtful day is 0.245, {HURT}), 0.05 to 0.7."),
    ("against a sanctuary's space and veterinary care, about an hour of hurtful pain a day. 5%, 2% to 15%.",
     "against a sanctuary's space and veterinary care, hours of hurtful distress a day, about half the cruelty-response figure. 12%, 5% to 35%."),
], {"rsc_suffering_share_avoided": (0.05, 0.245, 0.7), "snc_suffering_share_avoided": (0.05, 0.12, 0.35)})

edit("models/animal-welfare/dogs-trust-charityevals.json", [
    # shared-figure echoes
    ("Here: Our judgment on Ambitious Impact's pain scale (disabling 1, hurtful 0.1, annoying 0.01). A dog that comes in",
     "Here: Our judgment on Ambitious Impact's 2026 pain scale (disabling 1, hurtful 0.245, annoying 0.057: sad_factors.pain_weight_hurtful_2026 and pain_weight_annoying_2026). A dog that comes in"),
    ("about two hours of hurtful-level distress a day (0.1 × 2/24 = 0.008) plus untreated illness, 0.01 days of disabling pain a day, from 0.003 (mostly settled dogs whose old home would have managed) to 0.03 (dogs with untreated medical or severe anxiety problems).",
     "about two hours of hurtful-level distress a day (0.245 × 2/24 = 0.02) plus untreated illness, 0.022 days of disabling pain a day, from 0.007 (mostly settled dogs whose old home would have managed) to 0.07 (dogs with untreated medical or severe anxiety problems)."),
    ("about twice the rehoming figure (0.02), 0.005 to 0.06.",
     "about twice the rehoming figure (0.044), 0.012 to 0.14."),
    ("spends hours a day anxious (hurtful, 0.1). Two hours of hurtful distress a day removed in about a third of the dogs gives 0.1 × 2/24 / 3 ≈ 0.003 days of disabling pain a day; Dog School puppies mostly have no problem to fix (the low end, 0.0005), clinical cases more (0.01).",
     f"spends hours a day anxious (hurtful, 0.245 of disabling pain, {HURT}). Two hours of hurtful distress a day removed in about a third of the dogs gives 0.245 × 2/24 / 3 ≈ 0.007 days of disabling pain a day; Dog School puppies mostly have no problem to fix (the low end, 0.001), clinical cases more (0.025)."),
    ("shortens weeks of hurtful pain (0.1 a day) to days; about a month of hurtful pain spared is 3 days of disabling pain, from 0.5 (minor treatments, deworming) to 15 (surgery that saves weeks of severe pain).",
     f"shortens weeks of hurtful pain (0.245 a day, {HURT}) to days; about a month of hurtful pain spared is 7 days of disabling pain (30 × 0.245), from 1.2 (minor treatments, deworming) to 30 (surgery that saves weeks of severe pain)."),
    ("a few days of severe illness or injury plus weeks of hunger at a hurtful level: 8 days of disabling pain, 2 to 25.",
     "a few days of severe illness or injury plus weeks of hunger at a hurtful level (about 3 + 21 × 0.245): 8 days of disabling pain, 2 to 25."),
    ("at a hurtful level part of the time (0.1 a day for a month or two a year) and dies of injury or disease: 50 days, 15 to 150.",
     "at a hurtful level part of the time (0.245 a day for a month or two a year, about 33 days over three years) and dies of injury or disease (about 35 more): 70 days, 20 to 200."),
], {"sup_suffering_share_avoided": (0.012, 0.044, 0.14), "prev_suffering_share_avoided": (0.001, 0.007, 0.025)})

# ---------------------------------------------------------------- method and skills
edit(".claude/skills/build-cea/references/families/companion-animals.md", [
    ("Days are counted on Ambitious Impact's pain scale (disabling 1, hurtful about a tenth, annoying about\na hundredth of a day of disabling pain), in the animal's own terms: no species weight goes in before\nthe `ced_` rows.",
     "Days are counted on Ambitious Impact's 2026 pain scale (disabling 1, hurtful 0.245, annoying 0.057,\nexcruciating about 11 days of disabling pain a day: `@sad_factors.pain_weight_hurtful_2026` and\n`pain_weight_annoying_2026`, normalization.md 2.4), in the animal's own terms: no species weight goes in\nbefore the `ced_` rows. Show the arithmetic (two hours of hurtful distress a day: 0.245 × 2/24 = 0.02)."),
])
edit(".claude/skills/build-cea/scripts/gen-templates.py", [
    ("Ambitious Impact's pain scale (disabling 1, hurtful about 0.1, annoying about 0.01 of a day of disabling pain) applied to the hours of each pain the care removes",
     "Ambitious Impact's 2026 pain scale (disabling 1, hurtful 0.245, annoying 0.057 of a day of disabling pain: @sad_factors.pain_weight_hurtful_2026 and pain_weight_annoying_2026) applied to the hours of each pain the care removes"),
])
edit("docs/normalization.md", [
    ("sheets and its 2024 meal sheet use 2024 SADs; its 2025 sheets use 2025 SADs; its 2026 sheets use AIM's v2 SADs, intensity-weighted days with no species weight (`@aim_sads.<s>_2026` = 1). Each `@sad_factors` fact",
     "sheets and its 2024 meal sheet use 2024 SADs; its 2025 sheets use 2025 SADs; its 2026 sheets use AIM's v2 SADs, intensity-weighted days with no species weight (`@aim_sads.<s>_2026` = 1). **Pain intensities in 2026 SADs** (decided 2026-12-02): every figure of ours in 2026 SADs, a shared fact or a model's own judgment, weights a day of pain by AIM's v2 pain scaling, as its Pain Scaling sheet gives it and ACE's 2026 sheet applies it to every species: annoying 0.057, hurtful 0.245 (`@sad_factors.pain_weight_annoying_2026`, `pain_weight_hurtful_2026`), disabling 1, excruciating about 11.2. Not a tenth and a hundredth, which no source gives. A judgment built from hours by pain level shows the arithmetic with these weights; one stated directly in days of disabling pain says which levels it counts. Each `@sad_factors` fact"),
])

# the template JSON is generated from gen-templates.py
import subprocess
subprocess.run([sys.executable, ".claude/skills/build-cea/scripts/gen-templates.py"], check=True, cwd=ROOT, stdout=subprocess.DEVNULL)

# ---------------------------------------------------------------- PR 65's carp figure (value holds; the note shows the weights)
edit("facts/sad_factors.json", [
    ("a few hours of hypoxic distress (surfacing, gasping, suppressed feeding) at hurtful to disabling intensity.",
     "a few hours of hypoxic distress (surfacing, gasping, suppressed feeding) at hurtful to disabling intensity, at the 2026 pain weights (docs/normalization.md 2.4: hurtful 0.245 and annoying 0.057 of a day of disabling pain, Ambitious Impact's v2): about 3 hours hurtful and 1 disabling is 0.245 × 3/24 + 1/24 = 0.07; low end 3 hours hurtful alone (0.03), high end about 5 hours disabling (0.2)."),
])

# ---------------------------------------------------------------- PR 66's slaughter and broiler footpad figures (its thread's patch)
subprocess.run(["git", "apply", "scripts/_pain-weights-2026-pr66.patch"], check=True, cwd=ROOT)
print("applied PR 66's patch")
print("edited", len(done), "files")
