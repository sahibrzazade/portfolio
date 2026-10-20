import { expect, test, type Page } from '@playwright/test';

import { ui } from '../src/content/site';

const html = (page: Page) => page.locator('html');
const toggle = (page: Page) =>
  page.getByRole('button', { name: ui.themeToggle });

test('first visit renders the dark theme', async ({ page }) => {
  await page.goto('/');

  await expect(html(page)).toHaveAttribute('data-theme', 'dark');
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'true');
});

test('server HTML ships the default theme and the pre-paint script', async ({
  request,
}) => {
  const body = await (await request.get('/')).text();

  expect(body).toMatch(/<html[^>]*data-theme="dark"/);
  expect(body).toMatch(/<head>[\s\S]*localStorage\.getItem\("theme"\)/);
});

test('theme choice persists across reloads', async ({ page }) => {
  await page.goto('/');
  await toggle(page).click();

  await expect(html(page)).toHaveAttribute('data-theme', 'light');
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'false');

  await page.reload();

  await expect(html(page)).toHaveAttribute('data-theme', 'light');
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'false');

  await toggle(page).click();
  await page.reload();
  await expect(html(page)).toHaveAttribute('data-theme', 'dark');
});

test('stored theme is applied before React hydrates', async ({ page }) => {
  await page.goto('/');
  await toggle(page).click();
  await expect(html(page)).toHaveAttribute('data-theme', 'light');

  // Without the app bundles React never runs, so only the inline script
  // can have set the theme.
  await page.route('**/_next/static/chunks/**/*.js', (route) => route.abort());
  await page.reload();

  await expect(html(page)).toHaveAttribute('data-theme', 'light');
});

test('restoring a stored theme causes no console errors', async ({ page }) => {
  await page.goto('/');
  await toggle(page).click();

  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));

  await page.reload({ waitUntil: 'networkidle' });

  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'false');
  expect(errors).toEqual([]);
});
