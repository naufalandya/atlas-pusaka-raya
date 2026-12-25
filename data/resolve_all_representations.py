import sqlite3
import json
import urllib.request
import urllib.parse
import re
import os
import sys

# Set UTF-8 output
sys.stdout.reconfigure(encoding='utf-8')

HEADERS = {'User-Agent': 'BudayaGoVerifier/2.0 (hackathon@budayago.id; verified-cultural-data)'}

db_path = r'd:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db'
conn = sqlite3.connect(db_path)
conn.row_factory = sqlite3.Row
c = conn.cursor()

c.execute("""
    SELECT id, province_name, island, category, title, secondary_title, 
           emoji, asset_key, min_zoom, city_regency, description, 
           badge_color, accent_color, unesco_status, tags, is_popular, lat, lng 
    FROM province_representations 
    ORDER BY province_name, id
""")
rows = [dict(r) for r in c.fetchall()]
conn.close()

print(f"Total rows to map: {len(rows)}")

# Load pre-curated high-precision cultural entity mappings
from exact_cultural_map import EXACT_CULTURAL_MAP

# Cache for resolved wiki queries so we don't repeat lookups
CACHE_FILE = r'd:\Andya\Lomba\budayaHackathon\data\wiki_query_cache.json'
wiki_cache = {}
if os.path.exists(CACHE_FILE):
    try:
        with open(CACHE_FILE, 'r', encoding='utf-8') as f:
            wiki_cache = json.load(f)
    except Exception:
        wiki_cache = {}

def save_cache():
    with open(CACHE_FILE, 'w', encoding='utf-8') as f:
        json.dump(wiki_cache, f, indent=2, ensure_ascii=False)

def query_wiki_image(query, lang="id"):
    if not query:
        return None
    q = query.strip()
    if q in wiki_cache:
        return wiki_cache[q]
    
    url = f"https://{lang}.wikipedia.org/w/api.php?action=query&prop=pageimages&format=json&piprop=original|thumbnail&pithumbsize=1000&redirects=1&titles={urllib.parse.quote(q)}"
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=7) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            pages = data.get('query', {}).get('pages', {})
            for pid, pdata in pages.items():
                if pid != "-1":
                    thumb = pdata.get('thumbnail', {}).get('source')
                    orig = pdata.get('original', {}).get('source')
                    img = thumb or orig
                    if img and not img.endswith('.pdf') and not img.endswith('.svg'):
                        wiki_cache[q] = img
                        return img
    except Exception:
        pass
    
    # Try opensearch to get exact article name
    url2 = f"https://{lang}.wikipedia.org/w/api.php?action=opensearch&format=json&search={urllib.parse.quote(q)}&limit=1"
    try:
        req2 = urllib.request.Request(url2, headers=HEADERS)
        with urllib.request.urlopen(req2, timeout=7) as resp2:
            data2 = json.loads(resp2.read().decode('utf-8'))
            if len(data2) > 1 and len(data2[1]) > 0:
                best = data2[1][0]
                img2 = query_wiki_image(best, lang)
                if img2:
                    wiki_cache[q] = img2
                    return img2
    except Exception:
        pass

    wiki_cache[q] = None
    return None

def query_commons_image(query):
    if not query:
        return None
    k = f"commons:{query.strip()}"
    if k in wiki_cache:
        return wiki_cache[k]
    
    url = f"https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrsearch={urllib.parse.quote(query)}&gsrlimit=1&prop=imageinfo&iiprop=url|size|mime"
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=7) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            pages = data.get('query', {}).get('pages', {})
            for pid, pdata in pages.items():
                imageinfo = pdata.get('imageinfo', [{}])[0]
                img = imageinfo.get('url', '')
                mime = imageinfo.get('mime', '')
                if img and 'image' in mime and not img.endswith('.pdf') and not img.endswith('.svg'):
                    wiki_cache[k] = img
                    return img
    except Exception:
        pass
    
    wiki_cache[k] = None
    return None

resolved_manifest = []
unmatched = []

for idx, r in enumerate(rows):
    title = r['title']
    prov = r['province_name']
    tags = json.loads(r['tags']) if r.get('tags') else []
    
    matched_img = None
    match_reason = None
    
    # 1. Check exact curated map first
    for key, img_url in EXACT_CULTURAL_MAP.items():
        if key.lower() in title.lower() or any(key.lower() in t.lower() for t in tags):
            matched_img = img_url
            match_reason = f"exact_curated:{key}"
            break
            
    # 2. Try tag[0] query
    if not matched_img and tags:
        primary_tag = tags[0]
        # Skip generic tags like "WBTb", "Kuliner", "UNESCO", "Tari", "Kesenian", "Senjata"
        if primary_tag.lower() not in ["unesco", "wbtb", "kuliner", "senjata", "tari", "kesenian", "tradisional", "wastra", "alat musik"]:
            img = query_wiki_image(primary_tag) or query_commons_image(primary_tag)
            if img:
                matched_img = img
                match_reason = f"primary_tag:{primary_tag}"
                
    # 3. Try clean title
    if not matched_img:
        clean_t = title.split('&')[0].split('/')[0].split('•')[0].strip()
        clean_t = re.sub(r'^(Burung|Pusaka|Kain|Baju|Alat Musik|Tradisi|Senjata|Rumah Adat|Tarian|Tari|Masjid|Candi|Benteng)\s+', '', clean_t, flags=re.I).strip()
        img = query_wiki_image(clean_t) or query_wiki_image(f"{clean_t} {prov}") or query_commons_image(f"{clean_t} {prov}")
        if img:
            matched_img = img
            match_reason = f"clean_title:{clean_t}"
            
    # 4. Try full title
    if not matched_img:
        img = query_wiki_image(title) or query_commons_image(title)
        if img:
            matched_img = img
            match_reason = "full_title"
            
    r_copy = dict(r)
    r_copy['image_url'] = matched_img or ""
    r_copy['match_reason'] = match_reason or "UNMATCHED"
    
    if matched_img:
        resolved_manifest.append(r_copy)
    else:
        unmatched.append(r_copy)
        
    if idx % 25 == 0:
        print(f"Progress: {idx}/{len(rows)} | Matched: {len(resolved_manifest)}, Unmatched: {len(unmatched)}")
        save_cache()

save_cache()
print("\n" + "="*60)
print(f"Total Rows: {len(rows)}")
print(f"Successfully Matched: {len(resolved_manifest)} ({len(resolved_manifest)/len(rows)*100:.1f}%)")
print(f"Unmatched: {len(unmatched)}")
print("="*60)

with open(r'd:\Andya\Lomba\budayaHackathon\data\unmatched_sample.json', 'w', encoding='utf-8') as f:
    json.dump([{'id': u['id'], 'prov': u['province_name'], 'title': u['title'], 'tags': u['tags']} for u in unmatched], f, indent=2, ensure_ascii=False)
