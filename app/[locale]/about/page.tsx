import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Contact from 'app/components/contact';
import ExperienceTimeline from 'app/components/experience-timeline';
import PageHeader from 'app/components/page-header';
import { certifications } from 'app/data/certifications';
import { experiences } from 'app/data/experience';
import { pageMetadata } from 'app/lib/site';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return pageMetadata({ locale, path: '/about', title: t('aboutTitle'), description: t('aboutDescription') });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('AboutPage');

  return (
    <>
      <div className="container-page">
        <PageHeader title={t('title')} />

        <div className="max-w-2xl space-y-5 text-xl leading-relaxed">
          <p>{t('lead1')}</p>
          <p>{t('lead2')}</p>
        </div>

        <section className="pt-20 sm:pt-28">
          <h2 className="heading-2 mb-10">{t('experienceTitle')}</h2>
          <ExperienceTimeline experiences={experiences[locale]} />
        </section>

        <section className="pt-20 sm:pt-28">
          <h2 className="heading-2">{t('educationTitle')}</h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{t('educationText')}</p>
          <ul className="mt-8 grid gap-x-12 gap-y-5 md:grid-cols-2">
            {certifications.map(({ name, date, issuer, url }) => (
              <li key={name}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium decoration-accent decoration-2 underline-offset-4 hover:underline"
                >
                  {name}
                </a>
                <p className="mt-0.5 text-sm text-muted">
                  {issuer}, {date}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <Contact />
    </>
  );
}
