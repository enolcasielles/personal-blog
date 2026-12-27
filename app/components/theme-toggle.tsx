'use client';

import { useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';

export default function ThemeToggle() {
  const t = useTranslations('Navbar');
  const locale = useLocale();

  // Al cambiar de idioma se vuelve a montar <html> y se pierde la clase que
  // puso el script del layout, así que hay que restaurarla.
  useEffect(() => {
    const dark =
      localStorage.theme === 'dark' ||
      (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.classList.toggle('dark', dark);
  }, [locale]);

  const toggle = () => {
    const dark = document.documentElement.classList.toggle('dark');
    localStorage.theme = dark ? 'dark' : 'light';
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t('theme')}
      className="grid h-10 w-10 place-items-center rounded-full text-muted transition-colors hover:text-ink"
    >
      <Moon className="h-[18px] w-[18px] dark:hidden" aria-hidden="true" />
      <Sun className="hidden h-[18px] w-[18px] dark:block" aria-hidden="true" />
    </button>
  );
}
