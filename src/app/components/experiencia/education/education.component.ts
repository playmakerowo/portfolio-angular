/**
 * Panel "Formación" de la sección Experiencia. Recibe `EDUCATION` (data/experience.data.ts).
 */
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Education } from '../../../data/experience.data';

/** Panel "Formación". Tipografía compartida de `.panel` en styles.scss. */
@Component({
  selector: 'section[app-education]',
  templateUrl: './education.component.html',
  styleUrl: './education.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'panel card card--accent', 'aria-labelledby': 'formacion-title' },
})
export class EducationComponent {
  /** Títulos/estudios en el orden en que se muestran. */
  readonly items = input.required<readonly Education[]>();
}
