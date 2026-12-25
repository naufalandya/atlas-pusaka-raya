# -*- coding: utf-8 -*-
import json
import urllib.request
import concurrent.futures
import time
import sys

sys.stdout.reconfigure(encoding='utf-8')

HEADERS = {
    'User-Agent': 'BudayaGoCulturalBot/3.0 (https://budayago.id; team@budayago.id; verified-cultural-data)'
}

with open(r'd:\Andya\Lomba\budayaHackathon\data\verified_cultural_dataset.json', 'r', encoding='utf-8') as f:
    dataset = json.load(f)

profiles = dataset.get('province_profiles', [])
dioramas = dataset.get('diorama_photos', [])
reps = dataset.get('representations', [])

all_items = []
for p in profiles:
    all_items.append(('profile', p['name'], p['bg_image']))

for d in dioramas:
    all_items.append(('diorama', d['title'], d['image_url']))

for r in reps:
    all_items.append(('representation', f"[{r['province_name']}] {r['title']}", r['image_url']))

print(f"Total entries in dataset: {len(all_items)}")

unique_urls = list(set(item[2] for item in all_items if item[2]))
print(f"Unique URLs to verify: {len(unique_urls)}")

def check_url(url):
    time.sleep(0.05)
    # Use standard GET with Range
    req = urllib.request.Request(url, headers=dict(HEADERS, Range='bytes=0-8192'))
    try:
        with urllib.request.urlopen(req, timeout=12) as resp:
            status = resp.status
            content_type = resp.headers.get('Content-Type', '')
            is_valid = status in [200, 206] and 'image' in content_type
            return (url, is_valid, status, content_type)
    except Exception as e:
        # Fallback full request
        try:
            req_full = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req_full, timeout=12) as resp2:
                status = resp2.status
                content_type = resp2.headers.get('Content-Type', '')
                is_valid = status == 200 and 'image' in content_type
                return (url, is_valid, status, content_type)
        except Exception as e2:
            return (url, False, 500, str(e2))

start_time = time.time()
results = {}
with concurrent.futures.ThreadPoolExecutor(max_workers=5) as executor:
    futures = {executor.submit(check_url, u): u for u in unique_urls}
    for f in concurrent.futures.as_completed(futures):
        res = f.result()
        results[res[0]] = res

elapsed = time.time() - start_time
valid_count = sum(1 for r in results.values() if r[1])
invalid_count = len(results) - valid_count

print(f"\nAudit completed in {elapsed:.2f}s!")
print(f"Live & Valid Image URLs: {valid_count} / {len(results)} ({valid_count/len(results)*100:.1f}%)")
print(f"Broken/Failed: {invalid_count}")

# Check coverage in representations
valid_reps = sum(1 for r in reps if results.get(r['image_url'], (None, False))[1])
print(f"\nRepresentations with 100% verified live images: {valid_reps} / {len(reps)} ({valid_reps/len(reps)*100:.1f}%)")

valid_profs = sum(1 for p in profiles if results.get(p['bg_image'], (None, False))[1])
print(f"Province Profiles with 100% verified live images: {valid_profs} / {len(profiles)} ({valid_profs/len(profiles)*100:.1f}%)")

valid_dios = sum(1 for d in dioramas if results.get(d['image_url'], (None, False))[1])
print(f"Diorama Photos with 100% verified live images: {valid_dios} / {len(dioramas)} ({valid_dios/len(dioramas)*100:.1f}%)")
