# AGENTS.md

Guía para agentes IA (OpenCode) en este repo.

## Proyecto
- Angular 22 standalone + signals, SCSS, builders `@angular/build`, hash routing.
- Página única: secciones en bandas de fondo alternas (`src/styles.scss`: `--band-alt`, `--band-hero`, solo tema oscuro).
- Contenido en `src/app/data/*.data.ts`. Idioma del sitio: español; voz en primera persona; logros antes que títulos.
- Verificar: `npm run build` y `CHROME_BIN=/usr/bin/brave-browser npx ng test --watch=false --browsers=ChromeHeadless`.

## Agentes (`.opencode/agents/`)

| Agente | Modo | Modelo | Rol | Puede editar |
|---|---|---|---|---|
| Orchestrator | primary | opus | Requerimientos, plan, delegación en inglés, monitoreo, docs | solo `*.md` |
| Coder | subagent | opus | Implementa código | todo |
| Designer | subagent | opus | Spec UI/UX, identidad, fondos, copy | nada |
| reviewer | subagent | opus | Code review | nada |
| Security | subagent | opus | Auditoría de seguridad | nada |
| Tester | subagent | sonnet | Build + tests | solo `*.spec.ts` |

Flujo: Orchestrator → (Designer) → Coder (verifica con `npm run build`) → reviewer en cambios grandes (+ Security si hay inputs/deps) → Orchestrator actualiza docs.
El usuario prueba manualmente: Tester y tests unitarios solo bajo petición explícita.

**Git/versiones:** ningún agente (incluido el Orchestrator) hace commit, tag, push, ramas, releases ni cambia versiones salvo petición explícita del usuario. Tampoco lo sugieren ni lo recuerdan.

## Skills
Gestionadas con skills.sh (`npx skills check|update`), lock en `skills-lock.json`, instaladas en `.agents/skills` (enlazadas en `.claude/skills`).
Incluye: angular-developer, frontend-design, accessibility, seo, performance, core-web-vitals, web-design-guidelines, typescript-advanced-types, entre otras.

## Convenciones de UI
- Fondos dedicados por área con `.band--image` + `--band-image` (jpg + webp vía image-set) y velo oscuro (~48–56%) + filtro suave en la imagen; texto siempre AA (glow o panel detrás del texto sobre foto).
- Fondos "pinned": contenedor `.band__bg` con `clip-path: inset(0)` + capa `position: sticky; top: 0; height: 100lvh` (no usar `background-attachment: fixed`).
- Animaciones (carrusel, crossfade, indicador del navbar) deben respetar `prefers-reduced-motion`.
- Enlaces a secciones: `routerLink="/" fragment="<id>"` (hash routing), nunca `href="#id"`.

- Demos web en modal (`demo-modal`): iframe aislado sin `allow-same-origin` por defecto (el portafolio comparte origen con las demos en GitHub Pages). Excepción por proyecto con `sameOrigin: true` (riesgo aceptado, solo repos propios; hoy Game Questions). Allowlist de rutas en `isEmbeddableUrl`.
- Solo tema oscuro (modo claro eliminado). Componentes pequeños y de una responsabilidad (≲150 líneas TS, ≤2 kB SCSS); estilos compartidos en `styles.scss`.
- Documentar código en español con JSDoc y marcadores `SECURITY:`, `A11Y:`, `PERF:` (ver `docs/ARCHITECTURE.md`).

## Pendiente
- (nada pendiente)
