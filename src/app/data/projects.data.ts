export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  name: string;
  kind: 'Web' | 'Móvil';
  summary: string;
  highlights: string[];
  stack: string[];
  image: { src: string; alt: string; width: number; height: number };
  demo?: ProjectLink;
  repo: string;
}

export const PROJECTS: readonly Project[] = [
    {
    id: 'Control-Gastos',
    name: 'Control de Gastos',
    kind: 'Móvil',
    summary: 'Aplicación móvil para el control y seguimiento de gastos personales o empresariales.',
    highlights: [
      'Registro de productos y servicios',
      'Gastos estimados/reales y ahorros',
      'Graficos y resumenes de gastos mensuales',
      'Interfaz comoda para uso diario',
    ], 
    stack: ['React Native', 'SQLite', 'JavaScript', 'Expo'],
    image: { src: 'assets/img/projects/ControlGastos.png', alt: 'Pantalla de la aplicación Control de Gastos', width: 1272, height: 741 },
    repo: 'https://github.com/playmakerowo/AppGastosExpoV1',
  },
      {
    id: 'Wordle Mobile',
    name: 'Wordle Mobile',
    kind: 'Móvil',
    summary: 'Aplicación móvil del popular juego Wordle.',
    highlights: [
      'Versión móvil del juego Wordle',
      'Interfaz con teclado diseñado para dispositivos móviles',
    ], 
    stack: ['React Native', 'SQLite', 'JavaScript', 'Expo'],
    image: { src: 'assets/img/projects/WordleMovil.png', alt: 'Pantalla de la aplicación Wordle Mobile', width: 1272, height: 741 },
    repo: 'https://github.com/playmakerowo/Wordle-Mobile',
  },
  {
    id: 'pokedex',
    name: 'Pokedex',
    kind: 'Web',
    summary: 'Pokedex funcional creada como parte de mi certificación de JavaScript en freeCodeCamp.',
    highlights: [
      'Consume la PokéAPI de freeCodeCamp',
      'Manejo de estructuras de datos en JavaScript',
      'Proyecto funcional en un único archivo',
    ],
    stack: ['JavaScript', 'HTML', 'CSS'],
    image: { src: 'assets/img/projects/pokedex.png', alt: 'Buscador de la Pokedex mostrando la ficha de Lucario', width: 1670, height: 964 },
    demo: { label: 'Probar', url: 'https://playmakerowo.github.io/pokedex/' },
    repo: 'https://github.com/playmakerowo/pokedex',
  },
  {
    id: 'game-questions',
    name: 'Game Questions',
    kind: 'Web',
    summary: 'Minijuego de preguntas de verdadero o falso.',
    highlights: ['Preguntas obtenidas desde la API de Open Trivia DB'],
    stack: ['Angular 17', 'TypeScript', 'SCSS'],
    image: { src: 'assets/img/projects/gameQuestions.png', alt: 'Pantalla del juego Game Questions', width: 1163, height: 618 },
    demo: { label: 'Jugar', url: 'https://playmakerowo.github.io/Games-Questions/' },
    repo: 'https://github.com/playmakerowo/Games-Questions',
  },
  {
    id: 'qr-app',
    name: 'QrApp',
    kind: 'Móvil',
    summary: 'Aplicación móvil para leer y generar códigos QR y de barras.',
    highlights: [
      'Lectura de códigos desde la cámara o la galería',
      'Generación de códigos propios',
      'Historial de escaneos',
    ],
    stack: [],
    image: { src: 'assets/img/projects/qrapp.png', alt: 'Tres pantallas de QrApp: escáner, generador e historial', width: 2222, height: 1600 },
    repo: 'https://github.com/playmakerowo/APP-QR',
  },
  {
    id: 'social-duoc',
    name: 'Social Duoc',
    kind: 'Web',
    summary: 'Plataforma web que busca fomentar la comunicación entre integrantes de una institución.',
    highlights: [
      'Chat privado y grupal en tiempo real, con administración de grupos',
      'Notificaciones con Firebase',
      'Administración con gestor de contenido',
      'Personalización de perfil',
    ],
    stack: ['Django', 'jQuery', 'DataTables', 'Ajax', 'Firebase'],
    image: { src: 'assets/img/projects/socialDuoc.png', alt: 'Muro de publicaciones de Social Duoc', width: 1272, height: 741 },
    repo: 'https://github.com/playmakerowo/tesis_red_social',
  },
];
