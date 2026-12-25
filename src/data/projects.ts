import type { LocalizedText } from '../context/LanguageContext';

export type ProjectCategoryId =
  | 'all'
  | 'mobile-fullstack'
  | 'web-backend'
  | 'databases'
  | 'ai-desktop'
  | 'software-eng'
  | 'systems-net';

export interface ProjectRepoLink {
  label: LocalizedText;
  url: string;
}

export interface ProjectItem {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  origin: 'personal-wip' | 'university';
  originBadge: LocalizedText;
  categoryId: Exclude<ProjectCategoryId, 'all'>;
  categoryLabel: LocalizedText;
  shortSummary: LocalizedText;
  fullSummary: LocalizedText;
  highlights: LocalizedText[];
  facts: LocalizedText[];
  tech: (string | LocalizedText)[];
  repos: ProjectRepoLink[];
  featured?: boolean;
}

export const PROJECT_CATEGORIES: { id: ProjectCategoryId; label: LocalizedText }[] = [
  { id: 'all', label: { es: 'Todos (8)', en: 'All (8)' } },
  { id: 'mobile-fullstack', label: { es: 'Móvil / Full-Stack', en: 'Mobile / Full-Stack' } },
  { id: 'web-backend', label: { es: 'Web / Backend', en: 'Web / Backend' } },
  { id: 'databases', label: { es: 'Bases de Datos', en: 'Databases' } },
  { id: 'ai-desktop', label: { es: 'IA / Escritorio', en: 'AI / Desktop' } },
  { id: 'software-eng', label: { es: 'Ing. del Software', en: 'Software Eng.' } },
  { id: 'systems-net', label: { es: 'Sistemas y Redes', en: 'Systems & Net' } },
];

