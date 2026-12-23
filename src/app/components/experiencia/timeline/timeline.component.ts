/**
 * Panel "Trayectoria" de la sección Experiencia. Recibe `JOBS` (data/experience.data.ts).
 */
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Job } from '../../../data/experience.data';

/** Panel "Trayectoria": línea de tiempo de empleos (fechas en `<time datetime>`). */
@Component({
  selector: 'section[app-timeline]',
  templateUrl: './timeline.component.html',
  styleUrl: './timeline.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'panel card card--accent', 'aria-labelledby': 'trayectoria-title' },
})
export class TimelineComponent {
  /** Empleos, en el orden de los datos (más reciente primero). */
  readonly jobs = input.required<readonly Job[]>();
}
