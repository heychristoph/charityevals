"""Rule pain-weights-2026-anchors: a judgment in 2026 SADs anchored on another species' suffering takes Ambitious
Impact's 2026 (v2) figure for it, as ACE's 2026 SADs summary gives it, not a 2024 or 2025 SADs figure with the hen
or fish weight taken out, which sits on AIM's earlier pain scaling. Restates the anchors of the juvenile fish,
black soldier fly, mealworm, silkworm, layer cockerel and wild fish figures (and the comparisons that quote them)."""
import os, re, sys

ROOT = os.getcwd()

ACE26 = "https://docs.google.com/spreadsheets/d/14D-LlxdO88dVXyY9FlNJd6oJfX9PCCIJCKavTERTQEU/edit"
BROILERS = ("ACE's 2026 SADs summary of Ambitious Impact's v2 SADs (" + ACE26 + ", 'Fast growing breed broilers' and "
            "'Slow growing breed broilers') gives a fast-growing broiler 5.2 intensity-weighted days over its about 42 "
            "days and a slower-growing one 4.3 over about 56 (Welfare Footprint's slaughter ages, "
            "https://welfarefootprint.org/broilers: 42 days at 61 g a day, about 56 at 45 to 46 g)")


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


edit("facts/sad_factors.json", [
    # ------------------------------------------------------------ juvenile fish nursery
    ("set at about one and a half times what more space alone spares a broiler each day (the shared figure), since density is one of several nursery changes.",
     "set at about one and a half times what more space alone spares a broiler each day (a sixth of what the slower-growing breed spares it, in Ambitious Impact's 2026 figures), since density is one of several nursery changes."),
    ("Disabling-pain-equivalent days averted per larva-day: 0.01 (0.002 to 0.04), anchored on the shared broiler figure for a management change alone, more space (sads_per_broiler_space_only 0.1 over a broiler's about 42 days, Ambitious Impact's 2025 hen weight 0.347 taken out: 0.0069 a day), times about 1.5 for the nursery changes beyond density (water quality, feeding, handling); not the full broiler standard (0.044 a day), whose gain is mostly its breed change. 17 × 0.01 = 0.17; ends 15 × 0.002 = 0.03 and 20 × 0.04 = 0.8.",
     "Disabling-pain-equivalent days averted per larva-day: 0.012 (0.0026 to 0.047), anchored on a management change alone for a broiler, more space, which the shared figure (sads_per_broiler_space_only) sets at a sixth of the breed change's gain: " + BROILERS + ", 0.124 and 0.077 a day, a gain of 0.047 a day, a sixth of it 0.0078; times about 1.5 for the nursery changes beyond density (water quality, feeding, handling). The low end is a third of the space figure, the high end the breed's whole daily gain, not more, since that gain is mostly the breed's. 17 × 0.012 = 0.2; ends 15 × 0.0026 = 0.04 and 20 × 0.047 = 0.94, taken as 0.9. Until December 2026 the anchor was the shared space figure in 2025 SADs with Ambitious Impact's 2025 hen weight taken out (0.0069 a day), on AIM's earlier pain scaling: 0.17, 0.03 to 0.8."),
    # ------------------------------------------------------------ carp water quality (value holds; its comparison)
    ("close to the shared figure for more space alone for a broiler (sads_per_broiler_space_only, 0.0069 a day with Ambitious Impact's 2025 hen weight taken out) and below the carp nursery figure (sads_per_juvenile_fish_nursery_reform, 0.01 a day, which adds density and handling)",
     "close to what more space alone spares a broiler a day (a sixth of the slower-growing breed's daily gain in Ambitious Impact's 2026 figures, 0.0078, as in sads_per_juvenile_fish_nursery_reform) and below the carp nursery figure (sads_per_juvenile_fish_nursery_reform, 0.012 a day, which adds density and handling)"),
    ("It is close to what more space alone spares a broiler each day (the shared figure).",
     "It is close to what more space alone spares a broiler each day (in Ambitious Impact's 2026 figures)."),
    # ------------------------------------------------------------ layer cockerel (value holds)
    ("a daily rate set a little below a slower-growing broiler's, from the shared figures for chickens reared for meat.",
     "a daily rate set a little below a slower-growing broiler's, from Ambitious Impact's 2026 figures for chickens reared for meat."),
    ("Per day: 0.065 (0.03 to 0.12) disabling-pain-equivalent days, anchored on the shared figures for chickens reared for meat: a conventional broiler's life is 2.53 SADs in 2024 SADs (lives.sads_per_broiler) over Ambitious Impact's 2024 hen weight 0.464, 5.45 intensity-weighted days over 44.5 days (lives.lifespan_days_broiler), 0.12 a day, the high end; a slower-growing broiler under the Better Chicken Commitment is spared 0.64 2025 SADs of it (sads_per_broiler_bcc, over the 2025 weight 0.347: 1.84 days), leaving 3.6 days, about 0.08 a day",
     "Per day: 0.065 (0.03 to 0.12) disabling-pain-equivalent days, anchored on Ambitious Impact's 2026 figures for chickens reared for meat: " + BROILERS + ". A fast-growing broiler's day holds 0.12, the high end; a slower-growing broiler's, the breed the Better Chicken Commitment asks for, about 0.08"),
    # ------------------------------------------------------------ black soldier fly larva
    ("set at about a ninth of what a broiler's life holds each day (the shared broiler figure), plus its death",
     "set at about a ninth of what a fast-growing broiler's life holds each day (Ambitious Impact's 2026 figure), plus its death"),
    ("Disabling-pain-equivalent days a day while reared: 0.015 (0.004 to 0.06), about a ninth (a thirtieth to a half) of a broiler's whole-life figure a day, 2.53 SADs over about 42 days in Ambitious Impact's 2024 SADs (ACE's global meal replacement estimates 2024, 'SADs per year (global)', farmed birds lower bound; the 2024 hen weight 0.464 taken out: 5.45 days, 0.13 a day)",
     "Disabling-pain-equivalent days a day while reared: 0.014 (0.004 to 0.06), about a ninth (a thirtieth to a half) of a fast-growing broiler's whole-life figure a day, 5.2 intensity-weighted days over about 42 days in Ambitious Impact's 2026 SADs (ACE's 2026 SADs summary, " + ACE26 + ", 'Fast growing breed broilers'), 0.124 a day; until December 2026, 0.015, from the 2024 SADs broiler with the hen weight taken out (0.13 a day, AIM's earlier pain scaling)"),
    ("16 x 0.015 + 0.05 = 0.29, rounded to 0.3;", "16 x 0.014 + 0.05 = 0.27;"),
    # ------------------------------------------------------------ mealworm (the fly's daily rate)
    ("Disabling-pain-equivalent days a day while reared: 0.015 (0.004 to 0.06), the black soldier fly figure's rate",
     "Disabling-pain-equivalent days a day while reared: 0.014 (0.004 to 0.06), the black soldier fly figure's rate"),
    ("75 x 0.015 + 0.05 = 1.18, rounded to 1.2;", "75 x 0.014 + 0.05 = 1.1;"),
    # ------------------------------------------------------------ silkworm disease death (value holds)
    ("set at about twice a broiler's average day.", "set at about twice a fast-growing broiler's average day (Ambitious Impact's 2026 figure)."),
    ("about twice the average day of a broiler's life (2.53 SADs over about 42 days in Ambitious Impact's 2024 SADs, its 2024 hen weight 0.464 taken out: 5.45 days, 0.13 a day)",
     "about twice the average day of a fast-growing broiler's life (5.2 intensity-weighted days over about 42 days in Ambitious Impact's 2026 SADs, ACE's 2026 SADs summary, " + ACE26 + ", 'Fast growing breed broilers': 0.124 a day)"),
    # ------------------------------------------------------------ silkworm survivor (value holds)
    ("about a thirteenth of a broiler's average day (0.13, as in sads_per_silkworm_disease_death) and a little below the shared figure for a farmed black soldier fly larva (sads_per_farmed_bsf_larva, 0.015 a day)",
     "about a twelfth of a fast-growing broiler's average day (0.124, as in sads_per_silkworm_disease_death) and a little below the shared figure for a farmed black soldier fly larva (sads_per_farmed_bsf_larva, 0.014 a day)"),
    # ------------------------------------------------------------ wild fish caught for feed
    ("our judgment, anchored on the figure inside Ambitious Impact's suffering-adjusted days for a farmed salmon's slaughter alone, raised a little for a death by asphyxiation without stunning.",
     "our judgment, anchored on Ambitious Impact's 2026 figure for a wild-caught fish's capture and death, raised a little for a small fish landed to die out of water."),
    ("\"title\": \"ACE, Global meal replacement estimates (2024), 'SADs per year (global)' tab, row 'Wild-caught fishes': lower bound 'Salmon slaughter only'\"",
     "\"title\": \"ACE, 2026 SADs summary sheet (Ambitious Impact's v2 SADs: days by pain intensity and days in disabling-pain equivalents, per species), 'Wild-caught fishes'\""),
    ("\"url\": \"https://docs.google.com/spreadsheets/d/1aih91kFSwOc09TJl34gJxmJY6WHOZfwHtwML2OfS9Rg/edit\",\n        \"cell\": \"SADs per year (global)!C2:D2\",\n        \"quote\": \"Wild-caught fishes, 78.77, Salmon slaughter only, 0.03, Cleaner fish, 38.31\",",
     "\"url\": \"" + ACE26 + "\",\n        \"cell\": \"Wild-caught fishes, rows 65-71\",\n        \"quote\": \"Excruciating pain,0.00150,0.01676\","),
], values={
    "sads_per_juvenile_fish_nursery_reform": (0.04, 0.2, 0.9),
    "sads_per_farmed_bsf_larva": (0.05, 0.27, 1.6),
    "sads_per_farmed_mealworm": (0.23, 1.1, 7.5),
    "sads_per_wild_fish_caught": (0.01, 0.04, 0.3),
})

