
import { test, expect } from '@playwright/test';

test('Checkout blocked when minimum quantity NOT met ', async ({ page }) => {

  await page.goto('https://devportstudio.myshopify.com/password');

  await page.getByRole('textbox', { name: 'Enter store password' })
    .fill('devportstudio');

  // ⭐ Critical fix — wait for navigation
  await Promise.all([
     page.waitForLoadState("networkidle"),
    page.getByRole('button', { name: 'Enter' }).click()
  ]);

  // ⭐ Ensure homepage loaded
  await expect(page.getByRole('link', { name: 'The Multi-location Snowboard' }))
    .toBeVisible();

  await page.getByRole('link', { name: 'The Multi-location Snowboard' }).click();
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await page.waitForResponse(response =>
  response.url().includes('/cart') && response.status() === 200
);
  await Promise.all([
     page.waitForLoadState("commit"),
     page.getByRole('button', { name: 'Check out' }).click()
  ]);

  await page.getByRole('textbox', { name: 'Email or mobile phone number' })
    .fill('Russel.winfield@example.com');
  await page.getByRole('textbox', { name: 'First name (optional)' }).click();
  await expect(page.getByText('Your order does not meet the minimum quantity requirement of 3 items.')).toBeVisible();
});
