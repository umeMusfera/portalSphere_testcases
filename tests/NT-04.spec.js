
import { test, expect } from '@playwright/test';


test('Net terms should be Disabled,  group must be assigned to user', async ({ page }) => {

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
   await expect(page.getByRole('radio', { name: 'Net' })).not.toBeVisible();
});
