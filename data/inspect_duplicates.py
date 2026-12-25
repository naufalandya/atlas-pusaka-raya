# -*- coding: utf-8 -*-
import json
from collections import defaultdict

with open(r'd:\Andya\Lomba\budayaHackathon\data\verified_cultural_dataset.json', 'r', encoding='utf-8') as f:
    d = json.load(f)

url_to_items = defaultdict(list)
for r in d['representations']:
    url_to_items[r['image_url']].append(r)

print('=== DUPLICATE URLS (count >= 2) ===')
for url, items in sorted(url_to_items.items(), key=lambda x: -len(x[1])):
    if len(items) >= 2:
        reasons = list(set(it.get('verification_reason', '') for it in items))
        print(f"\n{len(items)} items | Reasons: {reasons[:3]} | URL: {url[:70]}...")
        for it in items[:4]:
            print(f"   -> [{it['province_name']}] ({it['category']}) {it['title']} (ID: {it['id']})")
