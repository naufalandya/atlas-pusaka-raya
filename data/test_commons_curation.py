# -*- coding: utf-8 -*-
import json
import urllib.request
import urllib.parse
import time
import sys

sys.stdout.reconfigure(encoding='utf-8')

HEADERS = {'User-Agent': 'BudayaGoCulturalBot/3.0 (https://budayago.id; team@budayago.id; verified-cultural-data)'}

with open(r'd:\Andya\Lomba\budayaHackathon\data\bad_items.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

def search_commons(q):
    if not q:
        return None, None
    url = f"https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrsearch={urllib.parse.quote(q)}&gsrlimit=3&prop=imageinfo&iiprop=url|size|mime"
    req = urllib.request.Request(url, headers=HEADERS)
    try:
        with urllib.request.urlopen(req, timeout=8) as resp:
            d = json.loads(resp.read().decode())
            pages = d.get('query', {}).get('pages', {})
            for pid, p in pages.items():
                ii = p.get('imageinfo', [{}])[0]
                u = ii.get('url', '')
                mime = ii.get('mime', '')
                if 'image' in mime and not u.endswith('.pdf') and not u.endswith('.svg'):
                    return p.get('title'), u
    except Exception as e:
        pass
    return None, None

print(f"Testing first 25 bad items against Commons...")
for it in items[:25]:
    time.sleep(0.12)
    t = it['title']
    prov = it['prov']
    sec = it.get('sec', '')
    
    # Try different queries
    title_file, url = (
        search_commons(t) 
        or search_commons(f"{t} {prov}")
        or search_commons(sec)
    )
    print(f"[{prov}] {t} -> {title_file or 'NOT FOUND'}")
