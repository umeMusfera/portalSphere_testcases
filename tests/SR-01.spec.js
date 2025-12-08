import { test, expect } from '@playwright/test';

test('Checkout allowed when minimum price is met ', async ({ page }) => {
  await page.goto('https://devportstudio.myshopify.com/password');
  await page.getByRole('textbox', { name: 'Enter store password' }).click();
  await page.getByRole('textbox', { name: 'Enter store password' }).fill('devportstudio');
  await page.getByRole('button', { name: 'Enter' }).click();
   await page.waitForLoadState("commit");
 
 
  await page.getByRole('link', { name: 'The Multi-location Snowboard' }).click();
  await page.getByRole('button', { name: 'Add to cart' }).click();
    // await page.waitForTimeout(10000);
    // await page.locator('.icon-cart').click();
 
  await page.getByRole('button', { name: 'Increase quantity for The Multi-location Snowboard' }).click();
  await page.getByRole('button', { name: 'Increase quantity for The Multi-location Snowboard' }).click();
  await page.getByRole('button', { name: 'Check out' }).click();
  await page.getByRole('textbox', { name: 'Email or mobile phone number' }).click();
  await page.getByRole('textbox', { name: 'Email or mobile phone number' }).fill('Russel.winfield@example.com');
  await page.getByRole('textbox', { name: 'First name (optional)' }).click();
  await page.getByRole('textbox', { name: 'First name (optional)' }).fill('john');
  await page.getByRole('textbox', { name: 'Last name' }).click();
  await page.getByRole('textbox', { name: 'Last name' }).fill('john');
   await page.getByRole('combobox', { name: 'Address' }).click();
  await page.getByRole('combobox', { name: 'Address' }).fill('1234 Elm Street');
  await page.getByRole('button', { name: 'Close suggestions' }).click();
  await page.getByRole('textbox', { name: 'City' }).click();
  await page.getByRole('textbox', { name: 'City' }).fill('Springfield');
  await page.getByLabel('State').selectOption('CA');
  await page.getByRole('textbox', { name: 'ZIP code' }).click();
  await page.getByRole('textbox', { name: 'ZIP code' }).fill('90001');
  await expect(page.getByLabel('Cost summary').getByText('Free')).toBeVisible();
  await page.getByText('Shipping', { exact: true }).click();
});
