import urllib.request
import urllib.parse
import json

def search_wikimedia(query):
    url = f"https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrsearch={urllib.parse.quote(query)}&gsrlimit=3&prop=imageinfo&iiprop=url|size|mime"
    req = urllib.request.Request(url, headers={'User-Agent': 'BudayaGoBot/1.0 (hackathon@budayago.id)'})
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            pages = data.get('query', {}).get('pages', {})
            results = []
            for pid, pdata in pages.items():
                title = pdata.get('title', '')
                imageinfo = pdata.get('imageinfo', [{}])[0]
                img_url = imageinfo.get('url', '')
                mime = imageinfo.get('mime', '')
                results.append({'title': title, 'url': img_url, 'mime': mime})
            return results
    except Exception as e:
        return [{'error': str(e)}]

print("Testing search for 'Rencong':")
print(search_wikimedia("Rencong Aceh"))

print("\nTesting search for 'Masjid Raya Baiturrahman':")
print(search_wikimedia("Masjid Raya Baiturrahman"))
