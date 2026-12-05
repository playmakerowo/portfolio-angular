import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CountUpDirective } from '../../shared/count-up.directive';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-experiencia',
  imports: [CountUpDirective, RevealDirective],
  templateUrl: './experiencia.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './experiencia.component.scss'
})
export class ExperienciaComponent {}
