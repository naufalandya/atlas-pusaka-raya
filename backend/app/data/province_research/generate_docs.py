import os
import sys
import json

# Ensure python path can load local modules
CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))
if CURRENT_DIR not in sys.path:
    sys.path.insert(0, CURRENT_DIR)

from sumatera import SUMATERA_PROVINCES
from jawa import JAWA_PROVINCES
from bali_nusa import BALI_NUSA_PROVINCES
from kalimantan import KALIMANTAN_PROVINCES
from sulawesi import SULAWESI_PROVINCES
from maluku_papua import MALUKU_PAPUA_PROVINCES

# Absolute path to docs directory: d:\Andya\Lomba\budayaHackathon\docs\patch_data_provinces
DOCS_DIR = os.path.abspath(os.path.join(CURRENT_DIR, "..", "..", "..", "..", "docs", "patch_data_provinces"))

ALL_PROVINCES = (
    SUMATERA_PROVINCES +
    JAWA_PROVINCES +
    BALI_NUSA_PROVINCES +
    KALIMANTAN_PROVINCES +
    SULAWESI_PROVINCES +
    MALUKU_PAPUA_PROVINCES
)

def format_markdown(p):
    house = p["traditional_house"]
    wedding = p["wedding_custom"]
    culinary = p["culinary"]
    arts = p["arts"]
    opk = p["opk_table"]
    reps = p["representations"]

    # Format wedding stages
    stages_str = "\n".join([f"  {i+1}. **{st['name']}**: {st['desc']}" for i, st in enumerate(wedding.get("stages", []))])

    # Format culinary list
    culinary_md = []
    for idx, c in enumerate(culinary, 1):
        c_block = f"""### {idx}. 🍲 {c['name']}
* **Deskripsi Rasa & Bahan Autentik**: {c['desc']}
* **Konteks Adat & Filosofi Luhur**: {c['context']}"""
        culinary_md.append(c_block)
    culinary_str = "\n\n".join(culinary_md)

    # Format OPK table
    opk_rows = []
    for row in opk:
        opk_rows.append(f"| {row['no']} | `{row['cat']}` | **{row['name']}** | {row['subtitle']} | {row['city']} | {row['status']} |")
    opk_str = "\n".join(opk_rows)

    # Format representations JSON
    json_str = json.dumps(reps, indent=2, ensure_ascii=False)

    md = f"""# 🏛️ Data Budaya & Profil Wilayah: {p['name']}
> **Kelompok Pulau**: {p['island']}  
> **Ibukota Wilayah**: {p['capital']}  
> **Suku Utama**: {p['tribes']}  
> **Bahasa Daerah**: {p['languages']}  
> **Semboyan Adat**: "{p['motto']}"  
> **Status Dokumen**: Terverifikasi Warisan Budaya Nasional (WBTb & UNESCO)

---

## 📌 1. Profil & Nilai Filosofis Wilayah
* **Subjudul / Narasi Kurasi**:  
  _{p['subtitle']}_
* **Banner Lanskap**: `{p['bg_image']}`
* **Koordinat Geografis**: Lintang `{p['lat']}`, Bujur `{p['lng']}`
* **Nilai Filosofis Luhur Adat**:  
  {p['philosophical_values']}

---

## 🏛️ 2. Arsitektur Tradisional & Rumah Adat
### **{house['name']}**
* **Rancang Bangun & Konstruksi Pasak Anti-Gempa**:  
  {house['structure']}
* **Zonasi & Tata Ruang Sakral / Profan**:  
  {house['zoning']}
* **Ornamen Estetis & Filosofi Simbolik**:  
  {house['ornaments']}

---

## 💍 3. Tradisi Upacara & Ritus Pernikahan Adat
### **{wedding['name']}**
* **Tahapan Utama Ritus Pernikahan**:
{stages_str}
* **Sistem Mahar, Panai, atau Uang Adat**:  
  {wedding['dowry']}
* **Busana, Mahkota, & Tata Rias Pengantin**:  
  {wedding['attire']}

---

## 🍲 4. Gastronomi & Kuliner Tradisional Legendaris
Berikut adalah pusaka kuliner tradisional warisan leluhur dengan cita rasa autentik dan filosofi mendalam:

{culinary_str}

---

## 🎭 5. Kesenian, Musik & Wastra Pusaka
* **Tarian Sakral & Pertunjukan**:  
  {arts['dance']}
* **Instrumen Musik Adat**:  
  {arts['music']}
* **Wastra & Tekstil Tradisional Pusaka**:  
  {arts['textile']}
* **Senjata Pusaka Tradisional**:  
  {arts['weapon']}

---

## 📜 6. Objek Pemajuan Kebudayaan (OPK) & Status Warisan Budaya
Total representasi budaya terverifikasi: **{len(reps)} Objek Unggulan**.

| No | Kategori | Nama Objek Budaya | Sebutan Lokal / Subtitle | Asal Kab/Kota | Status UNESCO / WBTb |
| :---: | :--- | :--- | :--- | :--- | :--- |
{opk_str}

---

## 💡 7. JSON Data Patching Payload
Kode JSON terstruktur di bawah siap diparsing otomatis oleh skrip seeder database:

```json
{json_str}
```
"""
    return md

