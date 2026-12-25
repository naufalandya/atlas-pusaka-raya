# -*- coding: utf-8 -*-
"""
High-Precision Dedicated Cultural Media Resolver
Solves the "Template/Duplicate Photo" issue by strictly binding each item
to its genuine Indonesian cultural artifact.
"""

import json
import urllib.request
import urllib.parse
import re
import os
import sys
import time

sys.stdout.reconfigure(encoding='utf-8')

HEADERS = {
    'User-Agent': 'BudayaGoCulturalBot/3.0 (https://budayago.id; team@budayago.id; verified-cultural-data)'
}

BANNED_URL_SUBSTRINGS = [
    'Santa_Maria_del_Fiore',
    'Charvet_shirt',
    'Animal_diversity',
    'Esplanade_des_Invalides',
    'Statue_of_lord_shiva',
    'Silk_from_Mawangdui',
    'Manual_harvesting_of_oats',
    'Tokok_Dol', # if used for everything
    'Kanekes_village', # if used for food/weapons
    'Gerbang_menuju', # province gates
    'Wakatobi_beach', # if used for weapons/gongs
    'Surga_rempah_rempah', # if used for weapons/music
    'Megalitikum_Lore_Tengah', # if used for music/cloth
    'Makassar_2022', # if used for weapons/music
    'Taman_0_Kilometer',
    'Kota_Timika',
    'Istana_Rokan', # if used for weapons/food
]

BANNED_QUERY_TERMS = {
    'arsitektur', 'baju', 'busana', 'pakaian', 'hewan', 'tempat', 'pusaka', 
    'senjata', 'alat musik', 'musik', 'kuliner', 'makanan', 'tari', 'tarian', 
    'wastra', 'upacara adat', 'upacara', 'gaya hidup', 'tradisi', 'kesenian', 
    'budaya', 'adat', 'pernikahan', 'batik', 'keris', 'songket', 'sutra', 'trisula',
    'indonesia', 'nusantara', 'sumatera', 'jawa', 'kalimantan', 'sulawesi', 'papua',
    'bali', 'maluku', 'ntb', 'ntt', 'aceh', 'banten', 'bengkulu', 'jambi', 'lampung',
    'riau', 'gorontalo', 'malut', 'sultra', 'sulteng', 'sulut', 'sulbar', 'sulsel',
    'kalsel', 'kaltim', 'kalteng', 'kalbar', 'kaltara', 'jateng', 'jabar', 'jatim', 'diy', 'dki'
}

def is_valid_cultural_image(url):
    if not url or not url.startswith('http'):
        return False
    if any(banned.lower() in url.lower() for banned in BANNED_URL_SUBSTRINGS):
        return False
    if any(url.lower().endswith(ext) for ext in ['.pdf', '.svg', '.djvu', '.webm', '.ogg']):
        return False
    return True

def query_wiki_pageimage(term, lang="id"):
    if not term or term.lower() in BANNED_QUERY_TERMS:
        return None
    time.sleep(0.12)
    url = f"https://{lang}.wikipedia.org/w/api.php?action=query&prop=pageimages&format=json&piprop=original|thumbnail&pithumbsize=1000&redirects=1&titles={urllib.parse.quote(term)}"
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=8) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            pages = data.get('query', {}).get('pages', {})
            for pid, pdata in pages.items():
                if pid != "-1":
                    thumb = pdata.get('thumbnail', {}).get('source') or pdata.get('original', {}).get('source')
                    if is_valid_cultural_image(thumb):
                        return thumb
    except Exception:
        pass
    return None

def query_commons_search(query):
    if not query or query.lower() in BANNED_QUERY_TERMS:
        return None
    time.sleep(0.12)
    url = f"https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrsearch={urllib.parse.quote(query)}&gsrlimit=3&prop=imageinfo&iiprop=url|size|mime"
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=8) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            pages = data.get('query', {}).get('pages', {})
            for pid, pdata in pages.items():
                ii = pdata.get('imageinfo', [{}])[0]
                u = ii.get('url', '')
                mime = ii.get('mime', '')
                if 'image' in mime and is_valid_cultural_image(u):
                    return u
    except Exception:
        pass
    return None

def extract_core_cultural_terms(title, sec_title, category):
    """Extract clean, specific cultural search terms."""
    terms = []
    
    # 1. Clean title of category prefixes
    clean_t = title.split('&')[0].split('/')[0].split('•')[0].split('-')[0].strip()
    clean_t = re.sub(r'^(Burung|Pusaka|Kain|Baju|Alat Musik|Tradisi|Senjata|Rumah Adat|Rumah|Tarian|Tari|Masjid|Candi|Benteng|Ikan|Kue|Gulai|Sate|Nasi|Soto|Taman Nasional|Lanskap|Batu|Danau|Gunung|Pantai|Busana Adat|Busana|Seni|Upacara|Ritual|Pesta)\s+', '', clean_t, flags=re.I).strip()
    
    # If the clean title is substantial and not banned
    if clean_t and clean_t.lower() not in BANNED_QUERY_TERMS:
        terms.append(clean_t)
        
    # Also keep full name if different
    if title != clean_t and title.lower() not in BANNED_QUERY_TERMS:
        terms.append(title)
        
    # If category is arsitektur and title doesn't start with Rumah
    if category == 'arsitektur':
        if not clean_t.lower().startswith('rumah'):
            terms.append(f"Rumah {clean_t}")
            terms.append(f"Rumah Adat {clean_t}")
            
    # Secondary title keywords
    if sec_title:
        sec_clean = sec_title.split('&')[0].split('—')[0].split('-')[0].strip()
        sec_clean = re.sub(r'^(Pusaka|Mahkota|Bilah|Wastra|Seni|Tarian|Rumah|Kain|Koleksi)\s+', '', sec_clean, flags=re.I).strip()
        if len(sec_clean.split()) <= 3 and sec_clean.lower() not in BANNED_QUERY_TERMS:
            terms.append(sec_clean)
            
    return terms

print("[INIT] Specific Resolver ready.")
