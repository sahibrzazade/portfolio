import { expect, test, type Page } from '@playwright/test';

import { experience } from '../src/content/experience';
import { sections, ui } from '../src/content/site';
import { skills } from '../src/content/skills';
import { tech } from '../src/content/tech';
import { formatDateRange } from '../src/lib/format-date';

const region = (page: Page, title: string) =>
  page.getByRole('region', { name: title });

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('experience lists every entry newest first with formatted dates', async ({
  page,
}) => {
  const entries = region(page, sections.experience.title).getByRole('listitem');

  await expect(entries).toHaveCount(experience.length);
  await expect(entries.getByRole('heading', { level: 3 })).toHaveText(
    experience.map((entry) => entry.role),
  );

  for (const [i, entry] of experience.entries()) {
    const item = entries.nth(i);
    await expect(item).toContainText(entry.company);
    await expect(item).toContainText(
      formatDateRange(entry.start, entry.end, ui.experience.present),
    );
  }
});

test('skills render each group with labelled techs', async ({ page }) => {
  const section = region(page, sections.skills.title);

  for (const group of skills) {
    await expect(
      section.getByRole('heading', { level: 3, name: group.title }),
    ).toBeVisible();

    const list = section.getByRole('list', { name: group.title });
    await expect(list.getByRole('listitem')).toHaveText(
      group.items.map((id) => tech[id].label),
    );
  }
});

test('skill logos are decorative because the name is visible', async ({
  page,
}) => {
  const section = region(page, sections.skills.title);

  await expect(section.getByRole('img')).toHaveCount(0);
  await expect(section.locator('[tabindex]')).toHaveCount(0);
});
