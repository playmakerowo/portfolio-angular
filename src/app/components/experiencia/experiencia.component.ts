/**
 * Sección "Experiencia" (`#experiencia`) de la home: logro con contador animado y tres paneles.
 */
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ACHIEVEMENT, CERTIFICATIONS, EDUCATION, JOBS } from '../../data/experience.data';
import { CountUpDirective } from '../../shared/count-up.directive';
import { RevealDirective } from '../../shared/reveal.directive';
import { CertificationsComponent } from './certifications/certifications.component';
import { EducationComponent } from './education/education.component';
import { TimelineComponent } from './timeline/timeline.component';

/** Sección de experiencia: logro destacado + paneles de trayectoria, formación y certificaciones. */
@Component({
  selector: 'app-experiencia',
  imports: [CountUpDirective, RevealDirective, TimelineComponent, EducationComponent, CertificationsComponent],
  templateUrl: './experiencia.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './experiencia.component.scss'
})
export class ExperienciaComponent {
  /** Logro destacado (contador "+N" con appCountUp). */
  readonly achievement = ACHIEVEMENT;
  readonly jobs = JOBS;
  readonly education = EDUCATION;
  readonly certifications = CERTIFICATIONS;
}
