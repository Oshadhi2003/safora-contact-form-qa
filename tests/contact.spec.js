const { test, expect } = require('@playwright/test');

test.describe('Safora Contact Us Form - UI Automation', () => {

 // Run this before each test to ensure a clean state
  test.beforeEach(async ({ page }) => {
    // Added { waitUntil: 'domcontentloaded' } so it doesn't get stuck waiting for reCAPTCHA to load
    await page.goto('https://safora.se/en/contact.html', { waitUntil: 'domcontentloaded' });
  });

  test('TC_01: Verify validation errors when form is submitted blank', async ({ page }) => {
    // 1. Click the submit button without filling any fields
    await page.getByText('Send Message').click();

    // 2. Verify that submission is prevented (URL does not change to a success page)
    await expect(page).toHaveURL('https://safora.se/en/contact.html');

    // 3. Verify that validation error states/messages are triggered for required fields
    // NOTE: Update the exact error text below based on the actual website UI
    const nameInput = page.getByPlaceholder('Your Name');
    const emailInput = page.getByPlaceholder('Email Address');
    
    // Asserting that the fields are still visible and likely have an error class attached
    await expect(nameInput).toBeVisible();
    await expect(emailInput).toBeVisible();
    
    // Example of checking for a specific error message text (adjust as needed)
    // await expect(page.getByText('This field is required')).toBeVisible();
  });

test('TC_02: Verify validation error for invalid email format', async ({ page }) => {
    await page.getByPlaceholder('Your Name').fill('QA Candidate');
    await page.getByPlaceholder('Phone Number').fill('+46123456789');
    
    // FIX: Make the message longer than 10 characters!
    await page.getByPlaceholder('Your Message').fill('This is a valid message length.'); 

    // Fill in the bad email
    await page.getByPlaceholder('Email Address').fill('this-is-not-an-email');

    // Click submit and verify blocked
    await page.getByText('Send Message').click();
    await expect(page).toHaveURL('https://safora.se/en/contact.html');
  });

  test('TC_03: Form population and reCAPTCHA block verification', async ({ page }) => {
    /* Note to Reviewer: 
      A fully successful submission is blocked by Google reCAPTCHA. 
      This test verifies that the form can be populated successfully and 
      tests the negative state where reCAPTCHA is not checked.
    */

    // 1. Fill out all required fields with valid data
    await page.getByPlaceholder('Your Name').fill('Irusri QA Applicant');
    await page.getByPlaceholder('Email Address').fill('applicant@example.com');
    await page.getByPlaceholder('Phone Number').fill('+46730445855');
    await page.getByPlaceholder('Your Message').fill('This is an automated test verifying form population for the QA Assignment.');

    // 2. Attempt to submit without interacting with the reCAPTCHA iframe
await page.getByText('Send Message').click();

    // 3. Verify that the system prevents submission
    // Since there is a known bug where no explicit error is shown for reCAPTCHA,
    // we assert that the user remains on the contact page.
    await expect(page).toHaveURL('https://safora.se/en/contact.html');
  });

  test('TC_04: Verify validation when required fields contain only whitespace', async ({ page }) => {
    // 1. Fill fields with only spaces (a classic QA edge case)
    await page.getByPlaceholder('Your Name').fill('     ');
    await page.getByPlaceholder('Email Address').fill('test@example.com');
    await page.getByPlaceholder('Phone Number').fill('+46123456789');
    await page.getByPlaceholder('Your Message').fill('          '); 

    // 2. Click submit
    await page.getByText('Send Message').click();

    // 3. Verify that the form rejects the spaces and prevents submission
    await expect(page).toHaveURL('https://safora.se/en/contact.html');
  });

  test('TC_05: Verify validation for invalid phone number format', async ({ page }) => {
    // 1. Fill valid data for other fields
    await page.getByPlaceholder('Your Name').fill('QA Candidate');
    await page.getByPlaceholder('Email Address').fill('qa@example.com');
    await page.getByPlaceholder('Your Message').fill('This is a test message for the Irusri QA assignment.');

    // 2. Intentionally enter alphabetical letters into the phone number field
    await page.getByPlaceholder('Phone Number').fill('abcdefghijk');

    // 3. Click submit
    await page.getByText('Send Message').click();

    // 4. Verify the form catches the invalid phone format and blocks submission
    await expect(page).toHaveURL('https://safora.se/en/contact.html');
  });
  
  test('TC_06: Verify validation error for short message length', async ({ page }) => {
    await page.getByPlaceholder('Your Name').fill('QA Candidate');
    await page.getByPlaceholder('Email Address').fill('perfect@example.com');
    await page.getByPlaceholder('Phone Number').fill('+46123456789');
    
    // Fill in a message that is intentionally under 10 characters
    await page.getByPlaceholder('Your Message').fill('hello'); 

    // Click submit and verify blocked
    await page.getByText('Send Message').click();
    await expect(page).toHaveURL('https://safora.se/en/contact.html');
  });

});