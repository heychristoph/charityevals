#!/usr/bin/env python3
"""Where the money goes: each US charity's latest Form 990, read into its file (`form_990` in charities/<id>.json).

Usage:
  python3 scripts/form-990.py [CHARITY_ID ...] [--dry-run] [--list]
      Every charity whose file already holds a `form_990` (refreshed to the latest filing), plus every charity
      whose file or US giving route names a Form 990 filer (found below); or only the ids given.
      --list     only show which EIN each charity resolves to, and from where (no filing is read)
      --dry-run  read the filings and print what would be written, writing nothing

What it reads (public IRS e-file data, through scripts/irs-990.py's range reads of the bulk zips):
  1. The IRS e-file indexes https://apps.irs.gov/pub/epostcard/990/xml/<Y>/index_<Y>.csv of the last three
     submission years (one download each, cached a day), for each EIN's returns and the EIN behind an e-file
     object id that a charity file cites.
  2. The charity's EIN, in this order: the `form_990.ein` already in its file; the filer of the Form 990 its
     `spending` cites (an IRS object id, a ProPublica filing link or an "EIN" in the source); an EIN or a
     ProPublica organisation link elsewhere in its file; the EIN of its US giving route
     (giving/charities/<id>.json). SKIP below leaves out filers that are not the charity itself.
  3. Its latest full Form 990 (a 990-EZ has no functional split, a 990-PF no Part IX; neither is read),
     the highest object id winning among amendments, and from it:
       - Part IX line 25: total functional expenses and columns B (programme services), C (management and
         general) and D (fundraising);
       - Part VII Section A: the top executive, the current officer whose title names the chief executive
         (CEO or chief executive), else the executive director, else the president (not a vice president),
         the best paid of the first of these that anyone's title matches; their pay is columns D + E + F
         (reportable compensation from the organisation and from related organisations, and the estimated
         other compensation). No such officer: no pay is written.
  Each figure is written with the filing's tax year, the end of its period, the IRS object id and a link to
  the filing as ProPublica's Nonprofit Explorer renders it (the IRS's own XML, read here, is the bulk zip).
  Nothing is estimated: a charity whose filing can't be found or read keeps what its file had and is listed.

Network: sequential, a short pause between charities; the index downloads are ~90 MB each.
"""
import argparse, csv, datetime, importlib.util, io, json, os, re, sys, tempfile, time
import xml.etree.ElementTree as ET

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
spec = importlib.util.spec_from_file_location("irs990", os.path.join(ROOT, "scripts", "irs-990.py"))
irs = importlib.util.module_from_spec(spec)
spec.loader.exec_module(irs)

PAUSE = 1.0
# Filers a charity's file names that are not the charity itself (a fiscal sponsor, a US fundraising arm that
# only grants to it), with why: their 990 says nothing about the charity's own pay or overhead.
SKIP = {
    "industrious-labs": "its file cites the Tides Foundation, its fiscal sponsor, whose 990 covers Tides",
    **dict.fromkeys(["better-season-project", "first-embrace", "neev"], "its US route is Anti Entropy, its fiscal sponsor"),
    "development-innovation-lab": "the 990 is the University of Chicago's, of which the lab is a small part",
    "johns-hopkins-center-for-health-security": "the 990 is Johns Hopkins University's, of which the centre is a small part",
    "johns-hopkins-university": "the page is about trials GiveWell funded there; the university's 990 says nothing about them",
    # A US arm (a national section, an office or a "friends of" fundraiser) of a charity run from elsewhere:
    # its overhead and its head's pay are not the charity's.
    "amnesty-international": "Amnesty International of the USA is one national section",
    "birdlife-international": "Friends of BirdLife is its US fundraising arm",
    "compassion-in-world-farming": "Compassion in World Farming Inc is its US office",
    "doctors-without-borders": "MSF USA is one of MSF's sections; the page covers MSF as a whole",
    "educate-girls": "the US entity funds the Indian charity",
    "friendship-bench": "Friendship Bench Inc is the US charity that funds the Zimbabwean programme",
    "giving-what-we-can": "Giving What We Can USA Inc is the US donation entity of a UK organisation",
    "lafiya-nigeria": "Global Distribution Fund Inc is a US entity; the charity is Lafiya Nigeria Ltd",
    "longview-philanthropy": "Longview Philanthropy USA Inc is the US arm of a UK organisation",
    "malengo": "Malengo Inc is the US entity of a German charity",
    "msi-reproductive-choices": "MSI US is the US affiliate of a UK charity",
    "norwegian-refugee-council": "NRC USA is the US fundraising office",
    "raising-the-village": "Friends of Raising the Village is its US fundraising arm",
    "save-the-children": "the page is Save the Children UK; the 990 is Save the Children Federation (US)",
    "shamiri-institute": "Shamiri Institute Inc is the US charity; the programme is run by the Kenyan entity",
    "shelterbox": "ShelterBox USA is one of the UK charity's affiliates",
    "teaching-at-the-right-level-africa": "Empower Learning Africa USA Inc is the US arm of the Kenyan organisation",
    "unicef": "the 990 is the US Fund for UNICEF's, not UNICEF's",
    "world-food-programme": "the 990 is World Food Program USA's, not WFP's",
}


