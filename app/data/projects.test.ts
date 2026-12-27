import { describe, expect, it } from 'vitest';
import { projectCovers } from 'app/data/project-covers';
import { projects } from 'app/data/projects';
import { getBlogPosts } from 'app/db/blog';
import { locales } from 'i18n/routing';

describe('projects', () => {
  it('has complete copy for every project in every locale', () => {
    for (const locale of locales) {
      for (const project of projects[locale]) {
        const where = `${locale}/${project.id}`;
        expect(project.title, where).toBeTruthy();
        expect(project.summary, where).toBeTruthy();
        expect(project.role, where).toBeTruthy();
        expect(project.situation, where).toBeTruthy();
        expect(project.work?.length, where).toBeGreaterThan(0);
      }
    }
  });

  it('describes the same work and outcome in every locale', () => {
    const shape = (locale: string) =>
      projects[locale].map((p) => [p.id, p.work.length, Boolean(p.outcome)]);
    for (const locale of locales) expect(shape(locale)).toEqual(shape(locales[0]));
  });

  it('only points to articles that exist', () => {
    const slugs = getBlogPosts({ locale: locales[0] }).map((post) => `/blog/${post.slug}`);
    for (const project of projects[locales[0]]) {
      if (project.blogUrl) expect(slugs).toContain(project.blogUrl);
    }
  });

  it('has a cover for every client project and product', () => {
    const covered = projects[locales[0]].filter((p) => p.type !== 'experiment').map((p) => p.id);
    expect(Object.keys(projectCovers).sort()).toEqual(covered.sort());
  });
});
