# -*- coding: utf-8 -*-
import json
import time
import sys
from resolve_specific_cultural_images import (
    extract_core_cultural_terms, query_wiki_pageimage, query_commons_search, is_valid_cultural_image
)

sys.stdout.reconfigure(encoding='utf-8')

with open(r'd:\Andya\Lomba\budayaHackathon\data\bad_items.json', 'r', encoding='utf-8') as f:
    items = json.load(f)

print(f"Testing resolution on 20 sample items...")
success = 0
for idx, it in enumerate(items[:20], 1):
    terms = extract_core_cultural_terms(it['title'], it.get('sec', ''), it['cat'])
    found_url = None
    matched_term = None
    
    # 1. Try terms on Wikipedia
    for term in terms:
        u = query_wiki_pageimage(term)
        if u and is_valid_cultural_image(u):
            found_url = u
            matched_term = f"wiki:{term}"
            break
            
    # 2. Try terms on Commons
    if not found_url:
        for term in terms:
            u = query_commons_search(term) or query_commons_search(f"{term} {it['prov']}")
            if u and is_valid_cultural_image(u):
                found_url = u
                matched_term = f"commons:{term}"
                break
                
    if found_url:
        success += 1
        print(f"{idx}. [{it['prov']}] {it['title']} -> OK ({matched_term})")
        print(f"    URL: {found_url[:75]}...")
    else:
        print(f"{idx}. [{it['prov']}] {it['title']} -> FAILED (terms: {terms})")

print(f"\nResult: {success}/20 resolved to genuine specific cultural images!")