def ein_fmt(e):
    e = re.sub(r"\D", "", str(e)).zfill(9)
    return f"{e[:2]}-{e[2:]}"


def load_index(year):
    """{EIN: [rows]} and {OBJECT_ID: row} of submission year `year` (None if not published)."""
    url = f"{irs.BASE}/{year}/index_{year}.csv"
    try:
        raw = irs.cached(f"index:{url}", lambda: irs.curl(url), max_age=86400)
    except Exception:
        return None
    by_ein, by_obj = {}, {}
    keep = ("EIN", "TAX_PERIOD", "SUB_DATE", "TAXPAYER_NAME", "RETURN_TYPE", "OBJECT_ID", "XML_BATCH_ID")
    for r in csv.DictReader(io.StringIO(raw.decode("utf-8", "replace"))):
        r = {k: r.get(k, "") for k in keep}
        r["_Y"] = year
        by_ein.setdefault(r["EIN"].lstrip("0"), []).append(r)
        by_obj[r["OBJECT_ID"]] = r
    return by_ein, by_obj


def resolve(cid, charity, giving, by_obj):
    """(EIN, where it came from) for a charity, or (None, why)."""
    if cid in SKIP:
        return None, "skipped: " + SKIP[cid]
    if charity.get("form_990", {}).get("ein"):
        return charity["form_990"]["ein"], "form_990"

    def find(text):
        m = re.search(r"\b(\d{18})\b", text)
        if m and m.group(1) in by_obj and "990" in text:
            return by_obj[m.group(1)]["EIN"], "object id " + m.group(1)
        m = re.search(r"propublica\.org/nonprofits/organizations/(\d{7,9})", text)
        if m:
            return m.group(1), "ProPublica link"
        m = re.search(r"\bEIN:? ?(\d{2}-?\d{7})\b", text)
        if m:
            return m.group(1), "EIN in the text"
        return None

    src = (charity.get("spending") or {}).get("source", "")
    if "990" in src and (hit := find(src)):
        return ein_fmt(hit[0]), "spending source, " + hit[1]
    if hit := find(json.dumps(charity)):
        return ein_fmt(hit[0]), "charity file, " + hit[1]
    for r in (giving or {}).get("routes", []):
        if r.get("via") == "charity" and "US" in r.get("countries", []):
            if hit := find(json.dumps(r)):
                return ein_fmt(hit[0]), "US giving route, " + hit[1]
    return None, "no EIN"


def latest_990(ein, indexes):
    rows = [r for idx in indexes for r in idx[0].get(ein.replace("-", "").lstrip("0"), [])]
    full = [r for r in rows if r["RETURN_TYPE"].upper().replace("-", "") == "990"]
    if not full:
        kinds = sorted({r["RETURN_TYPE"] for r in rows})
        return None, f"no full Form 990 in the indexes ({', '.join(kinds) or 'no returns'})"
    full.sort(key=lambda r: (r["TAX_PERIOD"], r["OBJECT_ID"]))
    return full[-1], None


def read_xml(row):
    """The filing's XML bytes and the bulk zip it was read from."""
    name = f"{row['OBJECT_ID']}_public.xml"
    batches, _ = irs.candidate_batches(row, row["_Y"])
    with tempfile.TemporaryDirectory() as d:
        out = os.path.join(d, name)
        for b in batches:
            url = f"{irs.BASE}/{row['_Y']}/{b}.zip"
            try:
                if irs.extract(url, name, out):
                    with open(out, "rb") as f:
                        return f.read(), url
            except Exception:
                continue
    return None, None


def strip_ns(root):
    for el in root.iter():
        if "}" in el.tag:
            el.tag = el.tag.split("}", 1)[1]
    return root


def num(el, tag):
    v = el.findtext(tag)
    return int(round(float(v))) if v not in (None, "") else 0


EXEC_TIERS = [
    re.compile(r"\b(chief executive|ceo)\b", re.I),
    re.compile(r"(?<!deputy )(?<!associate )(?<!assistant )\bexecutive director\b", re.I),
    re.compile(r"(?<!vice )(?<!vice-)\bpresident\b", re.I),
]
NOT_EXEC = re.compile(r"\b(former|fmr|past|deputy|vice|emerit)", re.I)


