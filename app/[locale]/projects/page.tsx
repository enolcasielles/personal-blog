import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Contact from 'app/components/contact';
import PageHeader from 'app/components/page-header';
import ProjectCard from 'app/components/project-card';
import { getProjects } from 'app/data/projects';
import { pageMetadata } from 'app/lib/site';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Metadata' });
  return pageMetadata({ locale, path: '/projects', title: t('projectsTitle'), description: t('projectsDescription') });
}

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('ProjectsPage');

  return (
    <>
      <div className="container-page space-y-20 sm:space-y-28">
        <div>
          <PageHeader title={t('title')} lead={t('description')} />
          <h2 className="heading-2 mb-10">{t('clients')}</h2>
          <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
            {getProjects(locale, 'client').map((project) => (
              <ProjectCard key={project.id} project={project} cover />
            ))}
          </div>
        </div>

        <section>
          <h2 className="heading-2 mb-10">{t('startups')}</h2>
          <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
            {getProjects(locale, 'personal').map((project) => (
              <ProjectCard key={project.id} project={project} cover />
            ))}
          </div>
        </section>

        <section>
          <h2 className="heading-2">{t('experiments')}</h2>
          <p className="mt-3 text-lg text-muted">{t('experimentsDescription')}</p>
          <div className="mt-6 grid gap-x-8 gap-y-4 md:grid-cols-2">
            {getProjects(locale, 'experiment').map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      </div>

      <Contact />
    </>
  );
}
