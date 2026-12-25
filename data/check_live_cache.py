import json
import os

p = r'd:\Andya\Lomba\budayaHackathon\data\wiki_live_cache.json'
if os.path.exists(p):
    with open(p, 'r', encoding='utf-8') as f:
        d = json.load(f)
    print("Total items cached in wiki_live_cache:", len(d))
    valid = sum(1 for v in d.values() if v)
    print("Valid images found:", valid)
else:
    print("Cache does not exist yet")