# the wild fish note, whole (its anchor changes)
p = os.path.join(ROOT, "facts/sad_factors.json")
s = open(p, encoding="utf8").read()
i = s.find('"id": "sads_per_wild_fish_caught"')
j = s.find('"note": "2026 SADs (days of pain weighted by intensity, no species weight). Anchor: Ambitious Impact\'s SADs for a farmed salmon', i)
k = s.find('",\n', j)
if i < 0 or j < 0 or k < 0:
    sys.exit("wild fish note not found")
s = s[:j] + ('"note": "2026 SADs (days of pain weighted by intensity, no species weight). Anchor: Ambitious Impact\'s 2026 SADs for a wild-caught fish\'s capture and death, 0.027 intensity-weighted days: 0.0015 days of excruciating pain (0.017 at 11.2 times disabling), 0.0089 of disabling, 0.0052 of hurtful and 0.0007 of annoying, about 23 minutes in all, two of them excruciating. A small wild fish caught at night by light-fishing and seines and landed to die out of water or on drying racks dies of asphyxiation and crushing, unstunned, over minutes to hours: best guess the anchor with its disabling and hurtful time doubled, 0.027 + 0.0089 + 0.0013 = 0.037, about 0.04; from 0.01 (a death a third as long, crushed in the net) to 0.3 (an hour and a half of disabling pain and half an hour of excruciating: 0.0625 + 0.0208 × 11.2 = 0.3). Until December 2026 the anchor was Ambitious Impact\'s 2024 SADs for a farmed salmon\'s slaughter alone (0.03, its 2024 fish weight 0.274 taken out: 0.11 days), on its earlier pain scaling: 0.15, 0.02 to 1. Only the capture and death: the shortened wild life, whose welfare has no sourced figure, is not counted (docs/normalization.md 2.25).') + s[k:]
r = s.find('"retrieved": "2026-11-29"', j)
if r < 0 or r > s.find('"explainer"', j):
    sys.exit("wild fish retrieved not found")
