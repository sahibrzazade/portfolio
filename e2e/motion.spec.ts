import { expect, test, type Page } from '@playwright/test';

import { ui } from '../src/content/site';
import { MOTION_STORAGE_KEY } from '../src/lib/preferences-script';

const html = (page: Page) => page.locator('html');
const toggle = (page: Page) =>
  page.getByRole('button', { name: ui.motionToggle });
const scrollBehavior = (page: Page) =>
  page.evaluate(
    () => getComputedStyle(document.documentElement).scrollBehavior,
  );

test.describe('initial mode follows the OS setting', () => {
  for (const [reducedMotion, mode] of [
    ['no-preference', 'full'],
    ['reduce', 'reduced'],
  ] as const) {
    test(`${reducedMotion} → ${mode}`, async ({ browser }) => {
      const context = await browser.newContext({ reducedMotion });
      const page = await context.newPage();
      await page.goto('/');

      await expect(html(page)).toHaveAttribute('data-motion', mode);
      await expect(toggle(page)).toHaveAttribute(
        'aria-pressed',
        String(mode === 'reduced'),
      );
      await context.close();
    });
  }
});

test('server HTML leaves data-motion to the pre-paint script', async ({
  request,
}) => {
  const body = await (await request.get('/')).text();

  expect(body).not.toMatch(/<html[^>]*data-motion=/);
  expect(body).toMatch(
    new RegExp(
      `<head>[\\s\\S]*localStorage\\.getItem\\("${MOTION_STORAGE_KEY}"\\)`,
    ),
  );
});

test('toggle switches mode, persists, and drives smooth scrolling', async ({
  page,
}) => {
  await page.goto('/');
  await expect(html(page)).toHaveAttribute('data-motion', 'full');
  expect(await scrollBehavior(page)).toBe('smooth');

  await toggle(page).click();
  await expect(html(page)).toHaveAttribute('data-motion', 'reduced');
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'true');
  expect(await scrollBehavior(page)).toBe('auto');

  await page.reload();
  await expect(html(page)).toHaveAttribute('data-motion', 'reduced');
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'true');

  await toggle(page).click();
  await page.reload();
  await expect(html(page)).toHaveAttribute('data-motion', 'full');
});

test('a stored choice overrides the OS setting', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/');
  await expect(html(page)).toHaveAttribute('data-motion', 'reduced');

  await toggle(page).click();
  await page.reload();

  await expect(html(page)).toHaveAttribute('data-motion', 'full');
  expect(await scrollBehavior(page)).toBe('smooth');
  await context.close();
});

test('toggle works from the keyboard', async ({ page }) => {
  await page.goto('/');
  await toggle(page).focus();

  await page.keyboard.press('Enter');
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Space');
  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'false');
});

test('preference toggles are at least 44×44px', async ({ page }) => {
  await page.goto('/');

  for (const name of [ui.motionToggle, ui.themeToggle]) {
    const box = await page.getByRole('button', { name }).boundingBox();
    expect(box, name).not.toBeNull();
    expect(box!.width, name).toBeGreaterThanOrEqual(44);
    expect(box!.height, name).toBeGreaterThanOrEqual(44);
  }
});

test('restoring a stored motion choice causes no console errors', async ({
  page,
}) => {
  await page.goto('/');
  await toggle(page).click();

  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));

  await page.reload({ waitUntil: 'networkidle' });

  await expect(toggle(page)).toHaveAttribute('aria-pressed', 'true');
  expect(errors).toEqual([]);
});