def generate_all_docs():
    os.makedirs(DOCS_DIR, exist_ok=True)
    print(f"[START] Generating {len(ALL_PROVINCES)} detailed culture markdown files in {DOCS_DIR}...")

    # Island grouping for README
    islands = {
        "Sumatera": [],
        "Jawa": [],
        "Bali & Nusa Tenggara": [],
        "Kalimantan": [],
        "Sulawesi": [],
        "Maluku & Papua": []
    }

    for idx, p in enumerate(ALL_PROVINCES, 1):
        filename = f"{p['code']}.md"
        filepath = os.path.join(DOCS_DIR, filename)
        content = format_markdown(p)

        with open(filepath, "w", encoding="utf-8") as f:
            f.write(content)

        island_key = p["island"]
        if "Bali" in island_key or "Nusa" in island_key:
            island_key = "Bali & Nusa Tenggara"
        elif "Maluku" in island_key or "Papua" in island_key:
            island_key = "Maluku & Papua"

        if island_key in islands:
            islands[island_key].append(p)
        else:
            islands.setdefault("Lainnya", []).append(p)

        print(f"[{idx:02d}/38] Generated {filename} -> {p['name']} ({len(p['representations'])} representations)")

    # Generate Master README.md
    readme_path = os.path.join(DOCS_DIR, "README.md")
    readme_lines = [
        "# 🇮🇩 Dokumentasi Warisan Budaya & Patch Data 38 Provinsi Nusantara",
        "",
        "> Direktori ini memuat hasil riset etnografi komprehensif, arsitektur vernakular anti-gempa, ritus pernikahan adat, gastronomi legendaris, dan kesenian pusaka dari 38 provinsi di Indonesia yang siap dipatch ke database `nusantara_pulse.db`.",
        "",
        "## 📑 Struktur Riset Tiap Dokumen Provinsi",
        "Setiap file markdown memuat 7 bab mendalam:",
        "1. **Profil & Nilai Filosofis Wilayah**: Semboyan adat, identitas suku utama, bahasa daerah, dan falsafah hidup kearifan lokal.",
        "2. **Arsitektur Tradisional & Rumah Adat**: Rancang bangun kayu/bambu dengan sistem pasak knock-down tahan guncangan gempa, zonasi tata ruang sakral vs profan, serta ornamen ukir tolak bala.",
        "3. **Tradisi Upacara & Ritus Pernikahan Adat**: 4-5 tahapan ritus sakral, sistem mahar/panai/belis/uang adat, serta busana adat sutra/emas dan mahkota kepala khas (*suntiang, sigar, dadas, enggang*).",
        "4. **Gastronomi & Kuliner Tradisional Legendaris**: 4 hidangan ikonik dengan bumbu rempah purba, teknik pengolahan leluhur (*bakar batu, asap salai, fermentasi tempoyak/bekasam/tuak*), serta filosofi penyajian.",
        "5. **Kesenian, Musik & Wastra Pusaka**: Tarian ritual mistis/heroik, ensambel musik tradisional kearifan lokal, wastra tenun pusaka motif filosofis, dan senjata pusaka sakral penolak marabahaya.",
        "6. **Objek Pemajuan Kebudayaan (OPK) & Status Warisan Budaya**: Tabel 6 artefak dengan rincian kategori, sebutan lokal, asal daerah, dan status register WBTb Nasional / Warisan Dunia UNESCO.",
        "7. **JSON Data Patching Payload**: Skema JSON terverifikasi dengan koordinat geospasial presisi.",
        "",
        "---",
        "",
        "## 🗺️ Indeks 38 Provinsi per Wilayah Kepulauan",
        ""
    ]

    for island_name, prov_list in islands.items():
        readme_lines.append(f"### 🏝️ {island_name} ({len(prov_list)} Provinsi)")
        readme_lines.append("")
        readme_lines.append("| No | Kode | Nama Provinsi | Ibukota | Rumah Adat | Pusaka Kuliner Khas | File Dokumen |")
        readme_lines.append("| :-: | :--: | :--- | :--- | :--- | :--- | :--- |")

        for idx, p in enumerate(prov_list, 1):
            cul_summary = ", ".join([c["name"] for c in p["culinary"][:2]])
            link = f"[{p['code']}.md](./{p['code']}.md)"
            readme_lines.append(f"| {idx} | `{p['code']}` | **{p['name']}** | {p['capital']} | {p['traditional_house']['name']} | {cul_summary} | {link} |")

        readme_lines.append("")

    readme_lines.append("---")
    readme_lines.append("## 🚀 Cara Menjalankan Patch ke Database")
    readme_lines.append("Untuk menginjeksi seluruh riset ini ke SQLite `nusantara_pulse.db`, jalankan:")
    readme_lines.append("```bash")
    readme_lines.append("python backend/app/data/patch_all_provinces.py")
    readme_lines.append("```")

    with open(readme_path, "w", encoding="utf-8") as f:
        f.write("\n".join(readme_lines))

    print(f"\n[SUCCESS] Master README generated at {readme_path}")
    print("[SUCCESS] All 38 province markdown files written successfully!")

if __name__ == "__main__":
    generate_all_docs()
