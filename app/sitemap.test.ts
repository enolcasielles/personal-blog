import { expect, it } from 'vitest';
import sitemap from 'app/sitemap';

it('lists each localized URL once and leaves out the hidden Kit Digital pages', () => {
  const urls = sitemap().map((entry) => entry.url);
  expect(new Set(urls).size).toBe(urls.length);
  for (const url of urls) {
    expect(url).toMatch(/^https:\/\/www\.enolcasielles\.com\/(es|en)(\/|$)/);
    expect(url).not.toContain('/services');
  }
});
