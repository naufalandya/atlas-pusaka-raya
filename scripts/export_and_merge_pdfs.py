# -*- coding: utf-8 -*-
"""
Export DOCX to PDF, PPTX to PDF, and merge them into a single comprehensive PDF.
Adds executive outline bookmarks for fast navigation in PDF viewers.
"""
import os
import sys
import win32com.client
from pypdf import PdfWriter, PdfReader

def export_docx_to_pdf(docx_path, pdf_path):
    print(f"Exporting Word DOCX to PDF: {docx_path} -> {pdf_path}")
    word = win32com.client.DispatchEx("Word.Application")
    word.Visible = False
    word.DisplayAlerts = 0 # wdAlertsNone
    try:
        doc = word.Documents.Open(os.path.abspath(docx_path), ReadOnly=True)
        # 17 = wdExportFormatPDF
        doc.ExportAsFixedFormat(
            OutputFileName=os.path.abspath(pdf_path),
            ExportFormat=17,
            OpenAfterExport=False,
            OptimizeFor=0, # wdExportOptimizeForPrint
            CreateBookmarks=1 # wdExportCreateHeadingBookmarks
        )
        doc.Close(SaveChanges=0)
        print("Word DOCX exported successfully.")
    finally:
        word.Quit()

def export_pptx_to_pdf(pptx_path, pdf_path):
    print(f"Exporting PowerPoint PPTX to PDF: {pptx_path} -> {pdf_path}")
    powerpoint = win32com.client.DispatchEx("PowerPoint.Application")
    try:
        # 2 = msoFalse (WithWindow)
        pres = powerpoint.Presentations.Open(os.path.abspath(pptx_path), ReadOnly=True, Untitled=False, WithWindow=False)
        # 32 = ppSaveAsPDF
        pres.SaveAs(os.path.abspath(pdf_path), 32)
        pres.Close()
        print("PowerPoint PPTX exported successfully.")
    finally:
        powerpoint.Quit()

def merge_pdfs_with_bookmarks(pdf1_path, pdf2_path, output_merged_path):
    print(f"Merging PDFs: {pdf1_path} + {pdf2_path} -> {output_merged_path}")
    writer = PdfWriter()
    
    reader1 = PdfReader(pdf1_path)
    len1 = len(reader1.pages)
    print(f"PDF 1 (Proposal) pages: {len1}")
    for page in reader1.pages:
        writer.add_page(page)
        
    reader2 = PdfReader(pdf2_path)
    len2 = len(reader2.pages)
    print(f"PDF 2 (Pitch Deck) pages: {len2}")
    for page in reader2.pages:
        writer.add_page(page)
        
    # Add top-level navigation bookmarks
    writer.add_outline_item("BAGIAN 1: PROPOSAL RESMI BUDAYA GO! 2026", 0)
    writer.add_outline_item("   1. Identitas Kelompok & Profil Tim", 2)
    writer.add_outline_item("   4. Ringkasan Eksekutif (Abstract)", 3)
    writer.add_outline_item("   8. Solusi dan Deskripsi Produk 7 Fitur", 5)
    writer.add_outline_item("   13. Model Bisnis (BMC 9 Blok)", 9)
    writer.add_outline_item("   Lampiran 2A: Bukti Produk Inovasi Digital", 13)
    
    writer.add_outline_item("BAGIAN 2: PITCH DECK PRESENTASI 16:9 (10 SLIDE)", len1)
    slide_titles = [
        "Slide 1: Judul Proyek & Identitas Tim",
        "Slide 2: Masalah Nyata: Paradoks Dua Angka",
        "Slide 3: Landasan Budaya & Riset 38 Provinsi",
        "Slide 4: Solusi Menyeluruh: Ekosistem 5 Pilar",
        "Slide 5: Validasi Teknologi (TRL 7): WebXR AR Keris Luk 7",
        "Slide 6: Wahana Permainan Edukatif Multi-Genre",
        "Slide 7: Arsitektur Zero-CDN & Kemandirian Teknologi",
        "Slide 8: Model Bisnis & Keadilan Ekonomi Sanggar",
        "Slide 9: Peta Jalan Pengembangan 2026–2030",
        "Slide 10: Grand Vision & Inventing the Future"
    ]
    for s_idx, s_title in enumerate(slide_titles):
        writer.add_outline_item(f"   {s_title}", len1 + s_idx)
        
    with open(output_merged_path, "wb") as f_out:
        writer.write(f_out)
        
    print(f"Merged PDF with bookmarks created successfully! Total pages: {len(writer.pages)}")

def main():
    docs_dir = r"d:\Andya\Lomba\budayaHackathon\docs"
    docx_file = os.path.join(docs_dir, "PROPOSAL_RESMI_BUDAYAGO_2026_PROFESIONAL.docx")
    pptx_file = os.path.join(docs_dir, "PITCH_DECK_BUDAYAGO_2026.pptx")
    
    pdf_proposal = os.path.join(docs_dir, "PROPOSAL_RESMI_BUDAYAGO_2026.pdf")
    pdf_deck = os.path.join(docs_dir, "PITCH_DECK_BUDAYAGO_2026.pdf")
    pdf_merged = os.path.join(docs_dir, "BUDAYAGO_2026_PROPOSAL_DAN_PITCH_DECK_MERGED.pdf")
    
    # We already have the PDF files from Word & PPT, but can re-run merge to add rich bookmarks
    merge_pdfs_with_bookmarks(pdf_proposal, pdf_deck, pdf_merged)
    
    print("\n--- ALL PDF DELIVERABLES COMPLETED ---")
    print(f"PDF 1 (Proposal): {pdf_proposal} ({os.path.getsize(pdf_proposal):,} bytes)")
    print(f"PDF 2 (Pitch Deck): {pdf_deck} ({os.path.getsize(pdf_deck):,} bytes)")
    print(f"PDF 3 (Merged): {pdf_merged} ({os.path.getsize(pdf_merged):,} bytes)")

if __name__ == "__main__":
    main()
