import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ParallaxDirective } from '../../shared/parallax.directive';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-projects-cta',
  standalone: true,
  imports: [RouterLink, ParallaxDirective, RevealDirective],
  templateUrl: './projects-cta.component.html',
  styleUrl: './projects-cta.component.scss'
})
export class ProjectsCtaComponent {}
