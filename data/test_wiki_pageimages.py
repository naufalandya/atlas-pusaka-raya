import urllib.request
import json
import urllib.parse

def get_wiki_image(title, lang="id"):
    url = f"https://{lang}.wikipedia.org/w/api.php?action=query&prop=pageimages&format=json&piprop=original|thumbnail&pithumbsize=800&titles={urllib.parse.quote(title)}"
    req = urllib.request.Request(url, headers={'User-Agent': 'BudayaGoBot/1.0 (hackathon@budayago.id)'})
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            pages = data.get('query', {}).get('pages', {})
            for pid, pdata in pages.items():
                if pid == "-1":
                    return None
                orig = pdata.get('original', {}).get('source')
                thumb = pdata.get('thumbnail', {}).get('source')
                return thumb or orig
    except Exception as e:
        return f"Error: {e}"
    return None

test_topics = [
    ("Masjid Raya Baiturrahman", "id"),
    ("Rencong", "id"),
    ("Saman (tarian)", "id"),
    ("Rumoh Aceh", "id"),
    ("Kuah beulangong", "id"),
    ("Serune kalee", "id"),
    ("Rumah Gadang", "id"),
    ("Ulos", "id"),
    ("Candi Borobudur", "id"),
    ("Angklung", "id"),
    ("Kujang", "id"),
    ("Pinisi", "id"),
    ("Tongkonan", "id"),
    ("Sasando", "id"),
    ("Honai", "id")
]

for t, lang in test_topics:
    img = get_wiki_image(t, lang)
    print(f"{t}: {img}")
