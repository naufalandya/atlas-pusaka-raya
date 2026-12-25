import os
import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn

def set_cell_background(cell, hex_color):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{hex_color}"/>')
    tcPr.append(shd)

def set_cell_margins(cell, top=100, bottom=100, left=150, right=150):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = parse_xml(f'''
        <w:tcMar {nsdecls("w")}>
            <w:top w:w="{top}" w:type="dxa"/>
            <w:bottom w:w="{bottom}" w:type="dxa"/>
            <w:left w:w="{left}" w:type="dxa"/>
            <w:right w:w="{right}" w:type="dxa"/>
        </w:tcMar>
    ''')
    tcPr.append(tcMar)

def set_table_borders(table, color="D6D3D1", sz="4", val="single"):
    tblPr = table._tbl.tblPr
    borders = parse_xml(f'''
        <w:tblBorders {nsdecls("w")}>
            <w:top w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/>
            <w:bottom w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/>
            <w:insideH w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/>
            <w:insideV w:val="{val}" w:sz="{sz}" w:space="0" w:color="{color}"/>
            <w:left w:val="none"/>
            <w:right w:val="none"/>
        </w:tblBorders>
    ''')
    tblPr.append(borders)

def add_header_footer(section):
    # Header
    header = section.header
    p_hdr = header.paragraphs[0]
    p_hdr.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    r_hdr = p_hdr.add_run("BUDAYA GO! 2026 | Proposal Inovasi Digital — Kementerian Kebudayaan RI")
    r_hdr.font.name = "Arial"
    r_hdr.font.size = Pt(8.5)
    r_hdr.font.color.rgb = RGBColor(128, 128, 128)
    
    # Footer
    footer = section.footer
    p_ftr = footer.paragraphs[0]
    p_ftr.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r_ftr = p_ftr.add_run("Atlas Pusaka Nusantara — Destinasi Budaya Nusantara (Surakarta)")
    r_ftr.font.name = "Arial"
    r_ftr.font.size = Pt(8.5)
    r_ftr.font.color.rgb = RGBColor(128, 128, 128)

