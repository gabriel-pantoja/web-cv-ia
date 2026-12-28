// Tradução de pt.ts, que segue docs/conteudo.md. Mude lá primeiro.
import type { Resume } from './types';

export const es: Resume = {
  locale: 'es',
  meta: {
    title: 'Gabriel Pantoja · Senior Software Engineer · Back-end, Front-end, Mobile & Cloud',
    description: 'Foco en soluciones escalables, integración entre sistemas y calidad de código.',
  },
  hero: {
    name: 'Gabriel Pantoja',
    role: 'Senior Software Engineer · Back-end, Front-end, Mobile & Cloud',
    location: 'São Paulo, Brasil',
    tagline: 'Foco en soluciones escalables, integración entre sistemas y calidad de código.',
  },
  summary:
    'Ingeniero de Software y Tech Lead con experiencia en desarrollo de sistemas y productos digitales, arquitectura de software y liderazgo técnico, en los sectores de logística, finanzas, seguros, salud y gestión empresarial. Hands-on con C#/.NET, Java, Node.js, Angular, React, Flutter, mensajería, AWS y Azure. Define estándares técnicos, organiza entregas, hace code review y mentoría.',
  ui: {
    months: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
    present: 'actualidad',
    skipToContent: 'Saltar al contenido',
    navigation: 'Secciones',
    languageSelector: 'Idioma del sitio',
    details: 'Detalles',
    technologies: 'Tecnologías',
    showList: 'Ver como lista',
    showConstellation: 'Ver constelación',
    linkedinAction: 'Ver LinkedIn',
    githubAction: 'Ver GitHub',
    photoAlt: 'Foto de Gabriel Pantoja',
  },
  sections: {
    experience: 'Experiencia',
    skills: 'Competencias',
    education: 'Formación',
    certifications: 'Certificaciones y cursos',
    spokenLanguages: 'Idiomas',
    contact: 'Contacto',
  },
  jobs: [
    {
      company: 'NFQ Advisory, Solutions, Outsourcing',
      context: 'Proyecto BBVA',
      positions: [
        {
          role: 'Tech Lead',
          period: { start: '2026-07', end: null },
          responsibilities: [
            'Integra el equipo pionero que inició la operación de desarrollo de BBVA en Brasil.',
            'Lidera el equipo y la arquitectura de aplicaciones críticas para el entorno bancario.',
            'Microservicios, APIs, API Gateway y mensajería.',
          ],
        },
      ],
      highlights: [],
      technologies: ['Java', 'Spring Boot', 'Oracle', 'IBM MQ', 'Angular', 'Clean Architecture'],
    },
    {
      company: 'NEMAG Tecnologia',
      context: 'Sistemas de gestión de almacenes (WMS)',
      positions: [
        {
          role: 'Tech Lead',
          period: { start: '2024-02', end: '2026-06' },
          responsibilities: [
            'Responsable técnico de todos los proyectos de desarrollo de la empresa.',
            'Gestión de prioridades, entregas y equipos.',
            'Implantó la cultura DevOps.',
          ],
        },
        {
          role: 'Senior Software Engineer',
          period: { start: '2023-02', end: '2024-01' },
          responsibilities: [
            'Lideró la arquitectura de la nueva generación del WMS, con reglas distintas para cada cliente.',
            'Modernizó sistemas heredados y definió estándares y code review.',
            'Ideó y desarrolló la app Flutter para los equipos de almacén.',
          ],
        },
      ],
      highlights: [],
      technologies: [
        'C#',
        '.NET 6',
        'Clean/Onion Architecture',
        'Angular',
        'Flutter',
        'SQL Server',
        'AWS (Lambda, S3, SQS)',
        'Azure DevOps',
        'Docker',
      ],
    },
    {
      company: 'Impulso (proyecto Fragon Solutions, Irlanda)',
      context: 'Sector farmacéutico',
      positions: [
        {
          role: 'Senior Software Engineer',
          period: { start: '2022-08', end: '2022-12' },
          responsibilities: [
            'Redujo los informes de ~90 s a menos de 15 s.',
            'Observabilidad con logs estructurados, métricas y trazabilidad distribuida.',
            'Evolución del sistema heredado y de la plataforma modernizada.',
          ],
        },
      ],
      highlights: [],
      technologies: ['C#', '.NET Core 3.1', '.NET 6', 'AngularJS', 'Angular', 'SQL Server'],
    },
    {
      company: 'T10 Bank',
      context: 'Banco digital',
      note: 'En paralelo con at&m y Einstein',
      positions: [
        {
          role: 'Senior Full Stack Developer',
          period: { start: '2022-03', end: '2022-07' },
          responsibilities: [
            'Plataforma bancaria de marca blanca.',
            '~40% menos errores en producción y ~20% menos costo de nube.',
            'Mentoría y biblioteca interna de componentes.',
          ],
        },
      ],
      highlights: [],
      technologies: [
        'C#',
        '.NET Core 3.1',
        'Clean Architecture',
        'React',
        'React Native',
        'Azure DevOps',
      ],
    },
    {
      company: 'at&m Tecnologia',
      context: 'Seguros de transporte',
      note: 'En paralelo con T10 Bank y Einstein',
      positions: [
        {
          role: 'Senior Full Stack Developer',
          period: { start: '2022-03', end: '2022-07' },
          responsibilities: [
            'Observabilidad que redujo en ~70% el tiempo de diagnóstico.',
            'Corrigió un cuello de botella que interrumpía el consumo de colas SQS.',
            'Nuevas funcionalidades en microservicios.',
          ],
        },
      ],
      highlights: [],
      technologies: ['C#', 'ASP.NET Core', 'DDD', 'AWS (Lambda, SQS, S3)', 'RabbitMQ'],
    },
    {
      company: 'Hospital Israelita Albert Einstein',
      context: 'Marketplace del sector hospitalario',
      note: 'En paralelo con T10 Bank y at&m desde Mar/2022',
      positions: [
        {
          role: 'Senior Full Stack Developer',
          period: { start: '2021-07', end: '2022-04' },
          responsibilities: [
            'APIs en Node.js con Clean Architecture y TDD.',
            'Micro Frontends en React y Design System con Storybook.',
          ],
        },
      ],
      highlights: [],
      technologies: [
        'Node.js',
        'TypeScript',
        'React',
        'Micro Frontends',
        'Storybook',
        'C#',
        '.NET Core',
        'SQL Server',
        'MySQL',
        'MongoDB',
        'Elasticsearch',
        'TDD',
        'Azure DevOps',
        'Docker',
      ],
    },
    {
      company: 'Avivatec',
      context: 'Finanzas y seguros',
      positions: [
        {
          role: 'Full Stack Developer Semi Senior',
          period: { start: '2020-03', end: '2021-07' },
          responsibilities: [
            'BMG Seguros desde el inicio: microservicios en Azure con DDD, CQRS, TDD y BDD.',
            'Plataforma de inversiones usada por millones de usuarios.',
            'CMS y app Flutter para Android e iOS.',
          ],
        },
      ],
      highlights: [],
      technologies: ['C#', '.NET Core 3.1', 'Angular', 'Flutter', 'Azure'],
    },
    {
      company: 'UNIP',
      context: 'Gestión de alumnos y materiales didácticos',
      positions: [
        {
          role: 'Full Stack Developer Junior',
          period: { start: '2019-11', end: '2020-03' },
          responsibilities: ['APIs REST con DDD e interfaces en AngularJS.'],
        },
      ],
      highlights: [],
      technologies: ['C#', '.NET Core 2.1', 'AngularJS', 'Bootstrap', 'SQL Server'],
    },
    {
      company: 'Garantia Serviços',
      context: 'Sistema de cobranzas',
      positions: [
        {
          role: 'Desarrollador Junior',
          period: { start: '2018-08', end: '2019-08' },
          responsibilities: ['Responsable técnico de la aplicación y del despliegue.'],
        },
        {
          role: 'Practicante',
          period: { start: '2017-11', end: '2018-08' },
          responsibilities: ['Mantenimiento, nuevas pantallas, informes y dashboards.'],
        },
      ],
      highlights: [
        'Plataforma con cerca de 300 usuarios y millones de registros.',
        'Ideó y desarrolló un dashboard configurable.',
      ],
      technologies: ['C#', 'ASP.NET MVC', 'JavaScript', 'SQL Server'],
    },
    {
      company: 'Procuraduría General del Estado de Pará',
      context: 'ERP de procesos jurídicos',
      positions: [
        {
          role: 'Trainee de Desarrollo',
          period: { start: '2017-03', end: '2017-08' },
          responsibilities: ['Pasó de soporte a desarrollo, con FAQ, informes y correcciones.'],
        },
        {
          role: 'Practicante de TI',
          period: { start: '2016-04', end: '2017-03' },
          responsibilities: ['Implantación, soporte y capacitación para cerca de 200 usuarios.'],
        },
      ],
      highlights: [],
      technologies: ['C#', 'ASP.NET', 'JavaScript', 'SQL Server'],
    },
  ],
  skillGroups: [
    {
      title: 'Back-end',
      items: [
        'C#',
        '.NET / ASP.NET Core',
        'Java',
        'Node.js',
        'NestJS',
        'TypeScript',
        'JavaScript',
        'APIs REST',
      ],
    },
    { title: 'Front-end y móvil', items: ['Angular', 'React', 'Flutter', 'React Native'] },
    {
      title: 'Arquitectura y calidad',
      items: [
        'Clean Architecture',
        'Onion Architecture',
        'Microservicios',
        'CQRS',
        'DDD',
        'SOLID',
        'TDD',
        'BDD',
        'Design Patterns',
      ],
    },
    {
      title: 'Cloud y DevOps',
      items: ['AWS (Lambda, S3, SQS)', 'Azure', 'Azure DevOps', 'CI/CD', 'Docker'],
    },
    {
      title: 'Mensajería y eventos',
      items: ['RabbitMQ', 'Amazon SQS', 'Azure Service Bus', 'Amazon Kinesis', 'Redis Streams'],
    },
    {
      title: 'Datos y observabilidad',
      items: [
        'SQL Server',
        'MySQL',
        'PostgreSQL',
        'MongoDB',
        'Firestore',
        'Elasticsearch',
        'Datadog',
      ],
    },
    {
      title: 'Trabajo en equipo',
      technical: false,
      items: ['Liderazgo técnico', 'mentoría', 'code review', 'Scrum', 'Kanban'],
    },
  ],
  education: [
    {
      course: 'MBA en Ingeniería de Software con IA',
      institution: 'Full Cycle',
      startYear: 2026,
      endYear: 2026,
    },
    {
      course: 'Curso inmersivo de inglés con nativos',
      institution: 'Dublin College of Advanced Studies',
      startYear: 2022,
      endYear: 2023,
    },
    {
      course: 'Posgrado en Ingeniería de Software',
      institution: 'Estácio',
      startYear: 2019,
      endYear: 2020,
    },
    {
      course: 'Licenciatura en Sistemas de Información',
      institution: 'Faculdade Estácio do Pará',
      startYear: 2014,
      endYear: 2018,
    },
  ],
  certifications: [
    'Fundamentals of Kubernetes',
    'AI for Developers: MCP Integration with Development Tools',
    'AWS Fundamentals',
    'Pre-MBA en IA para Negocios',
    'Bradesco GenAI & Dados',
    'DevOps',
    'Cloud Fundamentals, Administration and Solution Architect',
    'Ingeniería de Software',
    'Inteligencia Artificial y Computacional',
    'Business Intelligence',
    'Soluciones Tecnológicas Emergentes',
    'Design Thinking',
    'Chatbots',
    'Networking',
  ],
  spokenLanguages: [
    { name: 'Portugués', level: 'Nativo' },
    { name: 'Español', level: 'Competencia profesional limitada' },
    { name: 'Inglés', level: 'Básico', note: 'Curso inmersivo en Dublín, 2022–2023' },
  ],
  contact: {
    email: 'gp_alves@outlook.com',
    linkedinUrl: 'https://www.linkedin.com/in/gabriel-pantoja-software-engineer',
    githubUrl: 'https://github.com/gabriel-pantoja',
  },
};
