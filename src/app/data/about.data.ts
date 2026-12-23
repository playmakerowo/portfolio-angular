/**
 * Contenido de la sección "Sobre mí" (SobreMiComponent): fondos rotativos, datos y hobbies.
 *
 * Añadir un fondo: exportar la foto en src/assets/img/backgrounds como .webp + .jpg/.png y añadir
 * una entrada a ABOUT_BACKGROUNDS. Para asociarla a una tarjeta, poner su `key` en el campo `bg`.
 */

/** Imagen de fondo de la banda "Sobre mí" (crossfade automático y al pasar por una tarjeta). */
export interface AboutBackground {
  /** Identificador único, referenciado desde `bg` de datos/hobbies. */
  key: string;
  /** Ruta de la imagen webp (formato principal). */
  webp: string;
  /** Fallback raster (jpg o png). */
  jpg: string;
}

/** Tarjeta de la lista "Datos". */
export interface AboutFact {
  /** Etiqueta corta (p. ej. "Ubicación"). */
  label: string;
  /** Texto de la tarjeta (primera persona). */
  value: string;
  /** Clave de ABOUT_BACKGROUNDS que se muestra al enfocar o pasar sobre la tarjeta. */
  bg?: string;
}

/** Tarjeta de la lista "Hobbies". */
export interface Hobby {
  /** Título (h4) de la tarjeta. */
  title: string;
  /** Descripción breve. */
  detail: string;
  /** Clave de ABOUT_BACKGROUNDS que se muestra al enfocar o pasar sobre la tarjeta. */
  bg?: string;
}

/** Fondos en orden de rotación; añadir más entradas basta para ampliar el ciclo. */
export const ABOUT_BACKGROUNDS: readonly AboutBackground[] = [
  { key: 'sobre-mi', webp: 'assets/img/backgrounds/sobre-mi.webp', jpg: 'assets/img/backgrounds/sobre-mi.jpg' },
  { key: 'setup', webp: 'assets/img/backgrounds/setup.webp', jpg: 'assets/img/backgrounds/setup.jpg' },
  { key: 'apps', webp: 'assets/img/backgrounds/apps.webp', jpg: 'assets/img/backgrounds/apps.png' },
  { key: 'puzzle', webp: 'assets/img/backgrounds/puzzle.webp', jpg: 'assets/img/backgrounds/puzzle.jpg' },
  { key: 'conversacion', webp: 'assets/img/backgrounds/conversacion.webp', jpg: 'assets/img/backgrounds/conversacion.jpg' },
  { key: 'puerta', webp: 'assets/img/backgrounds/puerta.webp', jpg: 'assets/img/backgrounds/puerta.jpg' },
  { key: 'videojuegos', webp: 'assets/img/backgrounds/videojuegos.webp', jpg: 'assets/img/backgrounds/videojuegos.jpg' },
];

/** Tarjetas "Datos", en orden de aparición. */
export const ABOUT_FACTS: AboutFact[] = [
  {
    label: 'Resolver problemas',
    value: 'Me gusta resolver problemas lógicos y entender cómo funcionan las cosas que me rodean: software y hardware cerrado, mejoras en el área TI o la producción de películas y videojuegos. Cuando algo me llama la atención, me enfoco hasta comprenderlo.',
    bg: 'puzzle',
  },
  {
    label: 'Escucho y ayudo',
    value: 'Hablo poco, pero me gusta mucho escuchar a los demás. Ofrecer ayuda a las personas de mi entorno es algo positivo que me ayuda a empatizar. Me considero alguien muy firme con mis principios.',
    bg: 'conversacion',
  },
  {
    label: 'Mirada analítica',
    value: 'Disfruto la música de todo tipo y los videojuegos. Me cuesta no ser analítico con películas y juegos: me fijo en la lógica, los argumentos y la coherencia. A veces eso me dificulta disfrutar algunas cosas, pero hace que disfrute aún más otras: una historia realmente coherente me deja disfrutarla sin repensarla, o incluso me premia por hacerlo. Es de las cosas que más me gustan.',
    bg: 'puerta',
  },
];

/** Tarjetas "Hobbies", en orden de aparición. */
export const HOBBIES: Hobby[] = [
  { title: 'Juegos de cartas', detail: 'Me gustan los juegos de cartas, principalmente Yu-Gi-Oh!', bg: 'sobre-mi' },
  {
    title: 'PC de escritorio',
    detail: 'Soy un entusiasta de la tecnología de PC: armo computadores como pasatiempo y me mantengo al día con las novedades del hardware.',
    bg: 'setup',
  },
  {
    title: 'Crear apps',
    detail: 'Me gusta crear aplicaciones móviles y web que resuelven problemas particulares que encuentro en mi día a día.',
    bg: 'apps',
  },
  {
    title: 'Videojuegos',
    detail: 'Juego videojuegos competitivos y de historia que amplían mi visión del mundo y me hacen replantear ideas que daba por hechas. Creo que el cambio es humano y que aprender de él nos ayuda a mejorar.',
    bg: 'videojuegos',
  },
];
