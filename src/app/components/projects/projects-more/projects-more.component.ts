/**
 * Desplegable "Ver más proyectos" dentro de ProjectsComponent; reenvía las peticiones de demo.
 */
import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import { Project } from '../../../data/projects.data';
import { DemoRequest } from '../../demo-modal/demo-modal.component';
import { ProjectCardComponent } from '../project-card/project-card.component';

/** Botón "Ver más proyectos" y desplegable animado con los tiles compactos. */
// A11Y: el panel cerrado lleva `inert` (fuera del orden de foco y del árbol de accesibilidad); ver plantilla.
@Component({
  selector: 'app-projects-more',
  imports: [ProjectCardComponent],
  templateUrl: './projects-more.component.html',
  styleUrl: './projects-more.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsMoreComponent {
  /** Proyectos no destacados. */
  readonly projects = input.required<readonly Project[]>();
  /** Reemite la petición de demo de un tile hacia ProjectsComponent (dueño del modal). */
  readonly openDemo = output<DemoRequest>();

  /** Estado del desplegable. */
  readonly open = signal(false);

  /** Abre/cierra el desplegable. */
  toggle(): void {
    this.open.update((open) => !open);
  }
}
