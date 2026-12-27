import { useTranslations } from 'next-intl';
import { contactEmail } from 'app/lib/site';

export default function Contact() {
  const t = useTranslations('Contact');

  return (
    <section id="contact" className="container-page mt-24 sm:mt-32">
      <div className="rounded-3xl bg-accent-strong px-6 py-12 text-[#f4f6f3] sm:px-14 sm:py-16">
        <h2 className="heading-2 max-w-2xl">{t('title')}</h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#d3e6df]">{t('text')}</p>
        <a
          href={`mailto:${contactEmail}`}
          className="mt-8 inline-block break-all font-display text-xl font-semibold underline decoration-[#a9d3c5] decoration-2 underline-offset-8 transition-colors hover:decoration-white focus-visible:outline-white sm:text-3xl"
        >
          {contactEmail}
        </a>
      </div>
    </section>
  );
}
