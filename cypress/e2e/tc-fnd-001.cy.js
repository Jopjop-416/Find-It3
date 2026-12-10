/// <reference types="cypress" />

// ============================================================================
// TC-FND-001 — Lapor Barang Ditemukan: Validasi Form & File (FS-002 / RQ-002)
// Traceability: TCond-009, TC-EP-FND-03, TC-EP-FND-04
//
// Skenario Uji (Section 1.2):
// Pengunjung membuka halaman Lapor Temuan dan memverifikasi bahwa form menolak
// pengiriman jika kategori/lokasi belum dipilih serta menolak unggahan non-gambar.
// ============================================================================

describe("TC-FND-001 — Lapor Barang Ditemukan: Validasi Input (FS-002)", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.visit("/");
    cy.contains("header nav button", "Lapor Temuan").click();
    cy.contains("Laporan Penemuan Barang").should("be.visible");
  });

  it("1. Submit Lapor Temuan tanpa memilih kategori dan lokasi ditolak (TC-EP-FND-03)", () => {
    // Aksi: isi Nama Barang dan Deskripsi, biarkan Kategori & Lokasi kosong
    cy.get("#title").type("Flashdisk Sandisk 32GB");
    cy.get("#description").type("Ditemukan di meja baca lantai 2 perpustakaan");
    cy.contains("button[type='submit']", "Kirim Laporan Penemuan").click();

    // Assertion: alert validasi kategori dan lokasi wajib dipilih tampil
    cy.contains("Kategori dan lokasi wajib dipilih.").should("be.visible");
    cy.screenshot("TC-EP-FND-03-kategori-lokasi-kosong", { capture: "viewport" });
  });

  it("2. Unggah file bukan gambar (PDF) pada form Lapor Temuan ditolak (TC-EP-FND-04)", () => {
    // Aksi: unggah file PDF ke input upload foto barang temuan
    cy.get("#found-item-photo").selectFile("cypress/fixtures/dokumen_invalid.pdf", {
      force: true,
    });

    // Assertion: pesan penolakan format file tampil
    cy.contains("Format gambar harus JPG, PNG, atau WebP.").should("be.visible");
    cy.screenshot("TC-EP-FND-04-format-file-ditolak", { capture: "viewport" });
  });
});