/**
 * STRICT LIST: ONLY the 8 verified public repositories provided by Sergio Sampedro Guerrero.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'backlog-project',
    featured: true,
    origin: 'personal-wip',
    originBadge: {
      es: 'Proyecto personal · En desarrollo',
      en: 'Personal project · In development',
    },
    categoryId: 'mobile-fullstack',
    categoryLabel: {
      es: 'Móvil / Full-Stack / Backend',
      en: 'Mobile / Full-Stack / Backend',
    },
    title: {
      es: 'Backlog Project',
      en: 'Backlog Project',
    },
    subtitle: {
      es: 'App móvil multiplataforma con arquitectura modular y backend serverless',
      en: 'Cross-platform mobile app with modular architecture and serverless backend',
    },
    shortSummary: {
      es: 'Desarrollo individual en Flutter/Dart y Riverpod con capas data/domain/presentation desacopladas por puertos, modo sin conexión cache-first (Hive CE), 5 Edge Functions en TypeScript/Deno y seguridad en PostgreSQL/Supabase con RLS.',
      en: 'Solo development in Flutter/Dart & Riverpod with port-decoupled data/domain/presentation layers, cache-first offline mode (Hive CE), 5 TypeScript/Deno Edge Functions, and PostgreSQL/Supabase RLS security.',
    },
    fullSummary: {
      es: 'Desarrollo individual (111 commits, 60 tests unitarios y de widgets) en Flutter/Dart y Riverpod con capas data/domain/presentation desacopladas por puertos, modo sin conexión cache-first (Hive CE), actualizaciones optimistas con rollback, caché LRU+TTL, índice O(1), 5 Edge Functions en TypeScript/Deno (API IGDB y derechos RGPD) y seguridad en PostgreSQL/Supabase con migraciones SQL, triggers PL/pgSQL y Row Level Security (RLS).',
      en: 'Solo project (111 commits, 60 unit & widget tests) built with Flutter/Dart and Riverpod featuring port-decoupled data/domain/presentation layers, cache-first offline mode (Hive CE), optimistic updates with rollback, LRU+TTL cache, O(1) indexing, 5 TypeScript/Deno Edge Functions (IGDB API & GDPR rights), and PostgreSQL/Supabase security via SQL migrations, PL/pgSQL triggers, and Row Level Security (RLS).',
    },
    facts: [
      { es: 'Desarrollo individual', en: 'Solo development' },
      { es: '111 commits', en: '111 commits' },
      { es: '60 tests unitarios y de widgets', en: '60 unit & widget tests' },
      { es: '5 Edge Functions (Deno)', en: '5 Edge Functions (Deno)' },
    ],
    highlights: [
      {
        es: 'Arquitectura modular data / domain / presentation desacoplada mediante puertos.',
        en: 'Modular data / domain / presentation architecture decoupled through ports.',
      },
      {
        es: 'Offline-first con Hive CE, actualizaciones optimistas con rollback, caché LRU+TTL e índice O(1).',
        en: 'Cache-first offline mode with Hive CE, optimistic updates with rollback, LRU+TTL cache, and O(1) index.',
      },
      {
        es: '5 Edge Functions en TypeScript/Deno para integración con la API de IGDB y derechos RGPD.',
        en: '5 TypeScript/Deno Edge Functions integrating the IGDB API and GDPR user rights.',
      },
      {
        es: 'PostgreSQL / Supabase con migraciones SQL, triggers PL/pgSQL y políticas Row Level Security (RLS).',
        en: 'PostgreSQL / Supabase secured with SQL migrations, PL/pgSQL triggers, and Row Level Security (RLS).',
      },
    ],
    tech: ['Flutter', 'Dart', 'Riverpod', 'Hive CE', 'TypeScript', 'Deno', 'PostgreSQL', 'Supabase', 'PL/pgSQL', 'RLS'],
    repos: [
      {
        label: { es: 'Repositorio en GitHub', en: 'GitHub Repository' },
        url: 'https://github.com/exenz-dev/backlog_project',
      },
    ],
  },
  {
    id: 'club-nautico',
    origin: 'university',
    originBadge: { es: 'Proyecto universitario', en: 'University project' },
    categoryId: 'web-backend',
    categoryLabel: { es: 'Web / Backend', en: 'Web / Backend' },
    title: {
      es: 'Gestión de Club Náutico',
      en: 'Yacht Club Management System',
    },
    subtitle: {
      es: 'Aplicación web MVC y API REST en Spring Boot',
      en: 'MVC web application & REST API in Spring Boot',
    },
    shortSummary: {
      es: 'Equipo de 4 en Java 17, Spring Boot 3.5, Thymeleaf, Spring JDBC y MySQL. A cargo de la configuración base, módulo MVC de Socios e Inscripciones y SociosApiController dentro de una API REST de 45 endpoints.',
      en: 'Team of 4 using Java 17, Spring Boot 3.5, Thymeleaf, Spring JDBC & MySQL. Owned base setup, Members & Registrations MVC module, and SociosApiController within a 45-endpoint REST API.',
    },
    fullSummary: {
      es: 'Desarrollado en equipo de 4 (28/90 commits, 31 %) en Java 17, Spring Boot 3.5, Thymeleaf, Spring JDBC y MySQL. A cargo de la configuración base, módulo MVC de Socios e Inscripciones (cuotas, titularidad, validaciones) y SociosApiController dentro de una API REST de 45 endpoints.',
      en: 'Built in a team of 4 (28/90 commits, 31%) with Java 17, Spring Boot 3.5, Thymeleaf, Spring JDBC, and MySQL. Responsible for base project setup, the Members & Registrations MVC module (fees, ownership, validations), and SociosApiController as part of a 45-endpoint REST API.',
    },
    facts: [
      { es: 'Equipo de 4 · 28/90 commits (31 %)', en: 'Team of 4 · 28/90 commits (31%)' },
      { es: 'API REST de 45 endpoints', en: '45-endpoint REST API' },
    ],
    highlights: [
      {
        es: 'Configuración base del proyecto Spring Boot 3.5 con Spring JDBC y MySQL.',
        en: 'Core Spring Boot 3.5 configuration with Spring JDBC and MySQL persistence.',
      },
      {
        es: 'Módulo MVC de Socios e Inscripciones con lógica de cuotas, titularidad y validaciones.',
        en: 'Members & Registrations MVC module covering fees, ownership rules, and input validation.',
      },
      {
        es: 'Implementación de SociosApiController integrada en una API REST de 45 endpoints.',
        en: 'Implemented SociosApiController inside a 45-endpoint REST API.',
      },
    ],
    tech: ['Java 17', 'Spring Boot 3.5', 'Thymeleaf', 'Spring JDBC', 'REST API', 'MySQL'],
    repos: [
      {
        label: { es: 'Ver en GitHub', en: 'View on GitHub' },
        url: 'https://github.com/i22sagus/pw2526-gm1-3',
      },
    ],
  },
  {
    id: 'puestouco',
    origin: 'university',
    originBadge: { es: 'Proyecto universitario', en: 'University project' },
    categoryId: 'mobile-fullstack',
    categoryLabel: { es: 'Móvil / Backend', en: 'Mobile / Backend' },
    title: {
      es: 'PuestoUCO',
      en: 'PuestoUCO',
    },
    subtitle: {
      es: 'App Android colaborativa con NFC en metodología Scrum',
      en: 'Collaborative NFC Android app developed under Scrum',
    },
    shortSummary: {
      es: 'Equipo de 5 en Scrum usando Flutter + Supabase para reservas de puestos de biblioteca con NFC: reserva in situ atómica, eliminación de N+1 con RPCs e índices parciales SQL, RLS y APKs automáticas en GitHub Actions.',
      en: 'Scrum team of 5 using Flutter + Supabase for NFC library seat bookings: atomic on-site reservation, N+1 elimination via SQL RPCs & partial indexes, PostgreSQL RLS, and automated APK builds on GitHub Actions.',
    },
    fullSummary: {
      es: 'Equipo de 5 en metodología Scrum usando Flutter + Supabase para reservas de puestos de biblioteca con NFC: reserva in situ atómica, gestión de objetos, eliminación de consultas N+1 con RPCs e índices parciales SQL, RLS en PostgreSQL, pruebas y generación automática de APKs en GitHub Actions.',
      en: 'Team of 5 working in Scrum with Flutter and Supabase for NFC-based library seat reservations: atomic on-site check-in, lost-and-found/item management, N+1 query elimination via PostgreSQL RPCs and partial SQL indexes, Row Level Security (RLS), automated tests, and CI APK generation in GitHub Actions.',
    },
    facts: [
      { es: 'Equipo de 5 · Scrum', en: 'Team of 5 · Scrum' },
      { es: 'NFC + CI/CD APK (GitHub Actions)', en: 'NFC + CI/CD APK (GitHub Actions)' },
    ],
    highlights: [
      {
        es: 'Reserva in situ atómica mediante NFC y gestión de objetos en biblioteca.',
        en: 'Atomic on-site library seat reservation via NFC plus item management.',
      },
      {
        es: 'Eliminación de consultas N+1 mediante RPCs en PostgreSQL e índices parciales SQL.',
        en: 'Eliminated N+1 query bottlenecks using PostgreSQL RPCs and partial SQL indexes.',
      },
      {
        es: 'Políticas RLS, pruebas y pipeline de generación automática de APKs con GitHub Actions.',
        en: 'PostgreSQL RLS policies, automated tests, and APK builds via GitHub Actions.',
      },
    ],
    tech: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL', 'RPCs', 'RLS', 'NFC', 'GitHub Actions', 'Scrum'],
    repos: [
      {
        label: { es: 'Ver en GitHub', en: 'View on GitHub' },
        url: 'https://github.com/trujmedj/PuestoUCO',
      },
    ],
  },
  {
    id: 'hospital-bbdd',
    origin: 'university',
    originBadge: { es: 'Proyecto universitario', en: 'University project' },
    categoryId: 'databases',
    categoryLabel: { es: 'Bases de Datos', en: 'Databases' },
    title: {
      es: 'Sistema de Gestión Hospitalaria',
      en: 'Hospital Management Database System',
    },
    subtitle: {
      es: 'Modelado multiparadigma en Oracle SQL/PL/SQL y Neo4j',
      en: 'Multi-paradigm database modeling in Oracle SQL/PL/SQL & Neo4j',
    },
    shortSummary: {
      es: 'Diseño individual de E/R a esquema normalizado (FNBC/4FN, 9 tablas), 5 triggers PL/SQL probados, extensión objeto-relacional (OBJECT, NESTED TABLE, VARRAY) y migración a grafos en Neo4j (Cypher).',
      en: 'Individual design from E/R to BCNF/4NF relational schema (9 tables), 5 tested PL/SQL triggers, object-relational extension (OBJECT, NESTED TABLE, VARRAY), and graph migration to Neo4j (Cypher).',
    },
    fullSummary: {
      es: 'Diseño individual desde E/R a esquema relacional normalizado (FNBC/4FN, 9 tablas), 5 triggers PL/SQL probados (auditoría, restricción horaria, dominio e integridad inter-tabla), extensión objeto-relacional (OBJECT, NESTED TABLE, VARRAY) y migración a base de datos orientada a grafos en Neo4j (Cypher).',
      en: 'Individual end-to-end design from E/R diagram to normalized relational schema (BCNF/4NF, 9 tables), 5 tested PL/SQL triggers (auditing, schedule restriction, domain rules, and cross-table integrity), object-relational extensions (OBJECT, NESTED TABLE, VARRAY), and migration to a Neo4j graph database (Cypher).',
    },
    facts: [
      { es: 'Diseño individual · FNBC/4FN (9 tablas)', en: 'Solo design · BCNF/4NF (9 tables)' },
      { es: '5 triggers PL/SQL + Neo4j', en: '5 PL/SQL triggers + Neo4j' },
    ],
    highlights: [
      {
        es: 'Normalización completa hasta FNBC/4FN en un modelo relacional de 9 tablas.',
        en: 'Full normalization up to BCNF/4NF across a 9-table relational schema.',
      },
      {
        es: '5 triggers PL/SQL verificados para auditoría, restricción horaria, dominio e integridad inter-tabla.',
        en: '5 verified PL/SQL triggers covering auditing, schedule bounds, domain checks, and cross-table integrity.',
      },
      {
        es: 'Modelado objeto-relacional (OBJECT, NESTED TABLE, VARRAY) y migración a grafos en Neo4j con Cypher.',
        en: 'Object-relational modeling (OBJECT, NESTED TABLE, VARRAY) and Cypher graph migration in Neo4j.',
      },
    ],
    tech: [
      'Oracle SQL',
      'PL/SQL',
      { es: 'FNBC / 4FN', en: 'BCNF / 4NF' },
      'OBJECT / VARRAY',
      'Neo4j',
      'Cypher',
    ],
    repos: [
      {
        label: { es: 'Ver en GitHub', en: 'View on GitHub' },
        url: 'https://github.com/i22sagus/hospital-oracle-neo4j-uco',
      },
    ],
  },
  {
    id: 'diagnostico-ollama',
    origin: 'university',
    originBadge: { es: 'Proyecto universitario', en: 'University project' },
    categoryId: 'ai-desktop',
    categoryLabel: { es: 'IA Aplicada / Escritorio', en: 'Applied AI / Desktop' },
    title: {
      es: 'Diagnóstico PC Gaming con LLM Local',
      en: 'Gaming PC Bottleneck Diagnostics with Local LLM',
    },
    subtitle: {
      es: 'Aplicación de escritorio Python/PyQt6 con inferencia local Ollama',
      en: 'Python/PyQt6 desktop app powered by local Ollama inference',
    },
    shortSummary: {
      es: 'Co-desarrollado en equipo de 3 en Python y PyQt6 (MVC). Diagnostica cuellos de botella en PC Gaming mediante inferencia local con Ollama (Llama 3 8B) preservando privacidad, UI dinámica desde JSON y ejecución en QThread.',
      en: 'Co-developed in a team of 3 with Python & PyQt6 (MVC). Diagnoses gaming PC bottlenecks locally via Ollama (Llama 3 8B) preserving privacy, with JSON-driven dynamic UI and async QThread execution.',
    },
    fullSummary: {
      es: 'Co-desarrollado en equipo de 3 en Python y PyQt6 (arquitectura MVC). Diagnostica cuellos de botella en PC Gaming mediante inferencia local con Ollama (Llama 3 8B) preservando la privacidad, con interfaz generada dinámicamente desde JSON y ejecución asíncrona en QThread.',
      en: 'Co-developed in a team of 3 using Python and PyQt6 (MVC architecture). Diagnoses Gaming PC hardware bottlenecks through local inference with Ollama (Llama 3 8B) preserving user privacy, featuring a dynamically generated JSON-driven UI and non-blocking async execution on QThread.',
    },
    facts: [
      { es: 'Equipo de 3 · Arquitectura MVC', en: 'Team of 3 · MVC Architecture' },
      { es: 'Ollama (Llama 3 8B) local', en: 'Local Ollama (Llama 3 8B)' },
    ],
    highlights: [
      {
        es: 'Inferencia local con Ollama (Llama 3 8B) sin envío de datos a servicios externos.',
        en: 'Privacy-preserving local LLM inference with Ollama (Llama 3 8B).',
      },
      {
        es: 'Interfaz PyQt6 generada dinámicamente a partir de definiciones JSON.',
        en: 'Dynamic PyQt6 user interface generated directly from JSON schemas.',
      },
      {
        es: 'Ejecución asíncrona en QThread para mantener la UI fluida durante la inferencia.',
        en: 'Asynchronous QThread execution keeping the desktop UI responsive during inference.',
      },
    ],
    tech: ['Python', 'PyQt6', 'Ollama', 'Llama 3 8B', 'MVC', 'QThread', 'JSON'],
    repos: [
      {
        label: { es: 'Ver en GitHub', en: 'View on GitHub' },
        url: 'https://github.com/i22sagus/diagnostico-ollama',
      },
    ],
  },
  {
    id: 'mdas-gof-clean-code',
    origin: 'university',
    originBadge: { es: 'Proyecto universitario', en: 'University project' },
    categoryId: 'software-eng',
    categoryLabel: { es: 'Ingeniería del Software', en: 'Software Engineering' },
    title: {
      es: 'Patrones GoF y Refactorización Open-Source',
      en: 'GoF Design Patterns & Open-Source Refactoring',
    },
    subtitle: {
      es: 'Diseño orientado a objetos y Clean Code sobre Apache Commons Collections',
      en: 'Object-oriented design & Clean Code on Apache Commons Collections',
    },
    shortSummary: {
      es: 'Implementación en equipo de 5 patrones GoF en Java (Abstract Factory, Adapter, Composite, Bridge, Façade) y refactorización Clean Code sobre clases de Apache Commons Collections.',
      en: 'Team implementation of 5 GoF patterns in Java (Abstract Factory, Adapter, Composite, Bridge, Façade) and Clean Code refactoring on Apache Commons Collections classes.',
    },
    fullSummary: {
      es: 'Implementación en equipo de 5 patrones GoF en Java (Abstract Factory, Adapter, Composite, Bridge, Façade) y refactorización aplicando Clean Code (Extract Method/Variable, encapsulación) sobre Apache Commons Collections (CollectionUtils, ArrayStack, MapUtils, ListUtils, IterableUtils).',
      en: 'Team implementation of 5 GoF design patterns in Java (Abstract Factory, Adapter, Composite, Bridge, Façade) paired with Clean Code refactoring (Extract Method/Variable, encapsulation) on Apache Commons Collections (CollectionUtils, ArrayStack, MapUtils, ListUtils, IterableUtils).',
    },
    facts: [
      { es: '5 patrones GoF en Java', en: '5 GoF patterns in Java' },
      { es: 'Apache Commons Collections · 2 repos', en: 'Apache Commons Collections · 2 repos' },
    ],
    highlights: [
      {
        es: 'Práctica 1: implementación de Abstract Factory, Adapter, Composite, Bridge y Façade en Java.',
        en: 'Part 1: Java implementation of Abstract Factory, Adapter, Composite, Bridge, and Façade.',
      },
      {
        es: 'Práctica 2: refactorización Clean Code (Extract Method/Variable, encapsulación) sobre código real open-source.',
        en: 'Part 2: Clean Code refactoring (Extract Method/Variable, encapsulation) on real open-source code.',
      },
      {
        es: 'Clases intervenidas: CollectionUtils, ArrayStack, MapUtils, ListUtils e IterableUtils.',
        en: 'Refactored classes: CollectionUtils, ArrayStack, MapUtils, ListUtils, and IterableUtils.',
      },
    ],
    tech: [
      'Java',
      { es: 'Patrones GoF', en: 'GoF Patterns' },
      'Clean Code',
      'UML',
      'Apache Commons Collections',
    ],
    repos: [
      {
        label: { es: 'Repo Práctica 1 (GoF)', en: 'Repo Part 1 (GoF)' },
        url: 'https://github.com/i22sagus/mdas-practica1-equipo13',
      },
      {
        label: { es: 'Repo Práctica 2 (Refactor)', en: 'Repo Part 2 (Refactor)' },
        url: 'https://github.com/i22sagus/mdas-practica2-equipo13',
      },
    ],
  },
  {
    id: 'tcp-dice-game',
    origin: 'university',
    originBadge: { es: 'Proyecto universitario', en: 'University project' },
    categoryId: 'systems-net',
    categoryLabel: { es: 'Sistemas y Redes / C', en: 'Systems & Networks / C' },
    title: {
      es: 'Juego de Dados Multijugador sobre TCP/IP',
      en: 'Concurrent Multiplayer Dice Game over TCP/IP',
    },
    subtitle: {
      es: 'Servidor concurrente en C con multiplexación select()',
      en: 'Concurrent C client-server architecture with select() multiplexing',
    },
    shortSummary: {
      es: 'Co-desarrollado en C (17/30 commits) con arquitectura cliente-servidor TCP/IP y multiplexación select() (hasta 20 clientes y 5 partidas simultáneas), registro/autenticación con persistencia e interfaz ANSI.',
      en: 'Co-developed in C (17/30 commits) with TCP/IP client-server architecture and select() multiplexing (up to 20 clients & 5 concurrent matches), persistent auth, and ANSI terminal UI.',
    },
    fullSummary: {
      es: 'Co-desarrollado en C (17/30 commits) con arquitectura cliente-servidor TCP/IP y multiplexación select() (hasta 20 clientes y 5 partidas simultáneas), registro/autenticación con persistencia e interfaz de terminal ANSI.',
      en: 'Co-developed in C (17/30 commits) implementing a TCP/IP client-server architecture with select() I/O multiplexing supporting up to 20 concurrent clients and 5 simultaneous matches, persistent user registration/authentication, and an ANSI terminal interface.',
    },
    facts: [
      { es: '17/30 commits en C', en: '17/30 commits in C' },
      { es: 'Hasta 20 clientes y 5 partidas simultáneas', en: 'Up to 20 clients & 5 simultaneous matches' },
    ],
    highlights: [
      {
        es: 'Multiplexación de sockets POSIX mediante select() para atender hasta 20 clientes y 5 partidas a la vez.',
        en: 'POSIX socket multiplexing with select() handling up to 20 clients and 5 concurrent games.',
      },
      {
        es: 'Sistema de registro y autenticación de jugadores con persistencia en servidor.',
        en: 'Player registration and authentication backed by server-side persistence.',
      },
      {
        es: 'Cliente interactivo con interfaz de terminal enriquecida mediante códigos ANSI.',
        en: 'Interactive client featuring an ANSI-formatted terminal UI.',
      },
    ],
    tech: ['C', { es: 'Sockets TCP/IP', en: 'TCP/IP Sockets' }, 'select()', 'Linux', 'ANSI Terminal'],
    repos: [
      {
        label: { es: 'Ver en GitHub', en: 'View on GitHub' },
        url: 'https://github.com/i22sagus/tcp-dice-game-c',
      },
    ],
  },
  {
    id: 'apache-cdn-streaming',
    origin: 'university',
    originBadge: { es: 'Proyecto universitario', en: 'University project' },
    categoryId: 'systems-net',
    categoryLabel: { es: 'Sistemas y Redes', en: 'Systems & Networks' },
    title: {
      es: 'Apache HTTP desde fuente y CDN Streaming',
      en: 'Apache HTTP Server from Source & CDN Streaming',
    },
    subtitle: {
      es: 'Compilación de Apache 2.4 en Linux y caching distribuido',
      en: 'Compiling Apache 2.4 on Linux & distributed asset caching demo',
    },
    shortSummary: {
      es: 'Compilación y configuración de Apache HTTP Server 2.4 desde fuente en Linux (APR/PCRE/Expat, virtual hosts, htpasswd, depuración con logs y telnet) y demo documentada de caching CDN con GitHub y jsDelivr.',
      en: 'Built and configured Apache HTTP Server 2.4 from source on Linux (APR/PCRE/Expat, virtual hosts, htpasswd, logs & telnet debugging) alongside a documented CDN caching demo with GitHub and jsDelivr.',
    },
    fullSummary: {
      es: 'Compilación y configuración de Apache HTTP Server 2.4 desde código fuente en Linux (APR/PCRE/Expat, virtual hosts, htpasswd, depuración con logs y telnet) junto a demostración documentada de caching distribuido con GitHub y jsDelivr.',
      en: 'Compiled and configured Apache HTTP Server 2.4 from source on Linux (APR/PCRE/Expat, virtual hosts, htpasswd authentication, log & telnet protocol debugging) paired with a documented distributed caching demonstration using GitHub and jsDelivr.',
    },
    facts: [
      { es: 'Apache HTTP 2.4 desde código fuente', en: 'Apache HTTP 2.4 compiled from source' },
      { es: 'Virtual hosts, htpasswd y jsDelivr CDN', en: 'Virtual hosts, htpasswd & jsDelivr CDN' },
    ],
    highlights: [
      {
        es: 'Compilación desde fuente en Linux resolviendo dependencias nativas (APR, PCRE, Expat).',
        en: 'Source build on Linux resolving native dependencies (APR, PCRE, Expat).',
      },
      {
        es: 'Configuración de virtual hosts, autenticación htpasswd y depuración HTTP manual con logs y telnet.',
        en: 'Configured virtual hosts, htpasswd auth, and low-level HTTP debugging via logs and telnet.',
      },
      {
        es: 'Demostración documentada de distribución y caching de recursos estáticos con GitHub y jsDelivr.',
        en: 'Documented static asset delivery and distributed caching demo with GitHub and jsDelivr.',
      },
    ],
    tech: ['Linux', 'Apache HTTP 2.4', 'APR / PCRE', 'Virtual Hosts', 'htpasswd', 'jsDelivr CDN', 'HTTP'],
    repos: [
      {
        label: { es: 'Ver en GitHub', en: 'View on GitHub' },
        url: 'https://github.com/i22sagus/cdn-asset-streaming-demo',
      },
    ],
  },
];
