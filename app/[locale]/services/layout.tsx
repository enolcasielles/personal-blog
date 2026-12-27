import type { Metadata } from 'next';

// Páginas del programa Kit Digital. Deben seguir accesibles por URL mientras
// Enol sea agente digitalizador, pero no se enlazan ni se indexan.
export const metadata: Metadata = {
  title: 'Kit Digital',
  robots: { index: false, follow: false },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <div className="container-page pt-12">{children}</div>;
}
