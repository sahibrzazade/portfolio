import { expect, test } from '@playwright/test';

test('self-hosted fonts load for body and mono text', async ({ page }) => {
  const externalFontRequests: string[] = [];
  page.on('request', (request) => {
    if (/fonts\.(googleapis|gstatic)\.com/.test(request.url())) {
      externalFontRequests.push(request.url());
    }
  });

  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);

  const bodyFont = await page
    .locator('body')
    .evaluate((el) => getComputedStyle(el).fontFamily);
  const monoFont = await page
    .locator('.font-mono')
    .first()
    .evaluate((el) => getComputedStyle(el).fontFamily);

  expect(bodyFont).toContain('Inter');
  expect(monoFont).toContain('JetBrains Mono');

  const loadedFamilies = await page.evaluate(() =>
    [...document.fonts]
      .filter((face) => face.status === 'loaded')
      .map((face) => face.family),
  );
  expect(loadedFamilies.join(',')).toContain('JetBrains Mono');
  expect(externalFontRequests).toEqual([]);
});
