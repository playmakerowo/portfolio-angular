/**
 * Catálogo de proyectos: sección Proyectos (ProjectsComponent) y marquee del hero.
 *
 * Añadir un proyecto:
 * 1. Imágenes en src/assets/img/projects/: captura original (`<nombre>.png`, `image.src`), su
 *    versión `<nombre>.webp` (≤1280 px de ancho, `image.webp`) y una miniatura webp
 *    de ≤640 px de ancho en `thumbs/<nombre>.webp` (`thumb`); si el webp principal ya mide ≤640 px,
 *    `thumb` apunta a él. Indicar width/height reales (evitan CLS).
 * 2. Añadir la entrada abajo; el orden del array es el orden en pantalla.
 * 3. `featured: true` lo muestra arriba; si no, va al desplegable "Ver más proyectos".
 * 4. Demo web incrustable: su ruta debe estar en EMBED_RULES (demo-modal/embed-allowlist.ts) y su URL completa
 *    (origen + ruta) en la CSP frame-src de index.html; si no, el botón de demo abre una pestaña nueva.
 */

/** Enlace con etiqueta (p. ej. botón de demo). */
export interface ProjectLink {
  /** Texto del botón (p. ej. "Probar", "Google Play"). */
  label: string;
  /** URL absoluta. */
  url: string;
}

/** Proyecto del portafolio. */
export interface Project {
  /** Identificador único (clave de `track` y de la miniatura del marquee). */
  id: string;
  /** Nombre visible. */
  name: string;
  /** Tipo: solo los 'Web' pueden abrir su demo en el modal. */
  kind: 'Web' | 'Móvil';
  /** Resumen en primera persona, orientado a logros. */
  summary: string;
  /** Logros/funciones; en tiles destacados se muestran como máximo 4. */
  highlights: string[];
  /** Tecnologías (chips); se muestran 5 y el resto como "+N". */
  stack: string[];
  /**
   * Captura principal: `src` (png/jpg de respaldo) con su tamaño intrínseco, `alt` descriptivo y
   * `webp` (fuente preferida en `<picture>`, con su ancho para el srcset).
   */
  image: { src: string; alt: string; width: number; height: number; webp: { src: string; width: number } };
  /** Miniatura ligera (webp ≤640 px): marquee del hero y candidata pequeña del srcset. */
  thumb?: { src: string; width: number; height: number };
  /** Demo pública (web o tienda); se omite si no hay. */
  demo?: ProjectLink;
  /**
   * Si la demo web (en lista blanca) se abre en un modal con iframe. Por defecto true;
   * poner false si el sitio rechaza ser incrustado (X-Frame-Options / CSP frame-ancestors).
   */
  embeddable?: boolean;
  /**
   * Añade `allow-same-origin` al sandbox del iframe (p. ej. demos que usan localStorage).
   * Riesgo aceptado: comparte origen con el portafolio; solo repos propios.
   * SECURITY: con allow-scripts + allow-same-origin la demo podría acceder al portafolio; no activar
   * para código de terceros.
   */
  sameOrigin?: boolean;
  /** Proyecto destacado: se muestra arriba con sus logros visibles; el resto va en "Ver más proyectos". */
  featured?: boolean;
  /** Estado de publicación (p. ej. pruebas cerradas); se muestra como insignia. */
  status?: string;
  /** URL del repositorio (botón "Código"). */
  repo: string;
}

