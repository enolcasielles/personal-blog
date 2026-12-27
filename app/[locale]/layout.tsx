import '../global.css';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import localFont from 'next/font/local';
import { GoogleAnalytics } from '@next/third-parties/google';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { GeistMono } from 'geist/font/mono';
import { GeistSans } from 'geist/font/sans';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, getTranslations, setRequestLocale } from 'next-intl/server';
import Footer from 'app/components/footer';
import Navbar from 'app/components/nav';
import { siteUrl } from 'app/lib/site';
import { routing } from 'i18n/routing';

const display = localFont({
  src: '../fonts/familjen-grotesk-600.woff2',
  weight: '600',
  variable: '--font-display',
});

// Va en línea para que el tema se aplique antes del primer pintado sin
// esperar a otra descarga.
const themeScript = `
if (localStorage.theme === 'dark' || (!('theme' in localStorage) && matchMedia('(prefers-color-scheme: dark)').matches)) {
  document.documentElement.classList.add('dark');
}`;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale, namespace: 'Metadata' });

  return {
    metadataBase: new URL(siteUrl),
    title: { default: t('siteTitle'), template: '%s | Enol Casielles' },
    description: t('siteDescription'),
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();
  const t = await getTranslations('Navbar');

  return (
    // No hay error.tsx a propósito: su código se carga aparte y, si llega tarde,
    // React falla al hidratar en algunas cargas (error 418).
    // El proveedor solo recibe los mensajes que usan los componentes de cliente.
    <NextIntlClientProvider locale={locale} messages={{ Navbar: messages.Navbar }}>
      {/* themeScript añade la clase `dark` antes de hidratar. */}
      <html
        lang={locale}
        className={`${GeistSans.variable} ${GeistMono.variable} ${display.variable}`}
        suppressHydrationWarning
      >
        <head>
          <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        </head>
        <body className="flex min-h-screen flex-col bg-paper font-sans text-ink antialiased">
          <a
            href="#main"
            className="sr-only z-20 rounded bg-ink px-4 py-2 text-paper focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
          >
            {t('skip')}
          </a>
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <GoogleAnalytics gaId="G-9HGPDV0ZJ7" />
          <Analytics />
          <SpeedInsights />
        </body>
      </html>
    </NextIntlClientProvider>
  );
}
