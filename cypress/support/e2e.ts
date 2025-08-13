// Aggressive anti-detection for Google login
// Handle uncaught exceptions from Google's site
Cypress.on("uncaught:exception", (err, runnable) => {
  // Google's site may throw errors we don't care about
  return false
})

// Execute before page loads to remove automation traces
Cypress.on("window:before:load", (win) => {
  // Safely remove webdriver property
  try {
    Object.defineProperty(win.navigator, "webdriver", {
      get: () => undefined,
      configurable: true,
    })
  } catch (e) {
    // If already defined, try to delete it
    try {
      delete win.navigator.webdriver
    } catch (e2) {
      // Ignore if we can't modify it
    }
  }

  // Mock chrome runtime
  win.chrome = win.chrome || {}
  win.chrome.runtime = win.chrome.runtime || {}
  win.chrome.app = {
    isInstalled: false,
    getDetails: () => undefined,
    getIsInstalled: () => undefined,
    runningState: () => "running"
  }

  // Override navigator properties safely
  const defineProperty = (obj, prop, value) => {
    try {
      Object.defineProperty(obj, prop, {
        get: () => value,
        configurable: true,
      })
    } catch (e) {
      // Ignore if property can't be redefined
    }
  }

  defineProperty(win.navigator, "plugins", [
    {
      0: { type: "application/x-google-chrome-pdf", suffixes: "pdf" },
      description: "Portable Document Format",
      filename: "internal-pdf-viewer",
      length: 1,
      name: "Chrome PDF Plugin",
    },
    {
      0: { type: "application/pdf", suffixes: "pdf" },
      description: "Portable Document Format",
      filename: "mhjfbmdgcfjbbpaeojofohoefgiehjai",
      length: 1,
      name: "Chrome PDF Viewer",
    },
    {
      0: { type: "application/x-nacl", suffixes: "" },
      1: { type: "application/x-pnacl", suffixes: "" },
      description: "Native Client Executable",
      filename: "internal-nacl-plugin",
      length: 2,
      name: "Native Client",
    },
  ])

  defineProperty(win.navigator, "languages", ["en-US", "en"])
  defineProperty(win.navigator, "platform", "Win32")
  defineProperty(win.navigator, "vendor", "Google Inc.")
  defineProperty(win.navigator, "maxTouchPoints", 0)
  defineProperty(win.navigator, "hardwareConcurrency", 8)

  // Mock permissions safely
  if (win.navigator.permissions) {
    const originalQuery = win.navigator.permissions.query
    win.navigator.permissions.query = (parameters) =>
      parameters.name === "notifications"
        ? Promise.resolve({ state: "default" })
        : originalQuery(parameters)
  }

  // Remove Cypress properties
  try {
    delete win.__Cypress__
  } catch (e) {
    // Ignore
  }

  // Mock WebGL vendor
  try {
    const getParameter = WebGLRenderingContext.prototype.getParameter
    WebGLRenderingContext.prototype.getParameter = function (parameter) {
      if (parameter === 37445) {
        return "Intel Inc."
      }
      if (parameter === 37446) {
        return "Intel Iris OpenGL Engine"
      }
      return getParameter.apply(this, [parameter])
    }
  } catch (e) {
    // Ignore WebGL errors
  }

  // Mock screen properties
  defineProperty(win.screen, "availWidth", 1920)
  defineProperty(win.screen, "availHeight", 1040)
  defineProperty(win.screen, "width", 1920)
  defineProperty(win.screen, "height", 1080)
  defineProperty(win.screen, "colorDepth", 24)
  defineProperty(win.screen, "pixelDepth", 24)

  // Mock battery API
  if ("getBattery" in win.navigator) {
    win.navigator.getBattery = () =>
      Promise.resolve({
        charging: true,
        chargingTime: 0,
        dischargingTime: Infinity,
        level: 1,
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => true,
        onchargingchange: null,
        onchargingtimechange: null,
        ondischargingtimechange: null,
        onlevelchange: null,
      })
  }
})

beforeEach(() => {
  // Don't clear cookies to preserve Google session between tests
  // cy.clearCookies() would clear the session we're trying to preserve
  
  // Add random delays to mimic human behavior
  cy.wrap(null).then(() => {
    return new Promise(resolve => setTimeout(resolve, Math.random() * 1000 + 500))
  })
})