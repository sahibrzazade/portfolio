import { expect, test, type Page } from '@playwright/test';

import { profile } from '../src/content/profile';
import { MAIN_CONTENT_ID, nav, sections, ui } from '../src/content/site';

/**
 * Pads the page so every section can scroll to the very top; otherwise a short
 * page (or the last section) never reaches the header and the check is moot.
 */
async function padPageBottom(page: Page) {
  await page.addInitScript(() => {
    document.addEventListener('DOMContentLoaded', () => {
      const style = document.createElement('style');
      style.textContent = 'body { padding-bottom: 200vh; }';
      document.head.append(style);
    });
  });
}

/**
 * Distance between the header's bottom edge and the anchored section's top.
 * Negative means the sticky header covers the start of the section.
 */
async function sectionClearance(page: Page, id: string) {
  const header = await page.getByRole('banner').boundingBox();
  const section = await page.locator(`#${id}`).boundingBox();
  if (!header || !section) throw new Error(`Missing header or #${id}`);
  return section.y - (header.y + header.height);
}

test('page exposes semantic landmarks', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('banner')).toBeVisible();
  await expect(
    page.getByRole('navigation', { name: ui.navLabel }),
  ).toBeVisible();
  await expect(page.getByRole('main')).toBeVisible();
  for (const item of nav) {
    await expect(page.getByRole('region', { name: item.title })).toBeVisible();
  }
});

test('hero shows name, title and the projects CTA', async ({ page }) => {
  await page.goto('/');
  // The hero section is labelled by its h1 (the owner's name).
  const hero = page.getByRole('region', { name: profile.name });

  await expect(
    hero.getByRole('heading', { level: 1, name: profile.name }),
  ).toBeVisible();
  await expect(hero.getByText(profile.title, { exact: true })).toBeVisible();
  await expect(
    hero.getByRole('link', { name: ui.hero.projectsCta }),
  ).toHaveAttribute('href', `#${sections.projects.id}`);
});

test('CV link renders only when a CV path is set', async ({ page }) => {
  await page.goto('/');
  const cv = page.getByRole('link', { name: ui.hero.cvCta });

  if (profile.cvPath === null) {
    await expect(cv).toHaveCount(0);
  } else {
    await expect(cv).toHaveAttribute('href', profile.cvPath);
  }
});

/** Waits until the section has scrolled up to the header, then checks it is not covered. */
async function expectSectionJustBelowHeader(page: Page, id: string) {
  await expect.poll(() => sectionClearance(page, id)).toBeLessThan(32);
  expect(await sectionClearance(page, id)).toBeGreaterThanOrEqual(0);
}

test.describe('anchors', () => {
  test.beforeEach(({ page }) => padPageBottom(page));

  for (const item of nav) {
    test(`nav link scrolls to #${item.id} below the sticky header`, async ({
      page,
    }) => {
      await page.goto('/');
      await page
        .getByRole('navigation', { name: ui.navLabel })
        .getByRole('link', { name: item.title })
        .click();

      await expect(page).toHaveURL(new RegExp(`#${item.id}$`));
      await expectSectionJustBelowHeader(page, item.id);
    });

    test(`deep link /#${item.id} lands below the sticky header`, async ({
      page,
    }) => {
      await page.goto(`/#${item.id}`);

      await expectSectionJustBelowHeader(page, item.id);
    });
  }
});

// The header wraps to two rows below `lg`; tablet widths sit right at that edge.
for (const width of [768, 1024]) {
  test.describe(`anchors at ${width}px`, () => {
    test.skip(({ isMobile }) => isMobile, 'desktop project covers widths');
    test.use({ viewport: { width, height: 900 } });
    test.beforeEach(({ page }) => padPageBottom(page));

    for (const item of nav) {
      test(`deep link /#${item.id} lands below the sticky header`, async ({
        page,
      }) => {
        await page.goto(`/#${item.id}`);

        await expectSectionJustBelowHeader(page, item.id);
      });
    }
  });
}

test('skip link is the first tab stop and moves focus to the content', async ({
  page,
}) => {
  await page.goto('/');
  const skip = page.getByRole('link', { name: ui.skipLink });
  await expect(skip).not.toBeInViewport();

  await page.keyboard.press('Tab');
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  const box = await skip.boundingBox();
  expect(box!.width).toBeGreaterThan(1);

  await page.keyboard.press('Enter');
  await expect(page.locator(`#${MAIN_CONTENT_ID}`)).toBeFocused();
  await expect(skip).not.toBeInViewport();

  // The next tab stop is inside the content, not back in the header.
  await page.keyboard.press('Tab');
  const inMain = await page.evaluate(
    (id) => !!document.activeElement?.closest(`#${id}`),
    MAIN_CONTENT_ID,
  );
  expect(inMain).toBe(true);
});
