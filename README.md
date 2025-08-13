# Standalone Google Login (Cypress)

This project automates a real Google login flow against `accounts.google.com` using Cypress, isolated from your app.

Setup:

1. Create a `.env` file next to this README with:

```
GOOGLE_EMAIL=
GOOGLE_PASSWORD=
```

2. Install deps and run tests:

```
pnpm install
pnpm cy:run:chromium # Step 1: seeds login headlessly into .chrome-profile

pnpm cy:open:chromium # Step 2: open UI; run show-ui.cy.ts to see logged-in session
```

Notes:

- Automation detection: the support file masks common fingerprints.
- 2FA must be disabled for this test account.
- Google can rate-limit or challenge logins; this script uses best-effort waits and selectors, but reliability depends on the account/security settings.

