import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { CustomMDX } from 'app/components/mdx';
import { getBlogPosts } from 'app/db/blog';
import { formatDate, localizedUrl, pageMetadata } from 'app/lib/site';
import { Link } from 'i18n/navigation';
import { locales } from 'i18n/routing';

type Params = Promise<{ locale: string; slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata | undefined> {
  const { locale, slug } = await params;
  const post = getBlogPosts({ locale }).find((post) => post.slug === slug);
  if (!post) return;

  return pageMetadata({
    locale,
    path: `/blog/${slug}`,
    title: post.metadata.title,
    description: post.metadata.summary,
    publishedTime: post.metadata.publishedAt,
  });
}

export function generateStaticParams() {
  return locales.flatMap((locale) => getBlogPosts({ locale }).map(({ slug }) => ({ locale, slug })));
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('BlogPage');
  const post = getBlogPosts({ locale }).find((post) => post.slug === slug);

  if (!post) {
    notFound();
  }

  const url = localizedUrl(locale, `/blog/${slug}`);

  return (
    <article className="container-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.metadata.title,
            datePublished: post.metadata.publishedAt,
            description: post.metadata.summary,
            image: `${url}/opengraph-image`,
            url,
            inLanguage: locale,
            author: {
              '@type': 'Person',
              name: 'Enol Casielles',
              url: localizedUrl(locale, '/about'),
            },
          }).replace(/</g, '\\u003c'),
        }}
      />
      <div className="mx-auto max-w-[44rem]">
        <header className="border-b border-line pb-10 pt-8 sm:pt-12">
          <Link href="/blog" className="inline-flex items-center gap-2 py-2 text-muted transition-colors hover:text-ink">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t('backToBlog')}
          </Link>
          <h1 className="heading-1 mt-6 sm:text-5xl">{post.metadata.title}</h1>
          <time dateTime={post.metadata.publishedAt} className="mt-5 block text-muted">
            {formatDate(post.metadata.publishedAt, locale)}
          </time>
        </header>
        <div className="prose prose-lg mt-10 max-w-none">
          <CustomMDX source={post.content} />
        </div>
      </div>
    </article>
  );
}
