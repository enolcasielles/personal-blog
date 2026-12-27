import type { Metadata } from 'next';
import { locales, routing } from 'i18n/routing';

export const siteUrl = 'https://www.enolcasielles.com';
export const contactEmail = 'enolcasielles@gmail.com';

export function localizedUrl(locale: string, path = '') {
  return `${siteUrl}/${locale}${path}`;
}

// Todas las páginas existen en los dos idiomas con el mismo slug, así que las
// alternativas se derivan de la ruta.
export function languageAlternates(path = '') {
  return {
    ...Object.fromEntries(locales.map((locale) => [locale, localizedUrl(locale, path)])),
    'x-default': localizedUrl(routing.defaultLocale, path),
  };
}

export function pageMetadata({
  locale,
  path = '',
  title,
  description,
  publishedTime,
}: {
  locale: string;
  path?: string;
  title: string;
  description: string;
  publishedTime?: string;
}): Metadata {
  const url = localizedUrl(locale, path);
  const openGraph = {
    title,
    description,
    url,
    siteName: 'Enol Casielles',
    locale: locale === 'es' ? 'es_ES' : 'en_US',
  };

  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: publishedTime
      ? { ...openGraph, type: 'article', publishedTime }
      : { ...openGraph, type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  };
}

// Las fechas del frontmatter son días sin hora: se fijan en UTC para que no
// cambien de día según dónde se genere la página.
export function formatDate(date: string, locale: string) {
  return new Date(date).toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
