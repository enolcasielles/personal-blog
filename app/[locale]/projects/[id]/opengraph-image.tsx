import { projects } from 'app/data/projects';
import { ogSize, renderOgImage } from 'app/lib/og-image';
import { locales } from 'i18n/routing';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'Enol Casielles';

export function generateStaticParams() {
  return locales.flatMap((locale) => projects[locale].map(({ id }) => ({ locale, id })));
}

export default async function Image({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  const project = projects[locale]?.find((project) => project.id === id);
  return renderOgImage(project ? `${project.title}. ${project.summary}` : 'Enol Casielles');
}
