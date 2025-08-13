/// <reference types="cypress" />

describe("Show UI already logged (no login steps)", () => {
  it("opens Google account page using the persisted profile", () => {
    // No credentials, no typing — relies on the persistent Chromium profile to be already authenticated
    cy.visit("/ServiceLogin")
    cy.location("hostname", { timeout: 30000 }).should("contain", "myaccount.google.com")
  })
})

