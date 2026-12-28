/** Mês no formato AAAA-MM, sem idioma embutido. */
export type YearMonth = `${number}-${number}`;

export interface Period {
  start: YearMonth;
  /** `null` significa que continua até hoje. */
  end: YearMonth | null;
}

export interface Position {
  role: string;
  period: Period;
  responsibilities: readonly string[];
}

/** Uma empresa, com um ou mais cargos, do mais recente para o mais antigo. */
export interface Job {
  company: string;
  context: string;
  note?: string;
  positions: readonly [Position, ...Position[]];
  /** Realizações que valem para a passagem toda, não para um cargo só. */
  highlights: readonly string[];
  technologies: readonly string[];
}

export interface SkillGroup {
  title: string;
  items: readonly string[];
  /** `false` quando os itens não são tecnologias, para não usar a fonte mono. */
  technical?: boolean;
}

/** Textos de interface, que não são fatos do currículo. */
export interface UiText {
  /** Janeiro a dezembro, como aparecem nas datas. */
  months: readonly string[];
  present: string;
  skipToContent: string;
  navigation: string;
  languageSelector: string;
  details: string;
  technologies: string;
  showList: string;
  showConstellation: string;
  linkedinAction: string;
  githubAction: string;
  photoAlt: string;
}

export interface Education {
  course: string;
  institution: string;
  startYear: number;
  endYear: number;
}

export interface SpokenLanguage {
  name: string;
  level: string;
  note?: string;
}

/** Currículo completo em um idioma. Todos os idiomas seguem este tipo. */
export interface Resume {
  locale: 'pt-BR' | 'en' | 'es';
  meta: {
    title: string;
    description: string;
  };
  hero: {
    name: string;
    role: string;
    location: string;
    tagline: string;
  };
  summary: string;
  ui: UiText;
  sections: {
    experience: string;
    skills: string;
    education: string;
    certifications: string;
    spokenLanguages: string;
    contact: string;
  };
  jobs: readonly Job[];
  skillGroups: readonly SkillGroup[];
  education: readonly Education[];
  certifications: readonly string[];
  spokenLanguages: readonly SpokenLanguage[];
  contact: {
    email: string;
    linkedinUrl: string;
    githubUrl: string;
  };
}
