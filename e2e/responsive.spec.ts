import { expect, test } from '@playwright/test';

import { nav } from '../src/content/site';

const WIDTHS = [320, 375, 768, 1024, 1440, 1920];

// Viewport size is set per test, so the mobile project would only repeat it.
test.skip(
  ({ isMobile }) => isMobile,
  'covered by explicit viewport widths on desktop',
);

for (const width of WIDTHS) {
  test(`no horizontal scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    for (const { id } of nav) {
      await page.locator(`#${id}`).scrollIntoViewIfNeeded();
    }

    const overflow = await page.evaluate(() => {
      const root = document.documentElement;
      // Content inside its own horizontal scroller (the mobile nav row) may
      // extend past the viewport by design; only page-level overflow counts.
      const inScroller = (el: Element) => {
        for (let p = el.parentElement; p && p !== root; p = p.parentElement) {
          const { overflowX } = getComputedStyle(p);
          if (overflowX === 'auto' || overflowX === 'scroll') return true;
        }
        return false;
      };
      const offenders = [...document.querySelectorAll('body *')]
        .filter((el) => el.getBoundingClientRect().right > root.clientWidth + 1)
        .filter((el) => !inScroller(el))
        .map((el) =>
          `${el.tagName.toLowerCase()}.${el.className}`.slice(0, 80),
        );
      return {
        scrollWidth: root.scrollWidth,
        clientWidth: root.clientWidth,
        offenders: offenders.slice(0, 5),
      };
    });

    expect(overflow.offenders).toEqual([]);
    expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.clientWidth);
  });
}
