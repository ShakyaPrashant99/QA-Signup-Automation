
const { test, expect } = require('@playwright/test');

test('Verify test OTP workflow', async ({ page }) => {

    // Simulated verification page
    await page.setContent(`
        <h1>Email Verification</h1>
        <input id="otp" placeholder="Enter verification code">
        <button id="verify">Verify Code</button>
        <p id="result"></p>

        <script>
            document.querySelector('#verify').onclick = () => {
                const code = document.querySelector('#otp').value;

                document.querySelector('#result').textContent =
                    code === '123456'
                        ? 'Verification successful'
                        : 'Invalid verification code';
            };
        </script>
    `);

    // Test-only verification value
    const testCode = '123456';

    await page.getByPlaceholder('Enter verification code')
        .fill(testCode);

    await page.getByRole('button', {
        name: 'Verify Code'
    }).click();

    await expect(page.locator('#result'))
        .toHaveText('Verification successful');

});


test('Reject invalid verification code', async ({ page }) => {

    await page.setContent(`
        <input id="otp" placeholder="Enter verification code">
        <button id="verify">Verify Code</button>
        <p id="result"></p>

        <script>
            document.querySelector('#verify').onclick = () => {
                const code = document.querySelector('#otp').value;

                document.querySelector('#result').textContent =
                    code === '123456'
                        ? 'Verification successful'
                        : 'Invalid verification code';
            };
        </script>
    `);

    await page.getByPlaceholder('Enter verification code')
        .fill('000000');

    await page.getByRole('button', {
        name: 'Verify Code'
    }).click();

    await expect(page.locator('#result'))
        .toHaveText('Invalid verification code');

});