import type { Metadata } from 'next';
import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Contact from 'app/components/contact';
import LineCover from 'app/components/line-cover';
import PostList from 'app/components/post-list';
import UntangleLine from 'app/components/untangle-line';
import { caseCovers } from 'app/data/project-covers';
import { getBlogPosts } from 'app/db/blog';
import { contactEmail, pageMetadata } from 'app/lib/site';
import { Link } from 'i18n/navigation';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  const metadata = pageMetadata({ locale, title: t('siteTitle'), description: t('siteDescription') });
  return { ...metadata, title: { absolute: t('siteTitle') } };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('HomePage');
  const steps = await getTranslations('Steps');
  const posts = getBlogPosts({ locale }).slice(0, 3);

  return (
    <>
      <section className="container-page grid items-center gap-12 pb-16 pt-10 sm:pt-16 lg:grid-cols-[1fr_340px] lg:gap-16 lg:pb-24">
        <div>
          <h1 className="heading-1 lg:text-[4.25rem]">{t('title')}</h1>
          <p className="lead mt-7 max-w-xl">{t('lead')}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={`mailto:${contactEmail}`} className="button-primary">
              {t('contact')}
            </a>
            <Link href="/how-i-work" className="button-secondary">
              {t('how')}
            </Link>
          </div>
        </div>
        <div className="relative aspect-square w-full max-w-[340px] overflow-hidden rounded-3xl bg-accent-strong lg:aspect-[4/5]">
          <Image
            src="/ec-photo.png"
            alt={t('photoAlt')}
            width={430}
            height={430}
            priority
            fetchPriority="high"
            sizes="(max-width: 1024px) 340px, 425px"
            className="absolute bottom-0 left-1/2 w-full max-w-none -translate-x-1/2 lg:w-[125%]"
          />
        </div>
      </section>

      <section className="container-page pt-12 sm:pt-20">
        <h2 className="heading-1 max-w-4xl sm:text-5xl">{t('casesTitle')}</h2>
        <p className="lead mt-6 max-w-2xl">{t('casesText')}</p>
        <div className="mt-14 space-y-14 sm:mt-20 sm:space-y-20">
          {caseCovers.map((cover, index) => (
            <article key={index} className="grid items-center gap-7 md:grid-cols-2 md:gap-14">
              <LineCover cover={cover} className={`aspect-[9/4] md:aspect-[16/9] ${index % 2 ? 'md:order-last' : ''}`} />
              <div>
                <h3 className="heading-2">{t(`case${index + 1}Title`)}</h3>
                <p className="mt-4 text-lg leading-relaxed text-muted">{t(`case${index + 1}Text`)}</p>
                <p className="mt-4 text-sm font-medium text-accent">{t(`case${index + 1}Where`)}</p>
              </div>
            </article>
          ))}
        </div>
        <Link href="/projects" className="text-link mt-12 inline-block">
          {t('casesLink')}
        </Link>
      </section>

      <section className="container-page grid gap-10 pt-20 sm:pt-28 lg:grid-cols-[20rem_1fr] lg:gap-16">
        <h2 className="heading-2">{t('helpTitle')}</h2>
        <dl className="divide-y divide-line border-y border-line">
          {[1, 2, 3].map((item) => (
            <div key={item} className="grid gap-2 py-7 sm:grid-cols-[13rem_1fr] sm:gap-8">
              <dt className="heading-3">{t(`help${item}Title`)}</dt>
              <dd className="leading-relaxed text-muted">{t(`help${item}Text`)}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-20 border-y border-line bg-surface sm:mt-28">
        <div className="container-page py-16 sm:py-20">
          <h2 className="heading-2">{t('stepsTitle')}</h2>
          <UntangleLine className="mt-6" />
          <ol className="mt-8 grid gap-10 md:grid-cols-3 md:gap-12">
            {[1, 2, 3].map((step) => (
              <li key={step}>
                <h3 className="heading-3">{steps(`step${step}Title`)}</h3>
                <p className="mt-2 leading-relaxed text-muted">{steps(`step${step}Text`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page grid gap-6 pt-20 sm:pt-28 lg:grid-cols-[20rem_1fr] lg:gap-16">
        <h2 className="heading-2">{t('aboutTitle')}</h2>
        <div>
          <p className="max-w-2xl text-xl leading-relaxed">{t('aboutText')}</p>
          <Link href="/about" className="text-link mt-6 inline-block">
            {t('aboutLink')}
          </Link>
        </div>
      </section>

      <section className="container-page pt-20 sm:pt-28">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="heading-2">{t('blogTitle')}</h2>
          <Link href="/blog" className="text-link">
            {t('blogLink')}
          </Link>
        </div>
        <PostList posts={posts} headingLevel="h3" />
      </section>

      <Contact />
    </>
  );
}
