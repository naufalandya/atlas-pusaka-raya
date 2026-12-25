import urllib.request
import json
import urllib.parse

HEADERS = {'User-Agent': 'BudayaGoCulturalBot/2.0 (hackathon@budayago.id; verified-cultural-data)'}

def get_real_wiki_image(title, lang="id"):
    url = f"https://{lang}.wikipedia.org/w/api.php?action=query&prop=pageimages&format=json&piprop=original|thumbnail&pithumbsize=960&redirects=1&titles={urllib.parse.quote(title)}"
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=10) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            pages = data.get('query', {}).get('pages', {})
            for pid, pdata in pages.items():
                if pid != "-1":
                    thumb = pdata.get('thumbnail', {}).get('source')
                    orig = pdata.get('original', {}).get('source')
                    return thumb or orig
    except Exception as e:
        return f"Error: {e}"
    return None

test_items = [
    "Istana Siak Sri Inderapura",
    "Rendang",
    "Batik Megamendung",
    "Benteng Belgica",
    "Pempek",
    "Soto Banjar",
    "Gudeg",
    "Reog (kolektif)",
    "Reog Ponorogo",
    "Tari Kecak",
    "Taman Nasional Komodo",
    "Raja Ampat",
    "Taman Nasional Bunaken",
    "Pasar Terapung Lok Baintan",
    "Benteng Fort Marlborough",
    "Danau Kelimutu"
]

for item in test_items:
    img = get_real_wiki_image(item)
    # Check live status
    live_status = "UNKNOWN"
    if img and img.startswith('http'):
        try:
            req2 = urllib.request.Request(img, headers=HEADERS, method='HEAD')
            with urllib.request.urlopen(req2, timeout=5) as r2:
                live_status = f"200 OK ({r2.headers.get('Content-Length')} bytes)"
        except Exception as e:
            live_status = f"FAIL: {e}"
    print(f"{item} -> {live_status}\n  URL: {img}")
