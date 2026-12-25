import json
import os

p = r'd:\Andya\Lomba\budayaHackathon\data\wiki_query_cache.json'
if os.path.exists(p):
    with open(p, 'r', encoding='utf-8') as f:
        data = json.load(f)
    print("Cache entries:", len(data))
    matched = sum(1 for v in data.values() if v)
    print("Matched:", matched, "None:", len(data) - matched)
else:
    print("Cache not created yet")
