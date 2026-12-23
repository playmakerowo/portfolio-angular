/**
 * Directiva `appCountUp`: contador animado (logro "+N" en ExperienciaComponent).
 */
import { Directive, ElementRef, Input, NgZone, OnDestroy, OnInit, inject, numberAttribute } from '@angular/core';
import { motionAllowed, observeViewport } from './viewport';

/** Duración de la animación (easing ease-out cúbico). */
const DURATION_MS = 1200;

/**
 * Cuenta desde 0 hasta el valor indicado cuando el número entra en pantalla.
 * A11Y: con reduced motion muestra directamente el valor final.
 * PERF: observer y requestAnimationFrame fuera de la zona; escribe textContent directamente.
 * Limpieza: desconecta el observer y cancela el frame pendiente en ngOnDestroy.
 */
@Directive({ selector: '[appCountUp]', standalone: true })
export class CountUpDirective implements OnInit, OnDestroy {
  /** Valor final del contador. */
  @Input({ required: true, transform: numberAttribute }) appCountUp = 0;

  private readonly element: HTMLElement = inject(ElementRef).nativeElement;
  private readonly zone = inject(NgZone);
  private frame = 0;
  private stop?: () => void;

  ngOnInit(): void {
    if (!motionAllowed()) {
      this.render(this.appCountUp);
      return;
    }

    this.render(0);
    this.zone.runOutsideAngular(() => {
      this.stop = observeViewport(this.element, (visible) => {
        if (!visible) return;
        this.stop?.();
        this.animate();
      });
    });
  }

  ngOnDestroy(): void {
    this.stop?.();
    cancelAnimationFrame(this.frame);
  }

  private animate(): void {
    let start: number | undefined;
    const step = (now: number) => {
      start ??= now;
      const progress = Math.min((now - start) / DURATION_MS, 1);
      this.render(Math.round(this.appCountUp * (1 - (1 - progress) ** 3)));
      if (progress < 1) this.frame = requestAnimationFrame(step);
    };
    this.frame = requestAnimationFrame(step);
  }

  private render(value: number): void {
    this.element.textContent = String(value);
  }
}