/** Proyectos en orden de aparición. */
export const PROJECTS: readonly Project[] = [
  {
    id: 'qr-app',
    name: 'Lector QR: Escáner y Creador',
    kind: 'Móvil',
    summary: 'Publiqué en Google Play un lector y generador de códigos QR y de barras sin anuncios, hecho con React Native y Expo.',
    highlights: [
      'Escaneo desde la cámara o desde imágenes de la galería',
      'Generación de códigos QR propios para guardar y compartir',
      'Historial de escaneos persistido en el dispositivo',
      'Definí requisitos y arquitectura, y desarrollé con OpenCode y Claude revisando y probando cada entrega.',
    ],
    stack: ['React Native', 'Expo', 'JavaScript', 'Android', 'OpenCode', 'Claude'],
    featured: true,
    image: { src: 'assets/img/projects/qrapp.png', alt: 'Portada de Lector QR en Google Play con tres pantallas del escáner', width: 526, height: 296, webp: { src: 'assets/img/projects/qrapp.webp', width: 526 } },
    thumb: { src: 'assets/img/projects/qrapp.webp', width: 526, height: 296 },
    demo: { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=qr.reader.app' },
    repo: 'https://github.com/playmakerowo/APP-QR',
  },
  {
    id: 'metro-launcher-tv',
    name: 'Metro Launcher TV',
    kind: 'Móvil',
    summary: 'Creé un launcher para Android TV con mosaicos estilo Metro, pensado para ir fluido en televisores modestos (APK de ~2 MB), con Kotlin y Jetpack Compose.',
    highlights: [
      'Mosaicos, secciones, carpetas y buscador; reordenar con el control remoto o arrastrando',
      'Widgets de tiempo (Open-Meteo), calendario y estado del sistema; fondos y sonidos personalizables',
      '19 idiomas y dos variantes de compilación: APK libre y AAB para Google Play; sin cuentas ni analítica',
      'Definí requisitos y arquitectura, y desarrollé con OpenCode y Claude revisando y probando cada entrega.',
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'Android TV', 'OpenCode', 'Claude'],
    featured: true,
    image: { src: 'assets/img/projects/metro-launcher-tv.png', alt: 'Portada de Metro Launcher con pantallas de TV mostrando mosaicos estilo Metro', width: 526, height: 296, webp: { src: 'assets/img/projects/metro-launcher-tv.webp', width: 526 } },
    thumb: { src: 'assets/img/projects/metro-launcher-tv.webp', width: 526, height: 296 },
    status: 'En pruebas cerradas en Google Play',
    repo: 'https://github.com/playmakerowo/MetroLauncher',
  },
  {
    id: 'pantalla-trasera',
    name: 'Pantalla Trasera',
    kind: 'Móvil',
    summary: 'Desarrollé una app libre (GPL-3.0) para usar la pantalla trasera del Honor Play 20a sin root: imágenes, GIF, dibujo, espejo de pantalla y reloj.',
    highlights: [
      'Recorte de imágenes y GIF, dibujo libre y pixel art; espejo de pantalla con giro y vista previa en vivo',
      'Ajustes de energía, brillo automático, mosaico de Ajustes rápidos, widget y reanudación automática',
      'Privacidad: sin permiso de internet ni analíticas; mascota opcional con minijuegos',
      'Definí requisitos y arquitectura, y desarrollé con OpenCode y Claude revisando y probando cada entrega.',
    ],
    stack: ['Kotlin', 'Android', 'Shell', 'OpenCode', 'Claude'],
    featured: true,
    image: { src: 'assets/img/projects/pantalla-trasera.png', alt: 'Pantallas de la app Pantalla Trasera: reloj, pixel art, dibujo libre, espejo y energía', width: 830, height: 320, webp: { src: 'assets/img/projects/pantalla-trasera.webp', width: 830 } },
    thumb: { src: 'assets/img/projects/thumbs/pantalla-trasera.webp', width: 640, height: 247 },
    repo: 'https://github.com/playmakerowo/honor-play-20a-rear-display',
  },
    {
    id: 'Control-Gastos',
    name: 'Control de Gastos',
    kind: 'Móvil',
    summary: 'Desarrollé una app móvil para controlar gastos personales o del hogar por periodos, con base de datos local en SQLite.',
    highlights: [
      'Registro de productos y servicios por categoría, hogar y periodo',
      'Comparación de gastos estimados y reales, y cálculo de ahorros',
      'Gráficos y resúmenes mensuales',
      'Capa de datos con consultas CRUD en SQLite y datos iniciales al primer arranque',
    ],
    stack: ['React Native', 'SQLite', 'JavaScript', 'Expo'],
    featured: true,
    image: { src: 'assets/img/projects/ControlGastos.png', alt: 'Pantalla de la aplicación Control de Gastos', width: 1600, height: 1187, webp: { src: 'assets/img/projects/ControlGastos.webp', width: 1280 } },
    thumb: { src: 'assets/img/projects/thumbs/ControlGastos.webp', width: 640, height: 475 },
    repo: 'https://github.com/playmakerowo/AppGastosExpoV1',
  },
      {
    id: 'Wordle Mobile',
    name: 'Wordle Mobile',
    kind: 'Móvil',
    summary: 'Desarrollé una versión móvil del juego de adivinar palabras Wordle con React Native y Expo.',
    highlights: [
      'Lógica del juego de adivinar la palabra en intentos limitados',
      'Teclado en pantalla diseñado para dispositivos móviles',
    ],
    stack: ['React Native', 'SQLite', 'JavaScript', 'Expo'],
    image: { src: 'assets/img/projects/WordleMovil.png', alt: 'Pantalla de la aplicación Wordle Mobile', width: 1600, height: 1187, webp: { src: 'assets/img/projects/WordleMovil.webp', width: 1280 } },
    thumb: { src: 'assets/img/projects/thumbs/WordleMovil.webp', width: 640, height: 475 },
    repo: 'https://github.com/playmakerowo/Wordle-Mobile',
  },
  {
    id: 'pokedex',
    name: 'Pokedex',
    kind: 'Web',
    summary: 'Construí un buscador de Pokémon (Pokédex) que consume una API, como proyecto de mi certificación de JavaScript en freeCodeCamp.',
    highlights: [
      'Consume la PokéAPI de freeCodeCamp',
      'Manejo de estructuras de datos en JavaScript',
      'Proyecto funcional en un único archivo',
    ],
    stack: ['JavaScript', 'HTML', 'CSS'],
    image: { src: 'assets/img/projects/pokedex.png', alt: 'Buscador de la Pokedex mostrando la ficha de Lucario', width: 1600, height: 924, webp: { src: 'assets/img/projects/pokedex.webp', width: 1280 } },
    thumb: { src: 'assets/img/projects/thumbs/pokedex.webp', width: 640, height: 369 },
    demo: { label: 'Probar', url: 'https://playmakerowo.github.io/pokedex/' },
    repo: 'https://github.com/playmakerowo/pokedex',
  },
  {
    id: 'game-questions',
    name: 'Game Questions',
    kind: 'Web',
    summary: 'Desarrollé un minijuego web de preguntas de verdadero o falso con Angular.',
    highlights: [
      'Preguntas obtenidas desde la API de Open Trivia DB',
      'Uso de localStorage en el navegador',
    ],
    stack: ['Angular 17', 'TypeScript', 'SCSS'],
    image: { src: 'assets/img/projects/gameQuestions.png', alt: 'Pantalla del juego Game Questions', width: 1163, height: 618, webp: { src: 'assets/img/projects/gameQuestions.webp', width: 1163 } },
    thumb: { src: 'assets/img/projects/thumbs/gameQuestions.webp', width: 640, height: 340 },
    demo: { label: 'Jugar', url: 'https://playmakerowo.github.io/Games-Questions/' },
    // Usa localStorage: requiere allow-same-origin en el iframe (riesgo aceptado, repo propio).
    sameOrigin: true,
    repo: 'https://github.com/playmakerowo/Games-Questions',
  },
  {
    id: 'social-duoc',
    name: 'Social Duoc',
    kind: 'Web',
    summary: 'Desarrollé, como proyecto de título, una plataforma web para fomentar la comunicación entre integrantes de una institución.',
    highlights: [
      'Chat privado y grupal en tiempo real, con administración de grupos',
      'Notificaciones con Firebase',
      'Administración con gestor de contenido',
      'Personalización de perfil',
    ],
    stack: ['Django', 'jQuery', 'DataTables', 'Ajax', 'Firebase'],
    image: { src: 'assets/img/projects/socialDuoc.png', alt: 'Muro de publicaciones de Social Duoc', width: 1272, height: 741, webp: { src: 'assets/img/projects/socialDuoc.webp', width: 1272 } },
    thumb: { src: 'assets/img/projects/thumbs/socialDuoc.webp', width: 640, height: 373 },
    repo: 'https://github.com/playmakerowo/tesis_red_social',
  },
];
