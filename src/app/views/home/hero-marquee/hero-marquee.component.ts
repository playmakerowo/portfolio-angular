/**
 * Marquee decorativo de capturas detrás del hero (HomeComponent).
 */
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Project } from '../../../data/projects.data';

/** Copias de la secuencia en cada pista: desplazar 1/4 da un bucle continuo (ver @keyframes). */
const COPIES = [0, 1, 2, 3];

/** Decorativo: capturas de proyectos en bucle detrás del hero (2 filas, la 2.ª en sentido inverso). */
// A11Y: `aria-hidden` en el host; la animación CSS se detiene con prefers-reduced-motion.
// PERF: miniaturas webp con fetchpriority="low" y decoding="async" para no competir con la foto
// LCP del hero (sin loading="lazy": el marquee está en el viewport inicial y no tendría efecto).
@Component({
  selector: 'app-hero-marquee',
  templateUrl: './hero-marquee.component.html',
  styleUrl: './hero-marquee.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'marquee', 'aria-hidden': 'true' },
})
export class HeroMarqueeComponent {
  /** Proyectos cuyas capturas se muestran. */
  readonly projects = input.required<readonly Project[]>();

  readonly copies = COPIES;
  /** Miniatura ligera o, sin ella, el webp completo. */
  readonly rows = computed(() => {
    const shots = this.projects().map((p) => ({ id: p.id, src: p.thumb?.src ?? p.image.webp.src }));
    return [shots, [...shots].reverse()];
  });
}
