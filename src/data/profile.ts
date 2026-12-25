import type { LocalizedText } from '../context/LanguageContext';

export interface NavItem {
  id: string;
  label: LocalizedText;
}

export interface InterestItem {
  id: 'software' | 'ai' | 'security' | 'gaming';
  title: LocalizedText;
  description: LocalizedText;
}

export interface LanguageSkill {
  name: LocalizedText;
  level: LocalizedText;
  detail: LocalizedText;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'inicio', label: { es: 'Inicio', en: 'Home' } },
  { id: 'sobre-mi', label: { es: 'Sobre mí', en: 'About' } },
  { id: 'proyectos', label: { es: 'Proyectos', en: 'Projects' } },
  { id: 'stack', label: { es: 'Stack', en: 'Stack' } },
  { id: 'formacion', label: { es: 'Formación', en: 'Education' } },
  { id: 'contacto', label: { es: 'Contacto', en: 'Contact' } },
];

export const PROFILE = {
  fullName: 'Sergio Sampedro Guerrero',
  initials: 'SSG',
  cvPath: './cv_sergio_sampedro.pdf',
  cvFileName: 'cv_sergio_sampedro.pdf',
  photoPath: './profile.jpg',
  email: 'sergiosamguerrero50@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/sergio-sampedro-guerrero-68216626a/',
    githubPersonal: 'https://github.com/exenz-dev',
    githubAcademic: 'https://github.com/i22sagus',
  },
  headline: {
    es: 'Estudiante de Ingeniería Informática · Mención en Ingeniería del Software',
    en: 'Computer Engineering Student · Software Engineering Major',
  },
  universityShort: {
    es: 'Universidad de Córdoba (EPSC)',
    en: 'University of Córdoba (EPSC)',
  },
  availabilityBadge: {
    es: 'Disponible para prácticas curriculares en Córdoba · Jornada completa',
    en: 'Available for curricular internships in Córdoba · Full-time',
  },
  internshipObjective: {
    es: 'Prácticas de empresa curriculares a jornada completa en Córdoba (modalidad presencial o híbrida).',
    en: 'Full-time curricular internship in Córdoba (on-site or hybrid).',
  },
  internshipModalityShort: {
    es: 'Presencial o híbrido · Córdoba',
    en: 'On-site or hybrid · Córdoba',
  },
  currentStatusShort: {
    es: 'Último curso (docencia finalizada) · Pendiente de 2 exámenes y TFG',
    en: 'Final year (lectures completed) · 2 exams & Thesis pending',
  },
  currentStatusDetail: {
    es: 'Último curso con docencia finalizada; únicamente pendiente de 2 exámenes y la defensa del TFG (graduación prevista: junio 2027).',
    en: 'Final year with lectures completed; only 2 exams and the Bachelor’s Thesis defense remaining (expected graduation: June 2027).',
  },
  location: {
    es: 'Guadalcanal (Sevilla), España',
    en: 'Guadalcanal (Seville), Spain',
  },
  heroIntro: {
    es: 'Construyo software real cuidando la arquitectura, los datos y la calidad del código: desde apps móviles offline-first y backends con PostgreSQL/Supabase o Spring Boot hasta sistemas concurrentes en C e IA local.',
    en: 'I build real software with a strong focus on architecture, data modeling, and code quality—from offline-first mobile apps and PostgreSQL/Supabase or Spring Boot backends to concurrent C systems and local AI.',
  },
  aboutParagraphs: [
    {
      es: 'Soy una persona curiosa, resiliente y trabajadora. Disfruto investigando a fondo los problemas técnicos para entender cómo funcionan las piezas por debajo y aprendiendo a base de diseñar, implementar y probar software real.',
      en: 'I am curious, resilient, and hardworking. I enjoy digging deep into technical problems to understand how systems work under the hood and learning by designing, building, and testing real software.',
    },
    {
      es: 'Actualmente curso el último año del Grado en Ingeniería Informática (Mención en Ingeniería del Software) en la EPSC de la Universidad de Córdoba con docencia finalizada —únicamente pendiente de 2 exámenes y la defensa del TFG (graduación prevista: junio 2027)—, mientras busco prácticas de empresa curriculares a jornada completa en Córdoba (modalidad presencial o híbrida) para aportar valor en un equipo de ingeniería.',
      en: 'I am currently in the final year of my B.Sc. in Computer Engineering (Software Engineering track) at the University of Córdoba (EPSC) with lectures completed—only 2 exams and my Bachelor’s Thesis defense remaining (expected graduation: June 2027)—while seeking a full-time curricular internship in Córdoba (on-site or hybrid) to contribute to an engineering team.',
    },
  ] as LocalizedText[],
  interests: [
    {
      id: 'software',
      title: { es: 'Desarrollo de software innovador', en: 'Innovative software engineering' },
      description: {
        es: 'Arquitecturas limpias, desacoplamiento, pruebas automatizadas y soluciones bien pensadas de extremo a extremo.',
        en: 'Clean architectures, decoupling, automated testing, and well-crafted end-to-end systems.',
      },
    },
    {
      id: 'ai',
      title: { es: 'Inteligencia artificial y su evolución', en: 'Artificial intelligence & its evolution' },
      description: {
        es: 'Aplicación práctica de ML, explicabilidad (XAI), AutoML e inferencia local con modelos de lenguaje.',
        en: 'Practical machine learning, explainability (XAI), AutoML, and privacy-preserving local LLM inference.',
      },
    },
    {
      id: 'security',
      title: { es: 'Ciberseguridad', en: 'Cybersecurity' },
      description: {
        es: 'Interés por la seguridad desde el diseño: control de acceso a nivel de fila (RLS), privacidad y buenas prácticas en red.',
        en: 'Security-by-design mindset: row-level security (RLS), data privacy, and solid networking practices.',
      },
    },
    {
      id: 'gaming',
      title: { es: 'Experiencias interactivas y videojuegos', en: 'Interactive experiences & video games' },
      description: {
        es: 'Pasión por el software interactivo, las interfaces fluidas y la ingeniería detrás del mundo del gaming.',
        en: 'Passion for interactive software, responsive user interfaces, and the engineering behind gaming.',
      },
    },
  ] as InterestItem[],
  tfg: {
    badge: { es: 'TFG en curso · Privado', en: 'Ongoing Thesis · Private' },
    title: {
      es: 'Análisis de casos clínicos en nefrología con ML, XAI y AutoML',
      en: 'Clinical nephrology case analysis with ML, XAI & AutoML',
    },
    description: {
      es: 'Aplicación web orientada al análisis de casos clínicos en nefrología combinando aprendizaje automático (ML), explicabilidad (XAI) y AutoML.',
      en: 'Web application for analyzing clinical cases in nephrology combining machine learning (ML), explainability (XAI), and AutoML.',
    },
    stack: ['Python', 'Streamlit', 'ML', 'XAI', 'AutoML'],
  },
  education: {
    degree: {
      es: 'Grado en Ingeniería Informática',
      en: 'B.Sc. in Computer Engineering',
    },
    major: {
      es: 'Mención en Ingeniería del Software',
      en: 'Major in Software Engineering',
    },
    institution: {
      es: 'Escuela Politécnica Superior de Córdoba (EPSC) · Universidad de Córdoba',
      en: 'Higher Polytechnic School of Córdoba (EPSC) · University of Córdoba',
    },
    period: {
      es: '2022 – junio 2027 (graduación prevista)',
      en: '2022 – June 2027 (expected graduation)',
    },
    status: {
      es: 'Último curso con docencia finalizada · Únicamente pendiente de 2 exámenes y la defensa del TFG',
      en: 'Final year with lectures completed · Only 2 exams and the Bachelor’s Thesis defense remaining',
    },
  },
  languages: [
    {
      name: { es: 'Español', en: 'Spanish' },
      level: { es: 'Nativo', en: 'Native' },
      detail: { es: 'Lengua materna', en: 'Mother tongue' },
    },
    {
      name: { es: 'Inglés', en: 'English' },
      level: { es: 'B2 Oficial', en: 'Official B2' },
      detail: {
        es: 'Título oficial de Trinity College London',
        en: 'Official Trinity College London certificate',
      },
    },
  ] as LanguageSkill[],
  softSkills: [
    {
      es: 'Trabajo en equipo y colaboración ágil',
      en: 'Teamwork & agile collaboration',
    },
    {
      es: 'Aprendizaje autónomo e iniciativa',
      en: 'Self-directed learning & initiative',
    },
    {
      es: 'Atención a la calidad y al detalle',
      en: 'Attention to quality & detail',
    },
    {
      es: 'Adaptabilidad tecnológica',
      en: 'Technological adaptability',
    },
    {
      es: 'Comunicación técnica y documentación',
      en: 'Technical communication & documentation',
    },
    {
      es: 'Organización y gestión del tiempo',
      en: 'Organization & time management',
    },
    {
      es: 'Responsabilidad y compromiso con entregas',
      en: 'Ownership & commitment to deadlines',
    },
  ] as LocalizedText[],
};
