import { test, expect } from '@playwright/test';

test('Checkout allowed when minimum price is met', async ({ page }) => {

  test.setTimeout(120000); // ⏱️ total test timeout: 2 minutes

  await page.goto('https://devportstudio.myshopify.com/password', { timeout: 30000 });

  await page.getByRole('textbox', { name: 'Enter store password' })
    .fill('devportstudio', { timeout: 10000 });

  await page.getByRole('button', { name: 'Enter' })
    .click({ timeout: 10000 });

  await page.waitForLoadState("networkidle", { timeout: 30000 });


  // ---------------------
  // PRODUCT SELECT + CART
  // ---------------------
  await page.getByRole('link', { name: 'The Multi-location Snowboard' })
    .click({ timeout: 10000 });

  // Wait for product page
  await page.waitForLoadState("domcontentloaded", { timeout: 15000 });

  // Add to cart
  await Promise.all([
    page.waitForResponse(
      r => r.url().includes('/cart/add') && r.status() === 200,
      { timeout: 20000 }
    ),
    page.getByRole('button', { name: 'Add to cart' }).click({ timeout: 10000 })
  ]);

  // Wait for cart to update (VERY IMPORTANT for Chrome)
  await page.waitForResponse(
    r => r.url().includes('/cart') && r.status() === 200,
    { timeout: 20000 }
  );


  // ---------------------
  // CHECKOUT (Chrome fix)
  // ---------------------
  await Promise.all([
    page.waitForNavigation({ timeout: 30000 }),
    page.getByRole('button', { name: 'Check out' }).click({ timeout: 10000 })
  ]);


  // ---------------------
  // CHECKOUT PAGE FORM
  // ---------------------
  await page.getByRole('textbox', { name: 'Email or mobile phone number' })
    .fill('Russel.winfield@example.com', { timeout: 10000 });

  await page.getByRole('textbox', { name: 'First name (optional)' })
    .fill('john', { timeout: 10000 });

  await page.getByRole('textbox', { name: 'Last name' })
    .fill('john', { timeout: 10000 });

  await page.getByRole('combobox', { name: 'Address' })
    .fill('1234 Elm Street', { timeout: 10000 });

  await page.getByRole('button', { name: 'Close suggestions' })
    .click({ timeout: 10000 });

  await page.getByRole('textbox', { name: 'City' })
    .fill('Springfield', { timeout: 10000 });

  await page.getByLabel('State')
    .selectOption('CA', { timeout: 10000 });

  await page.getByRole('textbox', { name: 'ZIP code' })
    .fill('90001', { timeout: 10000 });


  // ---------------------
  // COST CHECK
  // ---------------------
  await expect(
    page.getByLabel('Cost summary').getByText('Free')
  ).toBeVisible({ timeout: 15000 });

  await page.getByText('Shipping', { exact: true })
    .click({ timeout: 10000 });
});
