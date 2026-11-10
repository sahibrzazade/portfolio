import { expect, test, type Page } from '@playwright/test';

import { nav, ui } from '../src/content/site';

const toggle = (page: Page) =>
  page.getByRole('button', { name: ui.motionToggle });
const command = (page: Page) => page.locator('[data-hero-command]');
const cursor = (page: Page) => page.locator('[data-hero-cursor]');

/** Every element the hero and scroll reveals animate. */
const REVEAL_TARGETS =
  '[data-hero-command], [data-hero-reveal], [data-reveal-item], main section';

/**
 * Records, from before any page script runs, every inline `transform` an
 * animation writes and every text length the hero command passes through.
 */
const recordMotion = (page: Page) =>
  page.addInitScript(() => {
    const w = window as unknown as {
      __transforms: string[];
      __commandLengths: number[];
    };
    w.__transforms = [];
    w.__commandLengths = [];
    new MutationObserver((records) => {
      for (const record of records) {
        const el =
          record.target instanceof Element
            ? record.target
            : record.target.parentElement;
        if (!el) continue;
        if (record.type === 'attributes') {
          const value = (el as HTMLElement).style.transform;
          if (value && !/^(none|translate\(0px, 0px\))$/.test(value))
            w.__transforms.push(value);
        }
        const typed = el.closest('[data-hero-command]');
        if (typed) w.__commandLengths.push(typed.textContent?.length ?? 0);
      }
    }).observe(document, {
      attributes: true,
      attributeFilter: ['style'],
      characterData: true,
      childList: true,
      subtree: true,
    });
  });

const recorded = (page: Page) =>
  page.evaluate(() => {
    const w = window as unknown as {
      __transforms: string[];
      __commandLengths: number[];
    };
    return { transforms: w.__transforms, lengths: w.__commandLengths };
  });

/** Scrolls through every section so each scroll reveal fires. */
const scrollThrough = async (page: Page) => {
  for (const { id } of nav) {
    await page.locator(`#${id}`).scrollIntoViewIfNeeded();
    await page.waitForTimeout(100);
  }
  await page.waitForTimeout(500);
};

/** Opacity of every reveal target, once animations have settled. */
const opacities = (page: Page) =>
  page
    .locator(REVEAL_TARGETS)
    .evaluateAll((els) => els.map((el) => getComputedStyle(el).opacity));

test('reduced mode never moves a reveal target and ends fully visible', async ({
  browser,
}) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await recordMotion(page);
  await page.goto('/');
  await scrollThrough(page);

  expect((await recorded(page)).transforms).toEqual([]);
  expect(new Set(await opacities(page))).toEqual(new Set(['1']));
  await context.close();
});

test('full mode reveals with movement and ends fully visible', async ({
  page,
}) => {
  await recordMotion(page);
  await page.goto('/');
  await scrollThrough(page);

  expect((await recorded(page)).transforms.length).toBeGreaterThan(0);
  expect(new Set(await opacities(page))).toEqual(new Set(['1']));
});

test('without JavaScript every section is visible', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/');

  await expect(page.locator('html')).not.toHaveAttribute('data-motion', /.*/);
  await expect(command(page)).toHaveText(ui.hero.command);
  expect(new Set(await opacities(page))).toEqual(new Set(['1']));
  for (const { id } of nav) await expect(page.locator(`#${id}`)).toBeVisible();
  await context.close();
});

test('hero types the command and shows the cursor only in full mode', async ({
  page,
}) => {
  await recordMotion(page);
  await page.goto('/');

  await expect(command(page)).toHaveText(ui.hero.command);
  await expect(cursor(page)).toBeVisible();
  const { lengths } = await recorded(page);
  expect(lengths.some((n) => n > 0 && n < ui.hero.command.length)).toBe(true);
});

test('reduced mode shows the final command at once, without a cursor', async ({
  browser,
}) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await recordMotion(page);
  await page.goto('/');

  await expect(command(page)).toHaveText(ui.hero.command);
  await expect(cursor(page)).toBeHidden();
  const { lengths } = await recorded(page);
  expect(lengths.filter((n) => n !== ui.hero.command.length)).toEqual([]);
  await context.close();
});

test('switching mode rebuilds the animations', async ({ page }) => {
  await page.goto('/');
  await expect(command(page)).toHaveText(ui.hero.command);
  await expect(cursor(page)).toBeVisible();

  await toggle(page).click();
  await expect(cursor(page)).toBeHidden();
  await expect(command(page)).toHaveText(ui.hero.command);
  await scrollThrough(page);
  expect(new Set(await opacities(page))).toEqual(new Set(['1']));
  const moved = await page
    .locator(REVEAL_TARGETS)
    .evaluateAll(
      (els) =>
        els.filter((el) => getComputedStyle(el).transform !== 'none').length,
    );
  expect(moved).toBe(0);

  await page.evaluate(() => window.scrollTo(0, 0));
  await toggle(page).click();
  await expect(cursor(page)).toBeVisible();
  await expect(command(page)).toHaveText(ui.hero.command);
});
