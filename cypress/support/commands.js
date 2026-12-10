// ============================================================================
// Custom commands untuk mempermudah navigasi dan pemilihan Radix Select
// ============================================================================

/**
 * Memilih item pada komponen dropdown Radix Select berdasarkan placeholder
 * pada SelectTrigger dan teks opsi yang ingin dipilih.
 */
Cypress.Commands.add("selectRadixOption", (placeholderText, optionText) => {
  cy.contains('button[role="combobox"]', placeholderText).click();
  cy.contains('[role="option"]', optionText).click();
});
