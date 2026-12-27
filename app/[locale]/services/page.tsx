import { setRequestLocale } from 'next-intl/server';
import { Link } from 'i18n/navigation';

const services = [
  {
    title: 'Creación de Páginas Web Corporativas y Aplicaciones Web',
    description:
      'Desarrollo de sitios web profesionales y aplicaciones web personalizadas para impulsar tu presencia digital.',
    href: '/services/web-development',
  },
  {
    title: 'Automatización de Procesos',
    description: 'Optimización y automatización de procesos empresariales para mejorar la eficiencia de tu negocio.',
    href: '/services/process-automation',
  },
  {
    title: 'Creación de Tiendas Online',
    description: 'Desarrollo de tiendas online completas para vender tus productos en internet.',
    href: '/services/ecommerce',
  },
];

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <section className="mx-auto max-w-4xl">
      <h1 className="heading-1 mb-8">Servicios Kit Digital</h1>
      <p className="lead mb-12">
        Como Agente Digitalizador autorizado, ofrezco los siguientes servicios dentro del programa Kit Digital:
      </p>
      <ul className="divide-y divide-line border-y border-line">
        {services.map(({ title, description, href }) => (
          <li key={href} className="py-7">
            <h2 className="heading-3">{title}</h2>
            <p className="mt-2 text-muted">{description}</p>
            <Link href={href} className="text-link mt-3 inline-block">
              Ver detalles
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
