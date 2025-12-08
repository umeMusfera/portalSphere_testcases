import { test, expect } from '@playwright/test';

test('group must be assigned to user and net terms available', async ({ page }) => {
  await page.goto('https://devportstudio.myshopify.com/password',{timeout:'5000'});
  await page.getByRole('textbox', { name: 'Enter store password' }).click();
  await page.getByRole('textbox', { name: 'Enter store password' }).fill('devportstudio');
  await page.getByRole('button', { name: 'Enter' }).click();
  await page.locator('div').filter({ hasText: 'Generated test data A theme' }).nth(1).click();
  await page.getByRole('link', { name: 'The Multi-location Snowboard' }).click();
  await page.getByRole('button', { name: 'Add to cart' }).click();
  await page.getByRole('button', { name: 'Increase quantity for The' }).click();
  await page.getByRole('button', { name: 'Increase quantity for The' }).click();
  await page.getByRole('button', { name: 'Increase quantity for The' }).dblclick();
  await page.getByRole('button', { name: 'Check out' }).click();
  await page.getByRole('textbox', { name: 'Email or mobile phone number' }).click();
  await page.getByRole('textbox', { name: 'Email or mobile phone number' }).fill('Russel.winfield@example.com');
  await page.getByRole('textbox', { name: 'First name (optional)' }).click();
  await page.getByRole('textbox', { name: 'First name (optional)' }).fill('john');
  await page.getByRole('textbox', { name: 'Last name' }).click();
  await page.getByRole('textbox', { name: 'Last name' }).fill('john');
  await expect(page.getByRole('radio', { name: 'Net 14' })).toBeVisible()
});