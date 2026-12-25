import sqlite3
import json
import urllib.request
import urllib.parse
import re
import time

HEADERS = {'User-Agent': 'BudayaGoCulturalBot/1.0 (hackathon@budayago.id; cultural-research)'}

def clean_term(title):
    t = title.split('&')[0].split('/')[0].split('•')[0].strip()
    # Remove common prefixes
    t = re.sub(r'^(Burung|Pusaka|Kain|Baju|Alat Musik|Tradisi|Senjata|Rumah Adat|Tarian|Tari|Masjid|Candi|Benteng|Ikan|Kue|Gulai|Sate|Nasi|Soto)\s+', '', t, flags=re.I)
    return t.strip()

def fetch_wiki_image(title, lang="id"):
    url = f"https://{lang}.wikipedia.org/w/api.php?action=query&prop=pageimages&format=json&piprop=original|thumbnail&pithumbsize=1000&redirects=1&titles={urllib.parse.quote(title)}"
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=6) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            pages = data.get('query', {}).get('pages', {})
            for pid, pdata in pages.items():
                if pid != "-1":
                    thumb = pdata.get('thumbnail', {}).get('source')
                    orig = pdata.get('original', {}).get('source')
                    img = thumb or orig
                    if img and not img.endswith('.pdf') and not img.endswith('.svg'):
                        return img
    except Exception:
        pass
    return None

def fetch_commons_image(query):
    url = f"https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrsearch={urllib.parse.quote(query)}&gsrlimit=3&prop=imageinfo&iiprop=url|size|mime"
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=6) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            pages = data.get('query', {}).get('pages', {})
            for pid, pdata in pages.items():
                imageinfo = pdata.get('imageinfo', [{}])[0]
                img = imageinfo.get('url', '')
                mime = imageinfo.get('mime', '')
                if img and 'image' in mime and not img.endswith('.pdf') and not img.endswith('.svg'):
                    return img
    except Exception:
        pass
    return None

# Load items from DB
db_path = r'd:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db'
conn = sqlite3.connect(db_path)
conn.row_factory = sqlite3.Row
c = conn.cursor()
c.execute("SELECT id, province_name, category, title, secondary_title, description FROM province_representations ORDER BY province_name, id")
rows = [dict(r) for r in c.fetchall()]
conn.close()

print(f"Total rows in DB: {len(rows)}")

# Test on first 30 rows
success = 0
for r in rows[:30]:
    t = r['title']
    cleaned = clean_term(t)
    img = fetch_wiki_image(t) or fetch_wiki_image(cleaned) or fetch_commons_image(cleaned) or fetch_commons_image(t)
    matched = "FOUND" if img else "MISSING"
    if img: success += 1
    print(f"[{r['province_name']}] {t} -> {matched} ({img[:60] if img else 'NONE'}...)")

print(f"\nTested 30 rows: {success}/30 found automatically.")
