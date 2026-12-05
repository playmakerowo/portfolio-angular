import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CONTACT } from '../../data/contact.data';

/** Botón destacado para descargar el currículum (navbar y pie). */
@Component({
  selector: 'app-cv-button',
  standalone: true,
  templateUrl: './cv-button.component.html',
  styleUrl: './cv-button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CvButtonComponent {
  readonly cv = CONTACT.cv;
}
