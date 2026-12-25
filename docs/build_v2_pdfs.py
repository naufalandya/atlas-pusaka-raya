import os
import shutil
import subprocess
from pathlib import Path
from pypdf import PdfReader, PdfWriter

DOCS_DIR = Path(r"d:\Andya\Lomba\budayaHackathon\docs")
DOWNLOADS_DIR = Path(r"C:\Users\HP\Downloads")
CHROME_EXE = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

PROPOSAL_HTML = DOCS_DIR / "PROPOSAL_RESMI_BUDAYAGO_2026_V2.html"
PROPOSAL_PDF = DOCS_DIR / "PROPOSAL_RESMI_BUDAYAGO_2026_V2.pdf"

DECK_HTML = DOCS_DIR / "PITCH_DECK_BUDAYAGO_2026_V2.html"
DECK_PDF = DOCS_DIR / "PITCH_DECK_BUDAYAGO_2026_V2.pdf"

MERGED_NAME = "BUDAYAGO_2026_PROPOSAL_DAN_PITCH_DECK_FINAL_V2.pdf"
MERGED_PDF = DOCS_DIR / MERGED_NAME
MERGED_DOWNLOAD = DOWNLOADS_DIR / MERGED_NAME


def html_to_pdf(html_path: Path, pdf_path: Path):
    file_url = html_path.resolve().as_uri()
    cmd = [
        CHROME_EXE,
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        "--allow-file-access-from-files",
        "--no-pdf-header-footer",
        "--print-to-pdf-no-header",
        "--virtual-time-budget=10000",
        f"--print-to-pdf={str(pdf_path)}",
        file_url,
    ]
    print(f"[Chrome] Rendering {html_path.name} -> {pdf_path.name} ...")
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        print("STDERR:", res.stderr)
        raise RuntimeError(f"Chrome failed with code {res.returncode}")
    if not pdf_path.exists():
        raise RuntimeError(f"Expected PDF not created: {pdf_path}")
    print(f"  OK: {pdf_path.stat().st_size / 1024 / 1024:.2f} MB")


def inspect_pdf(pdf_path: Path):
    r = PdfReader(str(pdf_path))
    print(f"\n[Inspect] {pdf_path.name}: {len(r.pages)} pages")
    for idx, p in enumerate(r.pages, 1):
        w_mm = float(p.mediabox.width) * 25.4 / 72.0
        h_mm = float(p.mediabox.height) * 25.4 / 72.0
        txt_len = len((p.extract_text() or "").strip())
        print(f"  Page {idx:02d}: {w_mm:.1f} x {h_mm:.1f} mm | text_chars={txt_len}")
    return len(r.pages)


def merge_with_bookmarks(prop_pdf: Path, deck_pdf: Path, out_pdf: Path):
    writer = PdfWriter()
    r_prop = PdfReader(str(prop_pdf))
    r_deck = PdfReader(str(deck_pdf))

    for p in r_prop.pages:
        writer.add_page(p)
    prop_count = len(r_prop.pages)

    for p in r_deck.pages:
        writer.add_page(p)
    deck_count = len(r_deck.pages)

    # Hierarchical PDF Outlines (Bookmarks)
    b_prop = writer.add_outline_item(title="Bagian 1: Proposal Resmi BUDAYA GO! 2026 (A4)", page_number=0)
    prop_titles = [
        "Hal. 01 — Sampul Resmi Atlas Pusaka Nusantara",
        "Hal. 02 — Identitas Tim, Ringkasan Eksekutif & Matriks Kriteria Juri",
        "Hal. 03 — Latar Belakang: Paradoks Dua Angka & Landasan Hukum",
        "Hal. 04 — Etnografi 38 Provinsi, 10 OPK & Kurikulum Merdeka (P5)",
        "Hal. 05 — Solusi Pilar 1 & 2: Peta Relief 3D & Bedah Sains Joglo",
        "Hal. 06 — Solusi Pilar 3–6: Museum WebXR AR, Pop-Up 3D & PusakaAI",
        "Hal. 07 — Arsitektur Zero-CDN, Diferensiasi & Uji TRL 7",
        "Hal. 08 — Segmentasi Penerima Manfaat, KPI & Mitigasi Risiko",
        "Hal. 09 — Model Keberlanjutan, Alokasi Dana (RAB) & Peta Jalan 2026–2030",
        "Hal. 10 — Lampiran A: Bukti Purwarupa Aplikasi Langsung",
        "Hal. 11 — Lampiran B: Struktur Video Showcase 5 Menit (6 Babak 3D + VO)",
        "Hal. 12 — Lampiran C: Referensi & Lembar Pengesahan Tim",
    ]
    for idx, title in enumerate(prop_titles):
        if idx < prop_count:
            writer.add_outline_item(title=title, page_number=idx, parent=b_prop)

    b_deck = writer.add_outline_item(title="Bagian 2: Pitch Deck Presentasi 16:9", page_number=prop_count)
    deck_titles = [
        "Slide 01 — Sampul Sinematik: Atlas Pusaka Nusantara",
        "Slide 02 — Paradoks Dua Angka (1.940+ WBTb vs 718 Bahasa Daerah)",
        "Slide 03 — Solusi 6 Pilar, 10 OPK & Kurikulum Merdeka (P5)",
        "Slide 04 — Pilar 1: Peta Relief 3D 38 Provinsi & Paspor Kelana",
        "Slide 05 — Pilar 2: Bedah Sains 3D Rumah Joglo (-5,4°C & 0 Paku)",
        "Slide 06 — Pilar 3: Museum 3D & WebXR AR Tanpa Aplikasi",
        "Slide 07 — Pilar 4 & 5: Buku Pop-Up 3D, 7 Gim Budaya & PusakaAI",
        "Slide 08 — Bukti Purwarupa Nyata TRL 7 (5 Tangkapan Layar Langsung)",
        "Slide 09 — Arsitektur Zero-CDN, Arsip Warga & Etika WIPO",
        "Slide 10 — Keberlanjutan, Alokasi Dana 12 Bulan & Peta Jalan 2026–2030",
        "Slide 11 — Tim Pengusul Resmi BUDAYA GO! 2026",
        "Slide 12 — Penutup Sinematik",
    ]
    for idx, title in enumerate(deck_titles):
        if idx < deck_count:
            writer.add_outline_item(title=title, page_number=prop_count + idx, parent=b_deck)

    writer.add_metadata({
        "/Title": "BUDAYA GO! 2026 — Proposal Resmi & Pitch Deck Atlas Pusaka Nusantara",
        "/Author": "Naufal Andya Faiz, Azka Andya Safira, Suyatna",
        "/Subject": "Kompetisi Inovasi Digital Kebudayaan BUDAYA GO! 2026 — Subtema 4: Culture Edutech",
        "/Creator": "Atlas Pusaka Nusantara Editorial Build V2",
    })

    with open(out_pdf, "wb") as f:
        writer.write(f)
    print(f"\n[Merged] {out_pdf} ({prop_count + deck_count} pages, {out_pdf.stat().st_size / 1024 / 1024:.2f} MB)")

    shutil.copy2(out_pdf, MERGED_DOWNLOAD)
    print(f"[Copied] {MERGED_DOWNLOAD}")


