import type { MetadataRoute } from 'next';
import { projects } from 'app/data/projects';
import { getBlogPosts } from 'app/db/blog';
import { languageAlternates, localizedUrl } from 'app/lib/site';
import { locales, routing } from 'i18n/routing';

// Las páginas de /services no se incluyen a propósito: siguen publicadas para
// el programa Kit Digital, pero no forman parte de la web pública.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; lastModified?: string }[] = [
    ...['', '/how-i-work', '/projects', '/blog', '/about'].map((path) => ({ path })),
    ...projects[routing.defaultLocale].map((project) => ({ path: `/projects/${project.id}` })),
    ...getBlogPosts({ locale: routing.defaultLocale }).map((post) => ({
      path: `/blog/${post.slug}`,
      lastModified: post.metadata.publishedAt,
    })),
  ];

  return pages.flatMap(({ path, lastModified }) =>
    locales.map((locale) => ({
      url: localizedUrl(locale, path),
      lastModified,
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
