// import { test, expect } from '@playwright/test';

// test('test', async ({ page }) => {
//   await page.goto('https://devportstudio.myshopify.com/password');
//   await page.getByRole('textbox', { name: 'Enter store password' }).fill('devportstudio');
//   await page.getByRole('textbox', { name: 'Enter store password' }).press('Enter');
//   await page.getByRole('button', { name: 'Enter' }).click();
//   await page.getByRole('link', { name: 'The Multi-location Snowboard' }).click();
//   await page.getByRole('button', { name: 'Add to cart' }).click();
//   await page.getByRole('button', { name: 'Increase quantity for The' }).click();
//   await page.getByRole('button', { name: 'Increase quantity for The' }).click();
//   await page.getByRole('button', { name: 'Check out' }).click();
//   await page.getByRole('textbox', { name: 'Email or mobile phone number' }).fill('Russel.winfield@example.com');
//   await page.getByRole('textbox', { name: 'First name (optional)' }).click();
//   await page.getByRole('textbox', { name: 'First name (optional)' }).fill('john');
//   await page.getByRole('textbox', { name: 'Last name' }).click();
//   await page.getByRole('textbox', { name: 'Last name' }).fill('john');
//  await page.getByRole('combobox', { name: 'Address' })
//     .fill('1234 Elm Street');

//   // Close suggestions if they appear
//   const closeSuggestions = page.getByRole('button', { name: 'Close suggestions' });
//   if (await closeSuggestions.isVisible()) {
//     await closeSuggestions.click();
//   }

//   await page.getByRole('textbox', { name: 'City' }).fill('Springfield');
//   await page.getByLabel('State').selectOption('CA');
//   await page.getByRole('textbox', { name: 'ZIP code' }).fill('90001');
//   await page.locator('iframe[name="card-fields-number-oqs64vu0hg000000"]').contentFrame().getByRole('textbox', { name: 'Card number' }).click();
//   await page.locator('iframe[name="card-fields-number-oqs64vu0hg000000"]').contentFrame().getByRole('textbox', { name: 'Card number' }).click();
//   await page.locator('iframe[name="card-fields-number-oqs64vu0hg000000"]').contentFrame().getByRole('textbox', { name: 'Card number' }).fill('1');
//   await page.locator('iframe[name="card-fields-expiry-3efcpbc5hoj00000"]').contentFrame().getByRole('textbox', { name: 'Expiration date (MM / YY)' }).click();
//   await page.locator('iframe[name="card-fields-expiry-3efcpbc5hoj00000"]').contentFrame().getByRole('textbox', { name: 'Expiration date (MM / YY)' }).fill('12 / 25');
//   await page.locator('iframe[name="card-fields-verification_value-s3njnfoz5m900000"]').contentFrame().getByRole('textbox', { name: 'Security code' }).click();
//   await page.locator('iframe[name="card-fields-verification_value-s3njnfoz5m900000"]').contentFrame().getByRole('textbox', { name: 'Security code' }).fill('123');
//   await page.getByRole('button', { name: 'Pay now' }).click();
//   await expect(page.getByRole('heading', { name: 'Thank you, john!' })).toBeVisible();

// });

import { test, expect } from '@playwright/test';

test.describe.configure({ timeout: 120000 }); // ⭐ Global timeout for entire test

test('test', async ({ page }) => {

  // -------- PASSWORD PAGE ----------
  await page.goto('https://devportstudio.myshopify.com/password', { timeout: 60000 });

  await page.getByRole('textbox', { name: 'Enter store password' })
    .fill('devportstudio', { timeout: 15000 });

  // Enter → Wait for navigation
  await Promise.all([
    page.waitForNavigation({ timeout: 60000 }),
    page.getByRole('button', { name: 'Enter' }).click({ timeout: 15000 })
  ]);

  // -------- HOME PAGE ----------
  await expect(
    page.getByRole('link', { name: 'The Multi-location Snowboard' })
  ).toBeVisible({ timeout: 30000 });

  await page.getByRole('link', { name: 'The Multi-location Snowboard' }).click();

  // -------- PRODUCT PAGE ----------
  await expect(
    page.getByRole('button', { name: 'Add to cart' })
  ).toBeVisible({ timeout: 20000 });

  await page.getByRole('button', { name: 'Add to cart' }).click();

  await page.getByRole('button', { name: 'Increase quantity for The' }).click({ timeout: 10000 });
  await page.getByRole('button', { name: 'Increase quantity for The' }).click({ timeout: 10000 });

  // -------- CART / CHECKOUT ----------
  await page.getByRole('button', { name: 'Check out' }).click({ timeout: 20000 });

  // Wait for checkout email field
  await expect(
    page.getByRole('textbox', { name: 'Email or mobile phone number' })
  ).toBeVisible({ timeout: 30000 });

  // -------- CHECKOUT FORM ----------
  await page.getByRole('textbox', { name: 'Email or mobile phone number' })
    .fill('Russel.winfield@example.com');

  await page.getByRole('textbox', { name: 'First name (optional)' })
    .fill('john');

  await page.getByRole('textbox', { name: 'Last name' })
    .fill('john');

  await page.getByRole('combobox', { name: 'Address' })
    .fill('1234 Elm Street', { timeout: 10000 });

  // Close address suggestions if they appear
  const closeSuggestions = page.getByRole('button', { name: 'Close suggestions' });
  if (await closeSuggestions.isVisible({ timeout: 2000 }).catch(() => false)) {
    await closeSuggestions.click({ timeout: 5000 });
  }

  await page.getByRole('textbox', { name: 'City' }).fill('Springfield');
  await page.getByLabel('State').selectOption('CA', { timeout: 10000 });
  await page.getByRole('textbox', { name: 'ZIP code' }).fill('90001');
// CARD NUMBER
await page
  .frameLocator('iframe[name^="card-fields-number"]')
  .getByRole('textbox', { name: 'Card number' })
  .fill('1');

// EXPIRY
await page
  .frameLocator('iframe[name^="card-fields-expiry"]')
  .getByRole('textbox', { name: 'Expiration date (MM / YY)' })
  .fill('12 / 25');

// CVV
await page
  .frameLocator('iframe[name^="card-fields-verification_value"]')
  .getByRole('textbox', { name: 'Security code' })
  .fill('123');


  // -------- PAY NOW ----------
  await page.getByRole('button', { name: 'Pay now' }).click({ timeout: 15000 });

  // -------- SUCCESS PAGE ----------
  await expect(
    page.getByRole('heading', { name: 'Thank you, john!' })
  ).toBeVisible({ timeout: 30000 });
});
