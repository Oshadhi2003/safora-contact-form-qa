# 🎭 Safora Contact Form — End-to-End UI Automation Suite

[![Playwright](https://img.shields.io/badge/Framework-Playwright-28a745.svg?style=flat-square)](https://playwright.dev/)
[![Language](https://img.shields.io/badge/Language-JavaScript-f1e05a.svg?style=flat-square)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Architecture](https://img.shields.io/badge/Focus-Robust%20Validation-blue.svg?style=flat-square)]()

A comprehensive, production-grade automated UI testing suite targeting the **Safora Contact Us** platform ([safora.se/en/contact.html](https://safora.se/en/contact.html)). This framework was designed and implemented as part of the **Irusri QA Engineer Assessment** to demonstrate advanced form automation techniques, multi-browser configurations, cross-field validation checks, and resilient error state verification.

---

## 🛠️ Tech Stack & Architecture

* **Core Engine:** Playwright Test (v1.x)
* **Language:** JavaScript (ES6+)
* **Browser Engine:** Google Chrome (Headed / Headless / Interactive UI Mode via native Chromium channels)
* **Configuration:** Parallel execution enabled, custom viewport optimizations, network-idle event synchronization handles (`domcontentloaded`).

---

## 📋 Test Matrix & Coverage

The suite contains **6 standalone, decoupled test scenarios** checking strict boundary conditions and visual error synchronization:

| Test ID | Scenario Description | Core Assertion Target |
| :--- | :--- | :--- |
| **TC_01** | Empty Form Submission Prevention | State verification of required elements, error prompt persistence, and URL structural containment. |
| **TC_02** | RFC-Compliant Email Parsing | Rejection of non-standard email strings (`this-is-not-an-email`) while isolating the input from message constraints. |
| **TC_03** | Form Payload Validation & Anti-Bot Detection | Successful execution of valid form serialization and testing system handling when Google reCAPTCHA blocks submission. |
| **TC_04** | Whitespace Injection Attack (Edge Case) | Verification that whitespace-only strings (`     `) are correctly sanitized and rejected as blank values by form attributes. |
| **TC_05** | Numeric Input Masking & Blank States | Verifies the field behavior when passing invalid data formats, validating the dynamic `"Phone number is required."` error block. |
| **TC_06** | Boundary Value Character Limit Analysis | Verifies the explicit UI error block enforced when the message text drops below the mandatory **10-character minimum**. |

---

## 💡 Engineering Insights & Edge Cases Handled

During manual exploratory testing and subsequent UI automation phases, several unique application features were discovered and engineered into the final scripts:
1. **The 10-Character Message Limit Constraint:** The application contains an undocumented constraint where messages under 10 characters throw a localized validation warning. **TC_02** and **TC_06** were decoupled into separate testing contexts to isolate this specific validation from email validation rules.
2. **Phone Number Alpha-Masking:** Attempting to fill alphabetical characters in the phone number field causes the DOM to instantly reset the value to empty due to front-end input restrictions. **TC_05** was structured around this live behavior to ensure validation stability under automation.
3. **Optimized Sync Strategy:** Implemented `{ waitUntil: 'domcontentloaded' }` hooks inside the `beforeEach` block to bypass delays caused by sluggish third-party tracking scripts and anti-bot iFrames, resulting in **100% stable execution windows**.

---

## 🚀 Installation & Setup

### 1. System Requirements
Ensure you have [Node.js](https://nodejs.org/) (v14 or higher) and `git` installed.

### 2. Clone & Dependency Initialization
Clone this clean repository and install the core framework components:
```bash
git clone [https://github.com/Oshadhi2003/safora-contact-form-qa.git](https://github.com/Oshadhi2003/safora-contact-form-qa.git)
cd safora-contact-form-qa
npm install
3. Binary Browser Engines Installation
Download the optimized browser execution binaries:

Bash
npx playwright install
💻 Running the Execution Matrix
You can run the tests using any of the following configured execution vectors depending on your evaluation requirements:

1. Headless Execution Mode (Fastest CI Profile)
Runs all tests silently in the background. Ideal for continuous integration loops.

Bash
npx playwright test
2. Headed Execution Mode (Visual Verification)
Launches a visible Google Chrome window executing actions chronologically so you can monitor inputs manually.

Bash
npx playwright test --headed
3. Playwright Interactive UI Dashboard (Recommended for Debugging)
Launches Playwright's full-scale UI development suite. Gives you step-by-step visual DOM snapshots, precise network payloads, execution timelines, and individual action hovering.

Bash
npx playwright test --ui
4. Target Isolated Scenarios
Execute a specific scenario using string matching patterns:

Bash
npx playwright test -g "TC_06" --headed
📊 Automated Test Reporting
Following execution, Playwright constructs a localized, high-fidelity HTML breakdown outlining step durations, locator resolutions, and engine parameters. To view the report, run:

Bash
npx playwright show-report

---

