// Fonte: docs/conteudo.md. Mude o texto lá primeiro.
import type { Resume } from './types';

export const pt: Resume = {
  locale: 'pt-BR',
  meta: {
    title: 'Gabriel Pantoja · Senior Software Engineer · Back-end, Front-end, Mobile & Cloud',
    description: 'Foco em soluções escaláveis, integração entre sistemas e qualidade de código.',
  },
  hero: {
    name: 'Gabriel Pantoja',
    role: 'Senior Software Engineer · Back-end, Front-end, Mobile & Cloud',
    location: 'São Paulo, Brasil',
    tagline: 'Foco em soluções escaláveis, integração entre sistemas e qualidade de código.',
  },
  summary:
    'Engenheiro de Software e Tech Lead com experiência em desenvolvimento de sistemas e produtos digitais, arquitetura de software e liderança técnica, nos setores de logística, financeiro, seguros, saúde e gestão empresarial. Hands-on com C#/.NET, Java, Node.js, Angular, React, Flutter, mensageria, AWS e Azure. Define padrões técnicos, organiza entregas, faz code review e mentoria.',
  ui: {
    months: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
    present: 'atual',
    skipToContent: 'Pular para o conteúdo',
    navigation: 'Seções',
    languageSelector: 'Idioma do site',
    details: 'Detalhes',
    technologies: 'Tecnologias',
    showList: 'Ver em lista',
    showConstellation: 'Ver constelação',
    linkedinAction: 'Ver LinkedIn',
    githubAction: 'Ver GitHub',
    photoAlt: 'Foto de Gabriel Pantoja',
  },
  sections: {
    experience: 'Experiência',
    skills: 'Competências',
    education: 'Formação',
    certifications: 'Certificações e cursos',
    spokenLanguages: 'Idiomas',
    contact: 'Contato',
  },
  jobs: [
    {
      company: 'NFQ Advisory, Solutions, Outsourcing',
      context: 'Projeto BBVA',
      positions: [
        {
          role: 'Tech Lead',
          period: { start: '2026-07', end: null },
          responsibilities: [
            'Integra a equipe pioneira que iniciou a operação de desenvolvimento do BBVA no Brasil.',
            'Lidera a equipe e a arquitetura de aplicações críticas para o ambiente bancário.',
            'Microsserviços, APIs, API Gateway e mensageria.',
          ],
        },
      ],
      highlights: [],
      technologies: ['Java', 'Spring Boot', 'Oracle', 'IBM MQ', 'Angular', 'Clean Architecture'],
    },
    {
      company: 'NEMAG Tecnologia',
      context: 'Sistemas de gestão de armazéns (WMS)',
      positions: [
        {
          role: 'Tech Lead',
          period: { start: '2024-02', end: '2026-06' },
          responsibilities: [
            'Responsável técnico por todos os projetos de desenvolvimento da empresa.',
            'Gestão de prioridades, entregas e equipes.',
            'Implantou a cultura DevOps.',
          ],
        },
        {
          role: 'Senior Software Engineer',
          period: { start: '2023-02', end: '2024-01' },
          responsibilities: [
            'Liderou a arquitetura da nova geração do WMS, com regras diferentes por cliente.',
            'Modernizou sistemas legados e definiu padrões e code review.',
            'Idealizou e desenvolveu o app Flutter para as equipes de armazém.',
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
      company: 'Impulso (projeto Fragon Solutions, Irlanda)',
      context: 'Setor farmacêutico',
      positions: [
        {
          role: 'Senior Software Engineer',
          period: { start: '2022-08', end: '2022-12' },
          responsibilities: [
            'Reduziu relatórios de ~90 s para menos de 15 s.',
            'Observabilidade com logs estruturados, métricas e rastreamento distribuído.',
            'Evolução de sistema legado e da plataforma modernizada.',
          ],
        },
      ],
      highlights: [],
      technologies: ['C#', '.NET Core 3.1', '.NET 6', 'AngularJS', 'Angular', 'SQL Server'],
    },
    {
      company: 'T10 Bank',
      context: 'Banco digital',
      note: 'Em paralelo com at&m e Einstein',
      positions: [
        {
          role: 'Senior Full Stack Developer',
          period: { start: '2022-03', end: '2022-07' },
          responsibilities: [
            'Plataforma bancária White Label.',
            '~40% menos bugs em produção e ~20% menos custo de nuvem.',
            'Mentoria e biblioteca interna de componentes.',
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
      note: 'Em paralelo com T10 Bank e Einstein',
      positions: [
        {
          role: 'Senior Full Stack Developer',
          period: { start: '2022-03', end: '2022-07' },
          responsibilities: [
            'Observabilidade que reduziu em ~70% o tempo de diagnóstico.',
            'Corrigiu gargalo que interrompia o consumo de filas SQS.',
            'Novas funcionalidades em microsserviços.',
          ],
        },
      ],
      highlights: [],
      technologies: ['C#', 'ASP.NET Core', 'DDD', 'AWS (Lambda, SQS, S3)', 'RabbitMQ'],
    },
    {
      company: 'Hospital Israelita Albert Einstein',
      context: 'Marketplace do setor hospitalar',
      note: 'Em paralelo com T10 Bank e at&m a partir de Mar/2022',
      positions: [
        {
          role: 'Senior Full Stack Developer',
          period: { start: '2021-07', end: '2022-04' },
          responsibilities: [
            'APIs em Node.js com Clean Architecture e TDD.',
            'Micro Frontends em React e Design System com Storybook.',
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
      context: 'Finanças e seguros',
      positions: [
        {
          role: 'Full Stack Developer Pleno',
          period: { start: '2020-03', end: '2021-07' },
          responsibilities: [
            'BMG Seguros desde o início: microsserviços no Azure com DDD, CQRS, TDD e BDD.',
            'Plataforma de investimentos usada por milhões de usuários.',
            'CMS e app Flutter para Android e iOS.',
          ],
        },
      ],
      highlights: [],
      technologies: ['C#', '.NET Core 3.1', 'Angular', 'Flutter', 'Azure'],
    },
    {
      company: 'UNIP',
      context: 'Gestão de alunos e materiais didáticos',
      positions: [
        {
          role: 'Full Stack Developer Júnior',
          period: { start: '2019-11', end: '2020-03' },
          responsibilities: ['APIs REST com DDD e interfaces em AngularJS.'],
        },
      ],
      highlights: [],
      technologies: ['C#', '.NET Core 2.1', 'AngularJS', 'Bootstrap', 'SQL Server'],
    },
    {
      company: 'Garantia Serviços',
      context: 'Sistema de cobrança',
      positions: [
        {
          role: 'Desenvolvedor Júnior',
          period: { start: '2018-08', end: '2019-08' },
          responsibilities: ['Responsável técnico pela aplicação e pelo deploy.'],
        },
        {
          role: 'Estagiário',
          period: { start: '2017-11', end: '2018-08' },
          responsibilities: ['Manutenção, novas telas, relatórios e dashboards.'],
        },
      ],
      highlights: [
        'Plataforma com cerca de 300 usuários e milhões de registros.',
        'Idealizou e desenvolveu um dashboard configurável.',
      ],
      technologies: ['C#', 'ASP.NET MVC', 'JavaScript', 'SQL Server'],
    },
    {
      company: 'Procuradoria-Geral do Estado do Pará',
      context: 'ERP de processos jurídicos',
      positions: [
        {
          role: 'Trainee de Desenvolvimento',
          period: { start: '2017-03', end: '2017-08' },
          responsibilities: [
            'Passou do suporte para o desenvolvimento, com FAQ, relatórios e correções.',
          ],
        },
        {
          role: 'Estagiário de TI',
          period: { start: '2016-04', end: '2017-03' },
          responsibilities: ['Implantação, suporte e treinamento para cerca de 200 usuários.'],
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
    { title: 'Front-end e mobile', items: ['Angular', 'React', 'Flutter', 'React Native'] },
    {
      title: 'Arquitetura e qualidade',
      items: [
        'Clean Architecture',
        'Onion Architecture',
        'Microsserviços',
        'CQRS',
        'DDD',
        'SOLID',
        'TDD',
        'BDD',
        'Design Patterns',
      ],
    },
    {
      title: 'Cloud e DevOps',
      items: ['AWS (Lambda, S3, SQS)', 'Azure', 'Azure DevOps', 'CI/CD', 'Docker'],
    },
    {
      title: 'Mensageria e eventos',
      items: ['RabbitMQ', 'Amazon SQS', 'Azure Service Bus', 'Amazon Kinesis', 'Redis Streams'],
    },
    {
      title: 'Dados e observabilidade',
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
      title: 'Trabalho em equipe',
      technical: false,
      items: ['Liderança técnica', 'mentoria', 'code review', 'Scrum', 'Kanban'],
    },
  ],
  education: [
    {
      course: 'MBA em Engenharia de Software com IA',
      institution: 'Full Cycle',
      startYear: 2026,
      endYear: 2026,
    },
    {
      course: 'Curso imersivo de inglês com nativos',
      institution: 'Dublin College of Advanced Studies',
      startYear: 2022,
      endYear: 2023,
    },
    {
      course: 'Pós-graduação em Engenharia de Software',
      institution: 'Estácio',
      startYear: 2019,
      endYear: 2020,
    },
    {
      course: 'Bacharelado em Sistemas de Informação',
      institution: 'Faculdade Estácio do Pará',
      startYear: 2014,
      endYear: 2018,
    },
  ],
  certifications: [
    'Fundamentals of Kubernetes',
    'AI for Developers: MCP Integration with Development Tools',
    'AWS Fundamentals',
    'Pre-MBA em IA para Negócios',
    'Bradesco GenAI & Dados',
    'DevOps',
    'Cloud Fundamentals, Administration and Solution Architect',
    'Engenharia de Software',
    'Inteligência Artificial e Computacional',
    'Business Intelligence',
    'Soluções Tecnológicas Emergentes',
    'Design Thinking',
    'Chatbots',
    'Networking',
  ],
  spokenLanguages: [
    { name: 'Português', level: 'Nativo' },
    { name: 'Espanhol', level: 'Profissional limitado' },
    { name: 'Inglês', level: 'Elementar', note: 'Curso imersivo em Dublin, 2022–2023' },
  ],
  contact: {
    email: 'gp_alves@outlook.com',
    linkedinUrl: 'https://www.linkedin.com/in/gabriel-pantoja-software-engineer',
    githubUrl: 'https://github.com/gabriel-pantoja',
  },
};
