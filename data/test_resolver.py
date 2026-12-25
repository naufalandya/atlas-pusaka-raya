import urllib.request
import urllib.parse
import json
import re

HEADERS = {'User-Agent': 'BudayaGoCulturalBot/1.0 (hackathon@budayago.id; cultural-research)'}

def clean_search_term(raw_title):
    # Remove extra descriptive fluff
    term = raw_title.split('&')[0].split('/')[0].strip()
    term = re.sub(r'^(Burung|Pusaka|Kain|Baju|Alat Musik|Tradisi|Senjata|Rumah Adat|Tarian|Tari|Masjid|Candi|Benteng)\s+', '', term, flags=re.I)
    return term.strip()

def resolve_image(query, lang="id"):
    # 1. Try Wikipedia pageimage with query
    search_candidates = [query, clean_search_term(query)]
    
    for candidate in search_candidates:
        if not candidate: continue
        url = f"https://{lang}.wikipedia.org/w/api.php?action=query&prop=pageimages&format=json&piprop=original|thumbnail&pithumbsize=1000&redirects=1&titles={urllib.parse.quote(candidate)}"
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=8) as resp:
                data = json.loads(resp.read().decode('utf-8'))
                pages = data.get('query', {}).get('pages', {})
                for pid, pdata in pages.items():
                    if pid != "-1":
                        thumb = pdata.get('thumbnail', {}).get('source')
                        orig = pdata.get('original', {}).get('source')
                        if thumb or orig:
                            return {'source': 'wikipedia', 'url': thumb or orig, 'title': pdata.get('title')}
        except Exception:
            pass

    # 2. Try Wikipedia opensearch to find article title
    url = f"https://{lang}.wikipedia.org/w/api.php?action=opensearch&format=json&search={urllib.parse.quote(clean_search_term(query))}&limit=2"
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=8) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            if len(data) > 1 and len(data[1]) > 0:
                best_match = data[1][0]
                # Query pageimage for best_match
                img_url = f"https://{lang}.wikipedia.org/w/api.php?action=query&prop=pageimages&format=json&piprop=original|thumbnail&pithumbsize=1000&redirects=1&titles={urllib.parse.quote(best_match)}"
                req2 = urllib.request.Request(img_url, headers=HEADERS)
                with urllib.request.urlopen(req2, timeout=8) as resp2:
                    data2 = json.loads(resp2.read().decode('utf-8'))
                    pages = data2.get('query', {}).get('pages', {})
                    for pid, pdata in pages.items():
                        if pid != "-1":
                            thumb = pdata.get('thumbnail', {}).get('source')
                            orig = pdata.get('original', {}).get('source')
                            if thumb or orig:
                                return {'source': f'opensearch:{best_match}', 'url': thumb or orig, 'title': pdata.get('title')}
    except Exception:
        pass

    # 3. Try Wikimedia Commons search
    comm_url = f"https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrsearch={urllib.parse.quote(clean_search_term(query))}&gsrlimit=1&prop=imageinfo&iiprop=url|size|mime"
    try:
        req = urllib.request.Request(comm_url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=8) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            pages = data.get('query', {}).get('pages', {})
            for pid, pdata in pages.items():
                imageinfo = pdata.get('imageinfo', [{}])[0]
                img = imageinfo.get('url')
                if img:
                    return {'source': 'commons', 'url': img, 'title': pdata.get('title')}
    except Exception:
        pass

    return None

test_queries = [
    "Kupiah Meukeutop",
    "Cempala Kuneng",
    "Serune Kalee",
    "Rencong Meucugek",
    "Masjid Baiturrahman",
    "Tari Saman Gayo",
    "Rumoh Aceh",
    "Kuah Beulangong",
    "Payas Agung",
    "Jalak Bali",
    "Gamelan Gong Kebyar",
    "Keris Tayuhan Bali",
    "Pura Uluwatu",
    "Tari Kecak",
    "Subak Bali",
    "Ayam Betutu",
    "Tenun Gringsing"
]

for q in test_queries:
    res = resolve_image(q)
    print(f"[{q}] -> {res}")
