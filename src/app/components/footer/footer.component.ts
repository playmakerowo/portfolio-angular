/**
 * Pie de página global (montado en AppComponent): enlaces sociales y botón de CV.
 */
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CONTACT } from '../../data/contact.data';
import { CvButtonComponent } from '../cv-button/cv-button.component';

/** Pie con LinkedIn, GitHub y CV. */
// SECURITY: enlaces externos con target="_blank" + rel="noopener noreferrer" (sin acceso a window.opener ni Referer).
@Component({
  selector: 'app-footer',
  imports: [CvButtonComponent],
  templateUrl: './footer.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  /** Datos de contacto compartidos (data/contact.data.ts). */
  readonly contact = CONTACT;
}
