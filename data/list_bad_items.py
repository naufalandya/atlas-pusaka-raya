# -*- coding: utf-8 -*-
import json

with open(r'd:\Andya\Lomba\budayaHackathon\data\bad_items.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

print(f"Total items needing exact curation: {len(items)}")
for idx, it in enumerate(items, 1):
    sec = it.get('sec', '')
    print(f"{idx}. [{it['prov']}] ({it['cat']}) {it['title']} | ID: {it['id']} | Sec: {sec}")
