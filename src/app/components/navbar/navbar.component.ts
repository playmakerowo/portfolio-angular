/**
 * Barra de navegación fija (montada en AppComponent): enlaces a secciones de la home con
 * indicador animado, scroll-spy y botón de CV.
 */
import { ViewportScroller, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  Injector,
  NgZone,
  PLATFORM_ID,
  afterNextRender,
  afterRenderEffect,
  computed,
  inject,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { CvButtonComponent } from '../cv-button/cv-button.component';
import { CONTACT } from '../../data/contact.data';
import { ScrollSpy } from './scroll-spy';

/** Entrada del menú. */
export interface NavSection {
  /** id del elemento de sección en la home (destino del fragmento y objetivo del scroll-spy). */
  id: string;
  /** Texto visible del enlace. */
  label: string;
}

/**
 * Secciones del menú, en orden de aparición en la página (el scroll-spy asume ese orden y
 * usa la última para el caso "final de página"). Añadir una sección: crear el id en home y una entrada aquí.
 */
export const NAV_SECTIONS: readonly NavSection[] = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'contacto', label: 'Contacto' },
];

/**
 * Navbar con scroll-spy. Los enlaces usan `routerLink="/" fragment="<id>"` (hash routing).
 * Limpieza: DestroyRef detiene el ScrollSpy y el ResizeObserver; la suscripción al router usa takeUntilDestroyed.
 */
// A11Y: el enlace activo lleva aria-current="location" (ver plantilla); el indicador es decorativo
// y su transición se anula con prefers-reduced-motion.
@Component({
  selector: 'app-navbar',
  imports: [RouterLink, CvButtonComponent],
  templateUrl: './navbar.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  readonly contact = CONTACT;
  readonly sections = NAV_SECTIONS;

  /** Sección visible (scroll-spy). */
  readonly active = signal(NAV_SECTIONS[0].id);
  /** Índice del enlace activo (posición del indicador); 0 si el id no existe. */
  readonly activeIndex = computed(() => Math.max(0, this.sections.findIndex((s) => s.id === this.active())));

  private readonly host = inject(ElementRef<HTMLElement>).nativeElement as HTMLElement;
  private readonly injector = inject(Injector);
  private readonly zone = inject(NgZone);
  private spy?: ScrollSpy;
  private resizeObserver?: ResizeObserver;

  constructor() {
    // ViewportScroller ignora scroll-padding-top: compensa la barra sticky al saltar a anclas.
    inject(ViewportScroller).setOffset(() => {
      const height = this.host.querySelector('.bar')?.getBoundingClientRect().height || 88;
      return [0, Math.ceil(height) + 16];
    });

    if (!isPlatformBrowser(inject(PLATFORM_ID))) return;

    const router = inject(Router);
    const spy = new ScrollSpy(this.sections.map((s) => s.id), this.active, this.zone);
    this.spy = spy;

    inject(DestroyRef).onDestroy(() => {
      spy.destroy();
      this.resizeObserver?.disconnect();
    });

    // Las secciones viven en la vista enrutada: se observan tras cada navegación renderizada
    // que cambie de ruta (los saltos a fragmentos de la misma página reutilizan el observer).
    afterNextRender(() => {
      spy.observe(router.url);
      // Los enlaces miden según su texto: se re-mide el indicador si cambian (fuentes, ancho, wrap).
      document.fonts?.ready.then(() => this.placeIndicator(this.activeIndex()));
      if ('ResizeObserver' in window) {
        // PERF: fuera de la zona; solo escribe variables CSS, sin detección de cambios.
        this.zone.runOutsideAngular(() => {
          this.resizeObserver = new ResizeObserver(() => this.placeIndicator(this.activeIndex()));
          this.host.querySelectorAll('nav a').forEach((link) => this.resizeObserver!.observe(link));
        });
      }
    });
    afterRenderEffect(() => this.placeIndicator(this.activeIndex()));
    router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      takeUntilDestroyed(),
    ).subscribe((event) =>
      afterNextRender(() => spy.observe(event.urlAfterRedirects), { injector: this.injector }),
    );
  }

  /** Clic en el menú: activa la sección y congela el scroll-spy hasta que acabe el scroll. */
  select(id: string): void {
    if (this.spy) this.spy.select(id);
    else this.active.set(id);
  }

  /** Ajusta posición y ancho del indicador al enlace activo (columnas de ancho variable). */
  private placeIndicator(index: number): void {
    const indicator = this.host.querySelector<HTMLElement>('.indicator');
    const link = this.host.querySelectorAll<HTMLElement>('nav a')[index];
    if (!indicator || !link) return;
    indicator.style.setProperty('--x', `${link.offsetLeft}px`);
    indicator.style.setProperty('--w', `${link.offsetWidth}px`);
  }
}
