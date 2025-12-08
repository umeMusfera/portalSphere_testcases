
import { test, expect } from '@playwright/test';

test.describe.configure({ timeout: 120000 }); // ⭐ global timeout for this test

test('Checkout allowed when minimum price is met', async ({ page }) => {

  // ⭐ Step 1: Load password page
  await page.goto('https://devportstudio.myshopify.com/password', { timeout: 60000 });
  await page.getByRole('textbox', { name: 'Enter store password' }).fill('devportstudio');

  // ⭐ Wait for redirect after clicking Enter
  await Promise.all([
    page.waitForNavigation({ timeout: 60000 }),
    page.getByRole('button', { name: 'Enter' }).click()
  ]);

  // ⭐ Ensure homepage fully loaded
  await expect(
    page.getByRole('link', { name: 'The Multi-location Snowboard' })
  ).toBeVisible({ timeout: 30000 });

  await page.getByRole('link', { name: 'The Multi-location Snowboard' }).click();

  // ⭐ Wait for product page
  await expect(page.getByRole('button', { name: 'Add to cart' }))
    .toBeVisible({ timeout: 20000 });

  await page.getByRole('button', { name: 'Add to cart' }).click();

  // ⭐ Ensure cart drawer/button exists
  await expect(page.getByRole('button', { name: 'Check out' }))
    .toBeVisible({ timeout: 20000 });

  await page.getByRole('button', { name: 'Check out' }).click();

  // ⭐ Wait for checkout email field to load
  await expect(
    page.getByRole('textbox', { name: 'Email or mobile phone number' })
  ).toBeVisible({ timeout: 30000 });

  // Fill checkout information
  await page.getByRole('textbox', { name: 'Email or mobile phone number' })
    .fill('Russel.winfield@example.com');
  await page.getByRole('textbox', { name: 'First name (optional)' }).fill('John');
  await page.getByRole('textbox', { name: 'Last name' }).fill('John');

  await page.getByRole('combobox', { name: 'Address' })
    .fill('1234 Elm Street');

  // Close suggestions if they appear
  const closeSuggestions = page.getByRole('button', { name: 'Close suggestions' });
  if (await closeSuggestions.isVisible()) {
    await closeSuggestions.click();
  }

  await page.getByRole('textbox', { name: 'City' }).fill('Springfield');
  await page.getByLabel('State').selectOption('CA');
  await page.getByRole('textbox', { name: 'ZIP code' }).fill('90001');

  // ⭐ Wait for shipping price to render
  await expect(
    page.locator('._1qy6ue6d').getByText('$25.00')
  ).toBeVisible({ timeout: 30000 });

  // Click shipping section (if needed)
  await page.getByText('Shipping', { exact: true }).click();
});
