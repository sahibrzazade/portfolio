import { describe, expect, it } from 'vitest';

import { experience } from '@/content/experience';
import { profile } from '@/content/profile';
import { projects } from '@/content/projects';
import { site } from '@/content/site';
import { skills } from '@/content/skills';
import { tech, type TechId } from '@/content/tech';

const content = { site, profile, projects, experience, skills, tech };

/** Collects every string in a value, keyed by its path. */
function collectStrings(value: unknown, path = ''): [string, string][] {
  if (typeof value === 'string') return [[path, value]];
  if (Array.isArray(value)) {
    return value.flatMap((item, i) => collectStrings(item, `${path}[${i}]`));
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, item]) =>
      collectStrings(item, path ? `${path}.${key}` : key),
    );
  }
  return [];
}

function isHttpUrl(value: string): boolean {
  try {
    const { protocol } = new URL(value);
    return protocol === 'http:' || protocol === 'https:';
  } catch {
    return false;
  }
}

const urls = [
  site.url,
  ...profile.socials.map((social) => social.href),
  ...projects.flatMap((project) =>
    [project.links.demo, project.links.repo].filter(
      (url): url is string => url !== undefined,
    ),
  ),
];

const usedTechIds: string[] = [
  ...projects.flatMap((project) => project.stack),
  ...skills.flatMap((group) => group.items),
];

describe('content', () => {
  it('has no empty or whitespace-only strings', () => {
    const empty = collectStrings(content)
      .filter(([, value]) => value.trim() === '')
      .map(([path]) => path);
    expect(empty).toEqual([]);
  });

  it('has unique project slugs', () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('uses kebab-case project slugs', () => {
    for (const { slug } of projects) {
      expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }
  });

  it('gives every project at least one link', () => {
    for (const { slug, links } of projects) {
      expect(links.demo ?? links.repo, slug).toBeDefined();
    }
  });

  it('uses valid http(s) URLs', () => {
    expect(urls.filter((url) => !isHttpUrl(url))).toEqual([]);
  });

  it('uses root-relative public paths', () => {
    const paths = [
      ...(profile.cvPath === null ? [] : [profile.cvPath]),
      ...projects.flatMap((project) => project.image ?? []),
    ];
    for (const path of paths) {
      expect(path).toMatch(/^\/[^/]/);
    }
  });

  it('has a plausible contact email', () => {
    expect(profile.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  });

  it('only references tech ids that exist in the registry', () => {
    const unknown = usedTechIds.filter((id) => !Object.hasOwn(tech, id));
    expect(unknown).toEqual([]);
  });

  it('does not repeat a tech within a project stack or skill group', () => {
    for (const list of [
      ...projects.map((project) => project.stack),
      ...skills.map((group) => group.items),
    ]) {
      expect(new Set(list).size).toBe(list.length);
    }
  });

  it('uses valid year-month dates with start before end', () => {
    const yearMonth = /^\d{4}-(0[1-9]|1[0-2])$/;
    for (const { company, start, end } of experience) {
      expect(start, company).toMatch(yearMonth);
      if (end !== undefined) {
        expect(end, company).toMatch(yearMonth);
        expect(start <= end, company).toBe(true);
      }
    }
  });

  it('lists experience newest first', () => {
    const starts = experience.map((entry) => entry.start);
    expect(starts).toEqual([...starts].sort().reverse());
  });

  it('rejects unknown tech ids at the type level', () => {
    // @ts-expect-error: 'cobol' is not a registered TechId
    const invalid: TechId = 'cobol';
    expect(Object.hasOwn(tech, invalid)).toBe(false);
  });
});
