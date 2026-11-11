import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

import { nav } from '../src/content/site';
import { THEME_STORAGE_KEY } from '../src/lib/preferences-script';

/** Scrolls every section into view so scroll reveals finish before the scan. */
async function revealAll(page: Page) {
  for (const { id } of nav) {
    await page.locator(`#${id}`).scrollIntoViewIfNeeded();
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(800);
}

for (const theme of ['dark', 'light'] as const) {
  test(`no serious or critical axe violations in the ${theme} theme`, async ({
    browser,
  }) => {
    // Reduced motion keeps transforms out of the colour-contrast sampling.
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.addInitScript(
      ([key, value]) => localStorage.setItem(key, value),
      [THEME_STORAGE_KEY, theme],
    );
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    await revealAll(page);

    const { violations } = await new AxeBuilder({ page }).analyze();
    const blocking = violations
      .filter((v) => v.impact === 'serious' || v.impact === 'critical')
      .map((v) => ({
        id: v.id,
        impact: v.impact,
        targets: v.nodes.map((n) => n.target.join(' ')),
      }));

    expect(blocking).toEqual([]);
    await context.close();
  });
}

test('every keyboard tab stop shows a visible focus ring', async ({ page }) => {
  await page.goto('/');
  const seen = new Set<string>();
  const missing: string[] = [];

  for (let i = 0; i < 100; i++) {
    await page.keyboard.press('Tab');
    const stop = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      if (!el || el === document.body) return null;
      const style = getComputedStyle(el);
      const ring =
        (style.outlineStyle !== 'none' && parseFloat(style.outlineWidth) > 0) ||
        style.boxShadow !== 'none';
      const label =
        el.getAttribute('aria-label') ??
        el.textContent?.trim().slice(0, 40) ??
        el.tagName;
      return { key: `${el.tagName}:${label}:${el.getAttribute('href')}`, ring };
    });
    if (!stop || seen.has(stop.key)) break;
    seen.add(stop.key);
    if (!stop.ring) missing.push(stop.key);
  }

  expect(seen.size).toBeGreaterThan(5);
  expect(missing).toEqual([]);
});
