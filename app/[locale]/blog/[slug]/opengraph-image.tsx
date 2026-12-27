import { getBlogPosts } from 'app/db/blog';
import { ogSize, renderOgImage } from 'app/lib/og-image';
import { locales } from 'i18n/routing';

export const size = ogSize;
export const contentType = 'image/png';
export const alt = 'Enol Casielles';

export function generateStaticParams() {
  return locales.flatMap((locale) => getBlogPosts({ locale }).map(({ slug }) => ({ locale, slug })));
}

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const post = getBlogPosts({ locale }).find((post) => post.slug === slug);
  return renderOgImage(post?.metadata.title ?? 'Enol Casielles');
}
