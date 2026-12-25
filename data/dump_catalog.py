# -*- coding: utf-8 -*-
import json

with open(r'd:\Andya\Lomba\budayaHackathon\data\items_to_curate.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

lines = []
current_prov = ''
for it in items:
    if it['prov'] != current_prov:
        current_prov = it['prov']
        lines.append(f"\n=== {current_prov.upper()} ===")
    lines.append(f"{it['id']} | ({it['cat']}) {it['title']} | Sec: {it.get('sec','')}")

with open(r'd:\Andya\Lomba\budayaHackathon\data\all_items_catalog.txt', 'w', encoding='utf-8') as f:
    f.write('\n'.join(lines))
print(f"Written {len(lines)} lines to all_items_catalog.txt")
