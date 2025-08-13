/// <reference types="cypress" />
// WARNING: Real Google login flows are brittle and may fail due to challenges or CAPTCHA.
// This spec attempts to perform a password login using selectors observed as of 2025.

const email = Cypress.env("GOOGLE_EMAIL") as string
const password = Cypress.env("GOOGLE_PASSWORD") as string

describe("Real Google login on accounts.google.com", () => {
  it("logs in with email and password (works headless too)", () => {
    if (!email || !password) {
      throw new Error("GOOGLE_EMAIL/GOOGLE_PASSWORD env vars are required")
    }

    cy.visit("/signin/v2/identifier?service=accountsettings")

    // Email step
    cy.get('input[type="email"][name="identifier"]', { timeout: 20000 }).should("be.visible").type(email, { delay: 20 })
    cy.contains("button", /^Next$/i, { timeout: 10000 }).click()

    // Password step (field appears after redirect)
    cy.get('input[type="password"][name="Passwd"]', { timeout: 20000 }).should("be.visible").type(password, { log: false, delay: 20 })
    cy.contains("button", /^Next$/i, { timeout: 10000 }).click()

    // Assert landing on account settings or account chooser
    cy.location("hostname", { timeout: 30000 }).should("contain", "myaccount.google.com")
  })

  it("opens UI showing an already logged-in session (persistent profile)", () => {
    // If the previous test ran headlessly with the same Firefox profile, this should already be logged in
    cy.visit("/ServiceLogin")
    cy.location("hostname", { timeout: 30000 }).should("contain", "myaccount.google.com")
  })
})

