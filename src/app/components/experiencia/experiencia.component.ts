import { Component } from '@angular/core';
import { CountUpDirective } from '../../shared/count-up.directive';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-experiencia',
  standalone: true,
  imports: [CountUpDirective, RevealDirective],
  templateUrl: './experiencia.component.html',
  styleUrl: './experiencia.component.scss'
})
export class ExperienciaComponent {}
