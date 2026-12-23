# Arquitectura y guía de auditoría

Portafolio de una sola página. Angular 22 standalone + signals, solo tema oscuro, hash routing, desplegado en GitHub Pages (`https://playmakerowo.github.io/portfolio-angular/`). Sin backend.

## Árbol de componentes

```
AppComponent (app.component.*)        skip-link, navbar, <router-outlet>, footer
├─ NavbarComponent                    switch de 5 secciones; scroll-spy en navbar/scroll-spy.ts
├─ HomeComponent (views/home)         orden de bandas y secciones
│  ├─ HeroMarqueeComponent            carrusel decorativo con thumbs de PROJECTS
│  ├─ ExperienciaComponent            tarjeta "+3 años" + hijos:
│  │  ├─ TimelineComponent            trayectoria laboral
│  │  ├─ EducationComponent           formación (Duoc UC, TOEIC)
│  │  └─ CertificationsComponent      credenciales + módulos Duoc
│  ├─ SkillsComponent                 grupos de herramientas en tarjetas
│  ├─ SobreMiComponent                datos y hobbies
│  │  └─ AboutBackgroundComponent     crossfade automático + cambio por hover/foco
│  ├─ ProjectsComponent               destacados (`featured`)
│  │  ├─ ProjectCardComponent         tarjeta; abre demo en modal o pestaña
│  │  ├─ ProjectsMoreComponent        panel "Ver más" animado (inert al cerrar)
│  │  └─ DemoModalComponent           <dialog> + iframe sandbox
│  └─ ContactoComponent               intro
│     └─ ContactFormComponent         estado + envío; web3forms.ts (API), contact-validation.ts, contact-links.ts (mailto/WhatsApp)
└─ FooterComponent                    LinkedIn, GitHub, CV (CvButtonComponent)
```

Directivas compartidas (`shared/`): `reveal` (aparición al hacer scroll), `parallax`, `count-up`; `viewport.ts` centraliza `prefers-reduced-motion` y guardas de navegador.

## Contenido (editar sin tocar componentes)

| Archivo | Contenido |
|---|---|
| `data/experience.data.ts` | logro, trayectoria, formación, certificaciones |
| `data/about.data.ts` | datos, hobbies, fondos rotativos (`ABOUT_BACKGROUNDS`) |
| `data/projects.data.ts` | proyectos (`featured`, `status`, `demo`, `embeddable`, `sameOrigin`, imágenes png/webp/thumb) |
| `data/contact.data.ts` | correo, LinkedIn, GitHub, WhatsApp, CV, key Web3Forms |
| `components/skills/skills.component.ts` | grupos de herramientas |

Cada archivo documenta sus campos y cómo agregar una entrada.

## Estilos

`src/styles.scss` (comentado por secciones): tokens, layout, bandas y fondos "pinned" (contenedor con `clip-path: inset(0)` + capa `position: sticky; height: 100lvh`; no se usa `background-attachment: fixed`), componentes compartidos (`.card--accent`, `.panel`, `.mosaic`, `.chips`, `.on-photo`…), utilidades. Presupuesto: ≤2 kB de SCSS por componente.

## Guía de auditoría manual

Buscar marcadores en el código:

```
grep -rn "SECURITY:" src   # decisiones de seguridad
grep -rn "A11Y:" src       # accesibilidad
grep -rn "PERF:" src       # rendimiento
```

Puntos sensibles:

1. **Modal de demos y credenciales** (`demo-modal.component.ts`, `embed-allowlist.ts`): también abre credenciales (iframe de `https://www.hackerrank.com/certificates/iframe/<id>`, origen distinto ⇒ `allow-same-origin` seguro ahí; o imagen local + enlace de verificación, p. ej. freeCodeCamp que bloquea iframes). Allowlist por origen y ruta validada con `URL` (https, origen exacto, sin credenciales, prefijo de ruta). `bypassSecurityTrustResourceUrl` solo tras validar. Sandbox sin `allow-same-origin` salvo proyectos con `sameOrigin: true` (riesgo aceptado: Game Questions comparte origen con el portafolio). Al agregar una demo: actualizar `EMBED_PATHS` y `frame-src` en `index.html`.
2. **CSP** (`src/index.html`, meta): `frame-src` limitado a las rutas exactas de `EMBED_PATHS` (deben coincidir); sin `connect-src`/`default-src` (fetch libre, decisión consciente), `object-src 'none'`, `base-uri 'self'`. `frame-ancestors` no aplica en meta (limitación de GitHub Pages).
3. **Formulario** (`contact-form.component.ts`, `web3forms.ts`): key pública por diseño; honeypot; timeout 15 s (AbortController); bloqueo de 30 s tras éxito; fallback mailto con `encodeURIComponent`.
4. **Enlaces externos**: `target="_blank"` siempre con `rel="noopener noreferrer"`.
5. **Datos personales públicos**: correo y teléfono (WhatsApp) quedan expuestos en el sitio por decisión del usuario.
6. **Recursos de terceros**: fuentes de Google Fonts (el build las descarga; puede fallar sin red), iconos de simple-icons guardados localmente.

## Verificación

- `npm run build`: sin warnings.
- `CHROME_BIN=/usr/bin/brave-browser npx ng test --watch=false --browsers=ChromeHeadless` (17 specs). El usuario prueba manualmente; los tests corren solo bajo petición.
