// Tradução de pt.ts, que segue docs/conteudo.md. Mude lá primeiro.
import type { Resume } from './types';

export const en: Resume = {
  locale: 'en',
  meta: {
    title: 'Gabriel Pantoja · Senior Software Engineer · Back-end, Front-end, Mobile & Cloud',
    description: 'Focused on scalable solutions, systems integration and code quality.',
  },
  hero: {
    name: 'Gabriel Pantoja',
    role: 'Senior Software Engineer · Back-end, Front-end, Mobile & Cloud',
    location: 'São Paulo, Brazil',
    tagline: 'Focused on scalable solutions, systems integration and code quality.',
  },
  summary:
    'Software Engineer and Tech Lead with experience building systems and digital products, software architecture and technical leadership in logistics, finance, insurance, healthcare and business management. Hands-on with C#/.NET, Java, Node.js, Angular, React, Flutter, messaging, AWS and Azure. Sets technical standards, organizes delivery, reviews code and mentors.',
  ui: {
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    present: 'present',
    skipToContent: 'Skip to content',
    navigation: 'Sections',
    languageSelector: 'Site language',
    details: 'Details',
    technologies: 'Technologies',
    showList: 'View as list',
    showConstellation: 'View constellation',
    linkedinAction: 'View LinkedIn',
    githubAction: 'View GitHub',
    photoAlt: 'Photo of Gabriel Pantoja',
  },
  sections: {
    experience: 'Experience',
    skills: 'Skills',
    education: 'Education',
    certifications: 'Certifications and courses',
    spokenLanguages: 'Languages',
    contact: 'Contact',
  },
  jobs: [
    {
      company: 'NFQ Advisory, Solutions, Outsourcing',
      context: 'BBVA project',
      positions: [
        {
          role: 'Tech Lead',
          period: { start: '2026-07', end: null },
          responsibilities: [
            'Member of the founding team that launched BBVA’s development operation in Brazil.',
            'Leads the team and the architecture of business-critical banking applications.',
            'Microservices, APIs, API Gateway and messaging.',
          ],
        },
      ],
      highlights: [],
      technologies: ['Java', 'Spring Boot', 'Oracle', 'IBM MQ', 'Angular', 'Clean Architecture'],
    },
    {
      company: 'NEMAG Tecnologia',
      context: 'Warehouse management systems (WMS)',
      positions: [
        {
          role: 'Tech Lead',
          period: { start: '2024-02', end: '2026-06' },
          responsibilities: [
            'Technically accountable for all of the company’s development projects.',
            'Managed priorities, delivery and teams.',
            'Introduced a DevOps culture.',
          ],
        },
        {
          role: 'Senior Software Engineer',
          period: { start: '2023-02', end: '2024-01' },
          responsibilities: [
            'Led the architecture of the next-generation WMS, with client-specific business rules.',
            'Modernized legacy systems and established standards and code review.',
            'Conceived and built the Flutter app for warehouse teams.',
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
      company: 'Impulso (Fragon Solutions project, Ireland)',
      context: 'Pharmaceutical industry',
      positions: [
        {
          role: 'Senior Software Engineer',
          period: { start: '2022-08', end: '2022-12' },
          responsibilities: [
            'Cut report times from ~90 s to under 15 s.',
            'Observability with structured logs, metrics and distributed tracing.',
            'Evolved both the legacy system and the modernized platform.',
          ],
        },
      ],
      highlights: [],
      technologies: ['C#', '.NET Core 3.1', '.NET 6', 'AngularJS', 'Angular', 'SQL Server'],
    },
    {
      company: 'T10 Bank',
      context: 'Digital bank',
      note: 'Concurrent with at&m and Einstein',
      positions: [
        {
          role: 'Senior Full Stack Developer',
          period: { start: '2022-03', end: '2022-07' },
          responsibilities: [
            'White-label banking platform.',
            '~40% fewer production bugs and ~20% lower cloud cost.',
            'Mentoring and an internal component library.',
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
      context: 'Cargo and transport insurance',
      note: 'Concurrent with T10 Bank and Einstein',
      positions: [
        {
          role: 'Senior Full Stack Developer',
          period: { start: '2022-03', end: '2022-07' },
          responsibilities: [
            'Built observability that cut diagnosis time by ~70%.',
            'Fixed a bottleneck that was halting SQS queue consumption.',
            'New features in microservices.',
          ],
        },
      ],
      highlights: [],
      technologies: ['C#', 'ASP.NET Core', 'DDD', 'AWS (Lambda, SQS, S3)', 'RabbitMQ'],
    },
    {
      company: 'Hospital Israelita Albert Einstein',
      context: 'Healthcare marketplace',
      note: 'Concurrent with T10 Bank and at&m from Mar/2022',
      positions: [
        {
          role: 'Senior Full Stack Developer',
          period: { start: '2021-07', end: '2022-04' },
          responsibilities: [
            'Node.js APIs with Clean Architecture and TDD.',
            'React micro frontends and a Design System with Storybook.',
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
      context: 'Finance and insurance',
      positions: [
        {
          role: 'Mid-level Full Stack Developer',
          period: { start: '2020-03', end: '2021-07' },
          responsibilities: [
            'BMG Seguros from day one: microservices on Azure with DDD, CQRS, TDD and BDD.',
            'Investment platform used by millions of users.',
            'CMS and a Flutter app for Android and iOS.',
          ],
        },
      ],
      highlights: [],
      technologies: ['C#', '.NET Core 3.1', 'Angular', 'Flutter', 'Azure'],
    },
    {
      company: 'UNIP',
      context: 'Student and course material management',
      positions: [
        {
          role: 'Junior Full Stack Developer',
          period: { start: '2019-11', end: '2020-03' },
          responsibilities: ['REST APIs with DDD and AngularJS interfaces.'],
        },
      ],
      highlights: [],
      technologies: ['C#', '.NET Core 2.1', 'AngularJS', 'Bootstrap', 'SQL Server'],
    },
    {
      company: 'Garantia Serviços',
      context: 'Billing and collections system',
      positions: [
        {
          role: 'Junior Developer',
          period: { start: '2018-08', end: '2019-08' },
          responsibilities: ['Technically responsible for the application and its deployment.'],
        },
        {
          role: 'Intern',
          period: { start: '2017-11', end: '2018-08' },
          responsibilities: ['Maintenance, new screens, reports and dashboards.'],
        },
      ],
      highlights: [
        'Platform with around 300 users and millions of records.',
        'Conceived and built a configurable dashboard.',
      ],
      technologies: ['C#', 'ASP.NET MVC', 'JavaScript', 'SQL Server'],
    },
    {
      company: 'Pará State Attorney General’s Office',
      context: 'ERP for legal cases',
      positions: [
        {
          role: 'Development Trainee',
          period: { start: '2017-03', end: '2017-08' },
          responsibilities: [
            'Moved from support into development, working on FAQs, reports and fixes.',
          ],
        },
        {
          role: 'IT Intern',
          period: { start: '2016-04', end: '2017-03' },
          responsibilities: ['Rollout, support and training for around 200 users.'],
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
        'REST APIs',
      ],
    },
    { title: 'Front end and mobile', items: ['Angular', 'React', 'Flutter', 'React Native'] },
    {
      title: 'Architecture and quality',
      items: [
        'Clean Architecture',
        'Onion Architecture',
        'Microservices',
        'CQRS',
        'DDD',
        'SOLID',
        'TDD',
        'BDD',
        'Design Patterns',
      ],
    },
    {
      title: 'Cloud and DevOps',
      items: ['AWS (Lambda, S3, SQS)', 'Azure', 'Azure DevOps', 'CI/CD', 'Docker'],
    },
    {
      title: 'Messaging and events',
      items: ['RabbitMQ', 'Amazon SQS', 'Azure Service Bus', 'Amazon Kinesis', 'Redis Streams'],
    },
    {
      title: 'Data and observability',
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
      title: 'Teamwork',
      technical: false,
      items: ['Technical leadership', 'mentoring', 'code review', 'Scrum', 'Kanban'],
    },
  ],
  education: [
    {
      course: 'MBA in Software Engineering with AI',
      institution: 'Full Cycle',
      startYear: 2026,
      endYear: 2026,
    },
    {
      course: 'Immersive English course with native speakers',
      institution: 'Dublin College of Advanced Studies',
      startYear: 2022,
      endYear: 2023,
    },
    {
      course: 'Postgraduate degree in Software Engineering',
      institution: 'Estácio',
      startYear: 2019,
      endYear: 2020,
    },
    {
      course: 'Bachelor’s degree in Information Systems',
      institution: 'Faculdade Estácio do Pará',
      startYear: 2014,
      endYear: 2018,
    },
  ],
  certifications: [
    'Fundamentals of Kubernetes',
    'AI for Developers: MCP Integration with Development Tools',
    'AWS Fundamentals',
    'Pre-MBA in AI for Business',
    'Bradesco GenAI & Dados',
    'DevOps',
    'Cloud Fundamentals, Administration and Solution Architect',
    'Software Engineering',
    'Artificial and Computational Intelligence',
    'Business Intelligence',
    'Emerging Technology Solutions',
    'Design Thinking',
    'Chatbots',
    'Networking',
  ],
  spokenLanguages: [
    { name: 'Portuguese', level: 'Native' },
    { name: 'Spanish', level: 'Limited working proficiency' },
    { name: 'English', level: 'Elementary', note: 'Immersive course in Dublin, 2022–2023' },
  ],
  contact: {
    email: 'gp_alves@outlook.com',
    linkedinUrl: 'https://www.linkedin.com/in/gabriel-pantoja-software-engineer',
    githubUrl: 'https://github.com/gabriel-pantoja',
  },
};
