/**
 * Scroll-spy sin dependencias de Angular más allá de NgZone/signal. Lo instancia y destruye
 * NavbarComponent; separado para poder probarlo y razonar sobre él de forma aislada.
 */
import { NgZone, WritableSignal } from '@angular/core';

/** Respaldo para liberar el scroll-spy tras un clic: sin soporte de `scrollend`, o si no hubo scroll. */
const SCROLL_RELEASE_MS = 1000;
const SCROLL_SAFETY_MS = 3000;
/** Tolerancia (px) para considerar que se llegó al final de la página. */
const BOTTOM_TOLERANCE = 2;

/**
 * Scroll-spy de secciones por id: escribe en `active` la sección que cruza una franja al ~40 % del
 * alto. Solo navegador; el llamador debe invocar `destroy()`.
 * PERF: IntersectionObserver en lugar de medir en cada scroll; el listener de scroll (solo para
 * detectar el final de página) es pasivo y está fuera de la zona de Angular.
 */
export class ScrollSpy {
  private observer?: IntersectionObserver;
  /** Ruta (sin fragmento) para la que se construyó el observer. */
  private observedPath?: string;
  /** Tras un clic, el scroll-spy se ignora hasta que termina el desplazamiento. */
  private suppressed = false;
  /** Libera la supresión pendiente (quita listener `scrollend` y timeout). */
  private releaseScroll?: () => void;
  private readonly onScroll = () => this.checkBottom();

  /**
   * @param ids Ids de sección en orden de página.
   * @param active Señal donde se escribe la sección activa.
   * @param zone Para registrar listeners fuera de Angular y reentrar solo al cambiar la señal.
   */
  constructor(
    private readonly ids: readonly string[],
    private readonly active: WritableSignal<string>,
    private readonly zone: NgZone,
  ) {
    this.zone.runOutsideAngular(() => window.addEventListener('scroll', this.onScroll, { passive: true }));
  }

  /** Limpieza: desconecta el observer y elimina listeners y temporizadores. */
  destroy(): void {
    this.observer?.disconnect();
    this.releaseScroll?.();
    window.removeEventListener('scroll', this.onScroll);
  }

  /** Clic en el menú: activa la sección y congela el scroll-spy hasta que acabe el scroll. */
  select(id: string): void {
    this.active.set(id);
    this.releaseScroll?.();
    this.suppressed = true;

    let timeout: ReturnType<typeof setTimeout>;
    const release = () => {
      clearTimeout(timeout);
      window.removeEventListener('scrollend', release);
      this.releaseScroll = undefined;
      this.suppressed = false;
      this.checkBottom();
    };
    this.releaseScroll = release;
    this.zone.runOutsideAngular(() => {
      window.addEventListener('scrollend', release, { once: true });
      timeout = setTimeout(release, 'onscrollend' in window ? SCROLL_SAFETY_MS : SCROLL_RELEASE_MS);
    });
  }

  /** (Re)observa las secciones si cambió la ruta o se desmontaron (saltos a fragmentos reutilizan el observer). */
  observe(url: string): void {
    if (!('IntersectionObserver' in window)) return;

    const path = url.split('#')[0];
    const stillAttached = this.observedPath === path && document.getElementById(this.ids[0])?.isConnected;
    if (this.observer && stillAttached) return;
    this.observer?.disconnect();
    this.observer = undefined;
    this.observedPath = path;

    const elements = this.ids
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);
    if (!elements.length) return;

    // Franja fina al ~40 % del alto: la sección que la cruza es la activa.
    // Entre secciones enlazadas (p. ej. skills) se mantiene la última activa.
    this.observer = new IntersectionObserver(
      (entries) => {
        if (this.suppressed || this.atBottom()) return;
        const hit = entries.filter((entry) => entry.isIntersecting).at(-1);
        if (hit) this.active.set(hit.target.id);
      },
      { rootMargin: '-40% 0px -59% 0px' },
    );
    elements.forEach((element) => this.observer!.observe(element));
  }

  /** Al final de la página la última sección puede no alcanzar la franja: se activa a mano. */
  private checkBottom(): void {
    if (this.suppressed || !this.atBottom()) return;
    const last = this.ids.at(-1)!;
    if (this.active() !== last && document.getElementById(last)) {
      this.zone.run(() => this.active.set(last));
    }
  }

  /** true si hay scroll y se llegó al final del documento (con BOTTOM_TOLERANCE). */
  private atBottom(): boolean {
    const root = document.documentElement;
    return root.scrollHeight > window.innerHeight
      && window.scrollY + window.innerHeight >= root.scrollHeight - BOTTOM_TOLERANCE;
  }
}
