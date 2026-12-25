import type { LocalizedText } from '../context/LanguageContext';

export interface TechItem {
  name: string | LocalizedText;
  detail?: LocalizedText;
}

export interface StackCategory {
  id: 'languages' | 'frameworks' | 'databases' | 'engineering';
  title: LocalizedText;
  subtitle: LocalizedText;
  items: TechItem[];
}

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: 'languages',
    title: { es: 'Lenguajes', en: 'Languages' },
    subtitle: {
      es: 'Base sólida desde bajo nivel y SQL hasta aplicaciones multiplataforma y web',
      en: 'Solid foundation from systems & SQL to cross-platform and web apps',
    },
    items: [
      { name: 'Java (17+)' },
      { name: 'Python' },
      { name: 'Dart' },
      { name: 'C' },
      { name: 'C++' },
      { name: 'SQL' },
      { name: 'PL/SQL' },
      { name: 'PL/pgSQL' },
      { name: 'TypeScript' },
      { name: 'JavaScript' },
      { name: 'HTML5' },
      { name: 'CSS3' },
      { name: 'Bash', detail: { es: 'básico', en: 'basic' } },
    ],
  },
  {
    id: 'frameworks',
    title: { es: 'Frameworks y Librerías', en: 'Frameworks & Libraries' },
    subtitle: {
      es: 'Desarrollo móvil, aplicaciones web MVC/REST, escritorio e IA aplicada',
      en: 'Mobile apps, MVC/REST web backends, desktop interfaces & applied AI',
    },
    items: [
      { name: 'Flutter' },
      { name: 'Riverpod' },
      { name: 'Spring Boot', detail: { es: 'MVC, REST, JDBC', en: 'MVC, REST, JDBC' } },
      { name: 'Thymeleaf' },
      { name: 'PyQt6' },
      { name: 'Ollama', detail: { es: 'LLMs locales', en: 'Local LLMs' } },
      { name: 'Streamlit' },
    ],
  },
  {
    id: 'databases',
    title: { es: 'Bases de Datos y Backend', en: 'Databases & Backend' },
    subtitle: {
      es: 'Modelado relacional, objeto-relacional, grafos, serverless y persistencia local',
      en: 'Relational, object-relational, graph modeling, serverless & local caching',
    },
    items: [
      {
        name: 'PostgreSQL / Supabase',
        detail: { es: 'RLS, Edge Functions, RPCs', en: 'RLS, Edge Functions, RPCs' },
      },
      { name: 'Oracle SQL / PL/SQL' },
      { name: 'MySQL' },
      { name: 'Neo4j', detail: { es: 'Cypher', en: 'Cypher' } },
      { name: 'Hive CE' },
    ],
  },
  {
    id: 'engineering',
    title: { es: 'Ingeniería y Sistemas', en: 'Engineering & Systems' },
    subtitle: {
      es: 'Diseño orientado a objetos, calidad de código, CI/CD y administración Linux',
      en: 'Object-oriented design, code quality, CI/CD & Linux administration',
    },
    items: [
      { name: { es: 'POO', en: 'OOP' } },
      { name: { es: 'Patrones GoF', en: 'GoF Patterns' } },
      { name: 'Clean Code' },
      { name: 'MVC' },
      { name: 'UML' },
      { name: 'Git' },
      { name: 'GitHub Actions' },
      { name: 'Linux' },
      { name: 'Apache HTTP' },
      { name: 'Scrum / Kanban' },
      { name: 'LaTeX' },
    ],
  },
];
