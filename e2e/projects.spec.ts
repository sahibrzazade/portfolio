import { expect, test, type Page } from '@playwright/test';

import { MAX_VISIBLE_TECH } from '../src/components/ui/ProjectCard';
import { projects } from '../src/content/projects';
import { sections, ui } from '../src/content/site';
import { tech, type TechEntry } from '../src/content/tech';

const copy = ui.projectCard;

const cards = (page: Page) =>
  page
    .getByRole('region', { name: sections.projects.title })
    .getByRole('article');

const card = (page: Page, title: string) =>
  cards(page).filter({
    has: page.getByRole('heading', { level: 3, name: title }),
  });

/** `#rrggbb` → `rgb(r, g, b)` as reported by getComputedStyle. */
function rgb(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return `rgb(${r}, ${g}, ${b})`;
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('renders one card per project, in content order', async ({ page }) => {
  await expect(cards(page)).toHaveCount(projects.length);
  await expect(cards(page).getByRole('heading', { level: 3 })).toHaveText(
    projects.map((project) => project.title),
  );
});

for (const project of projects) {
  test.describe(project.title, () => {
    const visible = project.stack.slice(0, MAX_VISIBLE_TECH);
    const hidden = project.stack.slice(MAX_VISIBLE_TECH);

    test('shows visible stack icons with accessible names', async ({
      page,
    }) => {
      const stack = card(page, project.title).getByRole('list', {
        name: copy.stackLabel,
      });

      for (const id of visible) {
        const entry: TechEntry = tech[id];
        const item = entry.icon
          ? stack.getByRole('img', { name: entry.label, exact: true })
          : stack.getByText(entry.label, { exact: true });
        await expect(item).toBeVisible();
      }
    });

    test('collapses extra techs into +N', async ({ page }) => {
      const badge = card(page, project.title).getByText(/^\+\d+$/);

      if (hidden.length === 0) {
        await expect(badge).toHaveCount(0);
        return;
      }
      await expect(badge).toHaveText(`+${hidden.length}`);
      await expect(badge).toHaveAccessibleName(
        copy.moreTech(
          hidden.length,
          hidden.map((id) => tech[id].label),
        ),
      );
    });

    test('links open in a new tab safely', async ({ page }) => {
      const expected = [
        [copy.demo, project.links.demo],
        [copy.code, project.links.repo],
      ] as const;

      for (const [label, href] of expected) {
        const link = card(page, project.title).getByRole('link', {
          name: new RegExp(`^${project.title} ${label}`),
        });

        if (!href) {
          await expect(link).toHaveCount(0);
          continue;
        }
        await expect(link).toHaveAttribute('href', href);
        await expect(link).toHaveAttribute('target', '_blank');
        await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      }
    });
  });
}

test('preview area keeps a 16:10 ratio', async ({ page }) => {
  for (const article of await cards(page).all()) {
    const preview = await article.locator('> div').first().boundingBox();
    expect(preview).not.toBeNull();
    expect(preview!.width / preview!.height).toBeCloseTo(16 / 10, 1);
  }
});

test('icon tooltip appears on keyboard focus', async ({ page }) => {
  const icon = cards(page).first().getByRole('img').first();
  const tooltip = icon.locator('[aria-hidden="true"]').last();

  await expect(tooltip).toHaveCSS('opacity', '0');
  await icon.focus();
  await expect(tooltip).toHaveCSS('opacity', '1');
});

test.describe('brand color on card hover', () => {
  // Tailwind's `hover:` only applies on devices with a real hover pointer.
  test.skip(({ isMobile }) => isMobile, 'touch devices have no hover');

  // React's #61DAFB passes 3:1 on the dark card but not on the light one.
  const project = projects.find((p) => p.stack.includes('react'))!;
  const react = tech.react;
  const reactIcon = (page: Page) =>
    card(page, project.title).getByRole('img', {
      name: react.label,
      exact: true,
    });

  /** Theme token value as `rgb(...)`. */
  const token = (page: Page, name: string) =>
    page.evaluate(
      (n) =>
        getComputedStyle(document.documentElement).getPropertyValue(n).trim(),
      name,
    );

  async function hoverIn(page: Page, theme: 'dark' | 'light') {
    await page.addInitScript((t) => localStorage.setItem('theme', t), theme);
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    await expect(reactIcon(page)).toHaveCSS(
      'color',
      rgb(await token(page, '--muted-foreground')),
    );
    await card(page, project.title).hover();
  }

  test('applies the brand color where contrast allows (dark)', async ({
    page,
  }) => {
    await hoverIn(page, 'dark');
    await expect(reactIcon(page)).toHaveCSS('color', rgb(`#${react.icon.hex}`));
  });

  test('falls back to the monochrome foreground where contrast fails (light)', async ({
    page,
  }) => {
    await hoverIn(page, 'light');
    await expect(reactIcon(page)).toHaveCSS(
      'color',
      rgb(await token(page, '--foreground')),
    );
  });
});
