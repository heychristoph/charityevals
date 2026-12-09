"""Rule broiler-breeders (Dec 2026): the Better Chicken Commitment figure adds the parent stock's chronic hunger.

A slower-growing breed's parents need no severe feed restriction. Welfare Footprint (Quantifying pain in broiler
chickens, ch. 6 "Breeders", https://welfarefootprint.org/broilers): each fast-growing breeder female spends nearly
2,000 hours in disabling and over 4,000 in hurtful pain from chronic hunger, and lays 120-140 broilers; the switch
averts at least about 1,800 and 2,700 (its Figure 6, a minimum). On v2 weights that is (1,800 + 2,700 x 0.245) / 24
= 103 days a female, 0.79 days a broiler. The space-only, alarms and selection facts stay anchored on the broiler's
own part (they don't change the parents' feeding).
"""
import json
from pathlib import Path

root = Path(__file__).resolve().parent.parent
W25 = 0.347334
p = root / "facts/sad_factors.json"
d = json.loads(p.read_text())
row = next(r for r in d["rows"] if r["id"] == "sads_per_broiler_bcc")
v = row["value"]
breeder = {"low": 0.4, "best": (1800 + 2700 * 0.245) / 24 / 130, "high": 1.0}  # days a broiler
new = {k: float(f"{v[k] + breeder[k] * W25:.4g}") for k in v}
row["value"] = new
row["source"]["note"] = (
    "Breeders added (rule broiler-breeders, 9 Dec 2026): the parent stock's chronic hunger, which a slower-growing "
    "breed's parents are largely spared. Welfare Footprint, broilers ch. 6 (https://welfarefootprint.org/broilers): "
    "a fast-growing breeder female nearly 2,000 h disabling and over 4,000 h hurtful from hunger, 120-140 broilers "
    "each; averted at least about 1,800 h and 2,700 h: (1,800 + 2,700 x 0.245) / 24 / 130 = "
    f"{breeder['best']:.2f} days a broiler (0.4 to 1.0), x the 2025 hen weight, added to the broiler's own "
    f"{v['best']:.4f} (range ends added alike): {new['best']}. " + row["source"]["note"])
row["explainer"] = (
    "Includes the broiler's parents: a slower-growing breed spares its breeder mothers most of the chronic hunger "
    "fast-growing breeders are kept in (about 0.8 days of disabling-pain equivalents a broiler on the 2026 basis, "
    "Welfare Footprint), on top of the broiler's own gain (about 1.4 days).\n\n" + row["explainer"])
p.write_text(json.dumps(d, indent=2, ensure_ascii=False) + "\n")
print(v, "->", new)
