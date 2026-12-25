# Portfolio — Sergio Sampedro Guerrero

Portfolio web personal de **Sergio Sampedro Guerrero**, estudiante de último curso del Grado en Ingeniería Informática (Mención en Ingeniería del Software, EPSC · Universidad de Córdoba).

## Stack de la web

- **React 19 + TypeScript + Vite 6**
- **Tailwind CSS v4** (tokens de diseño en modo oscuro por defecto y modo claro con selector)
- **Framer Motion** (animaciones de layout al filtrar proyectos, tarjetas Bento con spotlight cobalto e inclinación reactiva, modal accesible y soporte para `prefers-reduced-motion`)
- **Bilingüe ES / EN** sin recarga de página

## Sustituir tu foto y tu CV definitivo

Antes de publicar, reemplaza los dos archivos de ejemplo en la carpeta `public/` manteniendo exactamente el mismo nombre:

1. **Foto profesional:** `public/profile.jpg` (recomendado formato cuadrado o vertical `4:5`, buena iluminación y peso optimizado < 400 KB).
2. **Currículum en PDF:** `public/cv_sergio_sampedro.pdf` (es el archivo que enlazan todos los botones «Descargar CV»).

## Desarrollo local

```bash
npm install
npm run dev
```

Compilar para producción y previsualizar:

```bash
npm run build
npm run preview
```

## Despliegue en GitHub Pages (`exenz-dev`)

El proyecto ya incluye el workflow `.github/workflows/deploy.yml` y usa `base: './'` en `vite.config.ts`, por lo que funciona tanto en `https://exenz-dev.github.io/` como en cualquier repositorio de proyecto (`https://exenz-dev.github.io/<nombre-repo>/`).

1. Sube el proyecto a un repositorio en tu cuenta `exenz-dev` (por ejemplo, `exenz-dev.github.io`) en la rama `main`.
2. En GitHub, abre **Settings → Pages → Build and deployment → Source** y selecciona **GitHub Actions**.
3. Cada `push` a `main` compilará y publicará automáticamente el portfolio.
