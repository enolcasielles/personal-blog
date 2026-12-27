import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Contact from 'app/components/contact';
import PageHeader from 'app/components/page-header';
import { pageMetadata } from 'app/lib/site';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return pageMetadata({ locale, path: '/how-i-work', title: t('howTitle'), description: t('howDescription') });
}

export default async function HowIWorkPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('HowPage');
  const steps = await getTranslations('Steps');

  return (
    <>
      <div className="container-page">
        <PageHeader title={t('title')} lead={t('lead')} />

        <ol className="divide-y divide-line border-y border-line">
          {[1, 2, 3].map((step) => (
            <li key={step} className="grid gap-5 py-12 lg:grid-cols-[4rem_1fr_20rem] lg:gap-10">
              <span aria-hidden="true" className="font-display text-4xl font-semibold leading-none text-accent">
                {step}
              </span>
              <div>
                <h2 className="heading-2 sm:text-3xl">{steps(`step${step}Title`)}</h2>
                <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{t(`step${step}Text`)}</p>
              </div>
              <div className="self-start rounded-2xl border border-line bg-surface p-6">
                <h3 className="font-medium text-accent">{t('getLabel')}</h3>
                <p className="mt-2 leading-relaxed">{t(`step${step}Get`)}</p>
              </div>
            </li>
          ))}
        </ol>

        <section className="pt-20 sm:pt-28">
          <h2 className="heading-2">{t('safeTitle')}</h2>
          <dl className="mt-10 grid gap-10 md:grid-cols-3 md:gap-12">
            {[1, 2, 3].map((item) => (
              <div key={item}>
                <dt className="heading-3">{t(`safe${item}Title`)}</dt>
                <dd className="mt-2 leading-relaxed text-muted">{t(`safe${item}Text`)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="grid gap-8 pt-20 sm:pt-28 lg:grid-cols-[20rem_1fr] lg:gap-16">
          <h2 className="heading-2">{t('fitTitle')}</h2>
          <ul className="divide-y divide-line border-y border-line text-lg leading-relaxed">
            {[1, 2, 3].map((item) => (
              <li key={item} className="py-5">
                {t(`fit${item}`)}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <Contact />
    </>
  );
}
