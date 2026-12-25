import re
import sys

sys.stdout.reconfigure(encoding='utf-8')

ts_path = r'd:\Andya\Lomba\budayaHackathon\frontend\src\data\provinceRepresentations.ts'
with open(ts_path, 'r', encoding='utf-8') as f:
    content = f.read()

raw_objects = re.findall(r"\{[^{}]*?id:\s*'REP-[^{}]*?\}", content)
print(f"raw_objects found: {len(raw_objects)}")
if raw_objects:
    print("First object lines:")
    obj = raw_objects[0]
    for line in obj.split('\n'):
        if ':' in line:
            print("  ", line.strip())