s = s[:r] + '"retrieved": "2026-12-02"' + s[r + len('"retrieved": "2026-11-29"'):]
open(p, "w", encoding="utf8").write(s)

# ------------------------------------------------------------ turkey footpad (value holds; the scale comparison)
edit("facts/sad_factors.json", [
    ("for scale, the shared full Better Chicken Commitment figure (sads_per_broiler_bcc, 0.64 at the 2025 hen weight) is about 1.8 days unweighted over a broiler's six weeks.",
     "for scale, the shared full Better Chicken Commitment figure (sads_per_broiler_bcc, 0.64 at the 2025 hen weight) is about 1.8 days unweighted over a broiler's six weeks on AIM's earlier pain scaling, and in its 2026 figures a slower-growing breed's life holds 0.9 days fewer than a fast-growing one's (4.3 against 5.2, ACE's 2026 SADs summary)."),
])

# ------------------------------------------------------------ the rule, in normalization.md 2.4
edit("docs/normalization.md", [
    ("Not a tenth and a hundredth, which no source gives.",
     "Not a tenth and a hundredth, which no source gives. A judgment anchored on another species' suffering takes Ambitious Impact's 2026 figure for it, as ACE's 2026 SADs summary gives it (a fast-growing broiler 5.2 days, a slower-growing one 4.3, a wild-caught fish's capture and death 0.027), not a 2024 or 2025 SADs figure with the hen or fish weight taken out, which sits on AIM's earlier pain scaling (decided 2026-12-02)."),
])
