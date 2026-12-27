export interface Experience {
  title: string;
  company: string;
  period: string;
  description: string;
}

export const experiences: Record<string, Experience[]> = {
  es: [
    {
      title: 'CTO y cofundador',
      company: 'RockStar Data',
      period: 'Abril de 2026 – hoy',
      description: 'Inteligencia de datos y agentes de IA para grupos de restauración. Dirijo la parte técnica.',
    },
    {
      title: 'Tech lead y desarrollador full stack',
      company: 'Logixs',
      period: '2022 – abril de 2026',
      description: 'Dirección técnica y desarrollo de software para empresas. Lideré varios proyectos y entraba en otros cuando había un problema urgente que resolver.',
    },
    {
      title: 'Fundador y CTO',
      company: 'Mooviment',
      period: '2021 – hoy',
      description: 'Realidad aumentada que reproduce un vídeo sobre una imagen. Construí la plataforma desde cero y sigue viva como proyecto paralelo.',
    },
    {
      title: 'Desarrollador web y móvil',
      company: 'Airhopping',
      period: '2017 – 2022',
      description: 'Web, apps y panel de operaciones de una agencia de viajes multidestino. Lideré la migración de la app a Flutter.',
    },
    {
      title: 'Cofundador y CTO',
      company: 'MoneyUp',
      period: '2016 – 2017',
      description: 'App de ahorro conectada a las cuentas bancarias de cada usuario.',
    },
    {
      title: 'Desarrollador',
      company: 'Freelance',
      period: '2014 – 2022',
      description: 'Aplicaciones móviles y sistemas web para clientes de distintos sectores, de la primera reunión al despliegue.',
    },
  ],
  en: [
    {
      title: 'CTO and co-founder',
      company: 'RockStar Data',
      period: 'April 2026 – now',
      description: 'Data intelligence and AI agents for restaurant groups. I lead the technical side.',
    },
    {
      title: 'Tech lead and full stack developer',
      company: 'Logixs',
      period: '2022 – April 2026',
      description: 'Technical leadership and software development for companies. I led several projects and stepped into others when there was an urgent problem to solve.',
    },
    {
      title: 'Founder and CTO',
      company: 'Mooviment',
      period: '2021 – now',
      description: 'Augmented reality that plays a video on top of a picture. I built the platform from scratch and it lives on as a side project.',
    },
    {
      title: 'Web and mobile developer',
      company: 'Airhopping',
      period: '2017 – 2022',
      description: 'Website, apps and operations dashboard for a multi-city travel agency. I led the migration of the app to Flutter.',
    },
    {
      title: 'Co-founder and CTO',
      company: 'MoneyUp',
      period: '2016 – 2017',
      description: "A savings app connected to each user's bank accounts.",
    },
    {
      title: 'Developer',
      company: 'Freelance',
      period: '2014 – 2022',
      description: 'Mobile apps and web systems for clients in different industries, from first meeting to deployment.',
    },
  ],
};
