import { expect, test } from '@playwright/test';

test('self-hosted fonts load for body and mono text', async ({ page }) => {
  const externalFontRequests: string[] = [];
  const selfHostedFontResponses: number[] = [];

  page.on('request', (request) => {
    if (/fonts\.(googleapis|gstatic)\.com/.test(request.url())) {
      externalFontRequests.push(request.url());
    }
  });
  page.on('response', (response) => {
    if (/\/_next\/static\/media\/.+\.woff2$/.test(response.url())) {
      selfHostedFontResponses.push(response.status());
    }
  });

  await page.goto('/', { waitUntil: 'networkidle' });

  await expect(page.locator('body')).toHaveCSS('font-family', /Inter/);
  await expect(page.locator('.font-mono').first()).toHaveCSS(
    'font-family',
    /JetBrains Mono/,
  );

  expect(selfHostedFontResponses.length).toBeGreaterThan(0);
  expect(selfHostedFontResponses.every((status) => status === 200)).toBe(true);
  expect(externalFontRequests).toEqual([]);
});