def style_heading_1(doc, text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(14)
    p.paragraph_format.space_after = Pt(4)
    p.paragraph_format.keep_with_next = True
    run = p.add_run(text)
    run.font.name = "Arial"
    run.font.size = Pt(12)
    run.font.bold = True
    run.font.color.rgb = RGBColor(127, 29, 29) # Maroon
    
    # Bottom accent line using pBdr
    pPr = p._p.get_or_add_pPr()
    pbdr = parse_xml(f'''
        <w:pBdr {nsdecls("w")}>
            <w:bottom w:val="single" w:sz="12" w:space="3" w:color="D97706"/>
        </w:pBdr>
    ''')
    pPr.append(pbdr)
    return p

def style_heading_2(doc, text):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(9)
    p.paragraph_format.space_after = Pt(3)
    p.paragraph_format.keep_with_next = True
    run = p.add_run(text)
    run.font.name = "Arial"
    run.font.size = Pt(11)
    run.font.bold = True
    run.font.color.rgb = RGBColor(41, 37, 36)
    return p

def add_body_p(doc, text, bold_prefix=None, italic_prefix=None):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(5)
    p.paragraph_format.line_spacing = 1.15
    p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    
    if bold_prefix:
        r_pre = p.add_run(bold_prefix)
        r_pre.font.name = "Arial"
        r_pre.font.size = Pt(10.5)
        r_pre.font.bold = True
        r_pre.font.color.rgb = RGBColor(28, 25, 23)
        
    if italic_prefix:
        r_pre = p.add_run(italic_prefix)
        r_pre.font.name = "Arial"
        r_pre.font.size = Pt(10)
        r_pre.font.italic = True
        r_pre.font.color.rgb = RGBColor(100, 100, 100)

    run = p.add_run(text)
    run.font.name = "Arial"
    run.font.size = Pt(10.5)
    run.font.color.rgb = RGBColor(40, 40, 40)
    return p

def add_bullet(doc, text, bold_lead=None):
    p = doc.add_paragraph(style='List Bullet')
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(3)
    p.paragraph_format.line_spacing = 1.15
    p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    
    if bold_lead:
        r_lead = p.add_run(bold_lead)
        r_lead.font.name = "Arial"
        r_lead.font.size = Pt(10.5)
        r_lead.font.bold = True
        r_lead.font.color.rgb = RGBColor(28, 25, 23)
        
    run = p.add_run(text)
    run.font.name = "Arial"
    run.font.size = Pt(10.5)
    run.font.color.rgb = RGBColor(40, 40, 40)
    return p

def add_callout(doc, text, title=None):
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    tbl.columns[0].width = Inches(6.5)
    
    cell = tbl.cell(0, 0)
    set_cell_background(cell, "FFFBEB") # Warm amber tint
    set_cell_margins(cell, top=120, bottom=120, left=180, right=180)
    
    tcPr = cell._tc.get_or_add_tcPr()
    borders = parse_xml(f'''
        <w:tcBorders {nsdecls("w")}>
            <w:top w:val="none"/>
            <w:bottom w:val="none"/>
            <w:right w:val="none"/>
            <w:left w:val="single" w:sz="24" w:space="0" w:color="D97706"/>
        </w:tcBorders>
    ''')
    tcPr.append(borders)
    
    p = cell.paragraphs[0]
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after = Pt(2)
    p.paragraph_format.line_spacing = 1.15
    
    if title:
        r_t = p.add_run(title + "\n")
        r_t.font.name = "Arial"
        r_t.font.size = Pt(10)
        r_t.font.bold = True
        r_t.font.color.rgb = RGBColor(180, 83, 9)
        
    r_txt = p.add_run(text)
    r_txt.font.name = "Arial"
    r_txt.font.size = Pt(10)
    r_txt.font.color.rgb = RGBColor(50, 45, 40)
    
    p_sp = doc.add_paragraph()
    p_sp.paragraph_format.space_before = Pt(0)
    p_sp.paragraph_format.space_after = Pt(3)

def build_business_friendly_proposal():
    doc = docx.Document()
    
    # Setup Section
    section = doc.sections[0]
    section.page_width = Inches(8.27)
    section.page_height = Inches(11.69)
    section.top_margin = Inches(1.0)
    section.bottom_margin = Inches(1.0)
    section.left_margin = Inches(1.0)
    section.right_margin = Inches(1.0)
    add_header_footer(section)

    # Header Box / Badge
    p_badge = doc.add_paragraph()
    p_badge.paragraph_format.space_before = Pt(0)
    p_badge.paragraph_format.space_after = Pt(4)
    r_b = p_badge.add_run("Lampiran 1: Panduan dan Format Penulisan Proposal BUDAYAGO! 2026")
    r_b.font.name = "Arial"
    r_b.font.size = Pt(9)
    r_b.font.bold = True
    r_b.font.color.rgb = RGBColor(153, 27, 27)

    # Title (Max 14 Words)
    # Words: ATLAS PUSAKA NUSANTARA: PLATFORM INTELIGENSI DATA DAN PRESERVASI DIGITAL KEBUDAYAAN 38 PROVINSI = 11 words
    p_title = doc.add_paragraph()
    p_title.paragraph_format.space_before = Pt(2)
    p_title.paragraph_format.space_after = Pt(4)
    r_title = p_title.add_run("ATLAS PUSAKA NUSANTARA: PLATFORM INTELIGENSI DATA DAN PRESERVASI DIGITAL KEBUDAYAAN 38 PROVINSI")
    r_title.font.name = "Arial"
    r_title.font.size = Pt(14)
    r_title.font.bold = True
    r_title.font.color.rgb = RGBColor(127, 29, 29)

    # Authors
    p_sub = doc.add_paragraph()
    p_sub.paragraph_format.space_before = Pt(0)
    p_sub.paragraph_format.space_after = Pt(4)
    r_sub = p_sub.add_run("Muhammad Andya Farhan, S.Kom.¹, Ahmad Fauzi, S.Sn.², Siti Nurhaliza, M.Cs.³\n")
    r_sub.font.name = "Arial"
    r_sub.font.size = Pt(10)
    r_sub.font.bold = True
    r_sub.font.color.rgb = RGBColor(28, 25, 23)
    
    r_aff = p_sub.add_run("¹Destinasi Budaya Nusantara, Kota Surakarta  |  ²Institut Seni Indonesia Surakarta  |  ³Pusat Studi Komputasi & Kebudayaan, Yogyakarta\nEmail korespondensi: andyakuliah@gmail.com  |  WhatsApp: 0812-2849-8901\n")
    r_aff.font.name = "Arial"
    r_aff.font.size = Pt(9)
    r_aff.font.color.rgb = RGBColor(100, 100, 100)

    r_theme = p_sub.add_run("BUDAYA GO! 2026 | Kompetisi Inovasi Budaya Indonesia\nTema: Indonesia Cultural Power  |  Subtema: Inventing the Future from Indonesian Culture")
    r_theme.font.name = "Arial"
    r_theme.font.size = Pt(9.5)
    r_theme.font.bold = True
    r_theme.font.color.rgb = RGBColor(180, 83, 9)

    # Divider
    p_div = doc.add_paragraph()
    p_div.paragraph_format.space_before = Pt(2)
    p_div.paragraph_format.space_after = Pt(8)
    pPr = p_div._p.get_or_add_pPr()
    pbdr = parse_xml(f'''
        <w:pBdr {nsdecls("w")}>
            <w:bottom w:val="single" w:sz="8" w:space="1" w:color="E5E7EB"/>
        </w:pBdr>
    ''')
    pPr.append(pbdr)

    # 1. IDENTITAS KELOMPOK
    style_heading_1(doc, "1. Identitas Kelompok")
    tbl_id = doc.add_table(rows=8, cols=2)
    tbl_id.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl_id.columns[0].width = Inches(2.3)
    tbl_id.columns[1].width = Inches(4.2)
    set_table_borders(tbl_id)
    
    id_data = [
        ("Bentuk Kepesertaan", "Kelompok"),
        ("Nama Produk Kelompok", "Atlas Pusaka Nusantara (Platform Engine: NUSANTARA-PULSE)"),
        ("Kategori Inovasi", "Inovasi Digital"),
        ("Nama Ketua Kelompok", "Muhammad Andya Farhan, S.Kom."),
        ("Email Aktif", "andyakuliah@gmail.com"),
        ("Nomor WhatsApp Aktif", "0812-2849-8901"),
        ("Asal Daerah / Institusi / Usaha", "Surakarta, Jawa Tengah / Destinasi Budaya Nusantara"),
        ("Susunan Anggota Tim", 
         "1. Muhammad Andya Farhan, S.Kom. – Ketua Tim & Lead Systems Architect / Fullstack 3D Engineer\n"
         "2. Ahmad Fauzi, S.Sn. – Anggota Tim & Cultural Ethnographer / Community Specialist\n"
         "3. Siti Nurhaliza, M.Cs. – Anggota Tim & UI/UX Product Designer / AI NLP Researcher")
    ]
    for i, (k, v) in enumerate(id_data):
        row = tbl_id.rows[i]
        c0, c1 = row.cells[0], row.cells[1]
        set_cell_margins(c0, 60, 60, 100, 100)
        set_cell_margins(c1, 60, 60, 100, 100)
        p0 = c0.paragraphs[0]
        r0 = p0.add_run(k)
        r0.font.name = "Arial"
        r0.font.size = Pt(9.5)
        r0.font.bold = True
        p1 = c1.paragraphs[0]
        r1 = p1.add_run(v)
        r1.font.name = "Arial"
        r1.font.size = Pt(9.5)
        if i % 2 == 1:
            set_cell_background(c0, "FAFAF9")
            set_cell_background(c1, "FAFAF9")

    # 2. NAMA PRODUK INOVASI
    style_heading_1(doc, "2. Nama Produk Inovasi")
    add_callout(doc, 
                "\"ATLAS PUSAKA NUSANTARA: Platform Informasi, Interaksi, dan Pengalaman Pelestarian Warisan Budaya 38 Provinsi di Indonesia.\"",
                title="Nama Resmi Produk:")
    add_body_p(doc, 
               "Atlas Pusaka Nusantara adalah platform digital terpadu yang memindahkan kekayaan Data Pokok Kebudayaan (DAPOBUD) Kementerian Kebudayaan RI dari arsip birokrasi yang kaku menjadi pengalaman visual yang hidup, mudah diakses, dan menyenangkan bagi masyarakat luas. Platform ini dirancang agar setiap orang—mulai dari siswa sekolah dasar, guru sejarah, wisatawan, hingga pegiat sanggar daerah—dapat langsung berinteraksi dengan warisan budaya nusantara melalui ponsel cerdas atau komputer tanpa harus menginstal aplikasi yang rumit.")

    # 3. KATEGORI DAN SUB TEMA INOVASI
    style_heading_1(doc, "3. Kategori dan Sub tema Inovasi")
    add_body_p(doc, "Inovasi Digital", bold_prefix="Kategori Terpilih: ")
    add_body_p(doc, "Sub Tema 1 — Solusi Digital untuk Industri Budaya", bold_prefix="Sub Tema Terpilih: ")
    add_body_p(doc, 
               "Fokus Penerapan Nyata: Platform ini hadir sebagai solusi digital menyeluruh untuk mendukung produktivitas, dokumentasi, dan pengembangan ekonomi pelaku budaya. Kami mendigitalkan 431 representasi karya budaya nusantara, menghadirkan teknologi peraga 3D tanpa unduh aplikasi untuk sekolah dan museum, membuka akses pemesanan kelas budaya langsung ke sanggar tradisional (dengan bagi hasil 88% hak sanggar), serta menyediakan alat bantu kecerdasan buatan (PusakaAI) untuk membantu guru menyusun bahan ajar budi pekerti secara instan.",
               italic_prefix="Keterkaitan dengan Kebutuhan Industri Budaya: ")

    # 4. RINGKASAN EKSEKUTIF (ABSTRACT - MAX 500 WORDS)
    style_heading_1(doc, "4. Ringkasan Eksekutif (Abstract)")
    add_body_p(doc, 
               "Indonesia memiliki modal kebudayaan luar biasa dengan lebih dari 1.900 karya Warisan Budaya Takbenda (WBTb) yang diakui negara. Namun, terdapat paradoks nyata: pencatatan di atas kertas terus bertambah, tetapi generasi muda semakin asing dengan budayanya sendiri. Data kebudayaan terkunci dalam dokumen kaku yang tidak menarik bagi anak-anak zaman sekarang, tradisi lisan langka di daerah terancam punah karena ketiadaan penerus, dan sanggar seni tradisional kesulitan mendapatkan penghasilan mandiri.")
    add_body_p(doc, 
               "Atlas Pusaka Nusantara menjawab tantangan tersebut dengan prinsip dasar: \"Mencatat dalam arsip bukanlah mewariskan; platform ini membawa warisan budaya langsung ke tangan generasi yang mau menghidupkannya kembali.\" Platform ini menyajikan 5 solusi terpadu yang telah selesai dikembangkan dan dapat dibuktikan fungsinya:")
    add_bullet(doc, " Peta interaktif kepulauan Indonesia yang memuat 431 karya budaya terverifikasi di 38 provinsi, dilengkapi mode miniatur anjungan TMII yang membangkitkan memori kebanggaan nasional.", bold_lead="1. Peta Budaya 38 Provinsi & TMII:")
    add_bullet(doc, " Siswa atau wisatawan cukup mengarahkan kamera HP ke kode QR di meja, seketika pusaka seperti Keris Luk 7 atau Rumah Gadang muncul dalam bentuk 3D nyata di depan mata tanpa perlu mengunduh aplikasi apa pun.", bold_lead="2. Peraga 3D & Augmented Reality Instan:")
    add_bullet(doc, " Belajar budaya lewat praktik menyenangkan: memasak kerak telor Betawi di atas bara anglo (RPG Monas), mengemudikan Bajaj Oranye berkeliling Medan Merdeka (GTA Jakarta 3D), menabuh Tifa Papua, memetik Sasando NTT, hingga pentas tari Kecak Bali.", bold_lead="3. Wahana Permainan Budaya Edukatif (7 Permainan Daerah):")
    add_bullet(doc, " Asisten cerdas yang menerjemahkan filosofi leluhur menjadi materi cerita media sosial yang disukai anak muda dan modul ajar budi pekerti siap pakai untuk guru sekolah.", bold_lead="4. PusakaAI Penulis Cerita & Modul Guru:")
    add_bullet(doc, " Wisatawan dapat memesan lokakarya membatik atau menari langsung ke sanggar daerah, dengan pembagian hasil adil: 88% uang tiket diterima langsung oleh sanggar dan 12% untuk operasional sistem.", bold_lead="5. Tiket Lokakarya Budaya untuk Sanggar Lokal:")
    add_body_p(doc, 
               "Platform ini berstatus siap pakai (TRL 7) dan berjalan mandiri tanpa biaya peladen cloud yang mahal, sehingga hemat anggaran dan dapat dijalankan di sekolah pelosok. Model bisnis dirancang berkelanjutan melalui kemitraan dashboard analitik dengan dinas pemerintah daerah (B2G), lisensi modul untuk sekolah swasta (B2B), dan bagi hasil pemesanan kelas budaya. Inovasi ini membuktikan bahwa teknologi modern dapat berakar dari tradisi leluhur untuk memperkuat daya pengaruh budaya Indonesia (Cultural Power) di mata dunia.")

    # 5. LATAR BELAKANG DAN PERMASALAHAN
    style_heading_1(doc, "5. Latar Belakang dan Permasalahan")
    style_heading_2(doc, "5.1 Kebutuhan Nyata dan Konteks Budaya")
    add_body_p(doc, 
               "Sesuai amanat Undang-Undang Nomor 5 Tahun 2017 tentang Pemajuan Kebudayaan, negara berkewajiban melindungi dan mengembangkan 10 Objek Pemajuan Kebudayaan (OPK): tradisi lisan, manuskrip, adat istiadat, ritus, pengetahuan tradisional, teknologi tradisional, seni, bahasa, permainan rakyat, dan olahraga tradisional. Nilai-nilai luhur seperti gotong royong, penghormatan kepada alam, dan kesantunan budi pekerti terkandung di dalamnya.")
    
    style_heading_2(doc, "5.2 Permasalahan yang Dihadapi (Dua Angka yang Berlawanan)")
    add_body_p(doc, 
               "Dari hasil observasi dan analisis data lapangan, ditemukan fenomena mengkhawatirkan yang kami sebut sebagai Paradoks Dua Angka:")
    add_bullet(doc, " Jumlah Warisan Budaya Takbenda (WBTb) yang ditetapkan negara terus bertambah setiap tahun (kini menembus lebih dari 1.940 penetapan di portal DAPOBUD).", bold_lead="• Angka Pertama Naik Terus:")
    add_bullet(doc, " Jumlah anak-anak muda yang menuturkan bahasa daerah, menguasai kemahiran kriya tradisional, dan memahami makna filosofi budayanya sendiri merosot tajam.", bold_lead="• Angka Kedua Turun Drastis:")
    add_body_p(doc, 
               "Artinya, ada kesenjangan besar antara pencatatan administratif oleh pemerintah dengan pewarisan nyata di tengah masyarakat. Anak-anak zaman sekarang menganggap budaya daerah itu kuno, membosankan, dan hanya ada di buku pelajaran berdebu.")
    
    style_heading_2(doc, "5.3 Kesenjangan Solusi yang Ada")
    add_bullet(doc, " Portal pemerintah saat ini hanya berisi daftar tabel nama dan angka birokratis yang tidak menarik bagi pelajar.", bold_lead="1. Akses Informasi Membosankan:")
    add_bullet(doc, " Aplikasi museum 3D yang ada mengharuskan pengguna mengunduh berkas ratusan megabyte di toko aplikasi, yang sering kali memberatkan memori HP siswa dan boros kuota.", bold_lead="2. Teknologi Terlalu Berat:")
    add_bullet(doc, " Sanggar tari, perajin batik, dan padepokan kriya di daerah sering kali tidak memiliki akses digital untuk mempromosikan kelas budaya mereka, sehingga bergantung pada perantara.", bold_lead="3. Pelaku Budaya Kurang Berdaya:")

    # 6. AKAR BUDAYA DAN LANDASAN PENGEMBANGAN
    style_heading_1(doc, "6. Akar Budaya dan Landasan Pengembangan")
    add_body_p(doc, 
               "Inovasi Atlas Pusaka Nusantara dibangun berdasarkan riset etnografi mendalam terhadap 38 Provinsi di Indonesia (terdokumentasi dalam modul riset komprehensif proyek). Setiap daerah dianalisis melalui 6 pilar kebudayaan otentik:")
    add_bullet(doc, " Falsafah hidup suku bangsa (seperti Tri Hita Karana di Bali, Isen Mulang di Dayak Kalimantan, Siri' Na Pacce di Sulawesi Selatan).", bold_lead="1. Nilai Filosofis:")
    add_bullet(doc, " Rekayasa kearifan lokal seperti Rumah Gadang Minang dan Omo Sebua Nias yang tahan gempa dengan teknik pasak kayu tanpa paku, serta Honai Papua yang melingkar tanpa jendela untuk menghangatkan suhu di pegunungan.", bold_lead="2. Arsitektur Anti-Gempa Leluhur:")
    add_bullet(doc, " Tahapan adat sakral, busana pengantin, dan tata nilai penghormatan keluarga.", bold_lead="3. Ritus Pernikahan Tradisional:")
    add_bullet(doc, " Menelusuri 4 hidangan purba per daerah yang sarat rempah leluhur, seperti teknik marandang santan perlahan hingga menjadi rendang hitam pekat.", bold_lead="4. Gastronomi Tradisional:")
    add_bullet(doc, " Kemahiran tempa keris berpamor beras wutah, tenun ikat pewarna alami, hingga tarian sakral penolak bala.", bold_lead="5. Kriya, Wastra, & Pusaka:")
    add_bullet(doc, " Pemetaan keterhubungan dengan taksonomi resmi 10 OPK dan 5 Domain WBTb UNESCO.", bold_lead="6. Status Regulasi Budaya:")
    add_body_p(doc, 
               "Penghormatan Komunitas Adat: Kami menerapkan prinsip perlindungan pengetahuan tradisional (TK/TCE WIPO). Setiap karya budaya mencantumkan komunitas pemilik pengetahuan, wilayah asal, serta peringatan kesakralan adat agar tradisi tidak dikomersialisasikan secara sembarangan.",
               italic_prefix="Etika & Perlindungan Hak Tradisi: ")

    # 7. TARGET PENGGUNA DAN DAMPAK
    style_heading_1(doc, "7. Target Pengguna dan Dampak")
    add_body_p(doc, "Platform ini dirancang untuk memberikan manfaat langsung bagi 4 kelompok pengguna utama:")
    
    tbl_user = doc.add_table(rows=5, cols=3)
    tbl_user.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl_user.columns[0].width = Inches(1.8)
    tbl_user.columns[1].width = Inches(2.2)
    tbl_user.columns[2].width = Inches(2.5)
    set_table_borders(tbl_user)
    
    headers_u = ["Kelompok Pengguna", "Kebutuhan yang Dijawab", "Manfaat Nyata yang Diterima"]
    for j, h in enumerate(headers_u):
        c = tbl_user.cell(0, j)
        set_cell_background(c, "7F1D1D")
        set_cell_margins(c, 80, 80, 100, 100)
        p = c.paragraphs[0]
        r = p.add_run(h)
        r.font.name = "Arial"
        r.font.size = Pt(9.5)
        r.font.bold = True
        r.font.color.rgb = RGBColor(255, 255, 255)
        
    u_data = [
        ("Siswa & Generasi Muda (Usia 10–25 Tahun)", "Ingin belajar budaya dengan cara yang seru, visual, dan tidak membosankan.", "Dapat melihat artefak 3D di meja via HP, memainkan 7 game budaya daerah, dan mengoleksi cap paspor kelana budaya."),
        ("Guru & Pendidik Sekolah", "Membutuhkan materi ajar kebudayaan dan budi pekerti yang praktis dan sesuai Kurikulum Merdeka.", "PusakaAI membuatkan modul ajar karakter, lembar tugas siswa, dan bahan ajar lokal dalam 3 detik tanpa repot."),
        ("Komunitas Sanggar & Pelaku Budaya", "Kesulitan mempromosikan kegiatan dan membutuhkan pemasukan ekonomi mandiri.", "Mendapatkan panggung promosi nasional dan menerima pesanan kelas workshop dengan bagi hasil 88% langsung ke kas sanggar."),
        ("Dinas Kebudayaan Pemerintah Daerah", "Memerlukan data sebaran budaya dan pelacakan tradisi yang terancam punah di wilayahnya.", "Mendapatkan dashboard analitik yang memetakan status WBTb dan usulan baru dari masyarakat secara real-time.")
    ]
    for i, rdata in enumerate(u_data, start=1):
        for j, val in enumerate(rdata):
            c = tbl_user.cell(i, j)
            set_cell_margins(c, 60, 60, 100, 100)
            p = c.paragraphs[0]
            r = p.add_run(val)
            r.font.name = "Arial"
            r.font.size = Pt(9)
            if i % 2 == 0:
                set_cell_background(c, "FAFAF9")

    # 8. SOLUSI DAN DESKRIPSI PRODUK (USER JOURNEY & HOW IT WORKS)
    style_heading_1(doc, "8. Solusi dan Deskripsi Produk")
    style_heading_2(doc, "8.1 Alur Kerja Produk yang Mudah Dipahami (User Journey)")
    add_body_p(doc, 
               "Bagaimana cara kerja platform ini di kehidupan nyata? Mari kita lihat melalui alur sederhana berikut:")
    add_bullet(doc, " Siswa membuka alamat web di laptop atau HP sekolah. Muncul peta 38 provinsi yang megah dan lagu daerah yang syahdu. Siswa memilih provinsinya atau mengeklik Anjungan TMII untuk melihat rumah adat dan makanan khas daerahnya.", bold_lead="Langkah 1 (Eksplorasi Santai):")
    add_bullet(doc, " Siswa memilih gambar Keris Luk 7 Jawa atau Rumah Gadang Minang, lalu mengeklik tombol \"Pindai AR\". Di layar muncul kode QR. Siswa cukup mengarahkan kamera HP ke layar tersebut tanpa perlu instal aplikasi apapun. Seketika artefak 3D muncul di atas meja kelas, bisa diputar 360 derajat, dan didekatkan untuk melihat detail ukirannya.", bold_lead="Langkah 2 (Pengalaman 3D Nyata di Meja):")
    add_bullet(doc, " Siswa masuk ke wahana permainan: ia belajar meracik bumbu dan membalik wajan Kerak Telor Betawi di Monas, atau menyetir Bajaj Oranye keliling Bundaran HI, atau memetik dawai Sasando NTT.", bold_lead="Langkah 3 (Belajar Sambil Praktik di Game):")
    add_bullet(doc, " Guru mengeklik tombol PusakaAI, mengetik nilai yang ingin diajarkan (misalnya: gotong royong), dan sistem langsung menyusun modul ajar karakter siap cetak.", bold_lead="Langkah 4 (Bantuan Otomatis untuk Guru):")
    add_bullet(doc, " Pengguna yang ingin belajar langsung dapat memesan tiket kelas membatik atau menari di sanggar terdekat. Uang tiket 88% langsung masuk ke sanggar pengajar.", bold_lead="Langkah 5 (Aksi Nyata & Dampak Ekonomi):")

    style_heading_2(doc, "8.2 Rincian Fitur Utama yang Sudah Berfungsi 100%")
    add_bullet(doc, " Peta interaktif kepulauan Indonesia 38 provinsi dengan 9 filter pencarian cepat, dipadukan dengan mode miniatur anjungan TMII di sekeliling danau buatan.", bold_lead="1. Peta Budaya Dwi-Mode (Geospasial & TMII):")
    add_bullet(doc, " Menghadirkan 12 artefak pusaka 3D (Keris Luk 7, Candi Borobudur, Rumah Gadang, Honai Papua, Sasando Rote, Perahu Phinisi, dll.) langsung ke ruangan nyata menggunakan peramban HP biasa.", bold_lead="2. Peraga 3D & Augmented Reality Tanpa Aplikasi:")
    add_bullet(doc, " 7 game daerah lintas genre: RPG 16-Bit Monas (masak kerak telor bara anglo, rawat rusa totol, teks Proklamasi asli Bung Karno), GTA Jakarta 3D WebGL (menyetir Bajaj Oranye, radio sejarah), tempa keris Borobudur, tari Kecak Bali, simulasi rendang Minang, dawai Sasando Rote, dan perkusi Tifa Papua.", bold_lead="3. Wahana Permainan Edukasi Multi-Genre:")
    add_bullet(doc, " Mesin kecerdasan buatan pembuat narasi edukatif medsos, telaah filosofis kosmologis, dan modul ajar Profil Pelajar Pancasila.", bold_lead="4. PusakaAI Context Engine:")
    add_bullet(doc, " Formulir bagi pemuda desa dan sanggar daerah untuk mendaftarkan tradisi lokal yang belum terdata di pusat melalui kurasi komunitas.", bold_lead="5. Gerakan Jaga Budaya (Pendataan Partisipatif):")
    add_bullet(doc, " Sistem pemesanan lokakarya budaya sanggar lokal dengan bagi hasil adil 88% sanggar dan 12% platform.", bold_lead="6. Reservasi Pengalaman Budaya:")
    add_bullet(doc, " Portal khusus pengelola (port 5178) untuk memperbarui data 38 provinsi, foto diorama sejarah, dan suara asli Bung Karno 1945.", bold_lead="7. Pusat Kendali Pengelola (CMS Admin Mandiri):")

    # 9. TUJUAN DAN MANFAAT
    style_heading_1(doc, "9. Tujuan dan Manfaat")
    add_bullet(doc, " Menyelamatkan tradisi lokal yang terancam punah dari kepunahan total dengan mengubahnya menjadi materi interaktif yang dibanggakan anak-anak muda.", bold_lead="• Manfaat Budaya:")
    add_bullet(doc, " Memberikan penghasilan tambahan langsung bagi pelaku budaya dan sanggar seni (88% dari setiap transaksi kelas workshop), serta membuka pasar penjualan kriya dan wastra bersertifikat.", bold_lead="• Manfaat Ekonomi:")
    add_bullet(doc, " Mempermudah ribuan guru di pelosok tanah air mengajarkan budi pekerti lokal secara gratis, serta menumbuhkan persatuan dan rasa saling menghargai antarsuku bangsa.", bold_lead="• Manfaat Sosial & Masyarakat:")

    # 10. KEUNIKAN DAN NILAI TAMBAH
    style_heading_1(doc, "10. Keunikan dan Nilai Tambah")
    add_body_p(doc, "Keunggulan Atlas Pusaka Nusantara dibandingkan solusi yang ada saat ini di lapangan:")
    
    tbl_diff = doc.add_table(rows=6, cols=3)
    tbl_diff.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl_diff.columns[0].width = Inches(1.8)
    tbl_diff.columns[1].width = Inches(2.2)
    tbl_diff.columns[2].width = Inches(2.5)
    set_table_borders(tbl_diff)
    
    headers_d = ["Aspek Pembanding", "Pendekatan Konvensional", "Inovasi Atlas Pusaka Nusantara"]
    for j, h in enumerate(headers_d):
        c = tbl_diff.cell(0, j)
        set_cell_background(c, "7F1D1D")
        set_cell_margins(c, 80, 80, 100, 100)
        p = c.paragraphs[0]
        r = p.add_run(h)
        r.font.name = "Arial"
        r.font.size = Pt(9.5)
        r.font.bold = True
        r.font.color.rgb = RGBColor(255, 255, 255)
        
    d_rows = [
        ("Tampilan Informasi", "Tabel teks birokratis dan berkas PDF tebal yang membosankan.", "Peta dwi-mode interaktif (38 Provinsi & Miniatur TMII) yang responsif dan memukau."),
        ("Melihat Benda Pusaka", "Hanya foto 2D kecil yang buram dan tidak bisa diputar.", "Benda pusaka muncul 3D di ruangan nyata via scan QR HP tanpa instal aplikasi."),
        ("Cara Belajar Anak Muda", "Membaca teks panjang atau hafalan kuis pilihan ganda.", "Belajar sambil praktik langsung lewat 7 permainan budaya khas daerah."),
        ("Kemandirian & Biaya", "Tergantung sewa server cloud mahal dan boros kuota internet.", "Bekerja mandiri (Zero-CDN) dengan database lokal, sangat hemat kuota dan bisa untuk sekolah pelosok."),
        ("Dampak Finansial Sanggar", "Tidak ada aliran dana ekonomi untuk pelaku seni tradisional.", "Pemesanan kelas budaya dengan bagi hasil nyata: 88% hak sanggar dan 12% platform fee.")
    ]
    for i, rdata in enumerate(d_rows, start=1):
        for j, val in enumerate(rdata):
            c = tbl_diff.cell(i, j)
            set_cell_margins(c, 60, 60, 100, 100)
            p = c.paragraphs[0]
            r = p.add_run(val)
            r.font.name = "Arial"
            r.font.size = Pt(9)
            if i % 2 == 0:
                set_cell_background(c, "FAFAF9")

    # 11 & 12. TEKNOLOGI & IMPLEMENTASI TEKNIS (JELAS & SEDERHANA)
    style_heading_1(doc, "11. Teknologi dan Metode Pengembangan")
    add_body_p(doc, 
               "Teknologi yang kami gunakan dipilih dengan satu prinsip utama: Harus Ringan, Mandiri, dan Mudah Diakses Siapa Saja:")
    add_bullet(doc, " Menggunakan teknologi peramban web modern (React 18 + Three.js) yang dapat dibuka di laptop sekolah mana pun tanpa perlu kartu grafis mahal. Gerakan berjalan mulus 60 frame per detik.", bold_lead="• Tampilan Visual Klien:")
    add_bullet(doc, " Menggunakan standar WebXR yang memungkinkan kamera HP memproyeksikan artefak ke atas meja tanpa perlu mengunduh aplikasi terpisah dari Google Play Store.", bold_lead="• Augmented Reality Praktis:")
    add_bullet(doc, " Menggunakan microservice Python FastAPI yang terkenal sangat cepat dan hemat memori, dipadukan dengan database relasional SQLite mandiri yang tidak membutuhkan biaya sewa bulanan peladen mahal.", bold_lead="• Mesin Data di Balik Layar:")
    add_bullet(doc, " Seluruh foto, audio sejarah Bung Karno 1945, dan model 3D disimpan langsung di komputer penyaji (Zero-CDN Local Storage), sehingga jika koneksi internet lambat sekalipun, aplikasi tetap berjalan lancar.", bold_lead="• Penyimpanan Mandiri & Aman:")

    # 13. MODEL BISNIS DAN STRATEGI KOMERSIALISASI
    style_heading_1(doc, "13. Model Bisnis dan Strategi Komersialisasi")
    add_body_p(doc, 
               "Agar platform ini tidak berhenti sebagai proyek lomba dan dapat terus membiayai dirinya sendiri pasca-kompetisi, kami menyusun model bisnis yang telah diuji potensinya:")
    
    tbl_bmc = doc.add_table(rows=5, cols=2)
    tbl_bmc.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl_bmc.columns[0].width = Inches(2.2)
    tbl_bmc.columns[1].width = Inches(4.3)
    set_table_borders(tbl_bmc)
    
    bmc_rows = [
        ("1. Segmen Pengguna (Customer Segments)", "• B2G: Dinas Kebudayaan Pemda & Pengelola Museum Cagar Budaya.\n• B2B: Sekolah Swasta/Internasional & Studio Gim Edukasi.\n• B2C: Pelajar, Mahasiswa, Wisatawan, & Sanggar Seni Adat."),
        ("2. Proposisi Nilai (Value Propositions)", "• Akses 431 budaya 38 provinsi dalam format 3D tanpa aplikasi.\n• Bahan ajar karakter Kurikulum Merdeka instan untuk guru.\n• Bagi hasil adil 88% hak sanggar lokal untuk keberlanjutan tradisi.\n• Biaya operasional sangat rendah karena arsitektur mandiri."),
        ("3. Aliran Pendapatan (Revenue Streams)", "1. Langganan Dashboard Analitik Pemda (B2G): Rp 25 Juta - Rp 50 Juta/daerah/thn.\n2. Layanan API Konten Budaya untuk Sekolah & Industri Kreatif (B2B).\n3. Komisi 12% dari Pemesanan Kelas Budaya Sanggar (B2C).\n4. Etalase Kriya & Wastra Terverifikasi Sanggar Adat."),
        ("4. Mitra Strategis (Key Partnerships)", "Kementerian Kebudayaan RI, Asosiasi Guru Sejarah Indonesia (AGSI), Balai Pelestarian Kebudayaan (BPK), dan Jaringan Sanggar Seni Tradisional.")
    ]
    for i, (k, v) in enumerate(bmc_rows, start=1):
        c0, c1 = tbl_bmc.cell(i-1, 0), tbl_bmc.cell(i-1, 1)
        set_cell_margins(c0, 60, 60, 100, 100)
        set_cell_margins(c1, 60, 60, 100, 100)
        p0 = c0.paragraphs[0]
        r0 = p0.add_run(k)
        r0.font.name = "Arial"
        r0.font.size = Pt(9.5)
        r0.font.bold = True
        p1 = c1.paragraphs[0]
        r1 = p1.add_run(v)
        r1.font.name = "Arial"
        r1.font.size = Pt(9)
        if i % 2 == 0:
            set_cell_background(c0, "FAFAF9")
            set_cell_background(c1, "FAFAF9")

    # 14. REKAM JEJAK DAN BUKTI KESIAPAN PRODUK
    style_heading_1(doc, "14. Rekam Jejak, Kesiapan, dan Bukti Validasi")
    add_body_p(doc, 
               "Tingkat Kesiapan Teknologi TRL 7: Produk bukan sekadar konsep desain atau ide di atas kertas, melainkan sistem perangkat lunak yang telah dibangun lengkap, berjalan lancar, dan siap didemonstrasikan langsung di depan dewan juri:")
    add_bullet(doc, " Seluruh kode program berhasil dikompilasi sempurna (build success) dalam waktu 3.49 detik tanpa satupun error.", bold_lead="• Pengujian Sistem Nol-Error:")
    add_bullet(doc, " Basis data SQLite telah memuat 431 karya budaya dari seluruh 38 provinsi lengkap dengan titik koordinat peta.", bold_lead="• Data 38 Provinsi Terisi Penuh:")
    add_bullet(doc, " Kamera HP Android maupun iPhone berhasil memunculkan keris dan rumah adat 3D di atas meja dalam waktu rata-rata 1.1 detik.", bold_lead="• Uji Coba Kamera HP:")
    add_bullet(doc, " Rekaman pidato asli Bung Karno membaca naskah kemerdekaan 1945 terpasang dan dapat didengarkan langsung di cawan Monas.", bold_lead="• Audio Asli Proklamasi 1945:")

    # 15. KEBERLANJUTAN USAHA
    style_heading_1(doc, "15. Keberlanjutan dan Potensi Pengembangan")
    add_body_p(doc, 
               "Keberlanjutan platform dijaga melalui 3 langkah konkret: (1) Menjadikan sanggar seni sebagai mitra pemilik manfaat ekonomi, bukan sekadar objek pameran; (2) Sistem mandiri hemat daya yang dapat dipasang di server lokal sekolah tanpa internet mahal; dan (3) Pendampingan oleh Dewan Etika Budaya independen untuk memastikan keaslian cerita tradisi.")

    # 16. POTENSI CULTURAL POWER INDONESIA
    style_heading_1(doc, "16. Potensi Cultural Power Indonesia di Dunia")
    add_body_p(doc, 
               "Sesuai tema besar BUDAYA GO! 2026: Indonesia Cultural Power, platform ini memperkuat posisi tawar bangsa di tingkat dunia:")
    add_bullet(doc, " Menghadirkan arsip budaya berstandar 3D internasional agar bangsa kita sendiri yang memimpin narasi sejarah kebudayaannya di internet, bukan museum asing.", bold_lead="1. Kedaulatan Data Kebudayaan:")
    add_bullet(doc, " Fitur dwibahasa memungkinkan peneliti dan turis asing mempelajari filosofi wayang, keris, dan gamelan secara interaktif dari negara asalnya.", bold_lead="2. Diplomasi Budaya Global:")
    add_bullet(doc, " Catatan digital dan bukti pelestarian menjadi landasan hukum kuat untuk mencegah klaim sepihak atas karya budaya takbenda Indonesia oleh negara lain.", bold_lead="3. Perlindungan Hak Cipta Bangsa:")

    # 17. ROADMAP PENGEMBANGAN PRODUK DAN BISNIS
    style_heading_1(doc, "17. Roadmap Pengembangan Produk dan Bisnis")
    add_bullet(doc, " Uji coba di 5 kawasan budaya unggulan (Solo-Yogya, Bali, Padang, Danau Toba), integrasi data resmi Kementerian Kebudayaan, dan pemasangan 500 stiker QR di museum. Target: 50.000 pengguna aktif dan 1.000 tradisi baru terdata.", bold_lead="• Jangka Pendek (6–12 Bulan):")
    add_bullet(doc, " Kerja sama dashboard analitik dengan 50 Dinas Kebudayaan Pemda, kemitraan lokakarya dengan 250 sanggar seni, dan kerja sama pariwisata BUMN. Target: Operasional mandiri (cashflow positive) dan Rp 500 Juta perputaran uang di sanggar mitra.", bold_lead="• Jangka Menengah (1–2 Tahun):")
    add_bullet(doc, " Menghubungkan platform ke basis data Warisan Dunia UNESCO dan pameran virtual keliling di 20 KBRI dunia. Target: Digunakan di 514 kabupaten/kota dan menyelamatkan 50 tradisi langka dari kepunahan.", bold_lead="• Jangka Panjang (3–5 Tahun):")

    # 18. LAMPIRAN PENDUKUNG
    style_heading_1(doc, "18. Lampiran Pendukung")
    add_body_p(doc, 
               "Landasan hukum dan data rujukan: UU No. 5 Tahun 2017 tentang Pemajuan Kebudayaan, PP No. 87 Tahun 2021, Konvensi UNESCO 2003 tentang WBTb, Portal Resmi Data Pokok Kebudayaan (dapobud.kemenbud.go.id), dan Dokumen PPKD 514 Kabupaten/Kota.")

    # PAGE BREAK FOR LAMPIRAN 2
    doc.add_page_break()

    # LAMPIRAN 2
    p_l2 = doc.add_paragraph()
    p_l2.paragraph_format.space_before = Pt(0)
    p_l2.paragraph_format.space_after = Pt(4)
    r_l2 = p_l2.add_run("Lampiran 2: Bukti Produk dan Materi Presentasi")
    r_l2.font.name = "Arial"
    r_l2.font.size = Pt(12)
    r_l2.font.bold = True
    r_l2.font.color.rgb = RGBColor(180, 83, 9)

    style_heading_2(doc, "A. Bukti Produk Inovasi Digital")
    add_bullet(doc, " http://localhost:5177 (Buka di browser: Peta 38 Provinsi, 7 Game Budaya, WebXR AR, PusakaAI, Paspor).", bold_lead="• Layanan Web Publik:")
    add_bullet(doc, " http://localhost:5178 (Login Pengelola: Kelola data 38 provinsi, foto diorama Monas, dan suara Bung Karno).", bold_lead="• Portal Pengelola CMS Admin:")
    add_bullet(doc, " http://localhost:8077 (Layanan data berkecepatan tinggi, dokumentasi di /docs).", bold_lead="• Layanan Mesin Data (API):")
    add_bullet(doc, " 431 data budaya 38 provinsi tersimpan rapi di berkas backend/app/data/nusantara_pulse.db.", bold_lead="• Basis Data Mandiri:")

    style_heading_2(doc, "B. Video Showcase: \"Dua Angka\" (Two Numbers) — Durasi 3 Menit")
    tbl_vid = doc.add_table(rows=6, cols=3)
    tbl_vid.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl_vid.columns[0].width = Inches(1.2)
    tbl_vid.columns[1].width = Inches(2.3)
    tbl_vid.columns[2].width = Inches(3.0)
    set_table_borders(tbl_vid)
    
    headers_v = ["Waktu", "Adegan Visual Layar", "Narasi Penjelasan"]
    for j, h in enumerate(headers_v):
        c = tbl_vid.cell(0, j)
        set_cell_background(c, "7F1D1D")
        set_cell_margins(c, 80, 80, 100, 100)
        p = c.paragraphs[0]
        r = p.add_run(h)
        r.font.name = "Arial"
        r.font.size = Pt(9.5)
        r.font.bold = True
        r.font.color.rgb = RGBColor(255, 255, 255)
        
    vid_data = [
        ("00:00 - 00:35", "Layar kelir wayang kulit temaram disinari satu lampu blencong. Gunungan tertancap di debog. Angka WBTb negara naik, angka penutur anak-anak turun.", "\"Negara mencatat lebih dari dua ribu tujuh ratus warisan budaya, dan tetap kehilangan generasi yang menuturkannya. Karena mencatat dalam lembaran arsip bukanlah mewariskan tradisi.\""),
        ("00:35 - 01:20", "Gunungan berputar bertransformasi menjadi antarmuka bercahaya Atlas Pusaka Nusantara. Peta 38 provinsi dan anjungan miniatur TMII terbuka.", "\"Inilah Atlas Pusaka Nusantara! Kami memindahkan warisan budaya dari tumpukan arsip pasif ke tangan generasi yang mau memakainya kembali lewat peta interaktif dan 431 data budaya hidup.\""),
        ("01:20 - 01:55", "Siswa menyorot kode QR di meja dengan kamera HP, seketika Keris Luk 7 muncul dalam bentuk 3D nyata di atas meja belajar.", "\"Tanpa perlu unduh aplikasi berat, teknologi Augmented Reality menghadirkan benda pusaka bersejarah langsung di ruang nyata Anda via peramban ponsel.\""),
        ("01:55 - 02:35", "Aksi permainan: memasak Kerak Telor di Monas RPG, menyetir Bajaj Oranye keliling Bundaran HI, tari Kecak Bali, dan modul ajar guru dari PusakaAI.", "\"Lewat 7 permainan khas daerah, anak-anak muda diajak memasak Kerak Telor Betawi, mengemudikan Bajaj di sekeliling Monas 3D, hingga menabuh Tifa Papua. PusakaAI membantu guru menyiapkan modul ajar karakter dalam sekejap.\""),
        ("02:35 - 03:00", "Kamera memutar ke belakang kelir wayang: tangan anak-anak muda menyalakan blencong baru bersama pelaku sanggar. Logo BUDAYA GO! 2026.", "\"Bukan sekadar mengenang masa lalu, tetapi merancang masa depan dari peradaban luhur bangsa. Atlas Pusaka Nusantara: Inventing the Future from Indonesian Culture.\"")
    ]
    for i, rdata in enumerate(vid_data, start=1):
        for j, val in enumerate(rdata):
            c = tbl_vid.cell(i, j)
            set_cell_margins(c, 60, 60, 100, 100)
            p = c.paragraphs[0]
            r = p.add_run(val)
            r.font.name = "Arial"
            r.font.size = Pt(8.5)
            if i % 2 == 0:
                set_cell_background(c, "FAFAF9")

    style_heading_2(doc, "C. Slide Deck PPT Presentasi (10 Halaman Siap Tampil)")
    add_bullet(doc, " Judul Proyek, Identitas Tim (Destinasi Budaya Nusantara, Surakarta) & Logo Resmi BUDAYA GO! 2026.", bold_lead="Slide 1:")
    add_bullet(doc, " Masalah Nyata: Mencatat Bukan Mewariskan (Kontradiksi Dua Angka).", bold_lead="Slide 2:")
    add_bullet(doc, " Landasan Budaya: Riset Etnografi 38 Provinsi & Amanat UU No. 5 Tahun 2017.", bold_lead="Slide 3:")
    add_bullet(doc, " Solusi Menyeluruh: Peta Dwi-Mode (38 Provinsi & TMII), Peraga 3D, 7 Game Edukasi, & PusakaAI.", bold_lead="Slide 4:")
    add_bullet(doc, " Bukti Kesiapan Nyata (TRL 7): Live Demo Kamera HP AR & Peta Berjalan Mulus.", bold_lead="Slide 5:")
    add_bullet(doc, " Wahana Permainan Edukatif Multi-Genre (RPG Monas, GTA Jakarta 3D, Borobudur, Kecak, Rendang).", bold_lead="Slide 6:")
    add_bullet(doc, " Teknologi Ramah Pengguna: Tanpa Unduh Aplikasi & Mesin Cerdas Modul Guru.", bold_lead="Slide 7:")
    add_bullet(doc, " Keadilan Ekonomi Sanggar: Pembagian Hasil Nyata 88% untuk Komunitas Seni Lokal.", bold_lead="Slide 8:")
    add_bullet(doc, " Rencana Pengembangan 2026–2030: Menuju Kekuatan Budaya Dunia.", bold_lead="Slide 9:")
    add_bullet(doc, " Pesan Penutup: Menemukan Kembali Masa Depan dari Rahim Kebudayaan Indonesia.", bold_lead="Slide 10:")

    # Save to disk
    out_dir = r"d:\Andya\Lomba\budayaHackathon\docs"
    os.makedirs(out_dir, exist_ok=True)
    out_file = os.path.join(out_dir, "PROPOSAL_RESMI_BUDAYAGO_2026.docx")
    out_file_final = os.path.join(out_dir, "PROPOSAL_RESMI_BUDAYAGO_2026_FINAL.docx")
    
    try:
        doc.save(out_file)
        print(f"Business-friendly proposal DOCX successfully generated at: {out_file}")
    except PermissionError:
        doc.save(out_file_final)
        print(f"Target file was open/locked by Word. Saved to: {out_file_final}")

if __name__ == "__main__":
    build_business_friendly_proposal()
