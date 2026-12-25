with open(r'd:\Andya\Lomba\budayaHackathon\data\inventory_all_utf8.txt', 'r', encoding='utf-8') as f:
    lines = f.readlines()

prov_headers = [line.strip() for line in lines if line.startswith('===')]
print("Provinces found:", len(prov_headers))
for ph in prov_headers:
    print(ph)
