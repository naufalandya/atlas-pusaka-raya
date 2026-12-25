import sqlite3
import json
import urllib.request
import concurrent.futures
import time
import os
import sys

sys.stdout.reconfigure(encoding='utf-8')

HEADERS = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 (CulturalAuditBot)'
}

from exact_cultural_map import EXACT_CULTURAL_MAP
from dioramas_and_profiles import PROVINCE_HERO_LANDMARKS, DIORAMA_PHOTOS_FIXED

db_path = r'd:\Andya\Lomba\budayaHackathon\backend\app\data\nusantara_pulse.db'
conn = sqlite3.connect(db_path)
conn.row_factory = sqlite3.Row
c = conn.cursor()
c.execute("SELECT id, province_name, category, title, tags, description FROM province_representations ORDER BY province_name, id")
rows = [dict(r) for r in c.fetchall()]
conn.close()

def find_match(title, tags):
    title_lower = title.lower()
    tag_lowers = [t.lower() for t in tags]
    
    for k, url in EXACT_CULTURAL_MAP.items():
        k_lower = k.lower()
        if k_lower in title_lower or any(k_lower in t for t in tag_lowers):
            return k, url
        k_words = [w for w in k_lower.split() if len(w) >= 5]
        if k_words and all(w in title_lower or any(w in t for t in tag_lowers) for w in k_words):
            return k, url
    return None, None

# Collect all URLs
all_urls = set()
for r in rows:
    tags = json.loads(r['tags']) if r.get('tags') else []
    k, url = find_match(r['title'], tags)
    if url: all_urls.add(url)

for p, data in PROVINCE_HERO_LANDMARKS.items():
    all_urls.add(data['bg_image'])

for dio in DIORAMA_PHOTOS_FIXED:
    all_urls.add(dio['image_url'])

print(f"[AUDIT] Testing {len(all_urls)} unique high-res cultural images...")

def check_url(url):
    req = urllib.request.Request(url, headers=HEADERS, method='HEAD')
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            status = resp.status
            content_type = resp.headers.get('Content-Type', '')
            content_length = int(resp.headers.get('Content-Length', '0'))
            return {
                'url': url,
                'status': status,
                'content_type': content_type,
                'content_length': content_length,
                'valid': status == 200 and 'image' in content_type and content_length > 5000
            }
    except Exception as e:
        # Fallback to GET with Range if HEAD is blocked
        try:
            req_get = urllib.request.Request(url, headers=dict(HEADERS, Range='bytes=0-1024'))
            with urllib.request.urlopen(req_get, timeout=10) as resp2:
                status = resp2.status
                content_type = resp2.headers.get('Content-Type', '')
                return {
                    'url': url,
                    'status': status,
                    'content_type': content_type,
                    'content_length': 1024,
                    'valid': (status in [200, 206]) and 'image' in content_type
                }
        except Exception as e2:
            return {
                'url': url,
                'status': 500,
                'content_type': '',
                'content_length': 0,
                'valid': False,
                'error': str(e2)
            }

results = {}
start_time = time.time()
with concurrent.futures.ThreadPoolExecutor(max_workers=16) as executor:
    future_to_url = {executor.submit(check_url, u): u for u in all_urls}
    for future in concurrent.futures.as_completed(future_to_url):
        res = future.result()
        results[res['url']] = res

elapsed = time.time() - start_time
valid_count = sum(1 for r in results.values() if r['valid'])
invalid_count = len(results) - valid_count

print(f"[AUDIT] Completed in {elapsed:.2f}s!")
print(f"[AUDIT] Valid Live Images: {valid_count} / {len(results)} ({valid_count/len(results)*100:.1f}%)")
print(f"[AUDIT] Invalid/Broken Images: {invalid_count}")

# Save detailed report
report_path = r'd:\Andya\Lomba\budayaHackathon\data\verification_report.json'
with open(report_path, 'w', encoding='utf-8') as f:
    json.dump({
        'audit_timestamp': time.strftime('%Y-%m-%dT%H:%M:%SZ'),
        'total_unique_urls': len(results),
        'valid_urls': valid_count,
        'invalid_urls': invalid_count,
        'success_rate_percent': round(valid_count / len(results) * 100, 2),
        'details': list(results.values())
    }, f, indent=2, ensure_ascii=False)

print(f"[AUDIT] Detailed report saved to {report_path}")
