Safora Contact Form - UI Automation
This repository contains automated UI tests for the Safora "Contact Us" form (https://safora.se/en/contact.html), developed as part of the Irusri QA Engineer assignment. The tests are built using Playwright and JavaScript.

📋 Test Coverage
The test suite covers the following form validation and submission scenarios:

TC_01: Verification of validation errors when the form is submitted completely blank.

TC_02: Verification of validation errors for invalid email formats.

TC_03: Successful form population and verification of the system's reCAPTCHA blocking mechanism.

TC_04: Verification that required fields containing only whitespace are rejected.

TC_05: Verification of validation errors for missing/invalid phone number inputs.

TC_06: Verification of validation errors when the message field contains fewer than 10 characters.

⚙️ Prerequisites
Before running the tests, ensure you have the following installed on your machine:

Node.js (v14 or higher)

Git

🚀 Installation & Setup
Clone the repository:

Bash
git clone <your-github-repo-url>
cd irusri-qa-assignment
Install project dependencies:

Bash
npm install
Install Playwright browsers:

Bash
npx playwright install
💻 How to Run the Tests
Playwright offers several ways to run the test suite depending on your needs. Run these commands in your terminal:

1. Run all tests in Headless Mode (Default)
This is the fastest method. The tests will run invisibly in the background.

Bash
npx playwright test
2. Run all tests in Headed Mode (Visual)
This will open the Google Chrome browser so you can watch the robot fill out the forms.

Bash
npx playwright test --headed
3. Run in UI Mode (Best for Debugging)
This opens the interactive Playwright UI Command Center. You can step through tests line-by-line, view the timeline, and inspect DOM snapshots of every action.

Bash
npx playwright test --ui
4. Run a Specific Test
If you only want to run one specific test case, you can use the -g (grep) flag followed by the name of the test.

Bash
npx playwright test -g "TC_01" --headed
📊 Viewing the Test Report
Playwright automatically generates a detailed HTML report after the test suite finishes running. To view the pass/fail results, execution times, and error logs, run:

Bash
npx playwright show-report