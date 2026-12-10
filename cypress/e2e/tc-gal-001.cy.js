/// <reference types="cypress" />

// ============================================================================
// TC-GAL-001 — Galeri Barang: Pencarian dan Filter Katalog (FS-003 / RQ-003)
// Traceability: TCond-013, TCond-014, TCond-015, TCond-016
//               TC-EP-GAL-01, TC-EP-GAL-02, TC-EP-GAL-03
//
// Skenario Uji (Section 1.2):
// Pengunjung membuka halaman Galeri Barang dari Dashboard, mencari dan
// menyaring daftar barang berdasarkan kata kunci, kategori, dan jenis laporan,
// serta memverifikasi tampilan hasil cocok maupun empty state.
// ============================================================================

describe("TC-GAL-001 — Galeri Barang: Pencarian & Filter (FS-003)", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.visit("/");
    cy.contains("h1", "Lost & Found").should("be.visible");
  });

  it("1. Navigasi dari Dashboard ke Galeri Barang menampilkan katalog aktif (TCond-013)", () => {
    // Aksi: klik menu Galeri Barang pada navigasi header
    cy.contains("header nav button", "Galeri Barang").click();

    // Assertion: halaman Galeri Barang dan kolom pencarian tampil
    cy.contains("h1", "Galeri Barang").should("be.visible");
    cy.get('input[placeholder="Cari barang berdasarkan nama, deskripsi, atau lokasi..."]')
      .should("be.visible");
    cy.get(".grid h3").should("have.length.greaterThan", 0);
    cy.screenshot("TC-GAL-001-01-halaman-galeri", { capture: "viewport" });
  });

  it("2. Pencarian kata kunci yang cocok menampilkan kartu barang terkait (TC-EP-GAL-01)", () => {
    cy.contains("header nav button", "Galeri Barang").click();

    // Ambil judul barang pertama yang tampil agar uji sinkron dengan data live
    cy.get(".grid h3")
      .first()
      .invoke("text")
      .then((itemTitle) => {
        const keyword = itemTitle.trim().split(/\s+/)[0];

        // Aksi: ketik kata kunci ke kolom pencarian
        cy.get('input[placeholder="Cari barang berdasarkan nama, deskripsi, atau lokasi..."]')
          .clear()
          .type(keyword);

        // Assertion: ringkasan filter dan kartu yang mengandung kata kunci tampil
        cy.contains("Menampilkan").should("be.visible");
        cy.get(".grid h3").first().should("contain.text", keyword);
        cy.screenshot("TC-EP-GAL-01-pencarian-cocok", { capture: "viewport" });
      });
  });

  it("3. Pencarian kata kunci tidak ditemukan menampilkan empty state (TC-EP-GAL-02)", () => {
    cy.contains("header nav button", "Galeri Barang").click();

    // Aksi: ketik kata kunci acak yang tidak ada di katalog
    cy.get('input[placeholder="Cari barang berdasarkan nama, deskripsi, atau lokasi..."]')
      .clear()
      .type("xyz999tidakada");

    // Assertion: empty state & tombol reset tampil, lalu reset membersihkan filter
    cy.contains("h3", "Tidak ada barang ditemukan").should("be.visible");
    cy.screenshot("TC-EP-GAL-02-empty-state", { capture: "viewport" });

    cy.contains("button", "Hapus Semua Filter").click();
    cy.get(".grid h3").should("have.length.greaterThan", 0);
  });

  it("4. Kombinasi filter kategori dan jenis laporan menyaring katalog (TC-EP-GAL-03)", () => {
    cy.contains("header nav button", "Galeri Barang").click();

    // Aksi: pilih kategori Elektronik dan jenis Barang Hilang
    cy.selectRadixOption("Semua Kategori", "Elektronik");
    cy.selectRadixOption("Semua Jenis", "Barang Hilang");

    // Assertion: ringkasan jumlah dan tombol Hapus Filter muncul
    cy.contains("Menampilkan").should("be.visible");
    cy.contains("button", "Hapus Filter").should("be.visible");
    cy.screenshot("TC-EP-GAL-03-filter-kombinasi", { capture: "viewport" });
  });
});
