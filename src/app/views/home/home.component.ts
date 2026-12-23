/**
 * Vista única del sitio (ruta `''`): hero + todas las secciones en bandas de fondo alternas.
 */
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ContactoComponent } from '../../components/contacto/contacto.component';
import { ExperienciaComponent } from '../../components/experiencia/experiencia.component';
import { ProjectsComponent } from '../../components/projects/projects.component';
import { SobreMiComponent } from '../../components/sobre-mi/sobre-mi.component';
import { SkillsComponent } from '../../components/skills/skills.component';
import { PROJECTS } from '../../data/projects.data';
import { ParallaxDirective } from '../../shared/parallax.directive';
import { RevealDirective } from '../../shared/reveal.directive';
import { HeroMarqueeComponent } from './hero-marquee/hero-marquee.component';

/**
 * Página principal. Los ids de sección (inicio, experiencia, sobre-mi, proyectos, contacto) deben
 * coincidir con `NAV_SECTIONS` (navbar) para que funcione el scroll-spy.
 */
// PERF: la foto del hero es el candidato LCP y lleva fetchpriority="high" + width/height (ver plantilla).
@Component({
  selector: 'app-home',
  imports: [RouterLink, ExperienciaComponent, SkillsComponent, SobreMiComponent, ProjectsComponent, ContactoComponent, ParallaxDirective, RevealDirective, HeroMarqueeComponent],
  templateUrl: './home.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  /** Capturas para el marquee decorativo del hero. */
  readonly projects = PROJECTS;
}