def top_executive(ret):
    people = []
    for g in ret.iter("Form990PartVIISectionAGrp"):
        if (g.findtext("FormerOfcrDirectorTrusteeInd") or "").upper() in ("X", "TRUE", "1"):
            continue
        name = g.findtext("PersonNm") or g.findtext("BusinessName/BusinessNameLine1Txt")
        title = (g.findtext("TitleTxt") or "").strip()
        if not name or NOT_EXEC.search(title):
            continue
        d, e, f = num(g, "ReportableCompFromOrgAmt"), num(g, "ReportableCompFromRltdOrgAmt"), num(g, "OtherCompensationAmt")
        people.append({"name": " ".join(name.split()), "title": title, "from_org": d, "from_related": e, "other": f, "total": d + e + f})
    for tier in EXEC_TIERS:
        hits = [p for p in people if tier.search(p["title"])]
        if hits:
            # The best paid: in a year the post changed hands, the title as filed says who held it when.
            return max(hits, key=lambda p: p["total"])
    return None


def read_filing(row, ein):
    data, zip_url = read_xml(row)
    if data is None:
        return None, f"object {row['OBJECT_ID']} not found in the {row['_Y']} bulk zips"
    root = strip_ns(ET.fromstring(data))
    ret = root.find("ReturnData/IRS990")
    if ret is None:
        return None, "the filing has no IRS990 part"
    g = ret.find("TotalFunctionalExpensesGrp")
    if g is None or not num(g, "TotalAmt"):
        return None, "no Part IX total functional expenses"
    hdr = root.find("ReturnHeader")
    period_end = hdr.findtext("TaxPeriodEndDt")
    tax_year = int(hdr.findtext("TaxYr") or period_end[:4])
    filer = " ".join(t for t in (hdr.findtext("Filer/BusinessName/BusinessNameLine1Txt"), hdr.findtext("Filer/BusinessName/BusinessNameLine2Txt")) if t) or row["TAXPAYER_NAME"]
    out = {
        "ein": ein,
        "filer": " ".join(filer.split()),
        "tax_year": tax_year,
        "period_end": period_end,
        "object_id": row["OBJECT_ID"],
        "url": f"https://projects.propublica.org/nonprofits/organizations/{ein.replace('-', '')}/{row['OBJECT_ID']}/full",
        "xml": zip_url,
        "total": num(g, "TotalAmt"),
        "programme": num(g, "ProgramServicesAmt"),
        "management": num(g, "ManagementAndGeneralAmt"),
        "fundraising": num(g, "FundraisingAmt"),
    }
    if out["programme"] + out["management"] + out["fundraising"] != out["total"]:
        return None, f"Part IX columns {out['programme']}+{out['management']}+{out['fundraising']} don't add to {out['total']}"
    top = top_executive(ret)
    if top:
        out["top_pay"] = top
    out["retrieved"] = datetime.date.today().isoformat()
    return out, None


def write(path, charity, entry):
    """The charity file with `form_990` set, keeping its key order (after `spending` when there is one)."""
    items = [(k, v) for k, v in charity.items() if k != "form_990"]
    keys = [k for k, _ in items]
    at = keys.index("spending") + 1 if "spending" in keys else (keys.index("summary") + 1 if "summary" in keys else len(keys))
    items.insert(at, ("form_990", entry))
    with open(path, "w", encoding="utf-8") as f:
        f.write(json.dumps(dict(items), indent=2, ensure_ascii=False) + "\n")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("ids", nargs="*")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--list", action="store_true")
    a = ap.parse_args()
    now = datetime.date.today().year
    indexes = [i for i in (load_index(y) for y in (now, now - 1, now - 2)) if i]
    by_obj = {k: v for idx in indexes for k, v in idx[1].items()}
    cdir, gdir = os.path.join(ROOT, "charities"), os.path.join(ROOT, "giving", "charities")
    ids = a.ids or sorted(f[:-5] for f in os.listdir(cdir) if f.endswith(".json"))
    done, missed = 0, []
    for cid in ids:
        path = os.path.join(cdir, cid + ".json")
        charity = json.load(open(path, encoding="utf-8"))
        gp = os.path.join(gdir, cid + ".json")
        giving = json.load(open(gp, encoding="utf-8")) if os.path.exists(gp) else None
        ein, how = resolve(cid, charity, giving, by_obj)
        if not ein:
            if a.ids or how.startswith("skipped"):
                missed.append((cid, how))
            continue
        if a.list:
            print(f"{cid:45} {ein}  {how}")
            continue
        row, why = latest_990(ein, indexes)
        entry = None
        if row:
            entry, why = read_filing(row, ein)
            time.sleep(PAUSE)
        if not entry:
            missed.append((cid, f"EIN {ein} ({how}): {why}"))
            continue
        top = entry.get("top_pay")
        print(f"{cid:40} {entry['filer'][:40]:40} {entry['period_end']} total {entry['total']:>12,} prog {entry['programme'] / entry['total']:.0%}"
              + (f"  {top['title'][:30]!r} {top['total']:,}" if top else "  no top executive"), flush=True)
        if not a.dry_run:
            write(path, charity, entry)
        done += 1
    if not a.list:
        print(f"\n{done} charities written" + (" (dry run)" if a.dry_run else ""))
    for cid, why in missed:
        print(f"left out {cid}: {why}", file=sys.stderr)


if __name__ == "__main__":
    main()
