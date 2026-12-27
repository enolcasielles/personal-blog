import { describe, expect, it } from 'vitest';
import { getBlogPosts } from 'app/db/blog';
import { locales } from 'i18n/routing';

describe('getBlogPosts', () => {
  it('reads posts for every configured locale', () => {
    for (const locale of locales) {
      expect(getBlogPosts({ locale }).length).toBeGreaterThan(0);
    }
  });

  it('gives every post the frontmatter the blog pages read', () => {
    for (const locale of locales) {
      for (const post of getBlogPosts({ locale })) {
        expect(post.metadata.title, `${locale}/${post.slug} title`).toBeTruthy();
        expect(post.metadata.summary, `${locale}/${post.slug} summary`).toBeTruthy();
        // A YAML block scalar read by a naive parser leaves just its marker.
        expect(post.metadata.summary, `${locale}/${post.slug} summary`).not.toMatch(/^[>|][+-]?$/);
        // The blog index sorts on this, so an unparseable date silently
        // scrambles the ordering rather than throwing.
        expect(
          new Date(post.metadata.publishedAt).toString(),
          `${locale}/${post.slug} publishedAt`,
        ).not.toBe('Invalid Date');
      }
    }
  });

  it('keeps the same slugs across locales, so no language 404s', () => {
    const slugsByLocale = locales.map((locale) => ({
      locale,
      slugs: getBlogPosts({ locale })
        .map((post) => post.slug)
        .sort(),
    }));

    const [first, ...rest] = slugsByLocale;
    for (const other of rest) {
      expect(other.slugs, `${other.locale} vs ${first.locale}`).toEqual(first.slugs);
    }
  });
});
