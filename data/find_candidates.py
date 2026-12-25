# -*- coding: utf-8 -*-
import json
import urllib.request
import urllib.parse
import re
import time

HEADERS = {"User-Agent": "BudayaGoCulturalBot/3.0 (https://budayago.id; cultural-research@budayago.id)"}

FAILED_ITEMS = [
    ("REP-BANTEN-SENJATA", "Golok Ciomas Jawara", ["Golok Sunda", "Golok Jawa", "Golok pusaka", "Golok Banten"]),
    ("REP_BANTEN_03", "Golok Ciomas Pusaka", ["Golok Jawa", "Golok Banten", "Golok tradisional", "Golok"]),
    ("REP_BANTEN_06", "Rabeg Kambing Bumbu Rempah", ["Gulai Kambing", "Kambing gulai", "Semur kambing", "Kuliner Banten"]),
    ("REP-BKL-MUSIK", "Musik Dol Bengkulu", ["Tabot Bengkulu", "Alat musik Dol Bengkulu", "Dol drum", "Festival Tabut"]),
    ("REP_BENGKULU_03", "Alat Musik Dol Tabut Bengkulu", ["Tabot Bengkulu", "Dol Bengkulu", "Tabut Bengkulu", "Festival Tabut"]),
    ("REP_BENGKULU_04", "Tari Andun Bimbang Gedang", ["Tari Bengkulu", "Tari Andun", "Tarian Bengkulu"]),
    ("REP-DIY-SENJATA", "Tombak Kyai Pleret", ["Tombak Jawa", "Tombak pusaka", "Tombak keraton", "Pusaka Jawa"]),
    ("REP-DKI-TEMPAT", "Monas & Ondel-Ondel", ["Monumen Nasional", "Monas Jakarta", "Ondel-ondel"]),
    ("REP_GORONTALO_04", "Tari Selendang Saronde", ["Tari Saronde", "Tarian Gorontalo", "Tari Gorontalo"]),
    ("REP_GORONTALO_06", "Busana Pengantin Bili'u Emas", ["Pakaian adat Gorontalo", "Biliu Gorontalo", "Baju adat Gorontalo", "Pengantin Gorontalo"]),
    ("REP_JAMBI_06", "Tari Selampit Delapan Perkawinan", ["Tari Selampit Delapan", "Tarian Jambi", "Tari Jambi"]),
    ("REP-JATENG-BAJU", "Batik Solo Sidomukti", ["Batik Sidomukti", "Batik Surakarta", "Batik Solo"]),
    ("REP_JATENG_06", "Batik Tulis Canting Sidomukti", ["Batik Sidomukti", "Batik Tulis Surakarta", "Canting batik"]),
    ("REP-JATIM-MUSIK", "Terompet Reog Selompret", ["Selompret Reog", "Terompet Reog", "Alat musik Reog Ponorogo", "Reog Ponorogo"]),
    ("REP_KALBAR_05", "Tenun Songket Sambas Cual", ["Songket Sambas", "Kain Cual Sambas", "Tenun Sambas", "Kain cual"]),
    ("REP_KALBAR_06", "Ritual Syukur Panen Naik Dango", ["Naik Dango", "Upacara Naik Dango", "Gawai Dayak", "Ritual Dayak"]),
    ("REP-KALTENG-BAJU", "Benang Bintik Batang Garing", ["Batik Benang Bintik", "Benang Bintik", "Batik Dayak Ngaju", "Batik Kalimantan Tengah"]),
    ("REP_KALTENG_02", "Juhu Singkah Umbut Rotan", ["Juhu Singkah", "Masakan Dayak", "Kuliner Kalimantan Tengah"]),
    ("REP_KALTENG_05", "Batik Benang Bintik Batang Garing", ["Batik Benang Bintik", "Benang Bintik", "Batik Dayak"]),
    ("REP_KALTIM_04", "Nasi Bekepor Daging Bumi Hangus", ["Nasi Bekepor", "Kuliner Kutai", "Masakan Kutai Kartanegara"]),
    ("REP_KALTARA_05", "Pakaian Pengantin Sina Beranti", ["Sina Beranti", "Pakaian adat Tidung", "Pakaian adat Dayak Kaltara", "Baju adat Dayak"]),
    ("REP_BABEL_04", "Tari Campak Belitung", ["Tari Campak", "Tarian Belitung", "Tari Bangka Belitung"]),
    ("REP_BABEL_05", "Tradisi Nganggung Sepintu Sedulang", ["Nganggung", "Tradisi Nganggung", "Adat Sepintu Sedulang"]),
    ("REP_BABEL_06", "Busana Pengantin Paksian Emas", ["Paksian", "Baju Paksian", "Pakaian adat Bangka Belitung", "Pengantin Bangka"]),
    ("REP_KEPRI_03", "Rumah Belah Bubung Kelong", ["Rumah Belah Bubung", "Rumah Melayu Kepulauan Riau", "Rumah Melayu"]),
    ("REP-LPG-MUSIK", "Gamolan Pekhing Bambu", ["Gamolan Pekhing", "Gamolan Lampung", "Alat musik Gamolan"]),
    ("REP_LAMPUNG_02", "Mahkota Siger Emas Lampung", ["Siger Lampung", "Mahkota Siger", "Pengantin Lampung Siger"]),
    ("REP_LAMPUNG_04", "Tari Cangget Gawi Adat", ["Tari Cangget", "Tarian Lampung", "Cangget"]),
    ("REP_LPG_02", "Mahkota Siger Emas Saibatin & Pepadun", ["Siger Pepadun", "Siger Lampung", "Siger Saibatin"]),
    ("REP-MALUT-BAJU", "Baju Manteren Lamo Sultan", ["Manteren Lamo", "Sultan Ternate", "Baju Adat Ternate", "Pakaian Sultan Ternate"]),
    ("REP-MALUT-SENJATA", "Parang Kalawai Morotai", ["Parang Salawaku", "Kalawai", "Salawaku", "Senjata Maluku"]),
    ("REP_MALUT_01", "Tari Perang Heroik Soya-Soya", ["Tari Soya-soya", "Tari Soya Soya", "Soya-soya Ternate"]),
    ("REP-NTB-BAJU", "Tenun Songket Sukarara", ["Tenun Sukarara", "Tenun Sasak Sukarara", "Tenun Ikat Sasak"]),
    ("REP-NTB-SENJATA", "Tulup Suku Sasak", ["Tulup Sasak", "Tulup senjata", "Senjata Sasak"]),
    ("REP_NTB_04", "Tenun Songket Sukarara Subahnale", ["Tenun Subahnale", "Subahnale", "Tenun Sukarara"]),
    ("REP_PABADA_02", "Tari Mansorandak Injak Piring Biak-Raja Ampat", ["Mansorandak", "Wor Biak", "Tari Tradisional Biak", "Tarian Biak"]),
    ("REP_PABARDA_02", "Ikan Kuah Kuning Kelapa Muda Raja Ampat", ["Ikan Kuah Kuning", "Ikan Kuah Kuning Papua", "Papeda Ikan Kuah"]),
    ("REP_PALPEG_06", "Tombak Sege Kayu Besi Wamena", ["Tombak Papua", "Senjata Tradisional Dani", "Tombak Suku Dani", "Senjata Papua"]),
    ("REP_PAPEG_02", "Mumi Leluhur Jiwika Suku Dani (Mumi Wimontok Mabel)", ["Mumi Jiwika", "Mumi Dani", "Mumi Kurulu", "Mumi Papua"]),
    ("REP_PALSEL_03", "Sagu Sep Panggang Daging Rusa", ["Sagu Sep", "Makanan Tradisional Papua Sagu", "Olahan Sagu Papua"]),
    ("REP_PASEL_03", "Sagu Sep Bakar Daging Rusa Merauke", ["Sagu Sep Merauke", "Sagu Sep", "Makanan Merauke"]),
    ("REP_PALTENG_02", "Noken Rajut Serat Anggrek Emas", ["Noken Anggrek", "Noken Papua", "Noken rajut"]),
    ("REP_PALTENG_04", "Ayam Bakar Batu Ubi Manis Paniai", ["Bakar Batu Papua", "Upacara Bakar Batu", "Tradisi Bakar Batu"]),
    ("REP_PALTENG_05", "Tari Perang Perdamaian Yuwi", ["Tari Perang Papua", "Tarian Perang Dani", "Tari Tradisional Papua"]),
    ("REP_PALTENG_06", "Busur Panah Wani Ksatria Mee", ["Busur dan Panah Papua", "Busur Panah Papua", "Panah Tradisional Papua"]),
    ("REP_PATENG_02", "Noken Serat Anggrek Emas Nabire", ["Noken Papua", "Tas Noken"]),
    ("REP_PATENG_03", "Hiu Paus Teluk Cenderawasih (Rhincodon typus)", ["Rhincodon typus", "Whale shark Cenderawasih", "Hiu Paus Kwatisore", "Hiu paus"]),
    ("REP_RIAU_03", "Tenun Siak Songket Emas", ["Tenun Siak", "Songket Siak", "Tenun Melayu Siak"]),
    ("REP_RIAU_04", "Gulai Belacan Udang Sungai", ["Gulai Belacan", "Masakan Riau", "Kuliner Khas Riau"]),
    ("REP-SULBAR-SENJATA", "Badik Gayatri Mandar", ["Badik Mandar", "Badik Sulawesi Barat", "Badik"]),
    ("REP-SULBAR-TEMPAT", "Rumah Adat Boyang Mamuju", ["Rumah Boyang", "Rumah Adat Mandar", "Boyang Mandar"]),
    ("REP_SULBAR_01", "Tradisi Kuda Menari Sayyang Pattu'du", ["Sayyang pattudu", "Sayyang Pattuddu", "Kuda Menari Mandar"]),
    ("REP_SULBAR_03", "Tenun Sutra Sa'be Mandar", ["Sutra Mandar", "Tenun Sa'be", "Sa'be Mandar", "Tenun Mandar"]),
    ("REP_SULBAR_06", "Rumah Panggung Boyang Mandar", ["Rumah Boyang", "Rumah Adat Boyang", "Boyang Sulawesi Barat"]),
    ("REP_SULSEL_06", "Badik Gecong Pamor Kurissi", ["Badik Gecong", "Badik Bugis", "Badik Makassar", "Badik"]),
    ("REP-SULTENG-SENJATA", "Pasatimpo Pusaka Kaili", ["Pasatimpo", "Senjata Pasatimpo", "Senjata Tradisional Kaili"]),
    ("REP_SULTENG_06", "Ansambel Kakula Gong Perunggu", ["Kakula", "Alat musik Kakula", "Kakula Kulawi", "Gong Kakula"]),
    ("REP-SULTRA-MUSIK", "Baasa Gong Muna", ["Gong Muna", "Musik Tradisional Muna", "Alat musik Muna"]),
    ("REP-SULTRA-SENJATA", "Keris Meeto Buton", ["Keris Buton", "Keris Meeto", "Senjata Tradisional Buton"]),
    ("REP_SULTRA_03", "Sinonggi Sagu Kuah Palumara", ["Sinonggi", "Sinonggi Tolaki", "Masakan Sinonggi"]),
    ("REP_SULTRA_04", "Tenun Tradisional Masalili Muna", ["Tenun Masalili", "Tenun Muna", "Kain Tenun Muna"]),
    ("REP_SULTRA_05", "Ritus Hukum Adat Kalo Sara", ["Kalo Sara", "Adat Kalo Sara", "Hukum Adat Tolaki"]),
    ("REP-SULUT-SENJATA", "Pedang Santi Bara Kabasaran", ["Pedang Santi", "Tari Kabasaran Pedang", "Tari Kabasaran"]),
    ("REP_SULUT_04", "Rumah Panggung Kayu Woloan", ["Rumah Panggung Woloan", "Rumah Woloan Tomohon", "Rumah Adat Minahasa"]),
    ("REP_SULUT_06", "Pedang Santi Pusaka Ksatria", ["Tari Kabasaran", "Pedang Santi", "Senjata Minahasa"]),
    ("REP-SUMSEL-SENJATA", "Trisula Pusaka Palembang", ["Trisula Palembang", "Tombak Trisula", "Senjata Tradisional Palembang"]),
    ("REP-SUMUT-SENJATA", "Piso Gaja Dompak", ["Piso Gaja Dompak", "Piso Halasan", "Senjata Tradisional Batak", "Piso Batak"]),
    # Also include the mismatches we identified:
    ("REP-JATIM-SENJATA", "Celurit Sakera Madura", ["Celurit madura Jenis Bulu Ayam", "Celurit madura", "Celurit Madura"]),
    ("REP_JATIM_04", "Celurit Sakral Madura", ["Celurit madura Jenis Bulu Ayam", "Celurit madura", "Celurit"]),
    ("REP_JTM_03", "Keris Surya Majapahit & Celurit Madura", ["Keris Majapahit", "Celurit madura"]),
    ("REP-PAPBAR-MUSIK", "Krombi Bambu Dawai Tehit", ["Krombi", "Alat musik Papua bambu", "Alat musik tradisional Papua"]),
    ("REP_PABAR_05", "Kain Timur Pusaka Suku Arfak", ["Kain Timur", "Kain Timur Papua", "Kain tenun Papua"]),
    ("REP_PALSEL_02", "Rumah Tinggi Pohon Korowai", ["Korowai treehouse", "Rumah Pohon Korowai", "Korowai house"]),
]

