/**
 * Tile de proyecto, usado por ProjectsComponent (destacados) y ProjectsMoreComponent (compactos).
 */
import { ChangeDetectionStrategy, Component, booleanAttribute, computed, input, output } from '@angular/core';
import { Project } from '../../../data/projects.data';
import { RevealDirective } from '../../../shared/reveal.directive';
import { DemoRequest, isEmbeddableUrl } from '../../demo-modal/demo-modal.component';

/** Logros visibles en tiles destacados. */
const MAX_HIGHLIGHTS = 4;
/** Chips de tecnología visibles por tile; el resto se resume como "+N". */
const MAX_CHIPS = 5;

/** Ancho renderizado aproximado del tile (alineado con los mínimos de `.mosaic`). */
const SIZES_FEATURED = '(min-width: 90rem) 29rem, (min-width: 40rem) 45vw, 100vw';
const SIZES_COMPACT = '(min-width: 90rem) 21rem, (min-width: 40rem) 45vw, 100vw';

/** Tile de proyecto. Se usa sobre un `<li>` para que el host sea el elemento de la lista. */
// PERF: imagen con <picture> (webp + srcset/sizes con miniatura), width/height para evitar CLS,
// loading="lazy" y decoding="async" (ver plantilla).
// SECURITY: enlaces a demo/repo con target="_blank" + rel="noopener noreferrer".
@Component({
  selector: 'li[app-project-card]',
  templateUrl: './project-card.component.html',
  styleUrl: './project-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [RevealDirective],
  host: {
    class: 'project tile card',
    '[class.tile--featured]': 'featured()',
    '[class.tile--compact]': '!featured()',
    '[style.--i]': 'index()',
  },
})
export class ProjectCardComponent {
  /** Proyecto a renderizar (entrada de PROJECTS). */
  readonly project = input.required<Project>();
  /** Tile grande (logros limitados a MAX_HIGHLIGHTS) o compacto. */
  readonly featured = input(false, { transform: booleanAttribute });
  /** Posición en el desplegable, para el escalonado de la entrada. */
  readonly index = input<number | null>(null);
  /** Pide abrir la demo en el modal; lo atiende DemoModalComponent vía ProjectsComponent. */
  readonly openDemo = output<DemoRequest>();

  readonly maxChips = MAX_CHIPS;

  /** Atributo `sizes` de la imagen según el tamaño del tile. */
  readonly sizes = computed(() => (this.featured() ? SIZES_FEATURED : SIZES_COMPACT));

  /** webp completo y, si existe, la miniatura como candidata pequeña. */
  readonly webpSrcset = computed(() => {
    const { image, thumb } = this.project();
    const full = `${image.webp.src} ${image.webp.width}w`;
    return thumb && thumb.width < image.webp.width ? `${thumb.src} ${thumb.width}w, ${full}` : full;
  });

  /** Chips visibles del stack. */
  readonly chips = computed(() => this.project().stack.slice(0, MAX_CHIPS));
  /** Tecnologías ocultas, unidas por comas (title/etiqueta accesible del chip "+N"). */
  readonly extraChips = computed(() => this.project().stack.slice(MAX_CHIPS).join(', '));
  /** Logros visibles: recortados en tiles destacados, completos en compactos. */
  readonly highlights = computed(() =>
    this.featured() ? this.project().highlights.slice(0, MAX_HIGHLIGHTS) : this.project().highlights,
  );

  /** Demo web incrustable: tipo Web, URL en lista blanca y no desactivada con `embeddable: false`. */
  readonly embeddable = computed(() => {
    const p = this.project();
    return p.kind === 'Web' && p.embeddable !== false && !!p.demo && isEmbeddableUrl(p.demo.url);
  });

  /**
   * Emite la petición de demo. `trigger` es el botón pulsado (recibe el foco al cerrar el modal).
   * SECURITY: `sameOrigin` solo se propaga si el dato lo declara explícitamente (`=== true`).
   */
  open(trigger: HTMLElement): void {
    const { demo, name, sameOrigin } = this.project();
    if (demo) this.openDemo.emit({ url: demo.url, title: name, trigger, sameOrigin: sameOrigin === true });
  }
}
