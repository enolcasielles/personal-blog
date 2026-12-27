import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Contact from 'app/components/contact';
import { projects } from 'app/data/projects';
import { pageMetadata } from 'app/lib/site';
import { Link } from 'i18n/navigation';
import { routing } from 'i18n/routing';

type Params = Promise<{ id: string; locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata | undefined> {
  const { id, locale } = await params;
  const project = projects[locale]?.find((project) => project.id === id);
  if (!project) return;

  return pageMetadata({
    locale,
    path: `/projects/${id}`,
    title: project.title,
    description: project.summary,
  });
}

export function generateStaticParams() {
  return projects[routing.defaultLocale].map(({ id }) => ({ id }));
}

export default async function ProjectPage({ params }: { params: Params }) {
  const { id, locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('ProjectDetail');
  const project = projects[locale]?.find((project) => project.id === id);

  if (!project) {
    notFound();
  }

  return (
    <>
      <article className="container-page">
        <header className="pb-12 pt-8 sm:pt-12">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 py-2 text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t('backToProjects')}
          </Link>
          <h1 className="heading-1 mt-6 max-w-4xl">{project.title}</h1>
          <p className="lead mt-5 max-w-2xl">{project.summary}</p>
        </header>

        {project.images[0] && (
          <Image
            src={project.images[0]}
            alt={t('coverAlt', { title: project.title })}
            width={1800}
            height={800}
            priority
            sizes="(max-width: 1152px) 100vw, 1088px"
            className="mb-14 aspect-[9/4] w-full rounded-3xl border border-line object-cover"
          />
        )}

        <div className="grid gap-14 lg:grid-cols-[1fr_18rem] lg:gap-20">
          <div className="max-w-2xl space-y-12 text-lg leading-relaxed">
            <section>
              <h2 className="heading-2 sm:text-3xl">{t('situation')}</h2>
              <p className="mt-4">{project.situation}</p>
            </section>
            <section>
              <h2 className="heading-2 sm:text-3xl">{t('work')}</h2>
              <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-accent">
                {project.work.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            {project.outcome && (
              <section>
                <h2 className="heading-2 sm:text-3xl">{t('outcome')}</h2>
                <p className="mt-4">{project.outcome}</p>
              </section>
            )}
          </div>

          <aside className="space-y-8 self-start border-t border-line pt-8 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <h2 className="text-sm text-muted">{t('role')}</h2>
              <p className="mt-1 font-medium">{project.role}</p>
            </div>
            <div>
              <h2 className="text-sm text-muted">{t('technologies')}</h2>
              <p className="mt-1 leading-relaxed">{project.technologies.join(', ')}</p>
            </div>
            {(project.websiteUrl || project.repoUrl || project.blogUrl) && (
              <ul className="space-y-3">
                {project.websiteUrl && (
                  <li>
                    <a href={project.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                      {t('viewWebsite')}
                    </a>
                  </li>
                )}
                {project.blogUrl && (
                  <li>
                    <Link href={project.blogUrl} className="text-link">
                      {t('readMore')}
                    </Link>
                  </li>
                )}
                {project.repoUrl && (
                  <li>
                    <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="text-link">
                      {t('viewCode')}
                    </a>
                  </li>
                )}
              </ul>
            )}
          </aside>
        </div>
      </article>

      <Contact />
    </>
  );
}
