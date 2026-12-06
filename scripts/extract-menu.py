"""Extract data/menu.json from data/catalogue-v3.source.md (Catalogue produits maitre v3, 2026-10-23).
Prices are copied from the catalogue, never invented."""
import json, re, sys
src = open(sys.argv[1], encoding="utf-8").read()
src = src.replace("\\", "")
def money(s):
    m = re.search(r"(\d+),(\d{2})", s)
    return round(int(m.group(1)) + int(m.group(2)) / 100, 2) if m else None
cats, cur_cat, item = [], None, None
def flush():
    global item
    if item and cur_cat is not None:
        cur_cat["items"].append(item)
    item = None
for line in src.splitlines():
    line = line.rstrip()
    m = re.match(r"^## (.+?) \((\d+)\)\s*$", line)
    if m:
        flush(); cur_cat = {"name": m.group(1), "count": int(m.group(2)), "items": []}; cats.append(cur_cat); continue
    if line.startswith("## "):
        flush(); cur_cat = None; continue
    m = re.match(r"^### (.+)$", line)
    if m and cur_cat is not None:
        flush(); item = {"name": m.group(1).strip()}; continue
    if item is None: continue
    m = re.match(r"^- \*\*(.+?) :\*\* (.*)$", line)
    if not m: continue
    k, v = m.group(1), m.group(2).strip()
    if k.startswith("Prix plateforme"): item["delivery"] = money(v)
    elif k.startswith("Prix en succursale"): item["pickup"] = money(v)
    elif k.startswith("Formats"): item["formats"] = v
    elif k.startswith("Description"): item["description"] = v
flush()
total = sum(len(c["items"]) for c in cats)
bad = [c["name"] for c in cats if len(c["items"]) != c["count"]]
json.dump({"source": "Catalogue produits maitre v3 (2026-10-23)", "categories": cats}, open("data/menu.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("categories", len(cats), "items", total, "count mismatches", bad)
