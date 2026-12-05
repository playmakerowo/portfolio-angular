import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ExperienciaComponent } from '../../components/experiencia/experiencia.component';
import { ProjectsCtaComponent } from '../../components/projects-cta/projects-cta.component';
import { SkillsComponent } from '../../components/skills/skills.component';
import { ParallaxDirective } from '../../shared/parallax.directive';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ExperienciaComponent, SkillsComponent, ProjectsCtaComponent, ParallaxDirective, RevealDirective],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home.component.scss'
})
export class HomeComponent {}
