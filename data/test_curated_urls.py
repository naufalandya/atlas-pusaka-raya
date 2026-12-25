# -*- coding: utf-8 -*-
import json
import urllib.request
import re
import sqlite3
import os

HEADERS = {"User-Agent": "BudayaGoCulturalBot/3.0 (https://budayago.id; cultural-research@budayago.id)"}

PRECISE_FIXES = {
    # Banten
    "REP-BANTEN-SENJATA": "https://upload.wikimedia.org/wikipedia/commons/d/d1/The_Golok.jpg",
    "REP_BANTEN_03": "https://upload.wikimedia.org/wikipedia/commons/f/f6/Golok.jpg",
    "REP_BANTEN_06": "https://upload.wikimedia.org/wikipedia/commons/4/41/Gulai_kambing_masakan_Padang.JPG",
    
    # Bengkulu
    "REP-BKL-MUSIK": "https://upload.wikimedia.org/wikipedia/commons/1/13/Festival_Tabot_Bengkulu.jpg",
    "REP_BENGKULU_03": "https://upload.wikimedia.org/wikipedia/commons/4/4d/Mempersiapkan_Tabot_di_Lapangan_Merdeka_Bengkulu.jpg",
    "REP_BENGKULU_04": "https://upload.wikimedia.org/wikipedia/commons/8/8d/Tari_Bengkulu.jpg",
    
    # DI Yogyakarta
    "REP-DIY-SENJATA": "https://upload.wikimedia.org/wikipedia/commons/e/eb/Tombak_pancasula_Cirebon.jpg",
    
    # Gorontalo
    "REP_GORONTALO_04": "https://upload.wikimedia.org/wikipedia/commons/e/e6/Pantai_Pulau_Saronde.jpg",
    "REP_GORONTALO_06": "https://upload.wikimedia.org/wikipedia/commons/c/ce/Biliu_Baju_Adat_Gorontalo.jpg",
    
    # Jambi
    "REP_JAMBI_06": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Tari_Sekapur_Sirih.jpg",
    
    # Jawa Tengah
    "REP-JATENG-BAJU": "https://upload.wikimedia.org/wikipedia/commons/d/da/Festival_dancers_in_batik%2C_Surakarta.jpg",
    "REP_JATENG_06": "https://upload.wikimedia.org/wikipedia/commons/4/41/Canting.JPG",
    "REP-JATENG-TEMPAT": "https://upload.wikimedia.org/wikipedia/commons/8/8c/Borobudur-Nothwest-view.jpg",
    "REP_JATENG_01": "https://upload.wikimedia.org/wikipedia/commons/8/8c/Borobudur-Nothwest-view.jpg",
    "REP_JTG_01": "https://upload.wikimedia.org/wikipedia/commons/8/8c/Borobudur-Nothwest-view.jpg",
    
    # Jawa Timur
    "REP-JATIM-MUSIK": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Stamp_of_Indonesia_-_2014_-_Colnect_591163_-_Trumpet_Jawa_Timur.jpeg",
    "REP-JATIM-SENJATA": "https://upload.wikimedia.org/wikipedia/commons/3/3f/Celurit_madura_Jenis_Bulu_Ayam.jpg",
    "REP_JATIM_04": "https://upload.wikimedia.org/wikipedia/commons/3/3f/Celurit_madura_Jenis_Bulu_Ayam.jpg",
    "REP_JTM_03": "https://upload.wikimedia.org/wikipedia/commons/d/d7/Keris_Madura_Koleksi_No._793_Museum_Keris_Nusantara.jpg",
    
    # Kalimantan Barat
    "REP-KALBAR-SENJATA": "https://upload.wikimedia.org/wikipedia/commons/6/64/Mandau-Morges_Inv_1010184-P5120204-white.jpg",
    "REP_KALBAR_05": "https://upload.wikimedia.org/wikipedia/commons/7/75/Kain_Samping_Songket_Lelaki.jpg",
    "REP_KALBAR_06": "https://upload.wikimedia.org/wikipedia/commons/f/fd/Gawai_Dayak.jpg",
    
    # Kalimantan Tengah
    "REP-KALTENG-BAJU": "https://upload.wikimedia.org/wikipedia/commons/d/db/Kain_Batik_Tabalong_di_Festival_Budaya_Dayak_Deah_Pangelak%2C_Tabalong.jpg",
    "REP_KALTENG_02": "https://upload.wikimedia.org/wikipedia/commons/4/4e/Kalumpe_Karuang.jpg",
    "REP_KALTENG_05": "https://upload.wikimedia.org/wikipedia/commons/9/9e/Batik_Dayak_Basap.jpg",
    
    # Kalimantan Timur
    "REP_KALTIM_04": "https://upload.wikimedia.org/wikipedia/commons/8/87/BESEPRAH.jpg",
    
    # Kalimantan Utara
    "REP_KALTARA_05": "https://upload.wikimedia.org/wikipedia/commons/7/75/Traditional_marriage_attire_of_Tidung_people.jpg",
    "REP-KALTARA-SENJATA": "https://upload.wikimedia.org/wikipedia/commons/e/e7/Dayak_Woman_and_Mandau_151030001.jpg",
    
    # Bangka Belitung
    "REP_BABEL_04": "https://upload.wikimedia.org/wikipedia/commons/c/ce/Rumah_Adat_Belitung_Negeri_Laskar_Pelangi.jpg",
    "REP_BABEL_05": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Indonesian_dining_table_and_dish_cover.jpg/1280px-Indonesian_dining_table_and_dish_cover.jpg",
    "REP_BABEL_06": "https://upload.wikimedia.org/wikipedia/commons/0/04/Kain_limar_%28shoulder_cloth%29_from_Sumatra%2C_Bangka_Island%2C_late_19th_century%2C_HAA.JPG",
    
    # Kepulauan Riau
    "REP_KEPRI_03": "https://upload.wikimedia.org/wikipedia/commons/8/8b/Rumah_Tua_Melayu_Berakit_%28Tampak_depan%29.jpg",
    
    # Lampung
    "REP-LPG-MUSIK": "https://upload.wikimedia.org/wikipedia/commons/e/ef/Gamolan_Kepaksian_Sekala_Brak.jpg",
    "REP_LAMPUNG_02": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/WikiBusanding_-_Siger_Pepadun_%282%29.jpg/1280px-WikiBusanding_-_Siger_Pepadun_%282%29.jpg",
    "REP_LAMPUNG_04": "https://upload.wikimedia.org/wikipedia/commons/5/52/Tari_Melinting_3.jpg",
    "REP_LPG_02": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Menara_Siger_1.jpg/1280px-Menara_Siger_1.jpg",
    
    # Maluku Utara
    "REP-MALUT-BAJU": "https://upload.wikimedia.org/wikipedia/commons/6/65/Sultan_Mudaffar_Sjah.jpg",
    "REP-MALUT-SENJATA": "https://upload.wikimedia.org/wikipedia/commons/6/66/Cakalele.jpg",
    "REP_MALUT_01": "https://upload.wikimedia.org/wikipedia/commons/6/66/Cakalele.jpg",
    
    # NTB
    "REP-NTB-BAJU": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Tenun_Ikat_Lombok.JPG",
    "REP-NTB-SENJATA": "https://upload.wikimedia.org/wikipedia/commons/e/ea/Blowgun_weapons_Indonesia.jpg",
    "REP_NTB_04": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Tenun_Ikat_Lombok.JPG",
    
    # Papua Barat Daya
    "REP_PABADA_02": "https://upload.wikimedia.org/wikipedia/commons/4/4d/Collectie_Wereldmuseum%2C_TM-10029998%2C_negatief%2C_%27Papua_mannen%27%2C_maker_Cees_Taillie%2C_07-1949.jpg",
    "REP_PABARDA_02": "https://upload.wikimedia.org/wikipedia/commons/f/f7/Ikan_Kuah_Kuning-1.jpg",
    "REP_PABAR_05": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Futus_Garuda_%28Kain_Rajutan_Motif_Burung_Garuda%29.jpg",
    
    # Papua Pegunungan
    "REP_PALPEG_06": "https://upload.wikimedia.org/wikipedia/commons/3/36/Festival_Lembah_Baliem_2.jpg",
    "REP_PAPEG_02": "https://upload.wikimedia.org/wikipedia/commons/8/81/Collectie_Wereldmuseum%2C_TM-10008916%2C_Negatief%2C_%27Portret_van_een_Damal_Papua_met_een_gevlochten_rotan_kuras%27%2C_maker_unknown%2C_1939-1950.jpg",
    
    # Papua Selatan
    "REP_PALSEL_02": "https://upload.wikimedia.org/wikipedia/commons/3/31/Korowai_Treehouse_3.jpg",
    "REP_PALSEL_03": "https://upload.wikimedia.org/wikipedia/commons/1/15/Papeda%2C_Kuah_Kuning%2C_Ikan_Tude_Bakar_2.jpg",
    "REP_PASEL_03": "https://upload.wikimedia.org/wikipedia/commons/1/15/Papeda%2C_Kuah_Kuning%2C_Ikan_Tude_Bakar_2.jpg",
    
    # Papua Tengah
    "REP_PALTENG_02": "https://upload.wikimedia.org/wikipedia/commons/0/07/Membuat_noken.jpg",
    "REP_PALTENG_04": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Bakar_Batu.jpg",
    "REP_PALTENG_05": "https://upload.wikimedia.org/wikipedia/commons/d/d4/Penari_tifa_papua.jpg",
    "REP_PALTENG_06": "https://upload.wikimedia.org/wikipedia/commons/2/27/Busur_Panah.jpg",
    "REP_PATENG_02": "https://upload.wikimedia.org/wikipedia/commons/0/07/Membuat_noken.jpg",
    "REP_PATENG_03": "https://upload.wikimedia.org/wikipedia/commons/8/87/Rhincodon_typus.jpg",
    
    # Riau
    "REP_RIAU_03": "https://upload.wikimedia.org/wikipedia/commons/0/00/Stamp_of_Indonesia_-_2011_-_Colnect_764559_-_Songket_Malayu_Riau.jpeg",
    "REP_RIAU_04": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Stamp_of_Indonesia_-_2012_-_Colnect_668316_-_Gulai_Asam_Pedas.jpeg",
    
    # Sulawesi Barat
    "REP-SULBAR-SENJATA": "https://upload.wikimedia.org/wikipedia/commons/4/4c/Badik.JPG",
    "REP-SULBAR-TEMPAT": "https://upload.wikimedia.org/wikipedia/commons/0/07/Galeri_Budaya_Nusantara_-_Rumah_Adat_Mandar.jpg",
    "REP_SULBAR_01": "https://upload.wikimedia.org/wikipedia/commons/0/00/Unnamed_Road%2C_Laliko%2C_Campalagian%2C_Kabupaten_Polewali_Mandar%2C_Sulawesi_Barat%2C_Indonesia_-_panoramio.jpg",
    "REP_SULBAR_03": "https://upload.wikimedia.org/wikipedia/commons/2/2f/Patung_Pannene.jpg",
    "REP_SULBAR_06": "https://upload.wikimedia.org/wikipedia/commons/0/07/Galeri_Budaya_Nusantara_-_Rumah_Adat_Mandar.jpg",
    
    # Sulawesi Selatan
    "REP_SULSEL_06": "https://upload.wikimedia.org/wikipedia/commons/7/71/BADIK_PEJUANG_SELIKUKH_LIMA.jpg",
    
    # Sulawesi Tengah
    "REP-SULTENG-SENJATA": "https://upload.wikimedia.org/wikipedia/commons/c/cc/COLLECTIE_TROPENMUSEUM_Zwaard_%26_schede_-_WM-26224.png",
    "REP_SULTENG_06": "https://upload.wikimedia.org/wikipedia/commons/2/23/Bonang_Barung.jpg",
    
    # Sulawesi Tenggara
    "REP-SULTRA-MUSIK": "https://upload.wikimedia.org/wikipedia/commons/b/bc/Grup_Musik_Panting.jpg",
    "REP-SULTRA-SENJATA": "https://upload.wikimedia.org/wikipedia/commons/0/07/Detail_dari_Hulu_Keris_Bugis_-_Museum_Keris_Nusantara.jpg",
    "REP_SULTRA_03": "https://upload.wikimedia.org/wikipedia/commons/9/9c/Kapurung.jpg",
    "REP_SULTRA_04": "https://upload.wikimedia.org/wikipedia/commons/f/ff/Tenun_Buton.jpg",
    "REP_SULTRA_05": "https://upload.wikimedia.org/wikipedia/commons/e/ec/Tolaki_people.jpg",
    
    # Sulawesi Utara
    "REP-SULUT-SENJATA": "https://upload.wikimedia.org/wikipedia/commons/8/87/Pakaian_Tari_Kabasaran_Minahasa.jpg",
    "REP_SULUT_04": "https://upload.wikimedia.org/wikipedia/commons/0/07/Rumah_adat_Minahasa_di_kampung_Wiau_Lapi_tahun_1934.jpg",
    "REP_SULUT_06": "https://upload.wikimedia.org/wikipedia/commons/8/87/Pakaian_Tari_Kabasaran_Minahasa.jpg",
    
    # Sumatera Selatan
    "REP-SUMSEL-SENJATA": "https://upload.wikimedia.org/wikipedia/commons/c/c9/Senjata_Kesultanan_palembang.jpg",
    
    # Sumatera Utara
    "REP-SUMUT-SENJATA": "https://upload.wikimedia.org/wikipedia/commons/e/e0/Piso_Kalasan_di_Museum_Gereja_Batak_Karo_Protestan.jpg",
}

print(f"Checking URL validity for {len(PRECISE_FIXES)} curated images...")
verified_urls = {}
for rep_id, url in PRECISE_FIXES.items():
    clean_url = url.split("?")[0]
    try:
        req = urllib.request.Request(clean_url, headers=HEADERS, method="HEAD")
        with urllib.request.urlopen(req, timeout=5) as resp:
            if resp.status < 400:
                verified_urls[rep_id] = clean_url
                print(f"[VALID] {rep_id} -> {clean_url.split('/')[-1]}")
            else:
                print(f"[FAIL {resp.status}] {rep_id} -> {clean_url}")
    except Exception as e:
        # Fallback to GET with Range
        try:
            req = urllib.request.Request(clean_url, headers={**HEADERS, "Range": "bytes=0-10"})
            with urllib.request.urlopen(req, timeout=5) as resp:
                verified_urls[rep_id] = clean_url
                print(f"[VALID-GET] {rep_id} -> {clean_url.split('/')[-1]}")
        except Exception as e2:
            print(f"[ERROR] {rep_id} -> {clean_url} : {e2}")

print(f"\nSuccessfully verified {len(verified_urls)}/{len(PRECISE_FIXES)} URLs.")
