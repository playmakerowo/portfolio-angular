import { Directive, ElementRef, OnDestroy, OnInit, inject } from '@angular/core';
import { motionAllowed, observeViewport } from './viewport';

/** Fade-in + slide-up la primera vez que el elemento entra en pantalla. Estilos en styles.scss. */
@Directive({ selector: '[appReveal]', standalone: true })
export class RevealDirective implements OnInit, OnDestroy {
  private readonly element: HTMLElement = inject(ElementRef).nativeElement;
  private stop?: () => void;

  ngOnInit(): void {
    // Sin soporte o con movimiento reducido el contenido nunca se oculta.
    if (!motionAllowed()) return;

    this.element.classList.add('reveal');
    this.stop = observeViewport(
      this.element,
      (visible) => {
        if (!visible) return;
        this.element.classList.add('is-visible');
        this.stop?.();
      },
      { rootMargin: '0px 0px -48px 0px' },
    );
  }

  ngOnDestroy(): void {
    this.stop?.();
  }
}
