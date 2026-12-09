"""Rule pledge-cost (9 Dec 2026; docs/normalization.md 2.21): a corporate pledge's branch owns the resource cost of the
change it credits, the same as a law's, and the egg and pork market side effects are two shared figures instead of one.

1. facts/compliance_costs.json: cage_free_battery_cost_ratio, broiler_ecc_cost_per_bird_eur, broiler_space_only_cost_share,
   cost_price_level_lmic. facts/sad_factors.json: egg_market_leakage_share, pork_market_leakage_share,
   egg_to_chicken_substitution_share (the bundled cage_crate_market_leakage_share goes).
2. Every pledge branch of our own models, the ACE imports (our view only, `published` 0) and the ideas get a
   `<branch>_compliance_uov` row and the egg branches a leakage and a substitution row.
Models are edited by exact raw replacement of one row's text (or one formula string), never re-serialised.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RULE = "Rule pledge-cost (9 Dec 2026)"
exec(open(ROOT / "scripts/_pledge-cost-lib.py").read())
exec(open(ROOT / "scripts/_pledge-cost-models.py").read())
for name, text in files.items():
    (ROOT / name).write_text(text)
