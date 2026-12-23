/**
 * Capas de fondo de la banda "Sobre mí" (`.band--layered`); el fondo activo lo decide SobreMiComponent.
 */
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { AboutBackground } from '../../../data/about.data';

/**
 * Fondos decorativos de la banda "Sobre mí": capas apiladas que hacen crossfade según `active`.
 * El host recorta a la banda y `.pin` queda fijado al viewport mientras la banda pasa
 * (misma técnica "pinned" que `.band__bg`/`.band__pin` en styles.scss).
 */
// A11Y: decorativo (`aria-hidden`, imágenes con alt=""); el crossfade se anula con prefers-reduced-motion.
// PERF: solo la primera capa carga de inmediato; el resto usa loading="lazy" (ver plantilla).
@Component({
  selector: 'app-about-background',
  templateUrl: './about-background.component.html',
  styleUrl: './about-background.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class AboutBackgroundComponent {
  /** Lista de fondos (ABOUT_BACKGROUNDS); se renderiza una capa por entrada. */
  readonly backgrounds = input.required<readonly AboutBackground[]>();
  /** Clave del fondo visible. */
  readonly active = input<string | undefined>();
}
