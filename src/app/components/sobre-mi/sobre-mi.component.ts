/**
 * Sección "Sobre mí" (`#sobre-mi`) de la home, dentro de la banda `.band--layered`: datos, hobbies
 * y fondo rotativo (AboutBackgroundComponent) que cambia al pasar/enfocar una tarjeta.
 */
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  NgZone,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ABOUT_BACKGROUNDS, ABOUT_FACTS, HOBBIES } from '../../data/about.data';
import { RevealDirective } from '../../shared/reveal.directive';
import { AboutBackgroundComponent } from './about-background/about-background.component';

/** Tiempo que permanece cada fondo antes de pasar al siguiente. */
const ROTATE_MS = 8000;

/**
 * Sección "Sobre mí" con rotación automática de fondos.
 * Limpieza: al destruir se quitan el listener de reduced motion, el IntersectionObserver y el intervalo.
 */
// A11Y: las tarjetas con fondo son enfocables (tabindex=0) y fijan el fondo también con foco, no
// solo con hover. La rotación se detiene con prefers-reduced-motion (se escucha en vivo).
// PERF: el intervalo corre fuera de la zona y solo mientras la banda está visible
// (IntersectionObserver) y la pestaña activa.
@Component({
  selector: 'app-sobre-mi',
  imports: [RevealDirective, AboutBackgroundComponent],
  templateUrl: './sobre-mi.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './sobre-mi.component.scss'
})
export class SobreMiComponent {
  readonly facts = ABOUT_FACTS;
  readonly hobbies = HOBBIES;
  readonly backgrounds = ABOUT_BACKGROUNDS;

  /** Índice del fondo en la rotación automática. */
  private readonly autoIndex = signal(0);
  /** Fondo fijado por la tarjeta en hover/foco; mientras existe, la rotación se pausa. */
  readonly pinnedBg = signal<string | null>(null);
  /** Clave del fondo visible: el fijado por la tarjeta o, si no hay, el de la rotación. */
  readonly activeBg = computed(() => this.pinnedBg() ?? this.backgrounds[this.autoIndex()]?.key);

  private readonly host = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
  private readonly zone = inject(NgZone);
  private timer?: ReturnType<typeof setInterval>;
  /** La banda está en pantalla (IntersectionObserver). */
  private visible = false;
  /** Preferencia prefers-reduced-motion actual. */
  private reducedMotion = false;

  constructor() {
    const destroyRef = inject(DestroyRef);

    // afterNextRender solo corre en el navegador (SSR-safe).
    afterNextRender(() => {
      if (this.backgrounds.length < 2) return;

      const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.reducedMotion = motion.matches;
      const onMotionChange = (event: MediaQueryListEvent) => {
        this.reducedMotion = event.matches;
        this.syncTimer();
      };
      motion.addEventListener('change', onMotionChange);

      // Solo rota mientras la banda está en pantalla.
      let observer: IntersectionObserver | undefined;
      if ('IntersectionObserver' in window) {
        observer = new IntersectionObserver(([entry]) => {
          this.visible = entry.isIntersecting;
          this.syncTimer();
        });
        observer.observe(this.host.parentElement ?? this.host);
      } else {
        this.visible = true;
        this.syncTimer();
      }

      destroyRef.onDestroy(() => {
        motion.removeEventListener('change', onMotionChange);
        observer?.disconnect();
        this.stopTimer();
      });
    });
  }

  /** Arranca o detiene el intervalo según visibilidad y preferencia de movimiento. */
  private syncTimer(): void {
    if (this.visible && !this.reducedMotion) {
      if (this.timer !== undefined) return;
      // Fuera de la zona: el tick no dispara detección de cambios; solo la señal, cuando cambia.
      this.timer = this.zone.runOutsideAngular(() =>
        setInterval(() => {
          if (this.pinnedBg() || document.hidden) return;
          this.autoIndex.update((i) => (i + 1) % this.backgrounds.length);
        }, ROTATE_MS),
      );
    } else {
      this.stopTimer();
    }
  }

  /** Detiene el intervalo si existe (idempotente). */
  private stopTimer(): void {
    if (this.timer === undefined) return;
    clearInterval(this.timer);
    this.timer = undefined;
  }

  /** mouseenter/focus de una tarjeta: muestra su fondo y pausa la rotación. */
  pin(bg: string | undefined): void {
    if (bg) this.pinnedBg.set(bg);
  }

  /** mouseleave/blur: libera el fondo fijado y reanuda la rotación. */
  unpin(): void {
    // La rotación continúa desde el fondo que estaba fijado, sin saltar de vuelta.
    const index = this.backgrounds.findIndex((bg) => bg.key === this.pinnedBg());
    if (index >= 0) this.autoIndex.set(index);
    this.pinnedBg.set(null);
  }
}
