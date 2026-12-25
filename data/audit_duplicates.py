# -*- coding: utf-8 -*-
import json
from collections import Counter

data = json.load(open(r"d:\Andya\Lomba\budayaHackathon\data\verified_cultural_dataset.json", encoding="utf-8"))
reps = data.get("representations", [])

counter = Counter(r["image_url"] for r in reps)
duplicates = [(url, cnt) for url, cnt in counter.most_common() if cnt > 1]

with open(r"d:\Andya\Lomba\budayaHackathon\data\duplicate_report_utf8.txt", "w", encoding="utf-8") as f:
    f.write(f"Total representations: {len(reps)}\n")
    f.write(f"Total duplicate URLs: {len(duplicates)}\n\n")
    for url, cnt in duplicates:
        matching = [r for r in reps if r["image_url"] == url]
        f.write(f"[{cnt}x] {url}\n")
        for m in matching:
            f.write(f"   - {m['id']} | {m['title']} | cat: {m.get('category')}\n")
        f.write("\n")

print("Report generated successfully.")
