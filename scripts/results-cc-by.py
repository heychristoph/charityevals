"""results.csv with only the rows licensed CC BY 4.0, for dataset listings (docs/dataset-listing.md).

Every row of /data/results.csv names its model's licence (src/lib/licence.ts, licenceOf): charityevals' own
models are CC BY 4.0, some evaluators publish under CC BY 4.0 too ("CC BY 4.0 (Zenodo record ...)"), and the
rest keep terms a CC BY listing can't carry: GiveWell's CC BY-NC-SA 3.0 US, other non-commercial licences, all
rights reserved, or no licence stated. This keeps a row only when its licence is "CC BY 4.0" or starts with
"CC BY 4.0 (", and drops the rest.

Usage: python3 scripts/results-cc-by.py [in.csv|URL] [out.csv]
  defaults: https://charityevals.org/data/results.csv  ->  results-cc-by-4.0.csv
  (after `npm run build`, dist/data/results.csv is the same file for the commit you built)
"""
import csv
import io
import sys
import urllib.request
from collections import Counter

src = sys.argv[1] if len(sys.argv) > 1 else "https://charityevals.org/data/results.csv"
out = sys.argv[2] if len(sys.argv) > 2 else "results-cc-by-4.0.csv"

if src.startswith("https://"):
    text = urllib.request.urlopen(src).read().decode("utf-8")
else:
    text = open(src, encoding="utf-8").read()

rows = list(csv.DictReader(io.StringIO(text)))
open_row = lambda r: r["licence"] == "CC BY 4.0" or r["licence"].startswith("CC BY 4.0 (")
kept = [r for r in rows if open_row(r)]

with open(out, "w", encoding="utf-8", newline="") as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0].keys()), lineterminator="\n")
    w.writeheader()
    w.writerows(kept)

dropped = Counter(r["licence"].split(" (")[0][:60] for r in rows if not open_row(r))
print(f"{out}: kept {len(kept)} of {len(rows)} rows (CC BY 4.0). Dropped:")
for lic, n in dropped.most_common():
    print(f"  {n:4}  {lic}")
