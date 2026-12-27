'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import LanguageSwitch from 'app/components/language-switch';
import ThemeToggle from 'app/components/theme-toggle';
import { Link, usePathname } from 'i18n/navigation';

const items = [
  { path: '/how-i-work', key: 'how' },
  { path: '/projects', key: 'projects' },
  { path: '/blog', key: 'blog' },
  { path: '/about', key: 'about' },
];

export default function Navbar() {
  const t = useTranslations('Navbar');
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const links = items.map(({ path, key }) => (
    <Link
      key={path}
      href={path}
      onClick={() => setOpen(false)}
      aria-current={pathname.startsWith(path) ? 'page' : undefined}
      className="py-2 text-muted underline-offset-8 transition-colors hover:text-ink aria-[current=page]:text-ink aria-[current=page]:underline aria-[current=page]:decoration-accent aria-[current=page]:decoration-2"
    >
      {t(key)}
    </Link>
  ));

  return (
    <header
      className="container-page relative z-10 py-5"
      onKeyDown={(event) => event.key === 'Escape' && setOpen(false)}
    >
      <div className="flex items-center justify-between gap-4">
        <Link href="/" aria-label={`Enol Casielles, ${t('home')}`} className="flex items-center gap-3">
          <Image width={36} height={36} src="/ec-logo.svg" alt="" className="rounded-full dark:ring-1 dark:ring-line" />
          <span className="font-display text-lg font-semibold tracking-tight">Enol Casielles</span>
        </Link>

        <nav aria-label={t('menu')} className="hidden items-center gap-7 md:flex">
          {links}
        </nav>

        <div className="flex items-center gap-1">
          <LanguageSwitch />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={t('menu')}
            className="grid h-10 w-10 place-items-center rounded-full md:hidden"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label={t('menu')}
          className="absolute inset-x-5 top-full flex flex-col rounded-2xl border border-line bg-surface px-5 py-3 text-lg shadow-lg md:hidden"
        >
          {links}
        </nav>
      )}
    </header>
  );
}
