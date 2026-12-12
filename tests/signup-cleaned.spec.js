require('dotenv').config();

const { test, expect } = require('@playwright/test');
const path = require('node:path');
const fs = require('node:fs');

test('Complete agent signup', async ({ page }) => {
  test.setTimeout(180000);
  const { SIGNUP_EMAIL, SIGNUP_PHONE, SIGNUP_PASSWORD } = process.env;

for (const [name, value] of Object.entries({ SIGNUP_EMAIL, SIGNUP_PHONE, SIGNUP_PASSWORD })) {
    if (!value) throw new Error(`Missing environment variable: ${name}`);
}
  const files = ['Production.png', 'Staging.png'].map(name => path.resolve(__dirname, '..', 'test-data', name));
  for (const file of files) if (!fs.existsSync(file)) throw new Error(`Missing test file: ${file}`);

  await test.step('Accept terms and set up account', async () => {
    await page.goto('https://authorized-partner.vercel.app/register');
    await page.getByRole('checkbox', { name: 'I agree to the Terms of' }).check();
    await page.getByRole('button', { name: 'Continue', exact: true }).click();
    await page.getByRole('textbox', { name: 'First Name' }).fill('Suman');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Shrestha');
    await page.getByRole('textbox', { name: 'Email Address' }).fill(SIGNUP_EMAIL);
    await page.getByRole('textbox', { name: 'Phone Number' }).fill(SIGNUP_PHONE);
    await page.locator('input[name="password"]').fill(SIGNUP_PASSWORD);
    await page.locator('input[name="confirmPassword"]').fill(SIGNUP_PASSWORD);
    await page.getByRole('button', { name: 'Next', exact: true }).click();
  });

 await test.step('Verify email', async () => {

    await expect(page.getByRole('button', {
        name: 'Verify Code'
    })).toBeVisible();

    await page.pause();

    await expect(page.getByRole('textbox', {
        name: 'Role in Agency'
    })).toBeVisible();

});
  await test.step('Enter agency details', async () => {
    await page.getByRole('textbox', { name: 'Name', exact: true }).fill('Himalayan Pathways Consultancy');
    await page.getByRole('textbox', { name: 'Role in Agency' }).fill('Education Counselor');
    await page.getByRole('textbox', { name: 'Email Address' }).fill('himalayan.pathways@example.com');
    await page.getByRole('textbox', { name: 'Website' }).fill('example.com');
    await page.getByRole('textbox', { name: 'Address', exact: true }).fill('Putalisadak, Kathmandu, Nepal');
    await page.getByRole('combobox').click();
    // Visible option text replaces generated Radix ID; verify this locator in Inspector.
    await page.getByText('Nepal', { exact: true }).click();
    await page.getByRole('button', { name: 'Next', exact: true }).click();
    await expect(page.getByRole('spinbutton', { name: 'Number of Students Recruited' })).toBeVisible();
  });

  await test.step('Enter professional experience', async () => {
    await page.getByRole('combobox').click();
    await page.getByRole('option', { name: '1 year', exact: true }).click();
    await page.getByRole('spinbutton', { name: 'Number of Students Recruited' }).fill('150');
    await page.getByRole('textbox', { name: 'Focus Area' }).fill('Undergraduate and postgraduate admissions to Australia, UK and Canada');
    await page.getByRole('spinbutton', { name: 'Success Metrics' }).fill('85');
    for (const name of ['Career Counseling', 'Admission Applications', 'Visa Processing', 'Test Prepration']) {
      await page.getByRole('checkbox', { name, exact: true }).check();
    }
    await page.getByRole('button', { name: 'Next', exact: true }).click();
    await expect(page.getByRole('textbox', { name: 'Business Registration Number' })).toBeVisible();
  });

  await test.step('Set preferences and upload documents', async () => {
    await page.getByRole('textbox', { name: 'Business Registration Number' }).fill('TEST-2083-001');
    await page.getByRole('combobox', { name: 'Preferred Countries' }).click();
    // Assumes the multiselect stays open; confirm with the live UI.
    for (const country of ['Australia', 'Canada', 'United Kingdom']) {
      await page.getByText(country, { exact: true }).click();
    }
    await page.getByRole('textbox', { name: 'Business Registration Number' }).click();
    await page.getByRole('checkbox', { name: 'Universities', exact: true }).check();
    await page.getByRole('checkbox', { name: 'Colleges', exact: true }).check();
    await page.getByRole('button', { name: 'Choose File' }).first().setInputFiles(files[0]);
    await page.getByRole('button', { name: 'Choose File' }).nth(1).setInputFiles(files[1]);
  });

  await test.step('Submit and verify registration', async () => {
    await page.getByRole('button', { name: 'Submit', exact: true }).click();
    // Do not navigate directly: verify the application itself redirects.
    await expect(page).toHaveURL(/\/admin\/profile(?:[/?#]|$)/, { timeout: 30000 });
    await page.screenshot({ path: test.info().outputPath('signup-success.png') });
  });
});
