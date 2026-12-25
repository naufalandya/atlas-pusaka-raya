# -*- coding: utf-8 -*-
import json
import urllib.request
import urllib.parse
import re

HEADERS = {"User-Agent": "BudayaGoCulturalBot/3.0 (https://budayago.id; cultural-research@budayago.id)"}

def search_commons(query, limit=5):
    url = f"https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrsearch={urllib.parse.quote(query)}&gsrlimit={limit}&prop=imageinfo&iiprop=url|size|mime"
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=10) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            pages = data.get('query', {}).get('pages', {})
            results = []
            for pid, p in pages.items():
                title = p.get('title', '')
                ii = p.get('imageinfo', [{}])[0]
                mime = ii.get('mime', '')
                u = ii.get('url', '')
                if 'image' in mime and not u.endswith('.pdf') and not u.endswith('.djvu'):
                    results.append({"title": title, "url": u})
            return results
    except Exception as e:
        return []

def search_wikipedia_id(query):
    # 1. Search page titles
    url = f"https://id.wikipedia.org/w/api.php?action=query&list=search&srsearch={urllib.parse.quote(query)}&format=json&srlimit=3"
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=10) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            hits = [x['title'] for x in data.get('query', {}).get('search', [])]
            return hits
    except Exception:
        return []

def get_page_images(page_title):
    url = f"https://id.wikipedia.org/w/api.php?action=query&titles={urllib.parse.quote(page_title)}&prop=pageimages|images&pithumbsize=1000&format=json"
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=10) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            pages = data.get('query', {}).get('pages', {})
            for pid, p in pages.items():
                thumb = p.get('thumbnail', {}).get('source')
                imgs = [i['title'] for i in p.get('images', [])]
                return thumb, imgs
    except Exception:
        pass
    return None, []

def get_image_url(image_title):
    url = f"https://commons.wikimedia.org/w/api.php?action=query&titles={urllib.parse.quote(image_title)}&prop=imageinfo&iiprop=url&format=json"
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=10) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            pages = data.get('query', {}).get('pages', {})
            for pid, p in pages.items():
                return p.get('imageinfo', [{}])[0].get('url')
    except Exception:
        pass
    return None

if __name__ == '__main__':
    # Test on a few items
    print("Testing search...")
    for q in ["Golok Jawa", "Kambing Rabeg", "Tari Saronde", "Siger Lampung", "Rumah Boyang", "Celurit Madura"]:
        res = search_commons(q, 3)
        print(f"\nQuery: {q}")
        for r in res:
            print(f"  - {r['title']} : {r['url']}")
