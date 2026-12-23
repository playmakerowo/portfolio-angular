/**
 * Sección "Contacto" (`#contacto`), usada en la home dentro de la banda `.band--contacto`.
 */
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RevealDirective } from '../../shared/reveal.directive';
import { ContactFormComponent } from './contact-form/contact-form.component';

/** Sección de contacto: intro sobre la foto + formulario. */
@Component({
  selector: 'app-contacto',
  imports: [RevealDirective, ContactFormComponent],
  templateUrl: './contacto.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './contacto.component.scss'
})
export class ContactoComponent {}
