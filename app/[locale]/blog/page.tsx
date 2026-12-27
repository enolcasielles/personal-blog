import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import PageHeader from 'app/components/page-header';
import PostList from 'app/components/post-list';
import { getBlogPosts } from 'app/db/blog';
import { pageMetadata } from 'app/lib/site';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return pageMetadata({ locale, path: '/blog', title: t('blogTitle'), description: t('blogDescription') });
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('BlogPage');

  return (
    <div className="container-page">
      <PageHeader title={t('title')} lead={t('description')} />
      <PostList posts={getBlogPosts({ locale })} headingLevel="h2" />
    </div>
  );
}
