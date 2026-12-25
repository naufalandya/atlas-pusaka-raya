import json
from collections import defaultdict

with open(r'd:\Andya\Lomba\budayaHackathon\data\all_representations_current.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

by_province = defaultdict(list)
for item in items:
    by_province[item['province_name']].append(item)

print(f"Total Provinces: {len(by_province)}")
for p, prov_items in sorted(by_province.items()):
    dash_items = [i for i in prov_items if i['id'].startswith('REP-')]
    under_items = [i for i in prov_items if i['id'].startswith('REP_')]
    print(f"{p}: total={len(prov_items)} (REP-={len(dash_items)}, REP_={len(under_items)})")
