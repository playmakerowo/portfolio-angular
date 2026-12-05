import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { PROJECTS, Project } from '../../data/projects.data';
import { ParallaxDirective } from '../../shared/parallax.directive';
import { RevealDirective } from '../../shared/reveal.directive';

type Filter = 'Todos' | Project['kind'];

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [ParallaxDirective, RevealDirective],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsComponent {
  readonly filters: readonly Filter[] = ['Todos', 'Web', 'Móvil'];
  readonly activeFilter = signal<Filter>('Todos');
  readonly projects = computed(() => {
    const filter = this.activeFilter();
    return filter === 'Todos' ? PROJECTS : PROJECTS.filter((p) => p.kind === filter);
  });
}
