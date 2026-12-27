import { useTranslations } from 'next-intl';
import { contactEmail } from 'app/lib/site';

const profiles = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/enolcasielles/' },
  { name: 'GitHub', href: 'https://github.com/enolcasielles' },
  { name: 'X', href: 'https://x.com/enolcasielles' },
];

export default function Footer() {
  const t = useTranslations('Footer');

  return (
    <footer className="container-page flex flex-col gap-4 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>Enol Casielles</p>
      <ul className="flex gap-6">
        <li>
          <a href={`mailto:${contactEmail}`} className="py-2 transition-colors hover:text-ink">
            {t('email')}
          </a>
        </li>
        {profiles.map(({ name, href }) => (
          <li key={name}>
            <a href={href} target="_blank" rel="noopener noreferrer" className="py-2 transition-colors hover:text-ink">
              {name}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
