import { expect, test } from '@playwright/test';

import { site } from '../src/content/site';

test('home page exposes site metadata', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(site.title);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    site.description,
  );
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    'content',
    site.title,
  );
  await expect(page.locator('meta[property="og:description"]')).toHaveAttribute(
    'content',
    site.description,
  );
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute(
    'content',
    'website',
  );
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    'content',
    site.url,
  );
});
