/**
 * Sección "Proyectos" (`#proyectos`) de la home. Fuente de datos: `PROJECTS` (data/projects.data.ts).
 */
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROJECTS } from '../../data/projects.data';
import { DemoModalComponent } from '../demo-modal/demo-modal.component';
import { ProjectCardComponent } from './project-card/project-card.component';
import { ProjectsMoreComponent } from './projects-more/projects-more.component';

/** Sección de proyectos: destacados arriba, resto bajo "Ver más proyectos" y demos en modal. */
@Component({
  selector: 'app-projects',
  imports: [ProjectCardComponent, ProjectsMoreComponent, DemoModalComponent],
  templateUrl: './projects.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectsComponent {
  /** Proyectos con `featured: true`: tiles grandes siempre visibles. */
  readonly featured = PROJECTS.filter(p => p.featured);
  /** Resto: tiles compactos dentro del desplegable "Ver más proyectos". */
  readonly others = PROJECTS.filter(p => !p.featured);
}
