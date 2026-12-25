import re

with open(r"D:\Andya\Lomba\budayaHackathon\frontend\src\data\mockHeritage.ts", 'r', encoding='utf-8') as f:
    text = f.read()

items = re.findall(r'id:\s*\"([^\"]+)\",\s*name:\s*\"([^\"]+)\"', text)
print(f"Total RAW items in mockHeritage.ts: {len(items)}")

videos = re.findall(r'name:\s*\"([^\"]+)\".*?video_url:\s*\"([^\"]+)\".*?video_title:\s*\"([^\"]+)\"', text, re.DOTALL)
print(f"Items with video_url: {len(videos)}")
for name, vurl, vtitle in videos:
    print(f"  {name} -> {vurl} ({vtitle})")
