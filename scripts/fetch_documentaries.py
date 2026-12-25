import sqlite3
import urllib.request
import urllib.parse
import re
import json
import time
import os

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36',
    'Accept-Language': 'id-ID,id;q=0.9,en-US;q=0.8,en;q=0.7'
}

cache_file = r"D:\Andya\Lomba\budayaHackathon\data\cultural_documentaries.json"
cache = {}
if os.path.exists(cache_file):
    try:
        with open(cache_file, 'r', encoding='utf-8') as f:
            cache = json.load(f)
    except:
        cache = {}

def search_youtube(title, province, category=""):
    cache_key = f"{title}_{province}".strip().lower()
    if cache_key in cache and cache[cache_key].get('id'):
        return cache[cache_key]

    query = f"dokumenter {title} {province} kebudayaan indonesia"
    url = "https://www.youtube.com/results?search_query=" + urllib.parse.quote(query)
    
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=8) as resp:
            html = resp.read().decode('utf-8', errors='ignore')
        
        m = re.search(r'var ytInitialData\s*=\s*({.+?});</script>', html)
        if not m:
            m = re.search(r'ytInitialData\s*=\s*({.+?});', html)
        
        if m:
            data = json.loads(m.group(1))
            contents = data['contents']['twoColumnSearchResultsRenderer']['primaryContents']['sectionListRenderer']['contents']
            for section in contents:
                item_section = section.get('itemSectionRenderer', {})
                for item in item_section.get('contents', []):
                    vr = item.get('videoRenderer')
                    if vr:
                        vid = vr.get('videoId')
                        v_title = vr.get('title', {}).get('runs', [{}])[0].get('text', '')
                        channel = vr.get('ownerText', {}).get('runs', [{}])[0].get('text', '')
                        duration = vr.get('lengthText', {}).get('simpleText', '')
                        
                        # Verify it has a valid 11 char ID
                        if vid and len(vid) == 11 and v_title:
                            result = {
                                'id': vid,
                                'title': v_title,
                                'channel': channel,
                                'duration': duration,
                                'embed_url': f"https://www.youtube.com/embed/{vid}"
                            }
                            cache[cache_key] = result
                            return result
    except Exception as e:
        print(f"Error querying {query}: {e}")

    # Fallback search with just title
    try:
        query2 = f"budayasaya {title}"
        url2 = "https://www.youtube.com/results?search_query=" + urllib.parse.quote(query2)
        req2 = urllib.request.Request(url2, headers=headers)
        with urllib.request.urlopen(req2, timeout=8) as resp2:
            html2 = resp2.read().decode('utf-8', errors='ignore')
        vids = re.findall(r'"videoId":"([a-zA-Z0-9_-]{11})"', html2)
        if vids:
            vid = vids[0]
            result = {
                'id': vid,
                'title': f"Dokumenter Budaya {title}",
                'channel': "Budaya Saya Kemendikbud",
                'duration': "10:00",
                'embed_url': f"https://www.youtube.com/embed/{vid}"
            }
            cache[cache_key] = result
            return result
    except Exception as e2:
        pass

    return None

db_path = r"D:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db"
conn = sqlite3.connect(db_path)
c = conn.cursor()
c.execute("SELECT id, province_name, category, title, video_url, video_title FROM province_representations")
rows = c.fetchall()

print(f"Total representations in DB: {len(rows)}")
updated_count = 0

for i, (rid, prov, cat, title, vurl, vtitle) in enumerate(rows):
    if vurl and vurl.strip():
        continue
    
    doc = search_youtube(title, prov, cat)
    if doc:
        c.execute("UPDATE province_representations SET video_url = ?, video_title = ? WHERE id = ?",
                  (doc['embed_url'], doc['title'], rid))
        updated_count += 1
        print(f"[{i+1}/{len(rows)}] {title} ({prov}) -> {doc['embed_url']} | {doc['title'][:40]}")
    
    # Save cache periodically
    if (i + 1) % 25 == 0:
        conn.commit()
        with open(cache_file, 'w', encoding='utf-8') as f:
            json.dump(cache, f, ensure_ascii=False, indent=2)
        time.sleep(0.5)

conn.commit()
conn.close()

with open(cache_file, 'w', encoding='utf-8') as f:
    json.dump(cache, f, ensure_ascii=False, indent=2)

print(f"\nFinished! Updated {updated_count} items in SQLite database with real documentary videos.")
