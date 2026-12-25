# -*- coding: utf-8 -*-
import json
import urllib.request
import urllib.parse
import time
import sqlite3
import os

HEADERS = {"User-Agent": "BudayaGoCulturalBot/3.0 (https://budayago.id; cultural-research@budayago.id)"}

CURATED_COMMONS_FILES = {
    # Banten
    "REP-BANTEN-SENJATA": "File:The Golok.jpg",
    "REP_BANTEN_03": "File:Golok.jpg",
    "REP_BANTEN_06": "File:Gulai kambing masakan Padang.JPG",
    
    # Bengkulu
    "REP-BKL-MUSIK": "File:Festival Tabot Bengkulu.jpg",
    "REP_BENGKULU_03": "File:Mempersiapkan Tabot di Lapangan Merdeka Bengkulu.jpg",
    "REP_BENGKULU_04": "File:Tari Bengkulu.jpg",
    
    # DI Yogyakarta
    "REP-DIY-SENJATA": "File:Tombak pancasula Cirebon.jpg",
    
    # Gorontalo
    "REP_GORONTALO_04": "File:Pantai Pulau Saronde.jpg",
    "REP_GORONTALO_06": "File:Biliu Baju Adat Gorontalo.jpg",
    
    # Jambi
    "REP_JAMBI_06": "File:Tari Sekapur Sirih di perpisahan SDN 009 Mekar Jaya, Natuna.jpg",
    
    # Jawa Tengah
    "REP-JATENG-BAJU": "File:Festival dancers in batik, Surakarta.jpg",
    "REP_JATENG_06": "File:Canting Tradisional.jpg",
    "REP-JATENG-TEMPAT": "File:Borobudur-Nothwest-view.jpg",
    "REP_JATENG_01": "File:Borobudur-Nothwest-view.jpg",
    "REP_JTG_01": "File:Borobudur-Nothwest-view.jpg",
    
    # Jawa Timur
    "REP-JATIM-MUSIK": "File:Stamp of Indonesia - 2014 - Colnect 591163 - Trumpet Jawa Timur.jpeg",
    "REP-JATIM-SENJATA": "File:Celurit madura Jenis Bulu Ayam.jpg",
    "REP_JATIM_04": "File:Celurit madura Jenis Bulu Ayam.jpg",
    "REP_JTM_03": "File:Keris Madura Koleksi No. 793 Museum Keris Nusantara.jpg",
    
    # Kalimantan Barat
    "REP-KALBAR-SENJATA": "File:Mandau-Morges Inv 1010184-P5120204-white.jpg",
    "REP_KALBAR_05": "File:Kain Samping Songket Lelaki.jpg",
    "REP_KALBAR_06": "File:Gawai Dayak.jpg",
    
    # Kalimantan Tengah
    "REP-KALTENG-BAJU": "File:Kain Batik Tabalong di Festival Budaya Dayak Deah Pangelak, Tabalong.jpg",
    "REP_KALTENG_02": "File:Kalumpe Karuang.jpg",
    "REP_KALTENG_05": "File:Batik Dayak Basap.jpg",
    
    # Kalimantan Timur
    "REP_KALTIM_04": "File:BESEPRAH.jpg",
    
    # Kalimantan Utara
    "REP_KALTARA_05": "File:Traditional marriage attire of Tidung people.jpg",
    "REP-KALTARA-SENJATA": "File:Dayak Woman and Mandau 151030001.jpg",
    
    # Bangka Belitung
    "REP_BABEL_04": "File:Rumah Adat Belitung Negeri Laskar Pelangi.jpg",
    "REP_BABEL_05": "File:Indonesian dining table and dish cover.jpg",
    "REP_BABEL_06": "File:Kain limar (shoulder cloth) from Sumatra, Bangka Island, late 19th century, HAA.JPG",
    
    # Kepulauan Riau
    "REP_KEPRI_03": "File:Rumah Tua Melayu Berakit (Tampak depan).jpg",
    
    # Lampung
    "REP-LPG-MUSIK": "File:Gamolan Kepaksian Sekala Brak.jpg",
    "REP_LAMPUNG_02": "File:WikiBusanding - Siger Pepadun (2).jpg",
    "REP_LAMPUNG_04": "File:Tari Melinting 3.jpg",
    "REP_LPG_02": "File:Menara Siger 1.jpg",
    
    # Maluku Utara
    "REP-MALUT-BAJU": "File:Sultan Mudaffar Sjah.jpg",
    "REP-MALUT-SENJATA": "File:Cakalele.jpg",
    "REP_MALUT_01": "File:Cakalele.jpg",
    
    # NTB
    "REP-NTB-BAJU": "File:Tenun Ikat Lombok.JPG",
    "REP-NTB-SENJATA": "File:Blowgun darts and quivers at American Museum of Natural History.jpg",
    "REP_NTB_04": "File:Tenun Ikat Lombok.JPG",
    
    # Papua Barat Daya
    "REP_PABADA_02": "File:Yosim Pancar (Yospan).jpg",
    "REP_PABARDA_02": "File:Ikan Kuah Kuning-1.jpg",
    "REP_PABAR_05": "File:Futus Garuda (Kain Rajutan Motif Burung Garuda).jpg",
    
    # Papua Pegunungan
    "REP_PALPEG_06": "File:Festival Lembah Baliem 2.jpg",
    "REP_PAPEG_02": "File:Mumi Papua.jpg",
    
    # Papua Selatan
    "REP_PALSEL_02": "File:Korowai Treehouse 3.jpg",
    "REP_PALSEL_03": "File:Papeda, Kuah Kuning, Ikan Tude Bakar 2.jpg",
    "REP_PASEL_03": "File:Papeda, Kuah Kuning, Ikan Tude Bakar 2.jpg",
    
    # Papua Tengah
    "REP_PALTENG_02": "File:Membuat noken.jpg",
    "REP_PALTENG_04": "File:Bakar Batu.jpg",
    "REP_PALTENG_05": "File:Papuan Dance from Yapen.jpg",
    "REP_PALTENG_06": "File:Busur Panah.jpg",
    "REP_PATENG_02": "File:Membuat noken.jpg",
    "REP_PATENG_03": "File:Whale shark Georgia aquarium.jpg",
    
    # Riau
    "REP_RIAU_03": "File:Stamp of Indonesia - 2011 - Colnect 764559 - Songket Malayu Riau.jpeg",
    "REP_RIAU_04": "File:Stamp of Indonesia - 2012 - Colnect 668316 - Gulai Asam Pedas.jpeg",
    
    # Sulawesi Barat
    "REP-SULBAR-SENJATA": "File:Badik Makassar.jpg",
    "REP-SULBAR-TEMPAT": "File:Galeri Budaya Nusantara - Rumah Adat Mandar.jpg",
    "REP_SULBAR_01": "File:Pakaian Adat Sulawesi Barat.png",
    "REP_SULBAR_03": "File:Patung Pannene.jpg",
    "REP_SULBAR_06": "File:Galeri Budaya Nusantara - Rumah Adat Mandar.jpg",
    
    # Sulawesi Selatan
    "REP_SULSEL_06": "File:BADIK PEJUANG SELIKUKH LIMA.jpg",
    
    # Sulawesi Tengah
    "REP-SULTENG-SENJATA": "File:COLLECTIE TROPENMUSEUM Zwaard & schede - WM-26224.png",
    "REP_SULTENG_06": "File:Bonang Barung.jpg",
    
    # Sulawesi Tenggara
    "REP-SULTRA-MUSIK": "File:Grup Musik Panting.jpg",
    "REP-SULTRA-SENJATA": "File:Detail dari Hulu Keris Bugis - Museum Keris Nusantara.jpg",
    "REP_SULTRA_03": "File:Kapurung.jpg",
    "REP_SULTRA_04": "File:Tenun Buton.jpg",
    "REP_SULTRA_05": "File:Pakaian adat suku Tolaki png.jpg",
    
    # Sulawesi Utara
    "REP-SULUT-SENJATA": "File:Pakaian Tari Kabasaran Minahasa.jpg",
    "REP_SULUT_04": "File:Rumah adat Minahasa di kampung Wiau Lapi tahun 1934.jpg",
    "REP_SULUT_06": "File:Pakaian Tari Kabasaran Minahasa.jpg",
    
    # Sumatera Selatan
    "REP-SUMSEL-SENJATA": "File:Senjata Kesultanan palembang.jpg",
    
    # Sumatera Utara
    "REP-SUMUT-SENJATA": "File:Piso Kalasan di Museum Gereja Batak Karo Protestan.jpg",
}

