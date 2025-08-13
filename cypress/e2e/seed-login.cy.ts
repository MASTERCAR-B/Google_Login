/// <reference types="cypress" />

const email = Cypress.env("GOOGLE_EMAIL") as string
const password = Cypress.env("GOOGLE_PASSWORD") as string

describe("Seed Google session (headless)", () => {
  it("logs in on accounts.google.com and persists session", () => {
    if (!email || !password) {
      throw new Error("GOOGLE_EMAIL/GOOGLE_PASSWORD env vars are required")
    }

    // Add random initial delay
    cy.wait(Math.random() * 2000 + 1000)

    cy.visit("/signin/v2/identifier?service=accountsettings", {
      headers: {
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.5",
        "Accept-Encoding": "gzip, deflate, br",
        "DNT": "1",
        "Connection": "keep-alive",
        "Upgrade-Insecure-Requests": "1"
      }
    })

    // Email step with human-like typing
    cy.get('input[type="email"][name="identifier"]', { timeout: 20000 })
      .should("be.visible")
      .click()
      .wait(500 + Math.random() * 500)
      .type(email, { delay: 50 + Math.random() * 50 })
    
    cy.wait(500 + Math.random() * 1000)
    cy.contains("button", /^Next$/i, { timeout: 10000 }).click()

    // Password step with human-like typing
    cy.wait(1000 + Math.random() * 1500)
    cy.get('input[type="password"][name="Passwd"]', { timeout: 20000 })
      .should("be.visible")
      .click()
      .wait(500 + Math.random() * 500)
      .type(password, { log: false, delay: 50 + Math.random() * 50 })
    
    cy.wait(500 + Math.random() * 1000)
    cy.contains("button", /^Next$/i, { timeout: 10000 }).click()

    // Confirm logged in; session will be written to persistent profile
    cy.location("hostname", { timeout: 30000 }).should("contain", "myaccount.google.com")
  })
})