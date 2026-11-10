import { expect, test, type Locator, type Page } from '@playwright/test';

import { profile } from '../src/content/profile';
import { sections, ui } from '../src/content/site';

const contact = (page: Page) =>
  page.getByRole('region', { name: sections.contact.title });

async function expectTouchTarget(link: Locator) {
  const box = await link.boundingBox();
  expect(box, 'link has no box').not.toBeNull();
  expect(box!.width).toBeGreaterThanOrEqual(44);
  expect(box!.height).toBeGreaterThanOrEqual(44);
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('contact shows a mailto link for the email', async ({ page }) => {
  const email = contact(page).getByRole('link', { name: profile.email });

  await expect(email).toHaveAttribute('href', `mailto:${profile.email}`);
  await expect(email).not.toHaveAttribute('target', /.*/);
  await expectTouchTarget(email);
});

test('contact shows the location', async ({ page }) => {
  await expect(contact(page)).toContainText(profile.location);
});

for (const social of profile.socials) {
  test(`contact links to ${social.label} in a new tab`, async ({ page }) => {
    const link = contact(page).getByRole('link', {
      name: new RegExp(`^${social.label}:`),
    });

    await expect(link).toHaveAttribute('href', social.href);
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(link).toHaveAccessibleName(
      new RegExp(ui.projectCard.newTab.replace(/[()]/g, '\\$&')),
    );
    await expectTouchTarget(link);
  });
}

test('footer shows copyright and a back-to-top link', async ({ page }) => {
  const footer = page.getByRole('contentinfo');

  await expect(footer).toContainText(
    `© ${new Date().getFullYear()} ${profile.name}`,
  );

  const top = footer.getByRole('link', { name: ui.footer.backToTop });
  await expectTouchTarget(top);

  await top.scrollIntoViewIfNeeded();
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
  await top.click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test.describe('smooth scrolling', () => {
  const scrollBehavior = (page: Page) =>
    page.evaluate(
      () => getComputedStyle(document.documentElement).scrollBehavior,
    );

  test('is on by default', async ({ page }) => {
    expect(await scrollBehavior(page)).toBe('smooth');
  });

  // The motion mode is decided before paint, so the OS setting must be in
  // place when the page loads.
  test('is off when the OS asks for reduced motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    expect(await scrollBehavior(page)).toBe('auto');
  });

  test('follows the OS setting when JavaScript is disabled', async ({
    browser,
  }) => {
    for (const reducedMotion of ['no-preference', 'reduce'] as const) {
      const context = await browser.newContext({
        javaScriptEnabled: false,
        reducedMotion,
      });
      const page = await context.newPage();
      await page.goto('/');

      await expect(page.locator('html')).not.toHaveAttribute('data-motion');
      expect(await scrollBehavior(page)).toBe(
        reducedMotion === 'reduce' ? 'auto' : 'smooth',
      );
      await context.close();
    }
  });
});
