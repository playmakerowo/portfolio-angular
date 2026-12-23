/**
 * Directiva `appParallax`: parallax sutil de la foto del hero (HomeComponent).
 */
import { Directive, ElementRef, NgZone, OnDestroy, OnInit, inject } from '@angular/core';
import { motionAllowed, observeViewport } from './viewport';

/** Factor de desplazamiento respecto a la distancia al centro del viewport. */
const SPEED = 0.05;
/** Desplazamiento máximo (px) en cada sentido. */
const MAX_OFFSET = 14;

/**
 * Parallax sutil: desplaza la imagen según su distancia al centro de la pantalla.
 * A11Y: desactivado con prefers-reduced-motion.
 * PERF: solo escucha scroll/resize (pasivos) mientras el elemento es visible, agrupa en un rAF
 * y usa `translate` (compositor, sin layout).
 * Limpieza: quita listeners, observer y frame pendiente en ngOnDestroy.
 */
@Directive({ selector: '[appParallax]', standalone: true })
export class ParallaxDirective implements OnInit, OnDestroy {
  private readonly element: HTMLElement = inject(ElementRef).nativeElement;
  private readonly zone = inject(NgZone);
  private offset = 0;
  private frame = 0;
  private stop?: () => void;

  ngOnInit(): void {
    if (!motionAllowed()) return;

    // Fuera de Angular para no disparar detección de cambios en cada scroll.
    this.zone.runOutsideAngular(() => {
      this.stop = observeViewport(this.element, (visible) => (visible ? this.listen() : this.unlisten()));
    });
  }

  ngOnDestroy(): void {
    this.stop?.();
    this.unlisten();
  }

  private readonly schedule = (): void => {
    this.frame ||= requestAnimationFrame(() => this.update());
  };

  private listen(): void {
    window.addEventListener('scroll', this.schedule, { passive: true });
    window.addEventListener('resize', this.schedule, { passive: true });
    this.schedule();
  }

  private unlisten(): void {
    window.removeEventListener('scroll', this.schedule);
    window.removeEventListener('resize', this.schedule);
    cancelAnimationFrame(this.frame);
    this.frame = 0;
  }

  private update(): void {
    this.frame = 0;
    const rect = this.element.getBoundingClientRect();
    const distance = rect.top - this.offset + rect.height / 2 - window.innerHeight / 2;
    this.offset = Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, distance * SPEED));
    this.element.style.translate = `0 ${this.offset.toFixed(1)}px`;
  }
}
