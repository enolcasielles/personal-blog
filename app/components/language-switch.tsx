'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Link, usePathname } from 'i18n/navigation';
import { locales } from 'i18n/routing';

const names: Record<string, string> = { es: 'Español', en: 'English' };

export default function LanguageSwitch() {
  const t = useTranslations('Navbar');
  const current = useLocale();
  const pathname = usePathname();

  return (
    <div role="group" aria-label={t('language')} className="flex text-sm">
      {locales.map((locale) => (
        <Link
          key={locale}
          href={pathname}
          locale={locale}
          hrefLang={locale}
          lang={locale}
          aria-label={names[locale]}
          aria-current={locale === current ? 'true' : undefined}
          className={`px-1.5 py-2 uppercase transition-colors ${
            locale === current ? 'font-medium text-ink' : 'text-muted hover:text-ink'
          }`}
        >
          {locale}
        </Link>
      ))}
    </div>
  );
}
