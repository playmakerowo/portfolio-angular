/** Tipos públicos de DemoModalComponent (peticiones de apertura y contenido). */

/** Petición de abrir una demo, emitida por las tarjetas de proyecto. */
export interface DemoRequest {
  /** URL de la demo (se valida de nuevo con la lista blanca al abrir). */
  url: string;
  /** Nombre del proyecto: título del diálogo y del iframe. */
  title: string;
  /** Botón que abrió el modal; recibe el foco al cerrar. */
  trigger: HTMLElement;
  /** Pide `allow-same-origin` en el sandbox (Project.sameOrigin). */
  sameOrigin: boolean;
}

/** Imagen de una credencial (captura del certificado). */
export interface ModalImage {
  /** Imagen principal (WebP). */
  src: string;
  /** Respaldo para navegadores sin WebP (PNG). */
  fallback?: string;
  width: number;
  height: number;
  alt: string;
}