def render_audit_sheets(prop_pdf: Path, deck_pdf: Path):
    audit_dir = DOCS_DIR / "_pdf_audit_v2"
    audit_dir.mkdir(exist_ok=True)
    # Try pypdfium2 first, then fitz (PyMuPDF)
    renderer = None
    try:
        import pypdfium2 as pdfium
        renderer = "pypdfium2"
    except ImportError:
        try:
            import fitz
            renderer = "fitz"
        except ImportError:
            renderer = None

    print(f"\n[Audit Renderer] detected={renderer}")
    if renderer is None:
        return

    from PIL import Image

    def rasterize(pdf_path: Path, prefix: str, cols: int, thumb_w: int):
        imgs = []
        if renderer == "pypdfium2":
            import pypdfium2 as pdfium
            doc = pdfium.PdfDocument(str(pdf_path))
            for i in range(len(doc)):
                pil_img = doc[i].render(scale=1.5).to_pil()
                imgs.append(pil_img)
                pil_img.save(audit_dir / f"{prefix}_{i+1:02d}.jpg", quality=88)
        else:
            import fitz
            doc = fitz.open(str(pdf_path))
            for i, page in enumerate(doc):
                pix = page.get_pixmap(dpi=130)
                pil_img = Image.frombytes("RGB", [pix.width, pix.height], pix.samples)
                imgs.append(pil_img)
                pil_img.save(audit_dir / f"{prefix}_{i+1:02d}.jpg", quality=88)

        # Build contact sheet
        if not imgs:
            return
        rows = (len(imgs) + cols - 1) // cols
        ratio = imgs[0].height / imgs[0].width
        thumb_h = int(thumb_w * ratio)
        pad = 16
        sheet = Image.new("RGB", (cols * thumb_w + (cols + 1) * pad, rows * thumb_h + (rows + 1) * pad), (32, 30, 28))
        for idx, im in enumerate(imgs):
            r = idx // cols
            c = idx % cols
            resized = im.resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
            sheet.paste(resized, (pad + c * (thumb_w + pad), pad + r * (thumb_h + pad)))
        out_sheet = audit_dir / f"{prefix}_contact_sheet.jpg"
        sheet.save(out_sheet, quality=90)
        print(f"  Saved audit sheet: {out_sheet}")

    rasterize(prop_pdf, "proposal", cols=4, thumb_w=460)
    rasterize(deck_pdf, "deck", cols=3, thumb_w=640)


if __name__ == "__main__":
    html_to_pdf(PROPOSAL_HTML, PROPOSAL_PDF)
    html_to_pdf(DECK_HTML, DECK_PDF)
    inspect_pdf(PROPOSAL_PDF)
    inspect_pdf(DECK_PDF)
    merge_with_bookmarks(PROPOSAL_PDF, DECK_PDF, MERGED_PDF)
    render_audit_sheets(PROPOSAL_PDF, DECK_PDF)
