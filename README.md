# exenz-dev.github.io — Portfolio Web

Código fuente del portfolio web desplegado en **https://exenz-dev.github.io/**. Diseñado como una SPA *one-page* modular con estética **Bento + glassmorphism** en esquema monocromático blanco y negro, interactividad fluida en tiempo real y despliegue estático continuo mediante GitHub Actions.

---

## Stack tecnológico

| Capa | Tecnología | Uso principal |
| :--- | :--- | :--- |
| **UI & Lenguaje** | React 19 + TypeScript 5.7 | Componentes tipados en modo estricto (`strict: true`) |
| **Bundler** | Vite 6 | Desarrollo rápido y build estático con rutas relativas (`base: './'`) |
| **Estilos** | Tailwind CSS v4 (`@tailwindcss/vite`) | Diseño responsive y sistema de tokens mediante variables CSS |
| **Animaciones** | Framer Motion 12 | Transiciones *spring*, `layoutId`, `AnimatePresence` y microinteracciones 3D |
| **Fondo interactivo** | HTML5 Canvas 2D API | Malla magnética reactiva al puntero con física de resorte a 60 fps |
| **Iconografía** | Lucide React + SVGs locales | Iconos vectoriales sin peticiones externas en tiempo de ejecución |
| **Tipografía** | Plus Jakarta Sans, Inter y JetBrains Mono | Jerarquía display, cuerpo legible y metadatos técnicos monospace |
| **CI/CD y Hosting** | GitHub Actions + GitHub Pages | Compilación (`tsc -b && vite build`) y publicación automática en `main` |

---

## Decisiones de arquitectura e implementación

### 1. Sistema de diseño por tokens y soporte claro/oscuro
- Definido íntegramente con **CSS Custom Properties** en `src/index.css` (`--bg-base`, `--bg-surface`, `--border-subtle`, `--accent`, `--accent-foreground`, etc.).
- **Modo oscuro por defecto** con selector instantáneo claro/oscuro persistido en `localStorage` (`ThemeContext.tsx`) y un script bloqueante mínimo en `index.html` para evitar *flash* de tema al cargar.
- **Paletas reversibles:** soporta conmutación mediante el atributo `data-palette` en `<html>` (`monochrome` activa por defecto y `cobalt` conservada en `src/index.css`).

### 2. Fondo reactivo en Canvas (`InteractiveBackground.tsx`)
- Retícula arquitectónica renderizada en un `<canvas>` fijo a pantalla completa (`pointer-events-none`) detrás de las superficies translúcidas `backdrop-filter: blur(16px)`.
- **Física de resorte por nodo:** cada punto calcula desplazamiento magnético suave alrededor del cursor, teje vectores entre vecinos activados, genera un halo radial y responde al clic con una onda expansiva circular.
- **Presets configurables:** incluye tres niveles de intensidad (`subtle`, `balanced` y `expressive`) seleccionables desde una constante.
- **Optimización y accesibilidad:** escalado `devicePixelRatio` limitado a `2`, pausa automática del bucle `requestAnimationFrame` cuando la pestaña está oculta (`visibilityState`), exclusión de punteros táctiles y renderizado estático inmediato si el sistema tiene activo `prefers-reduced-motion`.

### 3. Tarjetas Bento interactivas (`BentoCard.tsx`)
- Seguimiento del puntero con `useMotionValue`, `useSpring` y `useMotionTemplate` de Framer Motion para aplicar inclinación 3D sutil (`rotateX`/`rotateY`) y un *spotlight* radial en superficie y borde.
- Separación explícita entre transiciones CSS (`border-color`, `box-shadow`) y transformaciones gestionadas por Framer Motion para evitar conflictos de *frames* al mover el cursor.

### 4. Internacionalización bilingüe (`LanguageContext.tsx`)
- Cambio instantáneo `ES / EN` sin recarga de página ni dependencias pesadas de i18n, con contenidos desacoplados en `src/data/` (`profile.ts`, `stack.ts`, `projects.ts`).
- Actualización reactiva del atributo `<html lang>` y de `document.title` al cambiar de idioma.

### 5. Filtrado animado y modal accesible (`Projects.tsx`, `ProjectModal.tsx`)
- Filtrado por categorías con píldora compartida (`layoutId`) y reorganización fluida de tarjetas (`AnimatePresence mode="popLayout"`).
- Modal de detalle técnico con `role="dialog"`, `aria-modal="true"`, bloqueo de scroll en `body`, atrapado de foco con `Tab`, cierre con `Escape` y restauración automática del foco al elemento disparador.

### 6. Accesibilidad y SEO
- Landmarks semánticos (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), enlace *Skip to main content*, indicadores `:focus-visible` y respeto global a `prefers-reduced-motion` mediante `<MotionConfig reducedMotion="user">` y reglas CSS.
- Metatags Open Graph y Twitter Cards con miniatura personalizada (`public/og-preview.png`, `1200×630`).

---

## Estructura del proyecto

```text
.
├── .github/workflows/
│   └── deploy.yml                # Pipeline CI/CD de build y despliegue en GitHub Pages
├── public/
│   ├── cv_sergio_sampedro.pdf    # CV descargable enlazado desde la interfaz
│   ├── favicon.svg               # Favicon vectorial monocromático
│   ├── og-preview.png            # Miniatura Open Graph (1200×630)
│   └── profile.jpg               # Retrato utilizado en la tarjeta del Hero
├── index.html                    # Metatags SEO/OG, carga de fuentes y script anti-flash
├── vite.config.ts                # Configuración de Vite 6 + plugin de Tailwind CSS v4
└── src/
    ├── main.tsx                  # Punto de entrada y proveedores raíz
    ├── App.tsx                   # Composición de secciones, MotionConfig y barra de scroll
    ├── index.css                 # Tokens de color (dark/light + paletas) y utilidades glass
    ├── context/
    │   ├── ThemeContext.tsx      # Estado y persistencia del modo oscuro/claro
    │   └── LanguageContext.tsx   # Selector bilingüe ES / EN
    ├── data/
    │   ├── profile.ts            # Datos de navegación, perfil, formación y contacto
    │   ├── stack.ts              # Categorías e ítems del stack técnico
    │   └── projects.ts           # Catálogo tipado y bilingüe de proyectos
    └── components/
        ├── InteractiveBackground.tsx
        ├── BentoCard.tsx
        ├── BrandIcons.tsx
        ├── Navbar.tsx
        ├── Hero.tsx
        ├── About.tsx
        ├── Projects.tsx
        ├── ProjectModal.tsx
        ├── TechStack.tsx
        ├── Education.tsx
        ├── Contact.tsx
        └── Footer.tsx
```

---

## Desarrollo local

Requisitos: **Node.js 20+** y **npm**.

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo con HMR
npm run dev

# Comprobación estricta de tipos + build de producción (genera dist/)
npm run build

# Previsualizar el build de producción localmente
npm run preview
```

---

## Despliegue (CI/CD)

El workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) se ejecuta automáticamente en cada `push` a la rama `main` (o manualmente vía `workflow_dispatch`):

1. Instala dependencias de forma reproducible con `npm ci` en Node.js 22.
2. Verifica tipos y genera el bundle estático con `npm run build` (`tsc -b && vite build`).
3. Empaqueta `./dist` con `actions/upload-pages-artifact` y lo publica en GitHub Pages mediante `actions/deploy-pages`.