def search_commons(query, limit=5):
    url = f"https://commons.wikimedia.org/w/api.php?action=query&format=json&generator=search&gsrnamespace=6&gsrsearch={urllib.parse.quote(query)}&gsrlimit={limit}&prop=imageinfo&iiprop=url|size|mime"
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=8) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            pages = data.get('query', {}).get('pages', {})
            results = []
            for pid, p in pages.items():
                title = p.get('title', '')
                ii = p.get('imageinfo', [{}])[0]
                mime = ii.get('mime', '')
                u = ii.get('url', '')
                if 'image' in mime and not u.endswith('.pdf') and not u.endswith('.djvu'):
                    results.append({"title": title, "url": u})
            return results
    except Exception:
        return []

def search_wiki(query):
    url = f"https://id.wikipedia.org/w/api.php?action=query&prop=pageimages&format=json&piprop=original|thumbnail&pithumbsize=1000&redirects=1&titles={urllib.parse.quote(query)}"
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=8) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            pages = data.get('query', {}).get('pages', {})
            for pid, p in pages.items():
                if pid != "-1":
                    thumb = p.get('thumbnail', {}).get('source') or p.get('original', {}).get('source')
                    if thumb and not thumb.endswith('.pdf') and not thumb.endswith('.djvu'):
                        return thumb
    except Exception:
        pass
    return None

resolved = {}

print(f"Beginning deep candidate search for {len(FAILED_ITEMS)} items...")
for idx, (rep_id, title, candidates) in enumerate(FAILED_ITEMS, 1):
    found = None
    source = None
    
    # Check wiki first
    for cand in candidates:
        u = search_wiki(cand)
        if u:
            found = u
            source = f"wiki:{cand}"
            break
            
    # Check commons if wiki failed
    if not found:
        for cand in candidates:
            res = search_commons(cand, limit=3)
            if res:
                found = res[0]['url']
                source = f"commons:{cand}:{res[0]['title']}"
                break
                
    resolved[rep_id] = {
        "title": title,
        "resolved_url": found,
        "source": source
    }
    status_str = f"OK ({source})" if found else "NOT FOUND"
    print(f"[{idx}/{len(FAILED_ITEMS)}] {rep_id} ({title}) -> {status_str}")
    time.sleep(0.1)

with open(r"d:\Andya\Lomba\budayaHackathon\data\resolved_candidates.json", "w", encoding="utf-8") as f:
    json.dump(resolved, f, indent=2, ensure_ascii=False)

print("\nDone! Results saved to resolved_candidates.json")
