import { test, expect } from '@playwright/test';

test('homepage loads correctly', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Vite \+ React \+ TS/);
  await expect(
    page.getByRole('heading', { name: /Vite \+ React/i }),
  ).toBeVisible();
});
