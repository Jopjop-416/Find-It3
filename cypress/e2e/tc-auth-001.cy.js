/// <reference types="cypress" />

// ============================================================================
// TC-AUTH-001 — Autentikasi: Login & Registrasi (RQ-001 & RQ-002)
// Traceability: TC-EP-LGN-03, TC-EP-LGN-04, TC-EP-REG-03, TC-EP-REG-04
//
// Skenario Uji (Section 1.2):
// Pengunjung membuka halaman Login dan Register, menguji validasi format email,
// kredensial salah, ketidakcocokan password, dan kewajiban CAPTCHA Turnstile.
// ============================================================================

describe("TC-AUTH-001 — Autentikasi: Validasi Login & Register", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.visit("/");
    cy.contains("header button", "Login").click();
    cy.contains("h1", "Welcome Back").should("be.visible");
  });

  it("1. Login dengan format email tanpa '@' ditolak validasi HTML5 (TC-EP-LGN-03)", () => {
    // Aksi: isi email tanpa '@' dan password, lalu tekan Sign in
    cy.get("#email").type("zakystudent.umm.ac.id");
    cy.get("#password").type("password123");
    cy.contains("button[type='submit']", "Sign in").click();

    // Assertion: input email berstatus invalid dan tetap berada di halaman Login
    cy.get("#email").then(($input) => {
      expect($input[0].checkValidity()).to.equal(false);
    });
    cy.contains("h1", "Welcome Back").should("be.visible");
    cy.screenshot("TC-EP-LGN-03-email-format-invalid", { capture: "viewport" });
  });

  it("2. Login dengan kredensial salah menampilkan toast error (TC-EP-LGN-04)", () => {
    // Aksi: isi email valid format namun kredensial tidak terdaftar
    cy.get("#email").type("zaky.invalid.e2e@student.umm.ac.id");
    cy.get("#password").type("salahpassword123");
    cy.contains("button[type='submit']", "Sign in").click();

    // Assertion: pesan error autentikasi tampil
    cy.contains("Email atau password salah.").should("be.visible");
    cy.screenshot("TC-EP-LGN-04-kredensial-salah", { capture: "viewport" });
  });

  it("3. Register dengan konfirmasi password berbeda menampilkan toast error (TC-EP-REG-03)", () => {
    // Aksi: pindah ke halaman Create Account
    cy.contains("button", "Sign up").click();
    cy.contains("h1", "Create Account").should("be.visible");

    // Isi seluruh field dengan password dan confirmPassword yang tidak cocok
    cy.get("#username").type("Zaky Tester");
    cy.get("#email").type("zaky.reg.test@student.umm.ac.id");
    cy.get("#nim").type("202310370311999");
    cy.get("#phone").type("081234567891");
    cy.get("#password").type("rahasia123");
    cy.get("#confirmPassword").type("rahasia456");
    cy.contains("button[type='submit']", "Sign up").click();

    // Assertion: toast error ketidakcocokan password tampil
    cy.contains("Password tidak cocok.").should("be.visible");
    cy.screenshot("TC-EP-REG-03-password-tidak-cocok", { capture: "viewport" });
  });

  it("4. Register tanpa menyelesaikan CAPTCHA Turnstile ditolak (TC-EP-REG-04)", () => {
    cy.contains("button", "Sign up").click();
    cy.contains("h1", "Create Account").should("be.visible");

    // Aksi: isi field lengkap dan password cocok tanpa mencentang CAPTCHA
    cy.get("#username").type("Zaky Tester");
    cy.get("#email").type("zaky.reg.test@student.umm.ac.id");
    cy.get("#nim").type("202310370311999");
    cy.get("#phone").type("081234567891");
    cy.get("#password").type("rahasia123");
    cy.get("#confirmPassword").type("rahasia123");
    cy.contains("button[type='submit']", "Sign up").click();

    // Assertion: toast peringatan CAPTCHA tampil
    cy.contains("Selesaikan CAPTCHA terlebih dahulu.").should("be.visible");
    cy.screenshot("TC-EP-REG-04-wajib-captcha", { capture: "viewport" });
  });
});
