# Portafolio — Jorge Villagra

Portafolio personal: desarrollador web y móvil. Angular 22 (standalone, signals), SCSS, solo tema oscuro.

## Scripts

| Comando | Descripción |
|---|---|
| `npm start` | Servidor de desarrollo en http://localhost:4200 |
| `npm run build` | Build de producción (`dist/`) |
| `npm test -- --watch=false` | Tests unitarios (Karma + Jasmine) |

Sin Chrome instalado, indicar otro navegador Chromium:
`CHROME_BIN=/usr/bin/brave-browser npx ng test --watch=false --browsers=ChromeHeadless`

Builders: `@angular/build` (Vite/esbuild). Enrutado con hash (`withHashLocation`).

## Estructura

```
src/app/
  views/home/          Página única: hero + secciones en bandas
  components/          navbar, experiencia/{timeline,education,certifications}, skills, sobre-mi/about-background,
                       projects/{project-card,projects-more}, demo-modal, contacto/contact-form, footer, cv-button
  data/                Contenido editable: projects.data.ts, experience.data.ts, about.data.ts, contact.data.ts
  shared/              Directivas: reveal, parallax, count-up
src/styles.scss        Tokens globales y bandas de sección (.band, .band--alt, .band--hero)
```

## Contenido

- **Home** (`/`), secciones: `#inicio` (hero a pantalla completa con carrusel de capturas de proyectos) → `#experiencia` (logros + "Herramientas que he utilizado", fondo `codigo`) → `#sobre-mi` (datos y hobbies, fondo rotativo/hover) → `#proyectos` (mosaico con filtros; demos web en modal iframe aislado, allowlist en `demo-modal`) → `#contacto` (formulario mailto + copiar correo, email en `data/contact.data.ts`).
- Navbar: switch de 5 secciones con scroll-spy (IntersectionObserver).
- `/proyectos` redirige a `/#proyectos`.
- Editar contenido:
  - Logros, trayectoria laboral, formación y certificaciones: `data/experience.data.ts` (`count` opcional anima el número).
  - Proyectos destacados: `featured: true` en `data/projects.data.ts`; el resto queda bajo "Ver más proyectos".
  - Sobre mí: `data/about.data.ts` (items con `image` opcional = fondo al hover; lista de fondos rotativos).
  - Proyectos: `data/projects.data.ts`, mosaico de tarjetas; `status` opcional muestra un chip (ej. "En pruebas cerradas"); `demo` para enlace de tienda/demo (también alimenta el carrusel del hero vía `thumb`: webp 640px en `assets/img/projects/thumbs/`; generar uno al añadir un proyecto).
  - Herramientas: `components/skills/skills.component.ts` (`ext` opcional para SVG).
- Fondos: `src/assets/img/backgrounds/*.{jpg,webp}`. Bandas en `styles.scss`: `.band`, `.band--alt`, `.band--hero`, `.band--image` + `--band-image` (velo oscuro ~48–56 % + filtro suave para contraste AA).

## Arquitectura y auditoría

Ver [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) (árbol de componentes, marcadores `SECURITY:`/`A11Y:`/`PERF:`, puntos sensibles).

## Agentes IA

Ver [AGENTS.md](AGENTS.md).
