import json

with open(r'd:\Andya\Lomba\budayaHackathon\data\verification_report.json', 'r', encoding='utf-8') as f:
    rep = json.load(f)

print("Sample results:")
for it in rep['details'][:10]:
    print(it)