def resolve_file_url(file_title):
    url = f"https://commons.wikimedia.org/w/api.php?action=query&titles={urllib.parse.quote(file_title)}&prop=imageinfo&iiprop=url&format=json"
    try:
        time.sleep(0.12)
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=10) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            pages = data.get('query', {}).get('pages', {})
            for pid, p in pages.items():
                if pid != "-1" and 'imageinfo' in p:
                    return p['imageinfo'][0]['url']
    except Exception as e:
        print(f"Error querying {file_title}: {e}")
    return None

def main():
    print(f"Resolving {len(CURATED_COMMONS_FILES)} exact Commons image files...")
    resolved_map = {}
    
    for idx, (rep_id, file_title) in enumerate(CURATED_COMMONS_FILES.items(), 1):
        direct_url = resolve_file_url(file_title)
        if direct_url:
            resolved_map[rep_id] = direct_url
            print(f"[{idx}/{len(CURATED_COMMONS_FILES)}] {rep_id} -> {direct_url.split('/')[-1]}")
        else:
            print(f"[{idx}/{len(CURATED_COMMONS_FILES)}] [FAILED] {rep_id} ({file_title})")
            
    # Load verified dataset
    dataset_path = r"d:\Andya\Lomba\budayaHackathon\data\verified_cultural_dataset.json"
    with open(dataset_path, "r", encoding="utf-8") as f:
        data = json.load(f)
        
    reps = data.get("representations", [])
    updated_count = 0
    
    for r in reps:
        rid = r["id"]
        if rid in resolved_map:
            old_url = r.get("image_url")
            new_url = resolved_map[rid]
            r["image_url"] = new_url
            if "metadata" not in r:
                r["metadata"] = {}
            r["metadata"]["verified_source"] = f"curated_commons:{CURATED_COMMONS_FILES[rid]}"
            updated_count += 1
            
    # Save dataset
    with open(dataset_path, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
        
    print(f"\nSuccessfully updated {updated_count} representation images in verified_cultural_dataset.json")
    
    # Run patch_database.py
    print("\nExecuting database and frontend patch...")
    os.system(r"python d:\Andya\Lomba\budayaHackathon\data\patch_database.py")
    
    print("\nExecuting duplicate audit check...")
    os.system(r"python d:\Andya\Lomba\budayaHackathon\data\audit_duplicates.py")

if __name__ == "__main__":
    main()
