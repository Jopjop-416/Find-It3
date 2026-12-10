/// <reference types="cypress" />

// ============================================================================
// TC-LST-001 — Lapor Barang Hilang: Validasi & Alur Guest (FS-001 / RQ-001)
// Traceability: TCond-002, TCond-004, TCond-005
//               TC-EP-LST-03, TC-EP-LST-04, TC-EP-LST-05 (INC-003)
//
// Skenario Uji (Section 1.2):
// Pengunjung membuka form Lapor Hilang, menguji validasi kategori/lokasi dan
// format foto, serta menguji alur submit oleh Guest yang seharusnya menyimpan
// draf dan mengarahkan ke halaman Login (menangkap bug SUT INC-003).
// ============================================================================

describe("TC-LST-001 — Lapor Barang Hilang: Validasi & Guest Flow (FS-001)", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.visit("/");
    cy.contains("header nav button", "Lapor Hilang").click();
    cy.contains("Laporan Kehilangan Barang").should("be.visible");
  });

  it("1. Submit Lapor Hilang tanpa memilih kategori dan lokasi ditolak (TC-EP-LST-03)", () => {
    // Aksi: isi judul dan deskripsi saja, biarkan kategori dan lokasi kosong
    cy.get("#title").type("Kunci Motor Honda");
    cy.get("#description").type("Hilang di sekitar parkiran gedung teknik");
    cy.contains("button[type='submit']", "Kirim Laporan Kehilangan").click();

    // Assertion: peringatan kategori dan lokasi wajib dipilih muncul
    cy.contains("Kategori dan lokasi wajib dipilih.").should("be.visible");
    cy.screenshot("TC-EP-LST-03-kategori-lokasi-kosong", { capture: "viewport" });
  });

  it("2. Unggah file bukan gambar (PDF) pada form Lapor Hilang ditolak (TC-EP-LST-04)", () => {
    // Aksi: unggah file PDF ke input foto opsional barang hilang
    cy.get("#lost-item-photo").selectFile("cypress/fixtures/dokumen_invalid.pdf", {
      force: true,
    });

    // Assertion: peringatan format gambar tampil
    cy.contains("Format gambar harus JPG, PNG, atau WebP.").should("be.visible");
    cy.screenshot("TC-EP-LST-04-format-file-ditolak", { capture: "viewport" });
  });

  it("3. Guest submit laporan lengkap diarahkan ke Login & simpan draft (TC-EP-LST-05 / Defect INC-003)", () => {
    // Aksi: Guest mengisi seluruh kolom laporan kehilangan yang dapat diisi
    cy.get("#title").type("Dompet Kulit Hitam");
    cy.selectRadixOption("Pilih kategori barang", "Dompet");
    cy.get("#description").type("Dompet kulit hitam berisi KTM UMM dan STNK");
    cy.selectRadixOption("Pilih lokasi terakhir melihat barang", "Kantin Utama");
    cy.contains("button[type='submit']", "Kirim Laporan Kehilangan").click();

    // Assertion (Ekspektasi RQ-001 / TCond-005):
    // Sistem seharusnya memunculkan toast login dan mengarahkan ke halaman Login.
    // Pada SUT saat ini (INC-003), validateReportData() dijalankan sebelum cek !isLoggedIn
    // sehingga muncul error validasi nomor HP profil yang masih readOnly/kosong.
    cy.contains("Silakan login terlebih dahulu untuk melaporkan kehilangan barang", {
      timeout: 3000,
    }).should("be.visible");
    cy.contains("h1", "Welcome Back").should("be.visible");
  });
});
