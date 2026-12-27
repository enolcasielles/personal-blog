import { getTranslations } from 'next-intl/server';
import { ogSize, renderOgImage } from 'app/lib/og-image';
import { locales } from 'i18n/routing';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'Enol Casielles';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'HomePage' });
  return renderOgImage(t('title'));
}
