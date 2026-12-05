import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ParallaxDirective } from '../../shared/parallax.directive';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-projects-cta',
  imports: [RouterLink, ParallaxDirective, RevealDirective],
  templateUrl: './projects-cta.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './projects-cta.component.scss'
})
export class ProjectsCtaComponent {}
