import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ExperienciaComponent } from '../../components/experiencia/experiencia.component';
import { ProjectsCtaComponent } from '../../components/projects-cta/projects-cta.component';
import { SkillsComponent } from '../../components/skills/skills.component';
import { ParallaxDirective } from '../../shared/parallax.directive';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, ExperienciaComponent, SkillsComponent, ProjectsCtaComponent, ParallaxDirective, RevealDirective],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {}
